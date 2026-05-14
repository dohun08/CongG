import { useState } from "react";
import Button from "@/components/ui/button";
import Input from "@/components/ui/input/index.tsx";
import {
  COMPANY_CALCURATION_BUTTON_LABEL,
  COMPANY_CALCURATION_FIELDS,
  COMPANY_CALCURATION_TITLE,
} from "@/constants/company-calcuration";
import { useDiagnosisMutation } from "@/services/company";
import { getCompanyDetailTone, getCompanyDetailToneLabel } from "@/constants/company-detail-view";
import * as S from "./style";

function parseAmount(raw: string): number {
  const cleaned = raw.replace(/[^0-9.-]/g, "");
  return cleaned === "" || cleaned === "-" ? NaN : Number(cleaned);
}

export default function CompanyCalcurationContainer() {
  const [values, setValues] = useState(() =>
    COMPANY_CALCURATION_FIELDS.map(() => "")
  );
  const [validationError, setValidationError] = useState("");

  const { mutate, data: result, isPending } = useDiagnosisMutation();

  const handleChange = (index: number, nextValue: string) => {
    setValues((currentValues) =>
      currentValues.map((value, currentIndex) => (currentIndex === index ? nextValue : value))
    );
    setValidationError("");
  };

  const handleCalcurate = () => {
    const [operatingIncome, interestExpense, revenue] = values.map(parseAmount);

    if (isNaN(operatingIncome) || isNaN(interestExpense) || isNaN(revenue)) {
      setValidationError("모든 항목에 숫자를 입력해 주세요.");
      return;
    }
    if (interestExpense < 0) {
      setValidationError("이자비용은 0 이상이어야 합니다.");
      return;
    }

    setValidationError("");
    mutate({ operatingIncome, interestExpense, revenue });
  };

  const tone = result ? getCompanyDetailTone(result.finalScore) : null;
  const toneLabel = result ? getCompanyDetailToneLabel(result.finalScore) : null;
  const icrDisplay = result
    ? result.currentIcr >= 1e15
      ? "∞"
      : result.currentIcr.toFixed(2)
    : null;

  return (
    <S.Section>
      <S.Title>{COMPANY_CALCURATION_TITLE}</S.Title>

      <S.Layout>
        <S.FormPanel>
          {COMPANY_CALCURATION_FIELDS.map((field, index) => (
            <S.FieldBlock key={field.label}>
              <S.FieldLabel>{field.label}</S.FieldLabel>
              <Input
                type="text"
                inputMode="decimal"
                value={values[index]}
                onChange={(nextValue) => handleChange(index, nextValue)}
                placeholder={field.placeholder}
                ariaLabel={field.label}
              />
            </S.FieldBlock>
          ))}

          {validationError && (
            <p style={{ color: "var(--color-danger, #c53030)", fontSize: "14px", margin: 0 }}>
              {validationError}
            </p>
          )}

          <Button
            text={COMPANY_CALCURATION_BUTTON_LABEL}
            variant="confirm"
            width="100%"
            height="52px"
            fontFamily='"AtoZFont", sans-serif'
            isLoading={isPending}
            onClick={handleCalcurate}
          />
        </S.FormPanel>

        <S.VisualPanel aria-hidden={result ? "false" : "true"}>
          {result && tone && toneLabel ? (
            <S.ScorePanel>
              <S.ScoreNumber $tone={tone}>{result.finalScore}</S.ScoreNumber>
              <S.ScoreLabel $tone={tone}>{toneLabel}</S.ScoreLabel>

              <S.ScoreBreakdown>
                <S.BreakdownRow>
                  <S.BreakdownLabel>이자보상배율</S.BreakdownLabel>
                  <S.BreakdownValue>{icrDisplay}</S.BreakdownValue>
                </S.BreakdownRow>
                <S.BreakdownRow>
                  <S.BreakdownLabel>영업이익률</S.BreakdownLabel>
                  <S.BreakdownValue>{result.operatingMarginPct.toFixed(1)}%</S.BreakdownValue>
                </S.BreakdownRow>
                <S.BreakdownRow>
                  <S.BreakdownLabel>이자보상배율 점수</S.BreakdownLabel>
                  <S.BreakdownValue>{result.interestCoverageScore}점</S.BreakdownValue>
                </S.BreakdownRow>
                <S.BreakdownRow>
                  <S.BreakdownLabel>영업이익률 점수</S.BreakdownLabel>
                  <S.BreakdownValue>{result.operatingMarginScore}점</S.BreakdownValue>
                </S.BreakdownRow>
              </S.ScoreBreakdown>
            </S.ScorePanel>
          ) : (
            <S.VisualImage src="/assets/zombie.svg" alt="" />
          )}
        </S.VisualPanel>
      </S.Layout>
    </S.Section>
  );
}
