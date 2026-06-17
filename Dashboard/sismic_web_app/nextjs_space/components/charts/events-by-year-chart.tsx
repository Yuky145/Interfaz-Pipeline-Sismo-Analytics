'use client';

import { ResponsiveContainer, ComposedChart, Bar, Line, XAxis, YAxis, Tooltip, Legend } from 'recharts';

export default function EventsByYearChart({ data }: { data: any[] }) {
  const chartData = (data ?? []).map((d: any) => ({
    year: String(d?.year ?? ''),
    count: Number(d?.count ?? 0),
    avg_mag: Number(d?.avg_mag ?? 0),
  }));

  return (
    <ResponsiveContainer width="100%" height="100%">
      <ComposedChart data={chartData} margin={{ top: 10, right: 30, bottom: 40, left: 20 }}>
        <XAxis
          dataKey="year"
          tickLine={false}
          tick={{ fontSize: 10 }}
          label={{ value: 'Año', position: 'insideBottom', offset: -15, style: { textAnchor: 'middle', fontSize: 11 } }}
        />
        <YAxis
          yAxisId="left"
          tickLine={false}
          tick={{ fontSize: 10 }}
          label={{ value: 'Eventos', angle: -90, position: 'insideLeft', style: { textAnchor: 'middle', fontSize: 11 } }}
        />
        <YAxis
          yAxisId="right"
          orientation="right"
          tickLine={false}
          tick={{ fontSize: 10 }}
          label={{ value: 'Mag. Prom.', angle: 90, position: 'insideRight', style: { textAnchor: 'middle', fontSize: 11 } }}
        />
        <Tooltip contentStyle={{ fontSize: 11 }} />
        <Legend verticalAlign="top" wrapperStyle={{ fontSize: 11 }} />
        <Bar yAxisId="left" dataKey="count" fill="#2D7DD2" radius={[3, 3, 0, 0]} name="Eventos" />
        <Line yAxisId="right" dataKey="avg_mag" stroke="#E8553A" strokeWidth={2} dot={{ r: 3 }} name="Mag. Promedio" />
      </ComposedChart>
    </ResponsiveContainer>
  );
}
