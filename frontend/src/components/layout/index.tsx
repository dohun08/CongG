import type { ReactNode } from "react";
import * as S from "./style";

interface DesktopLayoutProps {
  header?: ReactNode;
  children: ReactNode;
}

export default function DesktopLayout({ header, children }: DesktopLayoutProps) {
  return (
    <S.Root>
      {header ? <S.HeaderArea>{header}</S.HeaderArea> : null}
      <S.BodyArea>{children}</S.BodyArea>
    </S.Root>
  );
}
