export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

function linearRegression(x: number[], y: number[]) {
  const n = x?.length ?? 0;
  if (n < 2) return { slope: 0, intercept: 0, r2: 0, predictions: [] as number[] };
  const sumX = x.reduce((a: number, b: number) => a + b, 0);
  const sumY = y.reduce((a: number, b: number) => a + b, 0);
  const sumXY = x.reduce((a: number, xi: number, i: number) => a + xi * (y?.[i] ?? 0), 0);
  const sumXX = x.reduce((a: number, xi: number) => a + xi * xi, 0);
  const slope = (n * sumXY - sumX * sumY) / (n * sumXX - sumX * sumX);
  const intercept = (sumY - slope * sumX) / n;
  const predictions = x.map((xi: number) => slope * xi + intercept);
  const ssRes = y.reduce((a: number, yi: number, i: number) => a + Math.pow(yi - (predictions?.[i] ?? 0), 2), 0);
  const meanY = sumY / n;
  const ssTot = y.reduce((a: number, yi: number) => a + Math.pow(yi - meanY, 2), 0);
  const r2 = ssTot === 0 ? 0 : 1 - ssRes / ssTot;
  return { slope, intercept, r2, predictions };
}

function computeCorrelation(data: any[], cols: string[]) {
  const matrix: Record<string, Record<string, number>> = {};
  for (const c1 of cols) {
    matrix[c1] = {};
    for (const c2 of cols) {
      const pairs = data.filter((d: any) => d?.[c1] != null && d?.[c2] != null);
      if (pairs.length < 2) { matrix[c1][c2] = 0; continue; }
      const x = pairs.map((d: any) => Number(d?.[c1] ?? 0));
      const y = pairs.map((d: any) => Number(d?.[c2] ?? 0));
      const n = x.length;
      const mx = x.reduce((a: number, b: number) => a + b, 0) / n;
      const my = y.reduce((a: number, b: number) => a + b, 0) / n;
      const num = x.reduce((a: number, xi: number, i: number) => a + (xi - mx) * ((y?.[i] ?? 0) - my), 0);
      const d1 = Math.sqrt(x.reduce((a: number, xi: number) => a + Math.pow(xi - mx, 2), 0));
      const d2 = Math.sqrt(y.reduce((a: number, yi: number) => a + Math.pow(yi - my, 2), 0));
      matrix[c1][c2] = d1 === 0 || d2 === 0 ? 0 : Number((num / (d1 * d2)).toFixed(3));
    }
  }
  return matrix;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { modelType = 'regression', region = '' } = body ?? {};

    const where: any = {};
    if (region) where.region = region;

    const allData = await prisma.earthquake.findMany({
      where,
      orderBy: { eventTime: 'asc' },
      take: 10000,
    });

    if ((allData?.length ?? 0) < 10) {
      return NextResponse.json({ error: 'Datos insuficientes (mínimo 10 registros)' }, { status: 400 });
    }

    if (modelType === 'correlation') {
      const cols = ['magnitude', 'depthKm', 'sig', 'nst', 'gap', 'rms'];
      const matrix = computeCorrelation(allData, cols);
      return NextResponse.json({ type: 'correlation', matrix, columns: cols });
    }

    if (modelType === 'regression') {
      const data = (allData ?? []).filter((d: any) => d?.magnitude != null && d?.depthKm != null);
      const x = data.map((d: any) => Number(d?.depthKm ?? 0));
      const y = data.map((d: any) => Number(d?.magnitude ?? 0));
      const result = linearRegression(x, y);

      const yMean = y.reduce((a: number, b: number) => a + b, 0) / (y.length || 1);
      const mae = y.reduce((a: number, yi: number, i: number) => a + Math.abs(yi - (result?.predictions?.[i] ?? 0)), 0) / (y.length || 1);
      const rmse = Math.sqrt(
        y.reduce((a: number, yi: number, i: number) => a + Math.pow(yi - (result?.predictions?.[i] ?? 0), 2), 0) / (y.length || 1)
      );

      const metrics = {
        r2: Number(result?.r2?.toFixed?.(4) ?? 0),
        rmse: Number(rmse?.toFixed?.(4) ?? 0),
        mae: Number(mae?.toFixed?.(4) ?? 0),
        slope: Number(result?.slope?.toFixed?.(6) ?? 0),
        intercept: Number(result?.intercept?.toFixed?.(4) ?? 0),
        sampleSize: data.length,
      };

      // Sample scatter data for visualization
      const step = Math.max(1, Math.floor(data.length / 200));
      const scatter = data.filter((_: any, i: number) => i % step === 0).map((d: any, i: number) => ({
        depth: Number(d?.depthKm ?? 0),
        magnitude: Number(d?.magnitude ?? 0),
        predicted: Number((result?.predictions?.[i * step] ?? 0)?.toFixed?.(2) ?? 0),
      }));

      await prisma.analysisResult.create({
        data: {
          modelType: 'regression',
          metrics: JSON.stringify(metrics),
          parameters: JSON.stringify({ target: 'magnitude', feature: 'depthKm' }),
          region: region || 'global',
        },
      });

      return NextResponse.json({ type: 'regression', metrics, scatter });
    }

    if (modelType === 'trend') {
      // Monthly event counts for time series trend
      const monthly: Record<string, { count: number; totalMag: number }> = {};
      for (const eq of (allData ?? [])) {
        const d = eq?.eventTime;
        if (!d) continue;
        const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
        if (!monthly[key]) monthly[key] = { count: 0, totalMag: 0 };
        monthly[key].count++;
        monthly[key].totalMag += Number(eq?.magnitude ?? 0);
      }
      const months = Object.keys(monthly).sort();
      const counts = months.map((m: string) => monthly[m]?.count ?? 0);
      const avgMags = months.map((m: string) => {
        const entry = monthly[m];
        return entry && entry.count > 0 ? Number((entry.totalMag / entry.count).toFixed(2)) : 0;
      });
      const x = months.map((_: string, i: number) => i);
      const trendResult = linearRegression(x, counts);

      await prisma.analysisResult.create({
        data: {
          modelType: 'trend',
          metrics: JSON.stringify({ r2: trendResult.r2, slope: trendResult.slope }),
          parameters: JSON.stringify({ type: 'monthly_trend' }),
          region: region || 'global',
        },
      });

      return NextResponse.json({
        type: 'trend',
        months,
        counts,
        avgMags,
        trendLine: trendResult.predictions,
        r2: Number(trendResult?.r2?.toFixed?.(4) ?? 0),
        slope: Number(trendResult?.slope?.toFixed?.(4) ?? 0),
      });
    }

    if (modelType === 'classification') {
      // Simple tsunami risk analysis based on magnitude and depth
      const withTsunami = (allData ?? []).filter((d: any) => d?.tsunami === 1);
      const withoutTsunami = (allData ?? []).filter((d: any) => d?.tsunami === 0);
      const tAvgMag = withTsunami.length > 0
        ? withTsunami.reduce((a: number, d: any) => a + Number(d?.magnitude ?? 0), 0) / withTsunami.length
        : 0;
      const ntAvgMag = withoutTsunami.length > 0
        ? withoutTsunami.reduce((a: number, d: any) => a + Number(d?.magnitude ?? 0), 0) / withoutTsunami.length
        : 0;
      const tAvgDepth = withTsunami.length > 0
        ? withTsunami.reduce((a: number, d: any) => a + Number(d?.depthKm ?? 0), 0) / withTsunami.length
        : 0;
      const ntAvgDepth = withoutTsunami.length > 0
        ? withoutTsunami.reduce((a: number, d: any) => a + Number(d?.depthKm ?? 0), 0) / withoutTsunami.length
        : 0;

      // Depth-magnitude scatter by tsunami
      const step = Math.max(1, Math.floor(allData.length / 300));
      const scatterData = allData.filter((_: any, i: number) => i % step === 0).map((d: any) => ({
        depth: Number(d?.depthKm ?? 0),
        magnitude: Number(d?.magnitude ?? 0),
        tsunami: d?.tsunami ?? 0,
      }));

      return NextResponse.json({
        type: 'classification',
        tsunamiCount: withTsunami.length,
        noTsunamiCount: withoutTsunami.length,
        tsunamiAvgMag: Number(tAvgMag.toFixed(2)),
        noTsunamiAvgMag: Number(ntAvgMag.toFixed(2)),
        tsunamiAvgDepth: Number(tAvgDepth.toFixed(1)),
        noTsunamiAvgDepth: Number(ntAvgDepth.toFixed(1)),
        scatter: scatterData,
      });
    }

    return NextResponse.json({ error: 'Tipo de modelo no válido' }, { status: 400 });
  } catch (error: any) {
    console.error('Analysis error:', error);
    return NextResponse.json({ error: error?.message ?? 'Error' }, { status: 500 });
  }
}
