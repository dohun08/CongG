package com.congg.game.application;

import com.congg.game.domain.MiniGameResult;
import com.congg.game.domain.ResultType;

public record GameResultCommand(
        String sessionId,
        String playerName,
        ResultType resultType,
        double finalIcr,
        long year1PolicyId,
        long year2PolicyId,
        long year3PolicyId,
        MiniGameResult year1MiniResult,
        MiniGameResult year2MiniResult,
        MiniGameResult year3MiniResult,
        double year1Icr,
        double year2Icr,
        double year3Icr,
        int year1OperatingProfit,
        int year2OperatingProfit,
        int year3OperatingProfit,
        int year1InterestCost,
        int year2InterestCost,
        int year3InterestCost
) {
}
