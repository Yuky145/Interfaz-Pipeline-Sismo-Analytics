'use client';

import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';

export default function HourlyChart({ data }: { data: any[] }) {
  const chartData = (data ?? []).map((d: any) => ({
    hour: `${String(d?.hour ?? 0).padStart(2, '0')}:00`,
    count: Number(d?.count ?? 0),
  }));

  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={chartData} margin={{ top: 10, right: 20, bottom: 40, left: 20 }}>
        <defs>
          <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#2D7DD2" stopOpacity={0.3} />
            <stop offset="95%" stopColor="#2D7DD2" stopOpacity={0} />
          </linearGradient>
        </defs>
        <XAxis
          dataKey="hour"
          tickLine={false}
          tick={{ fontSize: 10 }}
          interval="preserveStartEnd"
          label={{ value: 'Hora UTC', position: 'insideBottom', offset: -15, style: { textAnchor: 'middle', fontSize: 11 } }}
        />
        <YAxis
          tickLine={false}
          tick={{ fontSize: 10 }}
          label={{ value: 'Eventos', angle: -90, position: 'insideLeft', style: { textAnchor: 'middle', fontSize: 11 } }}
        />
        <Tooltip contentStyle={{ fontSize: 11 }} />
        <Area type="monotone" dataKey="count" stroke="#2D7DD2" fill="url(#colorCount)" strokeWidth={2} name="Eventos" />
      </AreaChart>
    </ResponsiveContainer>
  );
}
