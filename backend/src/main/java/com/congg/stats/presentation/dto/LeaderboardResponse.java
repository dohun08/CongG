package com.congg.stats.presentation.dto;

import java.util.List;

public record LeaderboardResponse(List<LeaderboardEntry> entries) {
    public record LeaderboardEntry(int rank, String playerName, double finalIcr) {
    }
}
