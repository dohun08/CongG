package com.congg.company.infrastructure;

import com.fasterxml.jackson.annotation.JsonProperty;
import java.util.Optional;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;

@Component
public class CompanyEnrichClient {

    private static final Logger log = LoggerFactory.getLogger(CompanyEnrichClient.class);
    private static final String BASE_URL = "https://company.clearbit.com/v1";

    private final RestClient restClient;
    private final String apiKey;

    public CompanyEnrichClient(
            RestClient.Builder builder,
            @Value("${company-enrich.api-key:}") String apiKey
    ) {
        this.restClient = builder.baseUrl(BASE_URL).build();
        this.apiKey = apiKey;
    }

    /**
     * 기업명으로 로고 URL을 조회한다.
     * API 키 없음·실패 시 Optional.empty() 반환 (예외 throw 금지).
     */
    public Optional<String> fetchLogoUrl(String corpName) {
        if (apiKey == null || apiKey.isBlank() || corpName == null || corpName.isBlank()) {
            return Optional.empty();
        }
        try {
            EnrichResponse response = restClient.get()
                    .uri(uriBuilder -> uriBuilder
                            .path("/domains/find")
                            .queryParam("name", corpName)
                            .build())
                    .header("Authorization", "Bearer " + apiKey)
                    .retrieve()
                    .body(EnrichResponse.class);

            if (response == null || response.logo() == null || response.logo().isBlank()) {
                return Optional.empty();
            }
            return Optional.of(response.logo());
        } catch (Exception e) {
            log.warn("CompanyEnrich logo fetch failed for '{}': {}", corpName, e.getMessage());
            return Optional.empty();
        }
    }

    private record EnrichResponse(
            String domain,
            @JsonProperty("logo") String logo
    ) {}
}
