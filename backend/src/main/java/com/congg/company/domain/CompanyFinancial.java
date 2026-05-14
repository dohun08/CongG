package com.congg.company.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;
import java.time.LocalDateTime;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Entity
@Table(
    name = "company_financial",
    uniqueConstraints = @UniqueConstraint(columnNames = {"corp_code", "year"})
)
@Getter
@Builder
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@AllArgsConstructor(access = AccessLevel.PRIVATE)
public class CompanyFinancial {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "corp_code", nullable = false, length = 8)
    private String corpCode;

    @Column(name = "year", nullable = false)
    private int year;

    @Column(name = "operating_income", nullable = false)
    private long operatingIncome;

    @Column(name = "interest_expense", nullable = false)
    private long interestExpense;

    @Column(name = "revenue", nullable = false)
    private long revenue;

    @Column(name = "current_assets", nullable = false)
    private long currentAssets;

    @Column(name = "current_liabilities", nullable = false)
    private long currentLiabilities;

    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @PrePersist
    void onCreate() {
        this.createdAt = LocalDateTime.now();
    }
}
