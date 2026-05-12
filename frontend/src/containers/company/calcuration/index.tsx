import { useState } from "react";
import Button from "@/components/ui/button";
import Input from "@/components/ui/input/index.tsx";
import {
  COMPANY_CALCURATION_BUTTON_LABEL,
  COMPANY_CALCURATION_FIELDS,
  COMPANY_CALCURATION_TITLE,
} from "@/constants/company-calcuration";
import * as S from "./style";

export default function CompanyCalcurationContainer() {
  const [values, setValues] = useState(() =>
    COMPANY_CALCURATION_FIELDS.map(() => "")
  );

  const handleChange = (index: number, nextValue: string) => {
    setValues((currentValues) =>
      currentValues.map((value, currentIndex) => (currentIndex === index ? nextValue : value))
    );
  };

  const handleCalcurate = () => {
    window.alert("계산 기능은 다음 단계에서 연결됩니다.");
  };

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

          <Button
            text={COMPANY_CALCURATION_BUTTON_LABEL}
            variant="confirm"
            width="100%"
            height="52px"
            fontFamily='"AtoZFont", sans-serif'
            onClick={handleCalcurate}
          />
        </S.FormPanel>

        <S.VisualPanel aria-hidden="true">
          <S.VisualImage src="/assets/zombie.svg" alt="" />
        </S.VisualPanel>
      </S.Layout>
    </S.Section>
  );
}
