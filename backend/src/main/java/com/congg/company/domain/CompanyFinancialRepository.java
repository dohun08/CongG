package com.congg.company.domain;

import java.util.List;
import java.util.Optional;

public interface CompanyFinancialRepository {
    Optional<CompanyFinancial> findByCorpCodeAndYear(String corpCode, int year);
    List<CompanyFinancial> findByCorpCodeOrderByYearAsc(String corpCode);
    CompanyFinancial save(CompanyFinancial financial);
}
