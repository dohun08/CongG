package com.congg.global.response;

import java.util.List;

public record ApiErrorResponse(boolean success, String code, String message, List<FieldError> errors) {
    public static ApiErrorResponse of(String code, String message) {
        return new ApiErrorResponse(false, code, message, List.of());
    }

    public static ApiErrorResponse of(String code, String message, List<FieldError> errors) {
        return new ApiErrorResponse(false, code, message, errors);
    }

    public record FieldError(String field, String reason) {
    }
}
