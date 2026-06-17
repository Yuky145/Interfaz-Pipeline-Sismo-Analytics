export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const format = searchParams.get('format') ?? 'json';
    const region = searchParams.get('region') ?? '';
    const limit = parseInt(searchParams.get('limit') ?? '10000');

    const where: any = {};
    if (region) where.region = region;

    const data = await prisma.earthquake.findMany({
      where,
      orderBy: { eventTime: 'desc' },
      take: Math.min(limit, 20000),
    });

    if (format === 'csv') {
      const headers = [
        'id', 'magnitude', 'mag_type', 'depth_km', 'longitude', 'latitude',
        'place', 'event_time', 'event_type', 'status', 'alert', 'tsunami',
        'sig', 'felt', 'cdi', 'mmi', 'net', 'nst', 'dmin', 'rms', 'gap', 'region'
      ];
      const csvRows = [headers.join(',')];
      for (const eq of (data ?? [])) {
        csvRows.push([
          eq?.id, eq?.magnitude, eq?.magType, eq?.depthKm, eq?.longitude, eq?.latitude,
          `"${(eq?.place ?? '').replace(/"/g, '""')}"`, eq?.eventTime?.toISOString?.() ?? '',
          eq?.eventType, eq?.status, eq?.alert, eq?.tsunami,
          eq?.sig, eq?.felt, eq?.cdi, eq?.mmi, eq?.net, eq?.nst, eq?.dmin, eq?.rms, eq?.gap, eq?.region
        ].join(','));
      }
      return new NextResponse(csvRows.join('\n'), {
        headers: {
          'Content-Type': 'text/csv',
          'Content-Disposition': 'attachment; filename=sismos.csv',
        },
      });
    }

    return NextResponse.json(data ?? []);
  } catch (error: any) {
    console.error('Export error:', error);
    return NextResponse.json({ error: error?.message ?? 'Error' }, { status: 500 });
  }
}
