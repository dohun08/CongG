package com.congg.company.domain;

public record ZombieScoreResult(
        int finalScore,
        int interestCoverageScore,
        int durationScore,
        int operatingMarginScore,
        double currentIcr,
        double operatingMarginPct,
        int consecutiveYearsUnder1
) {}
