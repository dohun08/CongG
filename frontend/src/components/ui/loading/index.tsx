import { useEffect, useState } from "react";
import Lottie from "lottie-react";
import * as S from "./style";

interface LoadingProps {
  open: boolean;
  text?: string;
}

export default function Loading({ open, text = "로딩 중..." }: LoadingProps) {
  const [animationData, setAnimationData] = useState<unknown>(null);

  useEffect(() => {
    let isMounted = true;

    const loadAnimation = async () => {
      try {
        const response = await fetch("/video/zombieLoading.json");
        const json = await response.json();
        if (isMounted) {
          setAnimationData(json);
        }
      } catch {
        if (isMounted) {
          setAnimationData(null);
        }
      }
    };

    if (open && !animationData) {
      void loadAnimation();
    }

    return () => {
      isMounted = false;
    };
  }, [open, animationData]);

  if (!open) {
    return null;
  }

  return (
    <S.Backdrop role="status" aria-live="polite" aria-label={text}>
      <S.Panel>
        <S.AnimationBox>
          {animationData ? (
            <Lottie animationData={animationData} loop autoplay />
          ) : null}
        </S.AnimationBox>
        <S.Text>{text}</S.Text>
      </S.Panel>
    </S.Backdrop>
  );
}
