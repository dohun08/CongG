package com.congg.company.infrastructure;

import com.congg.company.domain.CompanyFinancial;
import com.congg.company.domain.CompanyFinancialRepository;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface CompanyFinancialJpaRepository
        extends JpaRepository<CompanyFinancial, Long>, CompanyFinancialRepository {

    Optional<CompanyFinancial> findByCorpCodeAndYear(String corpCode, int year);

    List<CompanyFinancial> findByCorpCodeOrderByYearAsc(String corpCode);
}
