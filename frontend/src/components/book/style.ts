import styled from "@emotion/styled";
import { keyframes } from "@emotion/react";

type BookDirection = "forward" | "backward";

type BookSide = "left" | "right";

type FlipFaceSide = "front" | "back";

const flipForward = keyframes`
  from {
    transform: rotateY(0deg);
  }
  to {
    transform: rotateY(-180deg);
  }
`;

const flipBackward = keyframes`
  from {
    transform: rotateY(0deg);
  }
  to {
    transform: rotateY(180deg);
  }
`;

export const BookShell = styled.div`
  position: relative;
  width: 100%;
  height: 100%;
  perspective: 2000px;
`;

export const BookSpread = styled.div`
  position: relative;
  width: 100%;
  height: 100%;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  border-radius: 14px;
  overflow: hidden;
  transform-style: preserve-3d;
`;

export const BookPage = styled.div<{ $side: BookSide }>`
  position: relative;
  background: transparent;
  display: flex;
  align-items: stretch;
  justify-content: stretch;
  border-right: ${(props) => (props.$side === "left" ? "1px solid rgba(60, 40, 20, 0.12)" : "none")};
`;

export const BookFlipLayer = styled.div<{ $direction: BookDirection }>`
  position: absolute;
  top: 0;
  bottom: 0;
  left: ${(props) => (props.$direction === "forward" ? "50%" : "0")};
  width: 50%;
  pointer-events: none;
  transform-style: preserve-3d;
`;

export const BookFlipPage = styled.div<{ $direction: BookDirection }>`
  position: absolute;
  inset: 0;
  transform-style: preserve-3d;
  transform-origin: ${(props) => (props.$direction === "forward" ? "left center" : "right center")};
  animation: ${(props) => (props.$direction === "forward" ? flipForward : flipBackward)} 600ms
    cubic-bezier(0.22, 0.7, 0.2, 1) forwards;
`;

export const BookFlipFace = styled.div<{ $side: FlipFaceSide }>`
  position: absolute;
  inset: 0;
  backface-visibility: hidden;
  transform: ${(props) => (props.$side === "back" ? "rotateY(180deg)" : "none")};
`;
