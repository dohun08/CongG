package com.congg.company.presentation.dto;

import com.congg.company.domain.CompanyFinancial;

public record YearlyFinancialsResponse(
        int year,
        long operatingIncome,
        long interestExpense,
        long revenue,
        long currentAssets,
        long currentLiabilities,
        double icr,
        double operatingMarginPct
) {
    public static YearlyFinancialsResponse from(CompanyFinancial cf) {
        double icr = cf.getInterestExpense() == 0
                ? Double.MAX_VALUE
                : (double) cf.getOperatingIncome() / cf.getInterestExpense();
        double marginPct = cf.getRevenue() == 0
                ? 0.0
                : (double) cf.getOperatingIncome() / cf.getRevenue() * 100.0;

        return new YearlyFinancialsResponse(
                cf.getYear(),
                cf.getOperatingIncome(),
                cf.getInterestExpense(),
                cf.getRevenue(),
                cf.getCurrentAssets(),
                cf.getCurrentLiabilities(),
                icr,
                marginPct
        );
    }
}
