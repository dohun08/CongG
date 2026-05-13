package com.congg.game.application;

import com.congg.game.domain.GameResult;
import com.congg.game.domain.MiniGameResult;
import com.congg.game.domain.Policy;
import com.congg.game.infrastructure.GeminiClient;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class CommentaryService {

    private static final String YEAR1_MINI_MEANING = "밑빠진 독 게임은 아무리 지원해도 새어나가는 지속적 금융지원의 한계를 체험하는 게임입니다";
    private static final String YEAR2_MINI_MEANING = "밭갈기 게임은 잘못된 정책 선택이 자원 낭비로 이어지는 것을 체험하는 게임입니다";
    private static final String YEAR3_MINI_MEANING = "벼털기 게임은 구조개혁의 타이밍이 중요하다는 것을 체험하는 게임입니다";

    private final GameResultService gameResultService;
    private final GeminiClient geminiClient;

    public CommentaryService(GameResultService gameResultService, GeminiClient geminiClient) {
        this.gameResultService = gameResultService;
        this.geminiClient = geminiClient;
    }

    public String generateCommentary(Long gameResultId) {
        GameResult gameResult = gameResultService.getGameResult(gameResultId);
        if (gameResult.getCommentary() != null && !gameResult.getCommentary().isBlank()) {
            return gameResult.getCommentary();
        }

        String prompt = buildPrompt(gameResult);
        String generated = geminiClient.generateContent(prompt);
        if (generated == null || generated.isBlank()) {
            generated = buildFallbackCommentary(gameResult);
        }

        gameResult.updateCommentary(generated);
        return generated;
    }

    private String buildPrompt(GameResult gameResult) {
        StringBuilder builder = new StringBuilder();
        builder.append("플레이어는 다음과 같은 선택을 했습니다:\n\n");

        appendYearSection(builder, 1, gameResult.getYear1Policy(), gameResult.getYear1MiniResult(), YEAR1_MINI_MEANING);
        appendYearSection(builder, 2, gameResult.getYear2Policy(), gameResult.getYear2MiniResult(), YEAR2_MINI_MEANING);
        appendYearSection(builder, 3, gameResult.getYear3Policy(), gameResult.getYear3MiniResult(), YEAR3_MINI_MEANING);

        builder.append("최종 결과: 이자보상배율 ")
                .append(gameResult.getFinalIcr())
                .append(" (")
                .append(gameResult.getResultType())
                .append(")\n");
        builder.append("연도별 이자보상배율: 1년차 ")
                .append(gameResult.getYear1Icr())
                .append(" -> 2년차 ")
                .append(gameResult.getYear2Icr())
                .append(" -> 3년차 ")
                .append(gameResult.getYear3Icr())
                .append("\n\n");

        builder.append("이 선택들의 의미를 연결해서 좀비기업 개념과 함께 쉽고 흥미롭게 해설해주세요.\n");
        builder.append("대학생도 이해할 수 있도록 쉬운 말로 작성해주세요.");

        return builder.toString();
    }

    private void appendYearSection(
            StringBuilder builder,
            int year,
            Policy policy,
            MiniGameResult miniResult,
            String miniMeaning
    ) {
        builder.append("[").append(year).append("년차]\n");
        builder.append("정책: ").append(policy.getName()).append(" - ").append(policy.getMeaning()).append("\n");
        builder.append("미니게임: ").append(formatMiniResult(miniResult)).append(" - ").append(miniMeaning).append("\n\n");
    }

    private String formatMiniResult(MiniGameResult result) {
        return switch (result) {
            case SUCCESS -> "SUCCESS";
            case HIGH -> "HIGH";
            case LOW -> "LOW";
        };
    }

    private String buildFallbackCommentary(GameResult gameResult) {
        return "해설 생성에 필요한 Gemini API 키가 설정되지 않았습니다.\n"
                + "선택한 정책과 미니게임 결과를 바탕으로 해설을 생성할 수 있도록 설정을 확인해주세요.";
    }
}
