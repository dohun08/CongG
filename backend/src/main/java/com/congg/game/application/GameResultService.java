package com.congg.game.application;

import com.congg.game.domain.GameResult;
import com.congg.game.domain.GameResultRepository;
import com.congg.game.domain.Policy;
import com.congg.game.domain.PolicyRepository;
import com.congg.game.domain.ResultType;
import com.congg.global.exception.ApiException;
import com.congg.global.exception.ErrorCode;
import java.util.List;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class GameResultService {

    private final GameResultRepository gameResultRepository;
    private final PolicyRepository policyRepository;

    public GameResultService(GameResultRepository gameResultRepository, PolicyRepository policyRepository) {
        this.gameResultRepository = gameResultRepository;
        this.policyRepository = policyRepository;
    }

    public Long saveResult(GameResultCommand command) {
        Policy year1Policy = getPolicy(command.year1PolicyId());
        Policy year2Policy = getPolicy(command.year2PolicyId());
        Policy year3Policy = getPolicy(command.year3PolicyId());

        GameResult gameResult = GameResult.builder()
                .sessionId(command.sessionId())
                .playerName(command.playerName())
                .resultType(command.resultType())
                .finalIcr(command.finalIcr())
                .year1Policy(year1Policy)
                .year2Policy(year2Policy)
                .year3Policy(year3Policy)
                .year1MiniResult(command.year1MiniResult())
                .year2MiniResult(command.year2MiniResult())
                .year3MiniResult(command.year3MiniResult())
                .year1Icr(command.year1Icr())
                .year2Icr(command.year2Icr())
                .year3Icr(command.year3Icr())
                .year1OperatingProfit(command.year1OperatingProfit())
                .year2OperatingProfit(command.year2OperatingProfit())
                .year3OperatingProfit(command.year3OperatingProfit())
                .year1InterestCost(command.year1InterestCost())
                .year2InterestCost(command.year2InterestCost())
                .year3InterestCost(command.year3InterestCost())
                .build();

        return gameResultRepository.save(gameResult).getId();
    }

    public List<GameResult> getTopWinners(int limit) {
        return gameResultRepository.findTopByResultTypeOrderByFinalIcrDesc(
                ResultType.WIN, PageRequest.of(0, limit));
    }

    public GameResult getGameResult(Long gameResultId) {
        return gameResultRepository.findById(gameResultId)
                .orElseThrow(() -> new ApiException(ErrorCode.GAME_RESULT_NOT_FOUND));
    }

    private Policy getPolicy(long policyId) {
        return policyRepository.findById(policyId)
                .orElseThrow(() -> new ApiException(ErrorCode.POLICY_NOT_FOUND));
    }
}
