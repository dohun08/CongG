package com.congg.company.domain;

import java.util.Comparator;
import java.util.List;

public class ZombieScoreCalculator {

    private ZombieScoreCalculator() {}

    /**
     * 연도별 재무 데이터 리스트를 받아 좀비 점수를 계산한다.
     * 리스트는 연도 순서 무관 (내부에서 오름차순 정렬).
     * 빈 리스트가 들어오면 모든 점수 0 반환.
     */
    public static ZombieScoreResult calculate(List<CompanyFinancial> years) {
        if (years == null || years.isEmpty()) {
            return new ZombieScoreResult(0, 0, 0, 0, 0.0, 0.0, 0);
        }

        List<CompanyFinancial> sorted = years.stream()
                .sorted(Comparator.comparingInt(CompanyFinancial::getYear))
                .toList();

        CompanyFinancial latest = sorted.get(sorted.size() - 1);

        double icr = computeIcr(latest.getOperatingIncome(), latest.getInterestExpense());
        double marginPct = computeMarginPct(latest.getOperatingIncome(), latest.getRevenue());
        int consecutive = countConsecutiveUnder1(sorted);

        int icrScore      = interestCoverageScore(icr);
        int durationScore = durationScore(consecutive);
        int marginScore   = operatingMarginScore(marginPct);

        int finalScore = (int) Math.round(
                icrScore      * 0.5
                + durationScore * 0.3
                + marginScore   * 0.2
        );

        return new ZombieScoreResult(
                finalScore, icrScore, durationScore, marginScore,
                icr, marginPct, consecutive
        );
    }

    // ─── 개별 점수 계산 ───────────────────────────────────────────────────────────

    private static int interestCoverageScore(double icr) {
        if (icr == Double.MAX_VALUE) return 0; // 이자비용=0, 무차입
        if (icr >= 5)  return 0;
        if (icr >= 3)  return 20;
        if (icr >= 1)  return 60;
        if (icr >= 0)  return 90;
        return 100; // 음수 ICR
    }

    private static int durationScore(int consecutive) {
        if (consecutive == 0) return 0;
        if (consecutive == 1) return 30;
        if (consecutive == 2) return 60;
        return 100; // 3년 이상
    }

    private static int operatingMarginScore(double marginPct) {
        if (marginPct >= 10) return 0;
        if (marginPct >= 5)  return 20;
        if (marginPct >= 0)  return 60;
        return 100; // 음수 마진
    }

    // ─── 보조 계산 ────────────────────────────────────────────────────────────────

    private static double computeIcr(long operatingIncome, long interestExpense) {
        if (interestExpense == 0) return Double.MAX_VALUE;
        return (double) operatingIncome / interestExpense;
    }

    private static double computeMarginPct(long operatingIncome, long revenue) {
        if (revenue == 0) return 0.0;
        return (double) operatingIncome / revenue * 100.0;
    }

    /** 최근 연도부터 거꾸로 ICR < 1인 연속 년수를 센다. */
    private static int countConsecutiveUnder1(List<CompanyFinancial> sortedAsc) {
        int count = 0;
        for (int i = sortedAsc.size() - 1; i >= 0; i--) {
            CompanyFinancial cf = sortedAsc.get(i);
            double icr = computeIcr(cf.getOperatingIncome(), cf.getInterestExpense());
            if (icr < 1.0) {
                count++;
            } else {
                break;
            }
        }
        return count;
    }
}
