import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import * as S from "./style.ts";
import type { CompanyDetailFinancePoint, CompanyDetailTrendPoint } from "@/types/company-detail";

interface CompanyDetailChartSectionProps {
  trendData: CompanyDetailTrendPoint[];
  financeData: CompanyDetailFinancePoint[];
  currentPointLabel: string;
  currentValue: number;
}

export default function CompanyDetailChartSection({
  trendData,
  financeData,
  currentPointLabel,
  currentValue,
}: CompanyDetailChartSectionProps) {
  return (
    <S.ContentGrid>
      <S.ChartCard>
        <S.CardHeader>
          <div>
            <S.CardTitle>리스크 추이</S.CardTitle>
            <S.CardSubTitle>최근 6개 구간의 변화 흐름을 확인할 수 있습니다.</S.CardSubTitle>
          </div>
          <S.TrendBadge>{currentPointLabel}</S.TrendBadge>
        </S.CardHeader>

        <S.ChartBox>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={trendData} margin={{ top: 12, right: 18, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="riskGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#5b6fe6" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#5b6fe6" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="4 4" stroke="#e7ecf5" vertical={false} />
              <XAxis dataKey="month" tickLine={false} axisLine={false} stroke="#7f8aa3" fontSize={12} />
              <YAxis tickLine={false} axisLine={false} stroke="#7f8aa3" fontSize={12} width={28} />
              <Tooltip
                contentStyle={{
                  borderRadius: 14,
                  border: "1px solid rgba(15, 23, 38, 0.08)",
                  boxShadow: "0 8px 24px rgba(11, 20, 33, 0.12)",
                  background: "#fff",
                  fontFamily: '"AtoZFont", sans-serif',
                }}
                formatter={(value) => [`${value}%`, "리스크 점수"]}
              />
              <Area
                type="monotone"
                dataKey="risk"
                stroke="#5b6fe6"
                strokeWidth={3}
                fill="url(#riskGradient)"
                dot={{ r: 4, fill: "#fff", stroke: "#5b6fe6", strokeWidth: 2 }}
                activeDot={{ r: 6 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </S.ChartBox>

        <S.ChartFooter>
          <span>낮을수록 안정적</span>
          <span>{currentValue.toFixed(1)} 최근 리스크 점수</span>
        </S.ChartFooter>
      </S.ChartCard>

      <S.ChartCard>
        <S.CardHeader>
          <div>
            <S.CardTitle>재무 구조 비교</S.CardTitle>
            <S.CardSubTitle>금액은 억원 단위로 환산해 비교했습니다.</S.CardSubTitle>
          </div>
        </S.CardHeader>

        <S.ChartBox>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={financeData} layout="vertical" margin={{ top: 8, right: 24, left: 12, bottom: 8 }} barCategoryGap={14}>
              <CartesianGrid strokeDasharray="4 4" stroke="#e7ecf5" horizontal={false} />
              <XAxis type="number" tickLine={false} axisLine={false} stroke="#7f8aa3" fontSize={12} />
              <YAxis type="category" dataKey="name" tickLine={false} axisLine={false} stroke="#5c6578" width={72} fontSize={12} />
              <Tooltip
                contentStyle={{
                  borderRadius: 14,
                  border: "1px solid rgba(15, 23, 38, 0.08)",
                  boxShadow: "0 8px 24px rgba(11, 20, 33, 0.12)",
                  background: "#fff",
                  fontFamily: '"AtoZFont", sans-serif',
                }}
                formatter={(value) => [`${value}억 원`, "금액"]}
              />
              <Bar dataKey="value" radius={[0, 999, 999, 0]} barSize={18}>
                {financeData.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </S.ChartBox>
      </S.ChartCard>
    </S.ContentGrid>
  );
}