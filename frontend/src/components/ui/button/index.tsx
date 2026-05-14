import type { MouseEvent } from "react";
import * as S from "./style";

interface ButtonProps {
  text: string;
  onClick?: (e?: MouseEvent<HTMLButtonElement>) => void;
  variant: "cancel" | "confirm" | "delete";
  width?: string;
  height?: string;
  fontFamily?: string;
  isLoading?: boolean;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

export default function Button({
  text,
  onClick,
  variant,
  width,
  height,
  fontFamily,
  isLoading = false,
  type = "button",
  disabled = false,
}: ButtonProps) {
  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    if (isLoading || disabled) return;
    onClick?.(e);
  };

  const isDisabled = isLoading || disabled;

  return (
    <S.Container
      type={type}
      onClick={handleClick}
      $variant={variant}
      $width={width}
      $height={height}
      $disabled={isDisabled}
      disabled={isDisabled}
      style={{ cursor: isDisabled ? "not-allowed" : "pointer", fontFamily }}
    >
      <S.Name>{isLoading ? "로딩 중..." : text}</S.Name>
    </S.Container>
  );
}
