'use client';

import { ResponsiveContainer, ScatterChart, Scatter, XAxis, YAxis, Tooltip, Legend } from 'recharts';

export default function DepthVsMagnitudeChart({ data }: { data: any[] }) {
  const withTsunami = (data ?? []).filter((d: any) => d?.tsunami === 1).map((d: any) => ({
    depth: Number(d?.depth ?? 0),
    magnitude: Number(d?.magnitude ?? 0),
  }));
  const noTsunami = (data ?? []).filter((d: any) => d?.tsunami !== 1).map((d: any) => ({
    depth: Number(d?.depth ?? 0),
    magnitude: Number(d?.magnitude ?? 0),
  }));

  return (
    <ResponsiveContainer width="100%" height="100%">
      <ScatterChart margin={{ top: 10, right: 20, bottom: 40, left: 20 }}>
        <XAxis
          dataKey="depth"
          type="number"
          name="Profundidad"
          tickLine={false}
          tick={{ fontSize: 10 }}
          label={{ value: 'Profundidad (km)', position: 'insideBottom', offset: -15, style: { textAnchor: 'middle', fontSize: 11 } }}
        />
        <YAxis
          dataKey="magnitude"
          type="number"
          name="Magnitud"
          tickLine={false}
          tick={{ fontSize: 10 }}
          label={{ value: 'Magnitud', angle: -90, position: 'insideLeft', style: { textAnchor: 'middle', fontSize: 11 } }}
        />
        <Tooltip contentStyle={{ fontSize: 11 }} />
        <Legend verticalAlign="top" wrapperStyle={{ fontSize: 11 }} />
        <Scatter name="Sin Tsunami" data={noTsunami} fill="#60B5FF" opacity={0.5} />
        <Scatter name="Con Tsunami" data={withTsunami} fill="#FF6363" opacity={0.8} />
      </ScatterChart>
    </ResponsiveContainer>
  );
}
