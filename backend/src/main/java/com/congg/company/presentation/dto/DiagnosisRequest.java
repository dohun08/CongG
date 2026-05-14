package com.congg.company.presentation.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;

public record DiagnosisRequest(
        @NotNull Long operatingIncome,
        @NotNull @Min(0) Long interestExpense,
        @NotNull Long revenue
) {}
