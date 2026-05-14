package com.congg.game.presentation.dto;

import com.congg.game.domain.GameResult;
import java.util.List;

public record LeaderboardResponse(List<LeaderboardEntry> entries) {

    public record LeaderboardEntry(int rank, String playerName, double finalIcr) {}

    public static LeaderboardResponse from(List<GameResult> results) {
        List<LeaderboardEntry> entries = new java.util.ArrayList<>();
        for (int i = 0; i < results.size(); i++) {
            GameResult r = results.get(i);
            entries.add(new LeaderboardEntry(i + 1, r.getPlayerName(), r.getFinalIcr()));
        }
        return new LeaderboardResponse(entries);
    }
}
