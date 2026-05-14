package com.congg.game.presentation;

import com.congg.game.application.CommentaryService;
import com.congg.game.application.GameResultService;
import com.congg.game.presentation.dto.CommentaryRequest;
import com.congg.game.presentation.dto.CommentaryResponse;
import com.congg.game.presentation.dto.GameResultCreateRequest;
import com.congg.game.presentation.dto.GameResultCreateResponse;
import com.congg.global.response.ApiResponse;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/game")
public class GameController {

    private final GameResultService gameResultService;
    private final CommentaryService commentaryService;

    public GameController(GameResultService gameResultService, CommentaryService commentaryService) {
        this.gameResultService = gameResultService;
        this.commentaryService = commentaryService;
    }

    @PostMapping("/result")
    public ResponseEntity<ApiResponse<GameResultCreateResponse>> saveResult(
            @Valid @RequestBody GameResultCreateRequest request
    ) {
        Long gameResultId = gameResultService.saveResult(request.toCommand());
        GameResultCreateResponse response = new GameResultCreateResponse(gameResultId, "저장 완료");
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.of(response));
    }

    @PostMapping("/commentary")
    public ApiResponse<CommentaryResponse> createCommentary(@Valid @RequestBody CommentaryRequest request) {
        String commentary = commentaryService.generateCommentary(request.gameResultId());
        return ApiResponse.of(new CommentaryResponse(request.gameResultId(), commentary));
    }

}
