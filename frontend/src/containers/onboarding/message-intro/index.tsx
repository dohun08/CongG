import { HERO_MESSAGE_TEXT, INTRO_TEXT, INTRO_TITLE } from "@/constants/onboarding";
import * as S from "./style";

export default function MessageIntroContainer() {
  return (
    <>
      <S.HeroMessageSection>
        <S.HeroMessageText>{HERO_MESSAGE_TEXT}</S.HeroMessageText>
      </S.HeroMessageSection>

      <S.IntroSection>
        <S.IntroInner>
          <S.IntroCopy>
            <S.IntroTitle>{INTRO_TITLE}</S.IntroTitle>
            <S.IntroText>{INTRO_TEXT}</S.IntroText>
          </S.IntroCopy>
          <S.IntroZombie src="/assets/zombie.svg" alt="좀비 캐릭터" />
        </S.IntroInner>
      </S.IntroSection>
    </>
  );
}