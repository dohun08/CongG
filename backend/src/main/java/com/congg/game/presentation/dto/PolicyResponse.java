package com.congg.game.presentation.dto;

import com.congg.game.domain.Policy;
import com.congg.game.domain.SideEffectType;

public record PolicyResponse(
        Long id,
        String name,
        String description,
        String detailedExplanation,
        int operatingProfitChange,
        int interestCostChange,
        SideEffectType sideEffectType,
        int sideEffectValue,
        String sideEffectDescription
) {
    public static PolicyResponse from(Policy policy) {
        return new PolicyResponse(
                policy.getId(),
                policy.getName(),
                policy.getDescription(),
                policy.getDetailedExplanation(),
                policy.getOperatingProfitChange(),
                policy.getInterestCostChange(),
                policy.getSideEffectType(),
                policy.getSideEffectValue(),
                policy.sideEffectDescription()
        );
    }
}
