package com.congg.company.infrastructure;

import com.congg.global.exception.ApiException;
import com.congg.global.exception.ErrorCode;
import com.fasterxml.jackson.annotation.JsonProperty;
import java.util.List;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;

@Component
public class DartClient {

    private static final Logger log = LoggerFactory.getLogger(DartClient.class);
    private static final String BASE_URL = "https://opendart.fss.or.kr/api";

    private final RestClient restClient;
    private final String apiKey;

    public DartClient(
            RestClient.Builder builder,
            @Value("${dart.api-key:}") String apiKey
    ) {
        this.restClient = builder.baseUrl(BASE_URL).build();
        this.apiKey = apiKey;
        log.info("DartClient initialized, apiKey length={}, prefix='{}'",
                apiKey == null ? 0 : apiKey.length(),
                apiKey != null && apiKey.length() >= 8 ? apiKey.substring(0, 8) : apiKey);
    }

    public byte[] downloadCorpCodeZip() {
        if (apiKey == null || apiKey.isBlank()) {
            log.warn("DartClient.downloadCorpCodeZip(): apiKey is blank, returning empty byte array");
            return new byte[0];
        }
        log.info("DartClient.downloadCorpCodeZip(): starting download from DART...");
        try {
            byte[] result = restClient.get()
                    .uri(uriBuilder -> uriBuilder
                            .path("/corpCode.xml")
                            .queryParam("crtfc_key", apiKey)
                            .build())
                    .retrieve()
                    .body(byte[].class);
            log.info("DartClient.downloadCorpCodeZip(): received {} bytes", result != null ? result.length : 0);
            if (result != null && result.length < 1000) {
                log.warn("DartClient.downloadCorpCodeZip(): response too small, likely an error — body: {}",
                        new String(result, java.nio.charset.StandardCharsets.UTF_8));
            }
            return result;
        } catch (Exception e) {
            log.error("DartClient.downloadCorpCodeZip(): failed — {}", e.getMessage());
            throw new ApiException(ErrorCode.DART_API_FAILURE);
        }
    }

    /**
     * 특정 기업·연도의 재무제표를 조회해서 필요한 5개 계정을 파싱한다.
     * DART status "013" = 데이터 없음.
     */
    public DartFinancials fetchFinancials(String corpCode, int year) {
        if (apiKey == null || apiKey.isBlank()) {
            throw new ApiException(ErrorCode.DART_NO_DATA);
        }
        log.info("DartClient.fetchFinancials(): corpCode={}, year={}", corpCode, year);
        try {
            // CFS(연결) 먼저, 013이면 OFS(개별)로 폴백
            DartFinancialsResponse response = fetchWithFsDiv(corpCode, year, "CFS");
            if (isNoData(response)) {
                log.info("DartClient.fetchFinancials(): CFS 없음, OFS 폴백 corpCode={} year={}", corpCode, year);
                response = fetchWithFsDiv(corpCode, year, "OFS");
            }

            if (response == null) {
                throw new ApiException(ErrorCode.DART_API_FAILURE);
            }
            log.info("DartClient.fetchFinancials(): status={}, listSize={} for corpCode={}, year={}",
                    response.status(), response.list() == null ? 0 : response.list().size(), corpCode, year);
            if (isNoData(response)) {
                throw new ApiException(ErrorCode.DART_NO_DATA);
            }

            return parseFinancials(corpCode, year, response.list());
        } catch (ApiException ex) {
            throw ex;
        } catch (Exception ex) {
            throw new ApiException(ErrorCode.DART_API_FAILURE);
        }
    }

    private DartFinancialsResponse fetchWithFsDiv(String corpCode, int year, String fsDiv) {
        return restClient.get()
                .uri(uriBuilder -> uriBuilder
                        .path("/fnlttSinglAcntAll.json")
                        .queryParam("crtfc_key", apiKey)
                        .queryParam("corp_code", corpCode)
                        .queryParam("bsns_year", String.valueOf(year))
                        .queryParam("reprt_code", "11011")
                        .queryParam("fs_div", fsDiv)
                        .build())
                .retrieve()
                .body(DartFinancialsResponse.class);
    }

    private boolean isNoData(DartFinancialsResponse response) {
        return response == null
                || "013".equals(response.status())
                || response.list() == null
                || response.list().isEmpty();
    }

    private DartFinancials parseFinancials(String corpCode, int year, List<DartAccount> accounts) {
        long revenue = 0;
        long operatingIncome = 0;
        long interestExpense = 0;
        long currentAssets = 0;
        long currentLiabilities = 0;

        log.debug("parseFinancials corpCode={} year={} — all accounts: {}", corpCode, year,
                accounts.stream().map(DartAccount::accountNm).toList());
        for (DartAccount account : accounts) {
            if (account.accountNm() == null || account.thstrmAmount() == null) continue;
            long amount = parseAmount(account.thstrmAmount());
            switch (account.accountNm().trim()) {
                case "매출액", "수익(매출액)", "영업수익", "매출" -> revenue = amount;
                case "영업이익", "영업이익(손실)", "영업손익" -> operatingIncome = amount;
                case "금융비용", "이자비용" -> interestExpense = Math.abs(amount);
                case "유동자산" -> currentAssets = amount;
                case "유동부채" -> currentLiabilities = amount;
            }
        }
        log.debug("parseFinancials corpCode={} year={}: revenue={}, operatingIncome={}, interestExpense={}",
                corpCode, year, revenue, operatingIncome, interestExpense);
        return new DartFinancials(corpCode, year, operatingIncome, interestExpense,
                revenue, currentAssets, currentLiabilities);
    }

    private long parseAmount(String raw) {
        if (raw == null || raw.isBlank() || raw.equals("-")) return 0;
        try {
            return Long.parseLong(raw.replaceAll("[^0-9\\-]", ""));
        } catch (NumberFormatException e) {
            return 0;
        }
    }

    // ─── 내부 레코드 (DART JSON → Java) ─────────────────────────────────────────

    private record DartFinancialsResponse(
            String status,
            List<DartAccount> list
    ) {}

    private record DartAccount(
            @JsonProperty("account_nm")    String accountNm,
            @JsonProperty("thstrm_amount") String thstrmAmount
    ) {}

    // ─── 외부 공개 결과 레코드 ────────────────────────────────────────────────────

    public record DartFinancials(
            String corpCode,
            int year,
            long operatingIncome,
            long interestExpense,
            long revenue,
            long currentAssets,
            long currentLiabilities
    ) {}
}
