package com.congg.company.application;

import com.congg.company.domain.CompanyFinancial;
import com.congg.company.domain.ZombieScoreCalculator;
import com.congg.company.domain.ZombieScoreResult;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class DiagnosisService {

    /**
     * 수동 입력 계산: DB/DART 연동 없이 단일 연도 데이터로 점수 계산.
     * 지속년도 점수는 항상 0 (단일 연도이므로 이력 없음).
     */
    public ZombieScoreResult calculate(long operatingIncome, long interestExpense, long revenue) {
        CompanyFinancial single = CompanyFinancial.builder()
                .corpCode("manual")
                .year(0)
                .operatingIncome(operatingIncome)
                .interestExpense(interestExpense)
                .revenue(revenue)
                .currentAssets(0)
                .currentLiabilities(0)
                .build();

        return ZombieScoreCalculator.calculate(List.of(single));
    }
}
