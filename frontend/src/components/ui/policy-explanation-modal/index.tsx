import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import type { PolicyResponse } from "@/types/api";
import * as S from "./style";

interface PolicyExplanationModalProps {
  isOpen: boolean;
  onClose: () => void;
  policies: PolicyResponse[];
  year: 1 | 2 | 3;
}

const ANIMAL_ASSETS = {
  1: "/assets/toad.svg",
  2: "/assets/cow.svg",
  3: "/assets/bird.svg",
} as const;

const ANIMAL_NAMES = {
  1: "두꺼비",
  2: "소",
  3: "참새",
} as const;

function delay(ms: number) {
  return new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });
}

function charIntervalMs(charCount: number) {
  if (charCount > 220) return 11;
  if (charCount > 120) return 14;
  if (charCount > 40) return 18;
  return 22;
}

export default function PolicyExplanationModal({
  isOpen,
  onClose,
  policies,
  year,
}: PolicyExplanationModalProps) {
  const policy = isOpen && policies.length > 0 ? policies[0] : undefined;
  const animalName = ANIMAL_NAMES[year];

  const [typedTitle, setTypedTitle] = useState("");
  const [typedName, setTypedName] = useState("");
  const [typedDetail, setTypedDetail] = useState("");
  const [typingPhase, setTypingPhase] = useState<"idle" | "title" | "name" | "detail" | "done">(
    "idle",
  );

  const onKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    },
    [onClose],
  );

  useEffect(() => {
    if (!isOpen) return;
    document.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, onKeyDown]);

  useEffect(() => {
    if (!isOpen || !policy) {
      setTypedTitle("");
      setTypedName("");
      setTypedDetail("");
      setTypingPhase("idle");
      return;
    }

    let cancelled = false;

    const fullTitle = `- ${animalName} -`;
    const titleChars = Array.from(fullTitle);
    const nameChars = Array.from(policy.name ?? "");
    const detailChars = Array.from(policy.detailedExplanation ?? "");

    const run = async () => {
      setTypedTitle("");
      setTypedName("");
      setTypedDetail("");
      setTypingPhase("idle");

      await delay(400);
      if (cancelled) return;

      setTypingPhase("title");
      const titleStep = charIntervalMs(titleChars.length);
      for (let i = 1; i <= titleChars.length; i++) {
        if (cancelled) return;
        setTypedTitle(titleChars.slice(0, i).join(""));
        await delay(titleStep);
        if (cancelled) return;
      }

      setTypingPhase("name");
      await delay(100);
      if (cancelled) return;

      const nameStep = charIntervalMs(nameChars.length);
      for (let i = 1; i <= nameChars.length; i++) {
        if (cancelled) return;
        setTypedName(nameChars.slice(0, i).join(""));
        await delay(nameStep);
        if (cancelled) return;
      }

      setTypingPhase("detail");
      await delay(160);
      if (cancelled) return;

      const detailStep = charIntervalMs(detailChars.length);
      for (let i = 1; i <= detailChars.length; i++) {
        if (cancelled) return;
        setTypedDetail(detailChars.slice(0, i).join(""));
        await delay(detailStep);
        if (cancelled) return;
      }

      if (!cancelled) {
        setTypingPhase("done");
      }
    };

    void run();

    return () => {
      cancelled = true;
    };
  }, [isOpen, policy?.id, policy?.name, policy?.detailedExplanation, animalName]);

  if (!isOpen || policies.length === 0 || !policy) return null;

  const animalSrc = ANIMAL_ASSETS[year];
  const fullTitle = `- ${animalName} -`;
  const srSummary = `${fullTitle} ${policy.name ?? ""} ${policy.detailedExplanation ?? ""}`;

  return createPortal(
    <S.Root
      role="dialog"
      aria-modal="true"
      aria-label="정책 설명"
      aria-describedby="policy-explanation-summary"
      aria-busy={typingPhase !== "done"}
    >
      <S.ScreenReaderSummary id="policy-explanation-summary">{srSummary}</S.ScreenReaderSummary>
      <S.DismissZone type="button" onClick={onClose} aria-label="설명 닫기" />
      <S.Panel>
        <S.GradientBg aria-hidden="true" />
        <S.Row>
          <S.TextBlock>
            <S.TypingVisual aria-hidden="true">
              <S.AnimalTitle>
                {typedTitle}
                {typingPhase === "title" ? <S.TypeCursor /> : null}
              </S.AnimalTitle>
              <S.PolicyName>
                {typedName}
                {typingPhase === "name" ? <S.TypeCursor /> : null}
              </S.PolicyName>
              <S.PolicyDetail>
                {typedDetail}
                {typingPhase === "detail" ? <S.TypeCursor /> : null}
              </S.PolicyDetail>
            </S.TypingVisual>
          </S.TextBlock>
          <S.AnimalWrap>
            <S.AnimalImage src={animalSrc} alt="" aria-hidden="true" />
          </S.AnimalWrap>
        </S.Row>
      </S.Panel>
    </S.Root>,
    document.body,
  );
}
