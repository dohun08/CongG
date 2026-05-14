import { useMemo } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Button from "@/components/ui/button";
import {
  INITIAL_BALANCE_STATE,
  type PlayBalanceState,
} from "@/constants/play-balance";
import {
  PLAY_GAME2_INTRO_BACKGROUND_SRC,
  PLAY_GAME2_INTRO_DESCRIPTION,
  PLAY_GAME2_INTRO_DESCRIPTION_IMAGE_SRC,
  PLAY_GAME2_INTRO_SCROLL_SRC,
  PLAY_GAME2_INTRO_START_TEXT,
  PLAY_GAME2_INTRO_TITLE,
} from "@/constants/play-game2-intro";
import * as S from "./style";

export default function PlayGame2IntroPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const balance = useMemo<PlayBalanceState>(
    () => ((location.state ?? INITIAL_BALANCE_STATE) as PlayBalanceState),
    [location.state],
  );

  return (
    <S.Wrap $backgroundSrc={PLAY_GAME2_INTRO_BACKGROUND_SRC}>
      <S.ModalLayer>
        <S.ScrollWrapper>
          <S.ScrollImage src={PLAY_GAME2_INTRO_SCROLL_SRC} alt="게임 설명 스크롤" />
          <S.ScrollContent>
            <S.DescriptionImage src={PLAY_GAME2_INTRO_DESCRIPTION_IMAGE_SRC} alt="밭갈기 설명" />
            <S.Title>{PLAY_GAME2_INTRO_TITLE}</S.Title>
            <S.Description>{PLAY_GAME2_INTRO_DESCRIPTION}</S.Description>
            <Button
              text={PLAY_GAME2_INTRO_START_TEXT}
              variant="confirm"
              width="220px"
              height="44px"
              fontFamily='"AtoZFont", sans-serif'
              onClick={() => navigate("/play/game2", { state: balance })}
            />
          </S.ScrollContent>
        </S.ScrollWrapper>
      </S.ModalLayer>
    </S.Wrap>
  );
}
