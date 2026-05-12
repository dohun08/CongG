import { CompanyCalcurationContainer } from "@/containers/company";
import * as S from "./style.ts";

export default function CompanyCalcurationPage() {
  return (
    <S.Page>
      <S.Canvas>
        <CompanyCalcurationContainer />
      </S.Canvas>
    </S.Page>
  );
}
