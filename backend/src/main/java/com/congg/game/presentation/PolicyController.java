package com.congg.game.presentation;

import com.congg.game.application.PolicyService;
import com.congg.game.domain.Policy;
import com.congg.game.presentation.dto.PolicyYearResponse;
import com.congg.global.response.ApiResponse;
import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/policy")
public class PolicyController {

    private final PolicyService policyService;

    public PolicyController(PolicyService policyService) {
        this.policyService = policyService;
    }

    @GetMapping("/year/{year}")
    public ApiResponse<PolicyYearResponse> getPoliciesByYear(@PathVariable int year) {
        List<Policy> policies = policyService.getPoliciesByYear(year);
        return ApiResponse.of(PolicyYearResponse.from(year, policies));
    }
}
