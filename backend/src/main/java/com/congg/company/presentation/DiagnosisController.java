package com.congg.company.presentation;

import com.congg.company.application.DiagnosisService;
import com.congg.company.presentation.dto.DiagnosisRequest;
import com.congg.company.presentation.dto.ZombieScoreResponse;
import com.congg.global.response.ApiResponse;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/diagnosis")
public class DiagnosisController {

    private final DiagnosisService diagnosisService;

    public DiagnosisController(DiagnosisService diagnosisService) {
        this.diagnosisService = diagnosisService;
    }

    @PostMapping("/calculate")
    public ApiResponse<ZombieScoreResponse> calculate(@Valid @RequestBody DiagnosisRequest request) {
        ZombieScoreResponse response = ZombieScoreResponse.from(
                diagnosisService.calculate(
                        request.operatingIncome(),
                        request.interestExpense(),
                        request.revenue()
                )
        );
        return ApiResponse.of(response);
    }
}
