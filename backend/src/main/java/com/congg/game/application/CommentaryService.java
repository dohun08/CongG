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
        builder.append("플레이어 이름: ").append(gameResult.getPlayerName()).append("\n\n");
        builder.append("플레이어는 다음과 같은 선택을 했습니다:\n\n");

        appendYearSection(builder, 1, gameResult.getYear1Policy(), gameResult.getYear1MiniResult(), gameResult.getYear1Icr());
        appendYearSection(builder, 2, gameResult.getYear2Policy(), gameResult.getYear2MiniResult(), gameResult.getYear2Icr());
        appendYearSection(builder, 3, gameResult.getYear3Policy(), gameResult.getYear3MiniResult(), gameResult.getYear3Icr());

        builder.append("최종 결과: 이자보상배율 ")
                .append(gameResult.getFinalIcr())
                .append(" (")
                .append(resultTypeDescription(gameResult))
                .append(")\n");
        builder.append("연도별 이자보상배율: 1년차 ")
                .append(gameResult.getYear1Icr())
                .append(" -> 2년차 ")
                .append(gameResult.getYear2Icr())
                .append(" -> 3년차 ")
                .append(gameResult.getYear3Icr())
                .append("\n\n");

        builder.append("[게임의 의미]\n");
        builder.append("1년차 밑빠진 독 게임: 아무리 금융지원을 해도 구조적 문제가 해결되지 않으면 새어나간다는 의미입니다.\n");
        builder.append("2년차 밭갈기 게임: 잘못된 정책 선택은 자원만 낭비하고 성과가 없다는 의미입니다.\n");
        builder.append("3년차 벼털기 게임: 구조개혁은 타이밍이 중요하다. 적절한 시점을 놓치면 알맹이를 잃는다는 의미입니다.\n\n");

        builder.append("위 선택들을 바탕으로 해설을 작성해주세요.\n\n");
        builder.append("[작성 규칙]\n");
        builder.append("- 플레이어 이름(").append(gameResult.getPlayerName()).append(")을 자연스럽게 포함하여 작성하세요.\n");
        builder.append("- 금융을 전혀 모르는 사람도 이해할 수 있도록 쉬운 일상 언어로 작성하세요.\n");
        builder.append("- 이자보상배율은 '회사가 번 돈으로 빚의 이자를 얼마나 갚을 수 있는지'로 설명하세요.\n");
        builder.append("- 좀비기업 개념을 처음 듣는 사람도 이해하도록 풀어서 설명하세요.\n");
        builder.append("- 각 연도의 정책 선택과 체험 결과가 어떤 연결고리를 만들었는지 이야기처럼 설명하세요.\n");
        builder.append("- 각 연도별로 해당 게임의 의미(밑빠진 독, 밭갈기, 벼털기)를 자연스럽게 녹여서 설명하세요.\n");
        builder.append("- 내부 시스템 용어(예: HIGH, LOW, SUCCESS 등)는 절대 언급하지 마세요.\n");
        builder.append("- 전체 길이는 600자 내외로 간결하게 작성하세요.");

        return builder.toString();
    }

    private void appendYearSection(
            StringBuilder builder,
            int year,
            Policy policy,
            MiniGameResult miniResult,
            double icr
    ) {
        builder.append("[").append(year).append("년차] 이자보상배율 ").append(icr).append("\n");
        builder.append("선택한 정책: ").append(policy.getName()).append(" - ").append(policy.getMeaning()).append("\n");
        builder.append("체험 결과: ").append(miniResultDescription(year, miniResult)).append("\n\n");
    }

    private String miniResultDescription(int year, MiniGameResult result) {
        return switch (year) {
            case 1 -> switch (result) {
                case SUCCESS -> "외부 지원이 계속 이어졌지만, 그래도 회사의 근본 문제는 해결되지 않았다는 것을 경험했습니다.";
                case HIGH -> "지원이 너무 많이 몰려 오히려 회사가 지원에 의존하는 구조가 굳어졌습니다.";
                case LOW -> "지원이 부족해 당장 자금이 바닥나는 위기를 겪었습니다.";
            };
            case 2 -> switch (result) {
                case SUCCESS -> "자원을 효율적으로 배분해 정책 효과를 제대로 끌어냈습니다.";
                case HIGH -> "엉뚱한 곳에 돈과 노력을 너무 많이 쏟아부어 정작 필요한 곳에 쓸 자원이 남지 않았습니다.";
                case LOW -> "투입한 자원이 너무 적어 정책 효과가 거의 나타나지 않았습니다.";
            };
            case 3 -> switch (result) {
                case SUCCESS -> "딱 맞는 시점에 구조를 바꿔 변화의 효과를 최대로 끌어올렸습니다.";
                case HIGH -> "너무 서둘러 개혁을 밀어붙이는 바람에 아직 준비가 안 된 상태에서 충격만 커졌습니다.";
                case LOW -> "손을 써야 할 타이밍을 이미 놓쳐버려, 아무리 노력해도 효과가 나타나기 어려운 상태였습니다.";
            };
            default -> "";
        };
    }

    private String resultTypeDescription(GameResult gameResult) {
        return switch (gameResult.getResultType()) {
            case WIN -> "성공 - 이자를 충분히 갚을 수 있는 건강한 회사가 되었습니다";
            case DRAW -> "현상유지 - 이자는 간신히 갚지만 여전히 위태로운 상태입니다";
            case LOSE -> "실패 - 번 돈으로 이자도 못 갚는 좀비기업이 되었습니다";
        };
    }

    private String buildFallbackCommentary(GameResult gameResult) {
        return "해설 생성에 필요한 Gemini API 키가 설정되지 않았습니다.\n"
                + "선택한 정책과 미니게임 결과를 바탕으로 해설을 생성할 수 있도록 설정을 확인해주세요.";
    }
}
