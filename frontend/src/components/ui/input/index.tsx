import type { ChangeEvent } from "react";
import * as S from "./style";

interface InputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
  inputMode?: "none" | "text" | "tel" | "url" | "email" | "numeric" | "decimal" | "search";
  ariaLabel?: string;
  height?: string;
}

export default function Input({
  value,
  onChange,
  placeholder,
  type = "text",
  inputMode,
  ariaLabel,
  height,
}: InputProps) {
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    onChange(event.target.value);
  };

  return (
    <S.Frame $height={height}>
      <S.Control
        type={type}
        value={value}
        onChange={handleChange}
        placeholder={placeholder}
        inputMode={inputMode}
        aria-label={ariaLabel}
      />
    </S.Frame>
  );
}