export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const page = parseInt(searchParams.get('page') ?? '1');
    const pageSize = parseInt(searchParams.get('pageSize') ?? '50');
    const minMag = parseFloat(searchParams.get('minMag') ?? '0');
    const maxMag = parseFloat(searchParams.get('maxMag') ?? '10');
    const minDepth = parseFloat(searchParams.get('minDepth') ?? '0');
    const maxDepth = parseFloat(searchParams.get('maxDepth') ?? '1000');
    const region = searchParams.get('region') ?? '';
    const alert = searchParams.get('alert') ?? '';
    const tsunami = searchParams.get('tsunami') ?? '';
    const sortBy = searchParams.get('sortBy') ?? 'eventTime';
    const sortDir = searchParams.get('sortDir') ?? 'desc';

    const where: any = {
      magnitude: { gte: minMag, lte: maxMag },
      depthKm: { gte: minDepth, lte: maxDepth },
    };

    if (region) where.region = region;
    if (alert && alert !== 'all') where.alert = alert;
    if (tsunami === '1') where.tsunami = 1;
    else if (tsunami === '0') where.tsunami = 0;

    const [earthquakes, total] = await Promise.all([
      prisma.earthquake.findMany({
        where,
        orderBy: { [sortBy]: sortDir },
        skip: (page - 1) * pageSize,
        take: pageSize,
      }),
      prisma.earthquake.count({ where }),
    ]);

    return NextResponse.json({
      data: earthquakes,
      total,
      page,
      pageSize,
      totalPages: Math.ceil(total / pageSize),
    });
  } catch (error: any) {
    console.error('Earthquakes query error:', error);
    return NextResponse.json({ error: error?.message ?? 'Error' }, { status: 500 });
  }
}
