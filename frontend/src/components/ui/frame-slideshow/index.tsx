import { useState, useEffect } from "react";
import * as S from "./style";

interface FrameSlideshowProps {
  frames: string[];
  autoPlay?: boolean;
  interval?: number;
}

export default function FrameSlideshow({ frames, autoPlay = true, interval = 500 }: FrameSlideshowProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(autoPlay);

  useEffect(() => {
    if (!isPlaying || frames.length === 0) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % frames.length);
    }, interval);

    return () => clearInterval(timer);
  }, [isPlaying, frames.length, interval]);

  if (frames.length === 0) {
    return <S.EmptyState>녹화된 프레임이 없습니다</S.EmptyState>;
  }

  return (
    <S.Container>
      <S.FrameImage src={frames[currentIndex]} alt={`Frame ${currentIndex + 1}`} />
      <S.Controls>
        <S.PlayButton onClick={() => setIsPlaying(!isPlaying)}>
          {isPlaying ? "⏸" : "▶"}
        </S.PlayButton>
        <S.FrameInfo>
          {currentIndex + 1} / {frames.length}
        </S.FrameInfo>
      </S.Controls>
    </S.Container>
  );
}
