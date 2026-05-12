import { useEffect, useRef, useState, type ReactNode } from "react";
import * as S from "./style";

type BookDirection = "forward" | "backward";

type BookContent = {
  left: ReactNode;
  right: ReactNode;
};

type BookOverlayContent = {
  front: ReactNode;
  back: ReactNode;
};

type BookProps = {
  content: BookContent;
  nextContent?: BookContent;
  direction?: BookDirection;
  flipKey: number;
  className?: string;
};

const FLIP_SWAP_MS = 300;
const FLIP_TOTAL_MS = 600;

export default function Book({
  content,
  nextContent,
  direction = "forward",
  flipKey,
  className,
}: BookProps) {
  const [isFlipping, setIsFlipping] = useState(false);
  const [pageContent, setPageContent] = useState<BookContent>(content);
  const [prevContent, setPrevContent] = useState<BookContent>(content);
  const nextContentRef = useRef<BookContent | undefined>(nextContent);

  useEffect(() => {
    setPageContent(content);
    setPrevContent(content);
  }, [content]);

  useEffect(() => {
    nextContentRef.current = nextContent;
  }, [nextContent]);

  useEffect(() => {
    if (flipKey === 0 || !nextContentRef.current) {
      return;
    }

    setIsFlipping(true);
    setPrevContent(pageContent);

    const swapTimer = window.setTimeout(() => {
      if (nextContentRef.current) {
        setPageContent(nextContentRef.current);
      }
    }, FLIP_SWAP_MS);

    const endTimer = window.setTimeout(() => {
      setIsFlipping(false);
    }, FLIP_TOTAL_MS);

    return () => {
      window.clearTimeout(swapTimer);
      window.clearTimeout(endTimer);
    };
  }, [flipKey, pageContent]);

  const overlayContent: BookOverlayContent | null = isFlipping && nextContentRef.current
    ? direction === "forward"
      ? {
          front: prevContent.right,
          back: nextContentRef.current.left,
        }
      : {
          front: prevContent.left,
          back: nextContentRef.current.right,
        }
    : null;

  return (
    <S.BookShell className={className}>
      <S.BookSpread>
        <S.BookPage $side="left">{pageContent.left}</S.BookPage>
        <S.BookPage $side="right">{pageContent.right}</S.BookPage>
      </S.BookSpread>

      {isFlipping && overlayContent && (
        <S.BookFlipLayer $direction={direction}>
          <S.BookFlipPage $direction={direction}>
            <S.BookFlipFace $side="front">{overlayContent.front}</S.BookFlipFace>
            <S.BookFlipFace $side="back">{overlayContent.back}</S.BookFlipFace>
          </S.BookFlipPage>
        </S.BookFlipLayer>
      )}
    </S.BookShell>
  );
}

export type { BookContent, BookDirection };
