package com.congg.global.exception;

import org.springframework.http.HttpStatus;

public enum ErrorCode {
    INVALID_REQUEST(HttpStatus.BAD_REQUEST, "COMMON-400", "Invalid request."),
    POLICY_NOT_FOUND(HttpStatus.NOT_FOUND, "POLICY-404", "Policy not found."),
    GAME_RESULT_NOT_FOUND(HttpStatus.NOT_FOUND, "GAME-404", "Game result not found."),
    GEMINI_API_FAILURE(HttpStatus.BAD_GATEWAY, "GEMINI-502", "Gemini API call failed."),
    DART_API_FAILURE(HttpStatus.BAD_GATEWAY, "DART-502", "DART API call failed."),
    DART_NO_DATA(HttpStatus.NOT_FOUND, "DART-404", "No financial data found for this company."),
    COMPANY_NOT_FOUND(HttpStatus.NOT_FOUND, "COMPANY-404", "Company not found."),
    INTERNAL_ERROR(HttpStatus.INTERNAL_SERVER_ERROR, "COMMON-500", "Internal server error.");

    private final HttpStatus status;
    private final String code;
    private final String message;

    ErrorCode(HttpStatus status, String code, String message) {
        this.status = status;
        this.code = code;
        this.message = message;
    }

    public HttpStatus getStatus() {
        return status;
    }

    public String getCode() {
        return code;
    }

    public String getMessage() {
        return message;
    }
}
