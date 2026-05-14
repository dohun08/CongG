package com.congg.company.domain;

import java.util.List;
import java.util.Optional;

public interface CompanyRepository {
    Optional<Company> findByCorpCode(String corpCode);
    List<Company> findByCorpNameContaining(String keyword);
    List<Company> findTop5ByOrderByViewCountDesc();
    Company save(Company company);
}
