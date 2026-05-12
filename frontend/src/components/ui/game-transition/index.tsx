import { useEffect, useState } from "react";
import Lottie from "lottie-react";
import * as S from "./style";

type Props = {
  visible: boolean;
};

export default function GameTransitionOverlay({ visible }: Props) {
  const [animationData, setAnimationData] = useState<object | null>(null);

  useEffect(() => {
    fetch("/video/congg_sad.json")
      .then((res) => res.json())
      .then(setAnimationData)
      .catch(() => {});
  }, []);

  if (!visible) return null;

  return (
    <S.Overlay>
      <S.Circle>
        <S.LottieWrap>
          {animationData && (
            <Lottie
              animationData={animationData}
              loop={true}
              style={{ width: "100%", height: "100%" }}
            />
          )}
        </S.LottieWrap>
      </S.Circle>
      <S.LoadingText>로딩 중</S.LoadingText>
    </S.Overlay>
  );
}
