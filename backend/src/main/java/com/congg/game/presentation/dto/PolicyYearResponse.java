package com.congg.game.presentation.dto;

import com.congg.game.domain.Policy;
import java.util.List;

public record PolicyYearResponse(int year, List<PolicyResponse> policies) {
    public static PolicyYearResponse from(int year, List<Policy> policies) {
        List<PolicyResponse> items = policies.stream()
                .map(PolicyResponse::from)
                .toList();
        return new PolicyYearResponse(year, items);
    }
}
