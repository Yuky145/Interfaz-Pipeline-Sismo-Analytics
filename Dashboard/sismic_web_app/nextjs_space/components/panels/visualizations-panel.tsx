'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { BarChart3, Loader2, RefreshCw } from 'lucide-react';
import { toast } from 'sonner';
import { FadeIn } from '@/components/ui/animate';
import dynamic from 'next/dynamic';

const MagnitudeChart = dynamic(() => import('@/components/charts/magnitude-chart'), { ssr: false, loading: () => <ChartLoading /> });
const EventsByYearChart = dynamic(() => import('@/components/charts/events-by-year-chart'), { ssr: false, loading: () => <ChartLoading /> });
const DepthVsMagnitudeChart = dynamic(() => import('@/components/charts/depth-vs-magnitude-chart'), { ssr: false, loading: () => <ChartLoading /> });
const HourlyChart = dynamic(() => import('@/components/charts/hourly-chart'), { ssr: false, loading: () => <ChartLoading /> });

function ChartLoading() {
  return (
    <div className="flex items-center justify-center h-[400px]">
      <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
    </div>
  );
}

const CHART_TYPES = [
  { id: 'magnitude_distribution', name: 'Distribución de Magnitud' },
  { id: 'events_by_year', name: 'Eventos por Año' },
  { id: 'depth_vs_magnitude', name: 'Profundidad vs Magnitud' },
  { id: 'hourly_distribution', name: 'Distribución Horaria' },
];

export function VisualizationsPanel() {
  const [chartType, setChartType] = useState('magnitude_distribution');
  const [region, setRegion] = useState('');
  const [chartData, setChartData] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const fetchChart = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ type: chartType, ...(region ? { region } : {}) });
      const res = await fetch(`/api/visualizations?${params.toString()}`);
      const json = await res.json();
      if (json?.error) {
        toast.error(json.error);
      } else {
        setChartData(json);
      }
    } catch (e: any) {
      console.error('Chart error:', e);
      toast.error('Error al cargar gráfico');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchChart();
  }, [chartType, region]);

  return (
    <div className="space-y-6">
      <FadeIn>
        <div className="flex items-center gap-2 mb-2">
          <BarChart3 className="h-5 w-5 text-primary" />
          <h2 className="font-display text-2xl font-bold tracking-tight">Visualizaciones Interactivas</h2>
        </div>
        <p className="text-sm text-muted-foreground">
          Explora los datos sísmicos a través de gráficos interactivos.
        </p>
      </FadeIn>

      <div className="flex flex-wrap gap-3">
        <div className="space-y-1">
          <Label className="text-xs">Tipo de Gráfico</Label>
          <Select value={chartType} onValueChange={setChartType}>
            <SelectTrigger className="w-[220px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {CHART_TYPES.map((ct: any) => (
                <SelectItem key={ct?.id} value={ct?.id ?? ''}>{ct?.name ?? ct?.id}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1">
          <Label className="text-xs">Región</Label>
          <Select value={region || 'all_viz'} onValueChange={(v: string) => setRegion(v === 'all_viz' ? '' : v)}>
            <SelectTrigger className="w-[160px]">
              <SelectValue placeholder="Todas" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all_viz">Todas</SelectItem>
              <SelectItem value="global">Mundial</SelectItem>
              <SelectItem value="ecuador">Ecuador</SelectItem>
              <SelectItem value="california">California</SelectItem>
              <SelectItem value="japan">Japón</SelectItem>
              <SelectItem value="chile">Chile</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1">
          <Label className="text-xs">&nbsp;</Label>
          <Button variant="outline" size="sm" onClick={fetchChart} className="flex items-center gap-1">
            <RefreshCw className="h-3.5 w-3.5" /> Actualizar
          </Button>
        </div>
      </div>

      <FadeIn delay={0.1}>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">
              {CHART_TYPES.find((ct: any) => ct?.id === chartType)?.name ?? 'Gráfico'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <ChartLoading />
            ) : !chartData || (chartData?.data?.length ?? 0) === 0 ? (
              <div className="flex flex-col items-center justify-center h-[400px] text-muted-foreground">
                <BarChart3 className="h-12 w-12 mb-3 opacity-30" />
                <p className="text-sm">Sin datos para mostrar. Extrae datos primero.</p>
              </div>
            ) : (
              <div className="h-[420px] w-full">
                {chartType === 'magnitude_distribution' && <MagnitudeChart data={chartData?.data ?? []} />}
                {chartType === 'events_by_year' && <EventsByYearChart data={chartData?.data ?? []} />}
                {chartType === 'depth_vs_magnitude' && <DepthVsMagnitudeChart data={chartData?.data ?? []} />}
                {chartType === 'hourly_distribution' && <HourlyChart data={chartData?.data ?? []} />}
              </div>
            )}
          </CardContent>
        </Card>
      </FadeIn>
    </div>
  );
}
