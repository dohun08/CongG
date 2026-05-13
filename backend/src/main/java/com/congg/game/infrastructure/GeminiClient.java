package com.congg.game.infrastructure;

import com.congg.global.exception.ApiException;
import com.congg.global.exception.ErrorCode;
import java.util.List;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;

@Component
public class GeminiClient {

    private static final String BASE_URL = "https://generativelanguage.googleapis.com";

    private final RestClient restClient;
    private final String apiKey;
    private final String model;

    public GeminiClient(
            RestClient.Builder builder,
            @Value("${gemini.api-key:}") String apiKey,
            @Value("${gemini.model:gemini-1.5-flash}") String model
    ) {
        this.restClient = builder.baseUrl(BASE_URL).build();
        this.apiKey = apiKey;
        this.model = model;
    }

    public String generateContent(String prompt) {
        if (apiKey == null || apiKey.isBlank()) {
            return null;
        }

        GeminiRequest request = new GeminiRequest(
                List.of(new RequestContent(List.of(new RequestPart(prompt))))
        );

        try {
            GeminiResponse response = restClient.post()
                    .uri(uriBuilder -> uriBuilder
                            .path("/v1beta/models/{model}:generateContent")
                            .queryParam("key", apiKey)
                            .build(model))
                    .contentType(MediaType.APPLICATION_JSON)
                    .body(request)
                    .retrieve()
                    .body(GeminiResponse.class);

            if (response == null || response.candidates() == null || response.candidates().isEmpty()) {
                throw new ApiException(ErrorCode.GEMINI_API_FAILURE);
            }

            GeminiCandidate candidate = response.candidates().get(0);
            if (candidate == null || candidate.content() == null
                    || candidate.content().parts() == null || candidate.content().parts().isEmpty()) {
                throw new ApiException(ErrorCode.GEMINI_API_FAILURE);
            }

            String text = candidate.content().parts().get(0).text();
            if (text == null || text.isBlank()) {
                throw new ApiException(ErrorCode.GEMINI_API_FAILURE);
            }

            return text.trim();
        } catch (ApiException ex) {
            throw ex;
        } catch (Exception ex) {
            throw new ApiException(ErrorCode.GEMINI_API_FAILURE);
        }
    }

    private record GeminiRequest(List<RequestContent> contents) {
    }

    private record RequestContent(List<RequestPart> parts) {
    }

    private record RequestPart(String text) {
    }

    private record GeminiResponse(List<GeminiCandidate> candidates) {
    }

    private record GeminiCandidate(ResponseContent content) {
    }

    private record ResponseContent(List<ResponsePart> parts) {
    }

    private record ResponsePart(String text) {
    }
}
