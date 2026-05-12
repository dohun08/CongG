import { FOOTER_BRAND, FOOTER_TEXT } from "@/constants/onboarding";
import * as S from "./style";

export default function FooterSectionContainer() {
  return (
    <S.Footer>
      <S.FooterInner>
        <S.BrandArea>
          <S.FooterBrand>{FOOTER_BRAND}</S.FooterBrand>
          <S.FooterText>{FOOTER_TEXT}</S.FooterText>
        </S.BrandArea>
        <S.GithubIcon src="/icons/github.svg" alt="GitHub" />
      </S.FooterInner>
    </S.Footer>
  );
}