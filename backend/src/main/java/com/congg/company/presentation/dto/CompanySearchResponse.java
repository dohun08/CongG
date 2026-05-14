package com.congg.company.presentation.dto;

import com.congg.company.application.CompanyService.CompanySearchResult;

public record CompanySearchResponse(
        String corpCode,
        String corpName,
        String stockCode,
        String logoUrl
) {
    public static CompanySearchResponse from(CompanySearchResult result) {
        return new CompanySearchResponse(
                result.corpCode(),
                result.corpName(),
                result.stockCode(),
                result.logoUrl()
        );
    }
}
