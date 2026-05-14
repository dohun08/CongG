package com.congg.company.application;

import com.congg.company.domain.Company;
import com.congg.company.domain.CompanyFinancial;
import com.congg.company.domain.CompanyFinancialRepository;
import com.congg.company.domain.CompanyRepository;
import com.congg.company.domain.ZombieScoreCalculator;
import com.congg.company.domain.ZombieScoreResult;
import com.congg.company.infrastructure.CompanyEnrichClient;
import com.congg.company.infrastructure.CorpCodeCache;
import com.congg.company.infrastructure.CorpCodeCache.CorpEntry;
import com.congg.company.infrastructure.DartClient;
import com.congg.global.exception.ApiException;
import com.congg.global.exception.ErrorCode;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class CompanyService {

    private static final int FETCH_YEARS = 3;

    private final CorpCodeCache corpCodeCache;
    private final DartClient dartClient;
    private final CompanyEnrichClient enrichClient;
    private final CompanyRepository companyRepository;
    private final CompanyFinancialRepository financialRepository;

    public CompanyService(
            CorpCodeCache corpCodeCache,
            DartClient dartClient,
            CompanyEnrichClient enrichClient,
            CompanyRepository companyRepository,
            CompanyFinancialRepository financialRepository
    ) {
        this.corpCodeCache       = corpCodeCache;
        this.dartClient          = dartClient;
        this.enrichClient        = enrichClient;
        this.companyRepository   = companyRepository;
        this.financialRepository = financialRepository;
    }

    /** 기업명 검색: CorpCodeCache → DB 저장 → 결과 반환 */
    @Transactional
    public List<CompanySearchResult> search(String keyword) {
        List<CorpEntry> entries = corpCodeCache.search(keyword);
        List<CompanySearchResult> results = new ArrayList<>();

        for (CorpEntry entry : entries) {
            Company company = companyRepository.findByCorpCode(entry.corpCode())
                    .orElseGet(() -> {
                        String logoUrl = enrichClient.fetchLogoUrl(entry.corpName()).orElse(null);
                        return companyRepository.save(Company.builder()
                                .corpCode(entry.corpCode())
                                .corpName(entry.corpName())
                                .stockCode(entry.stockCode())
                                .logoUrl(logoUrl)
                                .build());
                    });
            // DART corpCode.xml의 stockCode가 source of truth — DB 캐시보다 우선
            String stockCode = (entry.stockCode() != null && !entry.stockCode().isBlank())
                    ? entry.stockCode()
                    : company.getStockCode();
            results.add(new CompanySearchResult(
                    company.getCorpCode(),
                    company.getCorpName(),
                    stockCode,
                    company.getLogoUrl()
            ));
        }
        return results;
    }

    /** 기업 상세 분석: Cache-aside로 3년치 재무 데이터 수집 → 좀비 점수 계산 */
    @Transactional
    public CompanyDetailResult getDetail(String corpCode, String corpName) {
        Company company = companyRepository.findByCorpCode(corpCode)
                .orElseGet(() -> {
                    String logoUrl = enrichClient.fetchLogoUrl(corpName).orElse(null);
                    return companyRepository.save(Company.builder()
                            .corpCode(corpCode)
                            .corpName(corpName)
                            .logoUrl(logoUrl)
                            .build());
                });

        int currentYear = LocalDate.now().getYear();
        List<CompanyFinancial> financials = new ArrayList<>();

        for (int year = currentYear - FETCH_YEARS; year < currentYear; year++) {
            int targetYear = year;
            CompanyFinancial financial = financialRepository
                    .findByCorpCodeAndYear(corpCode, targetYear)
                    .orElseGet(() -> fetchAndSave(corpCode, targetYear));

            if (financial != null) {
                financials.add(financial);
            }
        }

        if (financials.isEmpty()) {
            throw new ApiException(ErrorCode.DART_NO_DATA);
        }

        company.incrementViewCount();

        ZombieScoreResult score = ZombieScoreCalculator.calculate(financials);
        return new CompanyDetailResult(company, financials, score);
    }

    /** 조회수 상위 5개 기업 반환 */
    public List<CompanySearchResult> getPopular() {
        return companyRepository.findTop5ByOrderByViewCountDesc().stream()
                .map(c -> new CompanySearchResult(c.getCorpCode(), c.getCorpName(), c.getStockCode(), c.getLogoUrl()))
                .toList();
    }

    private CompanyFinancial fetchAndSave(String corpCode, int year) {
        try {
            DartClient.DartFinancials dart = dartClient.fetchFinancials(corpCode, year);
            return financialRepository.save(CompanyFinancial.builder()
                    .corpCode(dart.corpCode())
                    .year(dart.year())
                    .operatingIncome(dart.operatingIncome())
                    .interestExpense(dart.interestExpense())
                    .revenue(dart.revenue())
                    .currentAssets(dart.currentAssets())
                    .currentLiabilities(dart.currentLiabilities())
                    .build());
        } catch (ApiException e) {
            if (e.getErrorCode() == ErrorCode.DART_NO_DATA) {
                return null; // 해당 연도 데이터 없음 — skip
            }
            throw e;
        }
    }

    // ─── 결과 레코드 ────────────────────────────────────────────────────────────

    public record CompanySearchResult(
            String corpCode,
            String corpName,
            String stockCode,
            String logoUrl
    ) {}

    public record CompanyDetailResult(
            Company company,
            List<CompanyFinancial> yearlyData,
            ZombieScoreResult score
    ) {}
}
