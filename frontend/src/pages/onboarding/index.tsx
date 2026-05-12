import { useEffect, useState } from "react";
import * as S from "./style.ts";
import { HERO_SLIDES } from "@/constants/onboarding";
import {
  BoardSectionContainer,
  FooterSectionContainer,
  HeroSectionContainer,
  MessageIntroContainer,
} from "@/containers/onboarding";

export default function OnboardingPage() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 3600);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <S.Wrap>
      <HeroSectionContainer currentSlide={currentSlide} onSlideChange={setCurrentSlide} />
      <MessageIntroContainer />
      <BoardSectionContainer />
      <FooterSectionContainer />
    </S.Wrap>
  );
}
