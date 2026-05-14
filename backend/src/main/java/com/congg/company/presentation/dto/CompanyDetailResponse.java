package com.congg.company.presentation.dto;

import com.congg.company.application.CompanyService.CompanyDetailResult;
import com.congg.company.domain.ZombieScoreResult;
import java.util.List;

public record CompanyDetailResponse(
        String corpCode,
        String corpName,
        String logoUrl,
        int finalScore,
        int interestCoverageScore,
        int durationScore,
        int operatingMarginScore,
        double currentIcr,
        double operatingMarginPct,
        int consecutiveYearsUnder1,
        List<YearlyFinancialsResponse> yearlyData
) {
    public static CompanyDetailResponse from(CompanyDetailResult result) {
        ZombieScoreResult score = result.score();
        List<YearlyFinancialsResponse> yearly = result.yearlyData().stream()
                .map(YearlyFinancialsResponse::from)
                .toList();

        return new CompanyDetailResponse(
                result.company().getCorpCode(),
                result.company().getCorpName(),
                result.company().getLogoUrl(),
                score.finalScore(),
                score.interestCoverageScore(),
                score.durationScore(),
                score.operatingMarginScore(),
                score.currentIcr(),
                score.operatingMarginPct(),
                score.consecutiveYearsUnder1(),
                yearly
        );
    }
}
