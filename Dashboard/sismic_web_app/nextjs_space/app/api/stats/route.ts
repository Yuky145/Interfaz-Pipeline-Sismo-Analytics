export const dynamic = "force-dynamic";

import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const total = await prisma.earthquake.count();

    if (total === 0) {
      return NextResponse.json({
        total: 0,
        avgMagnitude: 0,
        maxMagnitude: 0,
        avgDepth: 0,
        tsunamiCount: 0,
        latestEvent: null,
        byRegion: [],
        magDistribution: [],
        depthDistribution: [],
        monthlyTrend: [],
        alertDistribution: [],
        recentEvents: [],
      });
    }

    const agg = await prisma.earthquake.aggregate({
      _avg: { magnitude: true, depthKm: true },
      _max: { magnitude: true },
      _count: true,
    });

    const tsunamiCount = await prisma.earthquake.count({ where: { tsunami: 1 } });

    const latestEvent = await prisma.earthquake.findFirst({
      orderBy: { eventTime: 'desc' },
    });

    const byRegion = await prisma.earthquake.groupBy({
      by: ['region'],
      _count: true,
      _avg: { magnitude: true },
    });

    const alertDistribution = await prisma.earthquake.groupBy({
      by: ['alert'],
      _count: true,
    });

    const recentEvents = await prisma.earthquake.findMany({
      orderBy: { eventTime: 'desc' },
      take: 10,
    });

    // Magnitude distribution via raw query
    const magDist: any[] = await prisma.$queryRaw`
      SELECT 
        CASE 
          WHEN magnitude < 3 THEN 'Micro (<3)'
          WHEN magnitude < 4 THEN 'Menor (3-4)'
          WHEN magnitude < 5 THEN 'Ligero (4-5)'
          WHEN magnitude < 6 THEN 'Moderado (5-6)'
          WHEN magnitude < 7 THEN 'Fuerte (6-7)'
          WHEN magnitude < 8 THEN 'Mayor (7-8)'
          ELSE 'Gran (8+)'
        END as category,
        COUNT(*)::int as count
      FROM earthquakes
      GROUP BY category
      ORDER BY MIN(magnitude)
    `;

    // Depth distribution
    const depthDist: any[] = await prisma.$queryRaw`
      SELECT 
        CASE 
          WHEN depth_km < 70 THEN 'Superficial (<70km)'
          WHEN depth_km < 300 THEN 'Intermedio (70-300km)'
          WHEN depth_km < 700 THEN 'Profundo (300-700km)'
          ELSE 'Muy Profundo (>700km)'
        END as category,
        COUNT(*)::int as count
      FROM earthquakes
      GROUP BY category
      ORDER BY MIN(depth_km)
    `;

    // Monthly trend
    const monthlyTrend: any[] = await prisma.$queryRaw`
      SELECT 
        TO_CHAR(event_time, 'YYYY-MM') as month,
        COUNT(*)::int as count,
        ROUND(AVG(magnitude)::numeric, 2)::float as avg_mag
      FROM earthquakes
      GROUP BY month
      ORDER BY month
    `;

    return NextResponse.json({
      total,
      avgMagnitude: Number(agg?._avg?.magnitude?.toFixed?.(2) ?? 0),
      maxMagnitude: Number(agg?._max?.magnitude ?? 0),
      avgDepth: Number(agg?._avg?.depthKm?.toFixed?.(1) ?? 0),
      tsunamiCount,
      latestEvent,
      byRegion: (byRegion ?? []).map((r: any) => ({
        region: r?.region ?? 'desconocido',
        count: r?._count ?? 0,
        avgMag: Number(r?._avg?.magnitude?.toFixed?.(2) ?? 0),
      })),
      magDistribution: magDist ?? [],
      depthDistribution: depthDist ?? [],
      monthlyTrend: monthlyTrend ?? [],
      alertDistribution: (alertDistribution ?? []).map((a: any) => ({
        alert: a?.alert ?? 'unknown',
        count: a?._count ?? 0,
      })),
      recentEvents: recentEvents ?? [],
    });
  } catch (error: any) {
    console.error('Stats error:', error);
    return NextResponse.json({ error: error?.message ?? 'Error' }, { status: 500 });
  }
}
