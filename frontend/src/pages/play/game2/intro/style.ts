import styled from "@emotion/styled";
import { mq } from "@/styles/media";

const INTRO_SCROLL_WIDTH = 400;

export const Wrap = styled.section<{ $backgroundSrc: string }>`
  width: 100%;
  min-height: 100vh;
  position: relative;
  overflow: hidden;
  background-image: url(${(props) => props.$backgroundSrc});
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  padding: 36px 32px;
`;

export const TopStatusArea = styled.div`
  position: relative;
  z-index: 1;
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 18px;

  ${mq.desktop} {
    gap: 14px;
  }

  ${mq.mobile} {
    flex-direction: column;
    align-items: stretch;
  }
`;

export const StatusColumn = styled.div<{ $align?: "start" | "end" }>`
  display: flex;
  flex-direction: column;
  align-items: ${(props) => (props.$align === "end" ? "flex-end" : "flex-start")};
  gap: 8px;
  width: min(430px, 100%);

  ${mq.mobile} {
    width: 100%;
    align-items: flex-start;
  }
`;

export const LabelBadge = styled.div`
  padding: 10px 16px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.55);
  color: #111;
  font-family: "AtoZFont", sans-serif;
  font-size: 16px;
  font-weight: 600;
  line-height: 1.2;
`;

export const StatusPanel = styled.div`
  width: 100%;
  padding: 14px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.55);
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
`;

export const StatCard = styled.div`
  min-height: 62px;
  padding: 12px 14px;
  border-radius: 8px;
  background: #fff;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
`;

export const StatLabelArea = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const StatIcon = styled.img`
  width: 22px;
  height: 22px;
  object-fit: contain;
`;

export const StatLabel = styled.p`
  margin: 0;
  color: #111;
  font-family: "AtoZFont", sans-serif;
  font-size: 17px;
  font-weight: 600;
  line-height: 1;
`;

export const StatValue = styled.p`
  margin: 0;
  color: #111;
  font-family: "AtoZFont", sans-serif;
  font-size: 17px;
  font-weight: 600;
  line-height: 1;
`;

export const ModalLayer = styled.div`
  position: absolute;
  inset: 0;
  z-index: 2;
  background: rgba(0, 0, 0, 0.5);
  display: grid;
  place-items: center;
  padding: 24px;
`;

export const ScrollWrapper = styled.div`
  position: relative;
  width: ${INTRO_SCROLL_WIDTH}px;

  ${mq.mobile} {
    width: min(88vw, ${INTRO_SCROLL_WIDTH}px);
  }
`;

export const ScrollImage = styled.img`
  width: 100%;
  height: auto;
  display: block;
`;

export const ScrollContent = styled.div`
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 15px;
  padding: 82px 40px 76px;
  text-align: center;

  ${mq.mobile} {
    gap: 11px;
    padding: 68px 24px 60px;
  }
`;

export const Title = styled.h1`
  margin: 0;
  color: #111;
  font-family: "SuseongHyejeong", serif;
  font-size: clamp(22px, 2.1vw, 34px);
  font-weight: 400;
  line-height: 1;
  letter-spacing: -1.5px;
`;

export const Description = styled.p`
  margin: 0;
  color: #111;
  font-family: "AtoZFont", sans-serif;
  font-size: clamp(12px, 0.9vw, 18px);
  font-weight: 600;
  line-height: 1.55;
  letter-spacing: -1px;
`;
