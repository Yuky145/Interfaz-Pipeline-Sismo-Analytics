'use client';

import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';

export default function MagnitudeChart({ data }: { data: any[] }) {
  const chartData = (data ?? []).map((d: any) => ({
    bin: Number(d?.bin ?? 0)?.toFixed?.(1) ?? '0',
    count: Number(d?.count ?? 0),
  }));

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={chartData} margin={{ top: 10, right: 20, bottom: 40, left: 20 }}>
        <XAxis
          dataKey="bin"
          tickLine={false}
          tick={{ fontSize: 10 }}
          label={{ value: 'Magnitud', position: 'insideBottom', offset: -15, style: { textAnchor: 'middle', fontSize: 11 } }}
          interval="preserveStartEnd"
        />
        <YAxis
          tickLine={false}
          tick={{ fontSize: 10 }}
          label={{ value: 'Frecuencia', angle: -90, position: 'insideLeft', style: { textAnchor: 'middle', fontSize: 11 } }}
        />
        <Tooltip contentStyle={{ fontSize: 11 }} />
        <Bar dataKey="count" fill="#2D7DD2" radius={[3, 3, 0, 0]} name="Eventos" />
      </BarChart>
    </ResponsiveContainer>
  );
}
