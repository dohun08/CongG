import { useContext, useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  PLAY_OPEN_VIDEO_SRC,
  PLAY_STORY_BACKGROUND_SRC,
  PLAY_STORY_IMAGE_SOURCES,
} from "@/constants/play";
import Button from "@/components/ui/button";
import Book, { type BookContent, type BookDirection } from "@/components/book";
import { GameTransitionContext } from "@/components/ui/game-transition/context";
import { INITIAL_BALANCE_STATE } from "@/constants/play-balance";
import PlayerNameModal from "@/components/ui/player-name-modal";
import { usePlayerStore } from "@/stores/usePlayerStore";
import type { PlayStage } from "@/types/play";
import * as S from "./style";

export default function PlayPage() {
  const { transitionTo } = useContext(GameTransitionContext);
  const { playerName, setPlayerName } = usePlayerStore();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [stage, setStage] = useState<PlayStage>("video");
  const [isModalOpen, setIsModalOpen] = useState(!playerName);

  const handleNameSubmit = (name: string) => {
    setPlayerName(name);
    setIsModalOpen(false);
  };
  const [currentStoryStep, setCurrentStoryStep] = useState(0);
  const [isVideoEnding, setIsVideoEnding] = useState(false);
  const [isStoryEntering, setIsStoryEntering] = useState(false);
  const [isStoryRevealStarted, setIsStoryRevealStarted] = useState(false);
  const [isBlinkAnimating, setIsBlinkAnimating] = useState(false);
  const [flipKey, setFlipKey] = useState(0);
  const [flipDirection, setFlipDirection] = useState<BookDirection>("forward");
  const [isFlipping, setIsFlipping] = useState(false);

  const createSpreadContent = (src: string, index: number): BookContent => ({
    left: (
      <S.BookPageImage
        $src={src}
        $side="left"
        role="img"
        aria-label={`스토리 컷 ${index + 1} 왼쪽`}
      />
    ),
    right: (
      <S.BookPageImage
        $src={src}
        $side="right"
        role="img"
        aria-label={`스토리 컷 ${index + 1} 오른쪽`}
      />
    ),
  });

  const [bookContent, setBookContentState] = useState<BookContent>(() =>
    createSpreadContent(PLAY_STORY_IMAGE_SOURCES[0], 0),
  );
  const [nextBookContent, setNextBookContent] = useState<BookContent | undefined>();

  useEffect(() => {
    if (stage !== "video" || !videoRef.current || isModalOpen) {
      return;
    }

    const video = videoRef.current;
    video.muted = false;
    video.volume = 1;
    video.play().catch(() => {
      // Browsers may block autoplay with sound unless user has prior interaction.
    });
  }, [stage, isModalOpen]);

  useEffect(() => {
    if (stage !== "story") {
      return;
    }

    const initialSpread = createSpreadContent(PLAY_STORY_IMAGE_SOURCES[0], 0);
    setBookContentState(initialSpread);
    setNextBookContent(undefined);
    setCurrentStoryStep(0);

    setIsBlinkAnimating(true);
    setIsStoryEntering(true);
    setIsStoryRevealStarted(false);

    const raf = window.requestAnimationFrame(() => {
      setIsStoryRevealStarted(true);
    });

    const timer = window.setTimeout(() => {
      setIsStoryEntering(false);
    }, 4200);

    const blinkTimer = window.setTimeout(() => {
      setIsBlinkAnimating(false);
    }, 4300);

    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(timer);
      window.clearTimeout(blinkTimer);
    };
  }, [stage]);

  useEffect(() => {
    if (flipKey === 0) {
      return;
    }

    setIsFlipping(true);
    const timer = window.setTimeout(() => {
      setIsFlipping(false);
    }, 600);

    return () => {
      window.clearTimeout(timer);
    };
  }, [flipKey]);

  const maxStoryStep = PLAY_STORY_IMAGE_SOURCES.length - 1;
  const isLastStep = currentStoryStep >= maxStoryStep;

  const nextButtonText = useMemo(() => {
    if (isLastStep) {
      return "완료";
    }

    return "다음";
  }, [isLastStep]);

  const handleStartStory = () => {
    if (isVideoEnding || stage !== "video") {
      return;
    }

    setIsVideoEnding(true);
    window.setTimeout(() => {
      setStage("story");
      setIsVideoEnding(false);
    }, 220);
  };

  const handleNextStory = () => {
    if (isLastStep || isFlipping) {
      return;
    }

    const nextStep = currentStoryStep + 1;
    const nextSpread = createSpreadContent(PLAY_STORY_IMAGE_SOURCES[nextStep], nextStep);
    setNextBookContent(nextSpread);
    setFlipDirection("forward");
    setFlipKey((prev) => prev + 1);
    setCurrentStoryStep(nextStep);
  };

  const handleComplete = () => {
    transitionTo("/play/checkpoint", {
      state: {
        nextPath: "/play/policy",
        balance: INITIAL_BALANCE_STATE,
      },
    });
  };

  return (
    <>
      <S.Wrap>
        {stage === "video" ? (
        <S.VideoStage>
          <S.Video
            ref={videoRef}
            src={PLAY_OPEN_VIDEO_SRC}
            playsInline
            autoPlay
            muted={false}
            onEnded={handleStartStory}
          >
            브라우저가 비디오를 지원하지 않습니다.
          </S.Video>
          <S.VideoOverlay />
          <S.VideoWhiteEndFade $active={isVideoEnding} />
        </S.VideoStage>
      ) : (
        <S.StoryStage $backgroundSrc={PLAY_STORY_BACKGROUND_SRC}>
          <S.EyeBlinkLayer $active={isBlinkAnimating}>
            <S.EyeLidTop $active={isBlinkAnimating} />
            <S.EyeLidBottom $active={isBlinkAnimating} />
          </S.EyeBlinkLayer>
          <S.StoryWhiteReveal
            $introActive={isStoryEntering}
            $introRevealed={isStoryRevealStarted}
          />
          <S.StoryOverlay>
            <S.StoryModal>
              <S.StoryImageWrap>
                <S.BookFrame $introActive={isStoryEntering} $introRevealed={isStoryRevealStarted}>
                  <Book
                    content={bookContent}
                    nextContent={nextBookContent}
                    direction={flipDirection}
                    flipKey={flipKey}
                  />
                </S.BookFrame>

                <S.NextButtonWrap>
                  <Button
                    text={nextButtonText}
                    variant="confirm"
                    width="120px"
                    height="44px"
                    fontFamily='"AtoZFont", sans-serif'
                    onClick={isLastStep ? handleComplete : handleNextStory}
                  />
                </S.NextButtonWrap>
              </S.StoryImageWrap>
            </S.StoryModal>
          </S.StoryOverlay>
        </S.StoryStage>
      )}
      </S.Wrap>
      
      <PlayerNameModal 
        isOpen={isModalOpen} 
        onSubmit={handleNameSubmit}
      />
    </>
  );
}