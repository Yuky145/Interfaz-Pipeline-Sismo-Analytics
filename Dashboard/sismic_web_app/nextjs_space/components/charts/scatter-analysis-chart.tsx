'use client';

import { ResponsiveContainer, ScatterChart, Scatter, XAxis, YAxis, Tooltip, Legend, Line, ComposedChart } from 'recharts';

export default function ScatterAnalysisChart({ data }: { data: any[] }) {
  const chartData = (data ?? []).map((d: any) => ({
    depth: Number(d?.depth ?? 0),
    magnitude: Number(d?.magnitude ?? 0),
    predicted: Number(d?.predicted ?? 0),
  }));

  return (
    <ResponsiveContainer width="100%" height="100%">
      <ComposedChart data={chartData} margin={{ top: 10, right: 20, bottom: 40, left: 20 }}>
        <XAxis
          dataKey="depth"
          type="number"
          tickLine={false}
          tick={{ fontSize: 10 }}
          label={{ value: 'Profundidad (km)', position: 'insideBottom', offset: -15, style: { textAnchor: 'middle', fontSize: 11 } }}
        />
        <YAxis
          tickLine={false}
          tick={{ fontSize: 10 }}
          label={{ value: 'Magnitud', angle: -90, position: 'insideLeft', style: { textAnchor: 'middle', fontSize: 11 } }}
        />
        <Tooltip contentStyle={{ fontSize: 11 }} />
        <Legend verticalAlign="top" wrapperStyle={{ fontSize: 11 }} />
        <Scatter dataKey="magnitude" fill="#60B5FF" opacity={0.5} name="Real" />
        <Line dataKey="predicted" stroke="#FF6363" strokeWidth={2} dot={false} name="Predicción" />
      </ComposedChart>
    </ResponsiveContainer>
  );
}
