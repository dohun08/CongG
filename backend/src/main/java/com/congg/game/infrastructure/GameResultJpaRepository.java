package com.congg.game.infrastructure;

import com.congg.game.domain.GameResult;
import com.congg.game.domain.GameResultRepository;
import com.congg.game.domain.PolicySelectionCount;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

@Repository
public interface GameResultJpaRepository extends JpaRepository<GameResult, Long>, GameResultRepository {

    @Query("select avg(gr.finalIcr) from GameResult gr")
    Double averageFinalIcr();

    @Query("select gr.year1Policy.id as policyId, count(gr) as selectionCount from GameResult gr group by gr.year1Policy.id")
    List<PolicySelectionCount> countYear1PolicySelections();

    @Query("select gr.year2Policy.id as policyId, count(gr) as selectionCount from GameResult gr group by gr.year2Policy.id")
    List<PolicySelectionCount> countYear2PolicySelections();

    @Query("select gr.year3Policy.id as policyId, count(gr) as selectionCount from GameResult gr group by gr.year3Policy.id")
    List<PolicySelectionCount> countYear3PolicySelections();

    @Query("select gr from GameResult gr order by gr.finalIcr desc limit :limit")
    List<GameResult> findTopByFinalIcrDesc(int limit);
}
