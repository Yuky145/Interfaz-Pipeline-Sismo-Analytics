export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const chartType = searchParams.get('type') ?? 'magnitude_distribution';
    const region = searchParams.get('region') ?? '';

    const where: any = {};
    if (region) where.region = region;

    if (chartType === 'magnitude_distribution') {
      let data: any[];
      if (region) {
        data = await prisma.$queryRaw`
          SELECT FLOOR(magnitude * 2) / 2 as bin, COUNT(*)::int as count
          FROM earthquakes WHERE region = ${region}
          GROUP BY bin ORDER BY bin
        `;
      } else {
        data = await prisma.$queryRaw`
          SELECT FLOOR(magnitude * 2) / 2 as bin, COUNT(*)::int as count
          FROM earthquakes
          GROUP BY bin ORDER BY bin
        `;
      }
      return NextResponse.json({ type: chartType, data: data ?? [] });
    }

    if (chartType === 'events_by_year') {
      let data: any[];
      if (region) {
        data = await prisma.$queryRaw`
          SELECT EXTRACT(YEAR FROM event_time)::int as year, COUNT(*)::int as count,
          ROUND(AVG(magnitude)::numeric, 2)::float as avg_mag
          FROM earthquakes WHERE region = ${region}
          GROUP BY year ORDER BY year
        `;
      } else {
        data = await prisma.$queryRaw`
          SELECT EXTRACT(YEAR FROM event_time)::int as year, COUNT(*)::int as count,
          ROUND(AVG(magnitude)::numeric, 2)::float as avg_mag
          FROM earthquakes
          GROUP BY year ORDER BY year
        `;
      }
      return NextResponse.json({ type: chartType, data: data ?? [] });
    }

    if (chartType === 'depth_vs_magnitude') {
      const data = await prisma.earthquake.findMany({
        where,
        select: { depthKm: true, magnitude: true, tsunami: true },
        take: 2000,
        orderBy: { eventTime: 'desc' },
      });
      return NextResponse.json({
        type: chartType,
        data: (data ?? []).map((d: any) => ({
          depth: Number(d?.depthKm ?? 0),
          magnitude: Number(d?.magnitude ?? 0),
          tsunami: d?.tsunami ?? 0,
        })),
      });
    }

    if (chartType === 'hourly_distribution') {
      let data: any[];
      if (region) {
        data = await prisma.$queryRaw`
          SELECT EXTRACT(HOUR FROM event_time)::int as hour, COUNT(*)::int as count
          FROM earthquakes WHERE region = ${region}
          GROUP BY hour ORDER BY hour
        `;
      } else {
        data = await prisma.$queryRaw`
          SELECT EXTRACT(HOUR FROM event_time)::int as hour, COUNT(*)::int as count
          FROM earthquakes
          GROUP BY hour ORDER BY hour
        `;
      }
      return NextResponse.json({ type: chartType, data: data ?? [] });
    }

    if (chartType === 'top_locations') {
      const data = await prisma.earthquake.findMany({
        where,
        select: { latitude: true, longitude: true, magnitude: true, place: true, tsunami: true },
        orderBy: { magnitude: 'desc' },
        take: 100,
      });
      return NextResponse.json({ type: chartType, data: data ?? [] });
    }

    return NextResponse.json({ error: 'Tipo de gráfico no válido' }, { status: 400 });
  } catch (error: any) {
    console.error('Visualization error:', error);
    return NextResponse.json({ error: error?.message ?? 'Error' }, { status: 500 });
  }
}
