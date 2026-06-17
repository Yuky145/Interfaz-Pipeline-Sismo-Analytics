export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

const USGS_URL = 'https://earthquake.usgs.gov/fdsnws/event/1/query';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      region = 'global',
      startDate = '2024-01-01',
      endDate = '2025-01-01',
      minMagnitude = 4.5,
      limit = 1000,
      regionParams = {},
    } = body ?? {};

    const params: Record<string, string> = {
      format: 'geojson',
      starttime: startDate,
      endtime: endDate,
      minmagnitude: String(minMagnitude),
      limit: String(Math.min(limit, 20000)),
      orderby: 'time',
      ...(Object.keys(regionParams ?? {})?.length > 0
        ? Object.fromEntries(
            Object.entries(regionParams ?? {}).map(([k, v]: [string, any]) => [k, String(v)])
          )
        : {}),
    };

    const url = `${USGS_URL}?${new URLSearchParams(params).toString()}`;
    const response = await fetch(url, { signal: AbortSignal.timeout(120000) });

    if (!response.ok) {
      return NextResponse.json(
        { error: `Error USGS HTTP ${response.status}` },
        { status: 502 }
      );
    }

    const data = await response.json();
    const features = data?.features ?? [];

    let savedCount = 0;
    const batchSize = 100;

    for (let i = 0; i < features.length; i += batchSize) {
      const batch = features.slice(i, i + batchSize);
      const records = batch.map((f: any) => {
        const props = f?.properties ?? {};
        const coords = f?.geometry?.coordinates ?? [0, 0, 0];
        const timeMs = props?.time ?? Date.now();
        return {
          id: f?.id ?? `unknown_${i}_${Math.random()}`,
          magnitude: props?.mag ?? 0,
          magType: props?.magType ?? null,
          depthKm: coords?.[2] ?? 0,
          longitude: coords?.[0] ?? 0,
          latitude: coords?.[1] ?? 0,
          place: props?.place ?? null,
          eventTime: new Date(timeMs),
          eventType: props?.type ?? null,
          status: props?.status ?? null,
          alert: props?.alert ?? 'unknown',
          tsunami: props?.tsunami ?? 0,
          sig: props?.sig ?? 0,
          felt: props?.felt ?? 0,
          cdi: props?.cdi ?? 0,
          mmi: props?.mmi ?? 0,
          net: props?.net ?? null,
          nst: props?.nst ?? 0,
          dmin: props?.dmin ?? 0,
          rms: props?.rms ?? 0,
          gap: props?.gap ?? 0,
          url: props?.url ?? null,
          region: region,
        };
      });

      for (const record of records) {
        try {
          await prisma.earthquake.upsert({
            where: { id: record.id },
            create: record,
            update: record,
          });
          savedCount++;
        } catch (_e: any) {
          // skip duplicates or errors
        }
      }
    }

    await prisma.extraction.create({
      data: {
        region,
        startDate,
        endDate,
        minMag: minMagnitude,
        recordCount: savedCount,
        status: 'completed',
      },
    });

    return NextResponse.json({
      success: true,
      totalFeatures: features.length,
      savedCount,
      region,
    });
  } catch (error: any) {
    console.error('USGS extraction error:', error);
    return NextResponse.json(
      { error: error?.message ?? 'Error al extraer datos' },
      { status: 500 }
    );
  }
}
