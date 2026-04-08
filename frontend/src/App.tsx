import styled from "@emotion/styled";
import Header from "@/components/ui/header";
import TestPage from "@/pages/page";

const Page = styled.div`
  min-height: 100vh;
  background: var(--color-bg);
`;

const Main = styled.main`
  max-width: var(--container-max-width);
  margin: 0 auto;
  padding: var(--space-8);
`;

export default function App() {
  return (
    <Page>
      <Header />
      <Main>
        <h1>콩쥐팥쥐 기반 좀비기업 체험 서비스</h1>
        <p>개발환경 셋업 완료. 실제 기능 구현은 아직 포함되지 않았습니다.</p>
        <TestPage />
      </Main>
    </Page>
  );
}
