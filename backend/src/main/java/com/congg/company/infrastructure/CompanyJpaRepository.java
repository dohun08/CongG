package com.congg.company.infrastructure;

import com.congg.company.domain.Company;
import com.congg.company.domain.CompanyRepository;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface CompanyJpaRepository extends JpaRepository<Company, String>, CompanyRepository {

    Optional<Company> findByCorpCode(String corpCode);

    List<Company> findByCorpNameContaining(String keyword);

    List<Company> findTop5ByOrderByViewCountDesc();
}
