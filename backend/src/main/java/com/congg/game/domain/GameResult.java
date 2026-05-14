package com.congg.game.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;
import java.time.LocalDateTime;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "game_result")
@Getter
@Builder
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@AllArgsConstructor(access = AccessLevel.PRIVATE)
public class GameResult {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "session_id", nullable = false, length = 36)
    private String sessionId;

    @Column(name = "player_name", nullable = false, length = 50)
    private String playerName;

    @Enumerated(EnumType.STRING)
    @Column(name = "result_type", nullable = false, length = 10)
    private ResultType resultType;

    @Column(name = "final_icr", nullable = false)
    private double finalIcr;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "year1_policy_id", nullable = false)
    private Policy year1Policy;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "year2_policy_id", nullable = false)
    private Policy year2Policy;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "year3_policy_id", nullable = false)
    private Policy year3Policy;

    @Enumerated(EnumType.STRING)
    @Column(name = "year1_mini_result", nullable = false, length = 10)
    private MiniGameResult year1MiniResult;

    @Enumerated(EnumType.STRING)
    @Column(name = "year2_mini_result", nullable = false, length = 10)
    private MiniGameResult year2MiniResult;

    @Enumerated(EnumType.STRING)
    @Column(name = "year3_mini_result", nullable = false, length = 10)
    private MiniGameResult year3MiniResult;

    @Column(name = "year1_icr", nullable = false)
    private double year1Icr;

    @Column(name = "year2_icr", nullable = false)
    private double year2Icr;

    @Column(name = "year3_icr", nullable = false)
    private double year3Icr;

    @Column(name = "year1_operating_profit", nullable = false)
    private int year1OperatingProfit;

    @Column(name = "year2_operating_profit", nullable = false)
    private int year2OperatingProfit;

    @Column(name = "year3_operating_profit", nullable = false)
    private int year3OperatingProfit;

    @Column(name = "year1_interest_cost", nullable = false)
    private int year1InterestCost;

    @Column(name = "year2_interest_cost", nullable = false)
    private int year2InterestCost;

    @Column(name = "year3_interest_cost", nullable = false)
    private int year3InterestCost;

    @Column(name = "commentary", columnDefinition = "TEXT")
    private String commentary;

    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @PrePersist
    void onCreate() {
        this.createdAt = LocalDateTime.now();
    }

    public void updateCommentary(String commentary) {
        this.commentary = commentary;
    }
}
