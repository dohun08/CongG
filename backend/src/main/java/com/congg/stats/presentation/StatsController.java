package com.congg.stats.presentation;

import com.congg.global.response.ApiResponse;
import com.congg.stats.application.StatsService;
import com.congg.stats.presentation.dto.LeaderboardResponse;
import com.congg.stats.presentation.dto.StatsResponse;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/game")
public class StatsController {

    private final StatsService statsService;

    public StatsController(StatsService statsService) {
        this.statsService = statsService;
    }

    @GetMapping("/stats")
    public ApiResponse<StatsResponse> getStats() {
        return ApiResponse.of(statsService.getStats());
    }

    @GetMapping("/leaderboard")
    public ApiResponse<LeaderboardResponse> getLeaderboard(@RequestParam(defaultValue = "5") int limit) {
        return ApiResponse.of(statsService.getLeaderboard(limit));
    }
}
