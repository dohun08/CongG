import { HERO_SLIDES, OVERLAY_CARDS, SLIDE_DESCRIPTIONS } from "@/constants/onboarding";
import * as S from "./style";

interface HeroSectionContainerProps {
  currentSlide: number;
  onSlideChange: (index: number) => void;
}

export default function HeroSectionContainer({
  currentSlide,
  onSlideChange,
}: HeroSectionContainerProps) {
  return (
    <S.HeroSection>
      <S.HeroSlides aria-hidden="true">
        {HERO_SLIDES.map((slide, index) => (
          <S.HeroSlide key={slide} src={slide} alt="" $active={index === currentSlide} />
        ))}
      </S.HeroSlides>
      <S.HeroOverlay />

      <S.HeroInner>
        <S.HeroCopy key={currentSlide}>
          <S.HeroTitle>콩쥐야 왜울어?</S.HeroTitle>
          <S.HeroDescription>{SLIDE_DESCRIPTIONS[currentSlide].hero}</S.HeroDescription>
          <S.HeroActions>
            <S.StartButton type="button">시작하기</S.StartButton>
          </S.HeroActions>
          <S.SlideDots aria-label="온보딩 슬라이드 선택">
            {HERO_SLIDES.map((_, index) => (
              <S.Dot
                key={index}
                type="button"
                $active={index === currentSlide}
                onClick={() => onSlideChange(index)}
                aria-label={`${index + 1}번 슬라이드`}
              />
            ))}
          </S.SlideDots>
        </S.HeroCopy>
      </S.HeroInner>

      <S.OverlayCardArea>
        <S.OverlayCards>
          {OVERLAY_CARDS.map((card, index) => (
            <S.OverlayCard
              key={card.label}
              type="button"
              $active={currentSlide === index}
              onClick={() => onSlideChange(index)}
              aria-label={`${card.label} 슬라이드 보기`}
            >
              <S.OverlayCardImage src={card.image} alt={`${card.label} 체험 카드`} />
              <S.OverlayDim $active={currentSlide === index} />
              <S.OverlayLabel $active={currentSlide === index}>{card.label}</S.OverlayLabel>
              <S.ActiveGlow $active={currentSlide === index} />
            </S.OverlayCard>
          ))}
        </S.OverlayCards>
      </S.OverlayCardArea>
    </S.HeroSection>
  );
}