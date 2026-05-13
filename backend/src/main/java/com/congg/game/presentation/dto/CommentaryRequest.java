package com.congg.game.presentation.dto;

import jakarta.validation.constraints.NotNull;

public record CommentaryRequest(@NotNull Long gameResultId) {
}
