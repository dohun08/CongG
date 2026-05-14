package com.congg.company.presentation;

import com.congg.company.application.CompanyService;
import com.congg.company.presentation.dto.CompanyDetailResponse;
import com.congg.company.presentation.dto.CompanySearchResponse;
import com.congg.global.response.ApiResponse;
import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/company")
public class CompanyController {

    private final CompanyService companyService;

    public CompanyController(CompanyService companyService) {
        this.companyService = companyService;
    }

    @GetMapping("/popular")
    public ApiResponse<List<CompanySearchResponse>> getPopular() {
        List<CompanySearchResponse> results = companyService.getPopular().stream()
                .map(CompanySearchResponse::from)
                .toList();
        return ApiResponse.of(results);
    }

    @GetMapping("/search")
    public ApiResponse<List<CompanySearchResponse>> search(@RequestParam String q) {
        List<CompanySearchResponse> results = companyService.search(q).stream()
                .map(CompanySearchResponse::from)
                .toList();
        return ApiResponse.of(results);
    }

    @GetMapping("/{corpCode}")
    public ApiResponse<CompanyDetailResponse> getDetail(
            @PathVariable String corpCode,
            @RequestParam(required = false, defaultValue = "") String corpName
    ) {
        CompanyDetailResponse response = CompanyDetailResponse.from(
                companyService.getDetail(corpCode, corpName)
        );
        return ApiResponse.of(response);
    }
}
