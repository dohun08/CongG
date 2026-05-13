package com.congg.game.infrastructure;

import com.congg.game.domain.Policy;
import com.congg.game.domain.PolicyRepository;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PolicyJpaRepository extends JpaRepository<Policy, Long>, PolicyRepository {
    List<Policy> findByYearOrderById(int year);
}
