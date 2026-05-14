package com.congg.stats.application;

import com.congg.game.domain.Policy;
import com.congg.game.domain.PolicyRepository;
import com.congg.game.domain.PolicySelectionCount;
import com.congg.game.domain.ResultType;
import com.congg.game.domain.GameResultRepository;
import com.congg.stats.presentation.dto.LeaderboardResponse;
import com.congg.stats.presentation.dto.StatsResponse;
import com.congg.stats.presentation.dto.StatsResponse.MostSelectedPolicy;
import com.congg.stats.presentation.dto.StatsResponse.PolicyRate;
import com.congg.stats.presentation.dto.StatsResponse.PolicySelectionRate;
import java.util.Comparator;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional(readOnly = true)
public class StatsService {

    private final GameResultRepository gameResultRepository;
    private final PolicyRepository policyRepository;

    public StatsService(GameResultRepository gameResultRepository, PolicyRepository policyRepository) {
        this.gameResultRepository = gameResultRepository;
        this.policyRepository = policyRepository;
    }

    public StatsResponse getStats() {
        long total = gameResultRepository.count();
        long winCount = gameResultRepository.countByResultType(ResultType.WIN);
        long drawCount = gameResultRepository.countByResultType(ResultType.DRAW);
        long loseCount = gameResultRepository.countByResultType(ResultType.LOSE);

        double winRate = total == 0 ? 0.0 : (double) winCount / total;
        double drawRate = total == 0 ? 0.0 : (double) drawCount / total;
        double loseRate = total == 0 ? 0.0 : (double) loseCount / total;

        Double average = gameResultRepository.averageFinalIcr();
        double averageFinalIcr = average == null ? 0.0 : average;

        List<PolicySelectionCount> year1Counts = gameResultRepository.countYear1PolicySelections();
        List<PolicySelectionCount> year2Counts = gameResultRepository.countYear2PolicySelections();
        List<PolicySelectionCount> year3Counts = gameResultRepository.countYear3PolicySelections();

        Map<Long, String> policyNameMap = loadPolicyNames(year1Counts, year2Counts, year3Counts);

        MostSelectedPolicy mostSelectedPolicy = new MostSelectedPolicy(
                resolveMostSelectedName(year1Counts, policyNameMap),
                resolveMostSelectedName(year2Counts, policyNameMap),
                resolveMostSelectedName(year3Counts, policyNameMap)
        );

        PolicySelectionRate policySelectionRate = new PolicySelectionRate(
                buildRates(year1Counts, total, policyNameMap),
                buildRates(year2Counts, total, policyNameMap),
                buildRates(year3Counts, total, policyNameMap)
        );

        return new StatsResponse(
                total,
                winRate,
                drawRate,
                loseRate,
                averageFinalIcr,
                mostSelectedPolicy,
                policySelectionRate
        );
    }

    public LeaderboardResponse getLeaderboard(int limit) {
        var topResults = gameResultRepository.findTopByFinalIcrDesc(limit);
        
        var entries = new java.util.ArrayList<LeaderboardResponse.LeaderboardEntry>();
        for (int i = 0; i < topResults.size(); i++) {
            var result = topResults.get(i);
            entries.add(new LeaderboardResponse.LeaderboardEntry(
                i + 1,
                result.getPlayerName(),
                result.getFinalIcr()
            ));
        }
        
        return new LeaderboardResponse(entries);
    }

    @SafeVarargs
    private Map<Long, String> loadPolicyNames(List<PolicySelectionCount>... countLists) {
        Set<Long> ids = new HashSet<>();
        for (List<PolicySelectionCount> counts : countLists) {
            if (counts == null) {
                continue;
            }
            counts.stream().map(PolicySelectionCount::getPolicyId).forEach(ids::add);
        }
        if (ids.isEmpty()) {
            return Map.of();
        }
        return policyRepository.findAllById(ids).stream()
                .collect(Collectors.toMap(Policy::getId, Policy::getName));
    }

    private String resolveMostSelectedName(List<PolicySelectionCount> counts, Map<Long, String> policyNameMap) {
        if (counts == null || counts.isEmpty()) {
            return null;
        }
        return counts.stream()
                .max(Comparator.comparingLong(PolicySelectionCount::getSelectionCount))
                .map(count -> policyNameMap.get(count.getPolicyId()))
                .orElse(null);
    }

    private List<PolicyRate> buildRates(
            List<PolicySelectionCount> counts,
            long total,
            Map<Long, String> policyNameMap
    ) {
        if (total == 0 || counts == null || counts.isEmpty()) {
            return List.of();
        }

        return counts.stream()
            .sorted(Comparator.comparingLong(PolicySelectionCount::getSelectionCount).reversed())
            .map(count -> new PolicyRate(
                policyNameMap.getOrDefault(count.getPolicyId(), "UNKNOWN"),
                (double) count.getSelectionCount() / total
            ))
            .toList();
    }
}
