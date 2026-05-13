package com.congg.stats.presentation.dto;

import java.util.List;

public record StatsResponse(
        long totalPlayCount,
        double winRate,
        double drawRate,
        double loseRate,
        double averageFinalIcr,
        MostSelectedPolicy mostSelectedPolicy,
        PolicySelectionRate policySelectionRate
) {
    public record MostSelectedPolicy(String year1, String year2, String year3) {
    }

    public record PolicySelectionRate(List<PolicyRate> year1, List<PolicyRate> year2, List<PolicyRate> year3) {
    }

    public record PolicyRate(String policyName, double rate) {
    }
}
