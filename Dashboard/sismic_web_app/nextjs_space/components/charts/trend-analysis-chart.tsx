'use client';

import { ResponsiveContainer, ComposedChart, Bar, Line, XAxis, YAxis, Tooltip, Legend } from 'recharts';

interface Props {
  months: string[];
  counts: number[];
  avgMags: number[];
  trendLine: number[];
}

export default function TrendAnalysisChart({ months, counts, avgMags, trendLine }: Props) {
  const chartData = (months ?? []).map((m: string, i: number) => ({
    month: m ?? '',
    count: counts?.[i] ?? 0,
    avgMag: avgMags?.[i] ?? 0,
    trend: Math.round(trendLine?.[i] ?? 0),
  }));

  return (
    <ResponsiveContainer width="100%" height="100%">
      <ComposedChart data={chartData} margin={{ top: 10, right: 30, bottom: 50, left: 20 }}>
        <XAxis
          dataKey="month"
          tickLine={false}
          tick={{ fontSize: 9 }}
          interval={Math.max(0, Math.floor((chartData?.length ?? 0) / 12))}
          angle={-45}
          textAnchor="end"
          height={55}
        />
        <YAxis
          tickLine={false}
          tick={{ fontSize: 10 }}
          label={{ value: 'Eventos', angle: -90, position: 'insideLeft', style: { textAnchor: 'middle', fontSize: 11 } }}
        />
        <Tooltip contentStyle={{ fontSize: 11 }} />
        <Legend verticalAlign="top" wrapperStyle={{ fontSize: 11 }} />
        <Bar dataKey="count" fill="#2D7DD2" opacity={0.6} radius={[2, 2, 0, 0]} name="Eventos/mes" />
        <Line dataKey="trend" stroke="#FF6363" strokeWidth={2} dot={false} name="Tendencia" strokeDasharray="5 3" />
      </ComposedChart>
    </ResponsiveContainer>
  );
}
