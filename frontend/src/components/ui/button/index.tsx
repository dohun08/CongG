import type { MouseEvent } from "react";
import * as S from "./style";

interface ButtonProps {
  text: string;
  onClick?: (e?: MouseEvent<HTMLButtonElement>) => void;
  variant: "cancel" | "confirm" | "delete";
  width?: string;
  isLoading?: boolean;
}

export default function Button({
  text,
  onClick,
  variant,
  width,
  isLoading = false,
}: ButtonProps) {
  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    if (isLoading) return;
    onClick?.(e);
  };

  return (
    <S.Container
      type="button"
      onClick={handleClick}
      $variant={variant}
      $width={width}
      $disabled={isLoading}
      disabled={isLoading}
      style={{ cursor: isLoading ? "not-allowed" : "pointer" }}
    >
      <S.Name>{isLoading ? "로딩 중..." : text}</S.Name>
    </S.Container>
  );
}
