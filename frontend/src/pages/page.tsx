import styled from "@emotion/styled";
import Button from "@/components/ui/button";

const Section = styled.section`
  display: flex;
  flex-direction: column;
  gap: var(--space-5);
  margin-top: var(--space-8);
`;

const Row = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-4);
  align-items: center;
`;

const Title = styled.h2`
  font-size: var(--font-size-2xl);
`;

const Description = styled.p`
  font-size: var(--font-size-md);
`;

export default function TestPage() {
  return (
    <Section>
      <Title>Button Test</Title>
      <Description>variant별 버튼과 로딩 상태 버튼 테스트 화면입니다.</Description>

      <Row>
        <Button text="취소" variant="cancel" onClick={() => console.log("cancel")} />
        <Button text="확인" variant="confirm" onClick={() => console.log("confirm")} />
        <Button text="삭제" variant="delete" onClick={() => console.log("delete")} />
      </Row>

      <Row>
        <Button text="저장 중" variant="confirm" isLoading width="140px" />
      </Row>
    </Section>
  );
}
