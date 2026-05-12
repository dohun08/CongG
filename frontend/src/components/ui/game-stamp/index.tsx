import * as S from "./style";

interface GameStampProps {
  result: "clear" | "fail";
}

export default function GameStamp({ result }: GameStampProps) {
  const src = result === "clear" ? "/assets/clear.svg" : "/assets/fail.svg";
  return (
    <S.Overlay>
      <S.StampWrap>
        <S.MistPuff $result={result} $delay={60}  $size="165%" $left="50%" $top="52%" />
        <S.MistPuff $result={result} $delay={110} $size="110%" $left="22%" $top="54%" />
        <S.MistPuff $result={result} $delay={90}  $size="120%" $left="78%" $top="46%" />
        <S.MistPuff $result={result} $delay={150} $size="100%" $left="50%" $top="22%" />
        <S.MistPuff $result={result} $delay={130} $size="105%" $left="52%" $top="78%" />
        <S.StampRipple $result={result} $delay={0} />
        <S.StampRipple $result={result} $delay={160} />
        <S.StampRipple $result={result} $delay={310} />
        <S.StampImage src={src} alt={result === "clear" ? "클리어" : "실패"} />
      </S.StampWrap>
    </S.Overlay>
  );
}
