package com.congg.game.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;
import java.time.LocalDateTime;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "policy")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class Policy {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "year", nullable = false)
    private int year;

    @Column(name = "name", nullable = false, length = 50)
    private String name;

    @Column(name = "description", nullable = false, columnDefinition = "TEXT")
    private String description;

    @Column(name = "meaning", nullable = false, columnDefinition = "TEXT")
    private String meaning;

    @Column(name = "detailed_explanation", columnDefinition = "TEXT")
    private String detailedExplanation;

    @Column(name = "operating_profit_change", nullable = false)
    private int operatingProfitChange;

    @Column(name = "interest_cost_change", nullable = false)
    private int interestCostChange;

    @Enumerated(EnumType.STRING)
    @Column(name = "side_effect_type", nullable = false, length = 20)
    private SideEffectType sideEffectType;

    @Column(name = "side_effect_value", nullable = false)
    private int sideEffectValue;

    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @PrePersist
    void onCreate() {
        this.createdAt = LocalDateTime.now();
    }

    public String sideEffectDescription() {
        if (sideEffectType == SideEffectType.NONE) {
            return "부작용 없음";
        }
        String target = sideEffectType == SideEffectType.INTEREST_COST ? "이자비용" : "영업이익";
        int absValue = Math.abs(sideEffectValue);
        String sign = sideEffectValue >= 0 ? "+" : "-";
        String verb = sideEffectValue >= 0 ? "증가" : "감소";
        return String.format("내년 %s %s%d %s", target, sign, absValue, verb);
    }
}
