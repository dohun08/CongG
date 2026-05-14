package com.congg.game.presentation.dto;

import com.congg.game.application.GameResultCommand;
import com.congg.game.domain.MiniGameResult;
import com.congg.game.domain.ResultType;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record GameResultCreateRequest(
        @NotBlank String sessionId,
        @NotBlank String playerName,
        @NotNull ResultType resultType,
        @NotNull Double finalIcr,
        @NotNull Long year1PolicyId,
        @NotNull Long year2PolicyId,
        @NotNull Long year3PolicyId,
        @NotNull MiniGameResult year1MiniResult,
        @NotNull MiniGameResult year2MiniResult,
        @NotNull MiniGameResult year3MiniResult,
        @NotNull Double year1Icr,
        @NotNull Double year2Icr,
        @NotNull Double year3Icr,
        @NotNull Integer year1OperatingProfit,
        @NotNull Integer year2OperatingProfit,
        @NotNull Integer year3OperatingProfit,
        @NotNull Integer year1InterestCost,
        @NotNull Integer year2InterestCost,
        @NotNull Integer year3InterestCost
) {
    public GameResultCommand toCommand() {
        return new GameResultCommand(
                sessionId,
                playerName,
                resultType,
                finalIcr,
                year1PolicyId,
                year2PolicyId,
                year3PolicyId,
                year1MiniResult,
                year2MiniResult,
                year3MiniResult,
                year1Icr,
                year2Icr,
                year3Icr,
                year1OperatingProfit,
                year2OperatingProfit,
                year3OperatingProfit,
                year1InterestCost,
                year2InterestCost,
                year3InterestCost
        );
    }
}
