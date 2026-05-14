package com.congg.company.presentation.dto;

import com.congg.company.domain.ZombieScoreResult;

public record ZombieScoreResponse(
        int finalScore,
        int interestCoverageScore,
        int durationScore,
        int operatingMarginScore,
        double currentIcr,
        double operatingMarginPct,
        int consecutiveYearsUnder1
) {
    public static ZombieScoreResponse from(ZombieScoreResult result) {
        return new ZombieScoreResponse(
                result.finalScore(),
                result.interestCoverageScore(),
                result.durationScore(),
                result.operatingMarginScore(),
                result.currentIcr(),
                result.operatingMarginPct(),
                result.consecutiveYearsUnder1()
        );
    }
}
