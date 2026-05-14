package com.congg.game.domain;

import java.util.List;
import java.util.Optional;
import org.springframework.data.domain.Pageable;

public interface GameResultRepository {
    GameResult save(GameResult gameResult);

    Optional<GameResult> findById(Long id);

    long count();

    long countByResultType(ResultType resultType);

    Double averageFinalIcr();

    List<PolicySelectionCount> countYear1PolicySelections();

    List<PolicySelectionCount> countYear2PolicySelections();

    List<PolicySelectionCount> countYear3PolicySelections();

    List<GameResult> findTopByResultTypeOrderByFinalIcrDesc(ResultType resultType, Pageable pageable);

    List<GameResult> findTopByFinalIcrDesc(int limit);
}
