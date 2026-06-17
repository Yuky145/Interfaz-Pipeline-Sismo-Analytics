'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Database, Play, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { REGIONS } from '@/lib/regions';
import { toast } from 'sonner';
import { FadeIn } from '@/components/ui/animate';

interface ExtractionPanelProps {
  onComplete: () => void;
}

export function ExtractionPanel({ onComplete }: ExtractionPanelProps) {
  const [region, setRegion] = useState('global');
  const [startDate, setStartDate] = useState('2024-01-01');
  const [endDate, setEndDate] = useState('2025-01-01');
  const [minMagnitude, setMinMagnitude] = useState([4.5]);
  const [limit, setLimit] = useState([2000]);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<any>(null);

  const selectedRegion = REGIONS.find((r: any) => r?.id === region);

  const handleExtract = async () => {
    setLoading(true);
    setProgress(10);
    setResult(null);

    try {
      setProgress(30);
      const res = await fetch('/api/usgs/extract', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          region,
          startDate,
          endDate,
          minMagnitude: minMagnitude?.[0] ?? 4.5,
          limit: limit?.[0] ?? 2000,
          regionParams: selectedRegion?.params ?? {},
        }),
      });

      setProgress(80);
      const data = await res.json();

      if (data?.error) {
        toast.error(data.error);
        setResult({ error: data.error });
      } else {
        setResult(data);
        toast.success(`${data?.savedCount ?? 0} eventos guardados exitosamente`);
        onComplete?.();
      }
      setProgress(100);
    } catch (error: any) {
      console.error('Extraction error:', error);
      toast.error('Error al extraer datos');
      setResult({ error: error?.message ?? 'Error desconocido' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <FadeIn>
        <div className="flex items-center gap-2 mb-2">
          <Database className="h-5 w-5 text-primary" />
          <h2 className="font-display text-2xl font-bold tracking-tight">Extracción de Datos USGS</h2>
        </div>
        <p className="text-sm text-muted-foreground">
          Consulta la API USGS Earthquake Catalog para obtener datos sísmicos y almacenarlos en la base de datos.
        </p>
      </FadeIn>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Configuration */}
        <FadeIn delay={0.1}>
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Configuración de Consulta</CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              {/* Region */}
              <div className="space-y-2">
                <Label className="text-xs">Región</Label>
                <Select value={region} onValueChange={setRegion}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {REGIONS.map((r: any) => (
                      <SelectItem key={r?.id} value={r?.id ?? 'global'}>{r?.name ?? r?.id}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Dates */}
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label className="text-xs">Fecha Inicio</Label>
                  <Input type="date" value={startDate} onChange={(e: any) => setStartDate(e?.target?.value ?? '')} />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs">Fecha Fin</Label>
                  <Input type="date" value={endDate} onChange={(e: any) => setEndDate(e?.target?.value ?? '')} />
                </div>
              </div>

              {/* Magnitude slider */}
              <div className="space-y-2">
                <div className="flex justify-between">
                  <Label className="text-xs">Magnitud Mínima</Label>
                  <span className="text-xs font-mono text-muted-foreground">{minMagnitude?.[0]?.toFixed?.(1) ?? '4.5'}</span>
                </div>
                <Slider
                  value={minMagnitude}
                  onValueChange={setMinMagnitude}
                  min={1.0}
                  max={9.0}
                  step={0.5}
                />
                <div className="flex justify-between text-[10px] text-muted-foreground">
                  <span>1.0</span><span>9.0</span>
                </div>
              </div>

              {/* Limit slider */}
              <div className="space-y-2">
                <div className="flex justify-between">
                  <Label className="text-xs">Límite de Registros</Label>
                  <span className="text-xs font-mono text-muted-foreground">{(limit?.[0] ?? 2000)?.toLocaleString?.()}</span>
                </div>
                <Slider
                  value={limit}
                  onValueChange={setLimit}
                  min={100}
                  max={10000}
                  step={100}
                />
                <div className="flex justify-between text-[10px] text-muted-foreground">
                  <span>100</span><span>10,000</span>
                </div>
              </div>

              <Button
                onClick={handleExtract}
                disabled={loading}
                className="w-full"
                size="lg"
              >
                {loading ? (
                  <><Loader2 className="h-4 w-4 mr-2 animate-spin" /> Extrayendo...</>
                ) : (
                  <><Play className="h-4 w-4 mr-2" /> Extraer Datos</>
                )}
              </Button>

              {loading && (
                <div className="space-y-2">
                  <Progress value={progress} className="h-2" />
                  <p className="text-xs text-center text-muted-foreground">Consultando API USGS...</p>
                </div>
              )}
            </CardContent>
          </Card>
        </FadeIn>

        {/* Results / Info */}
        <FadeIn delay={0.2}>
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Información de la Consulta</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="rounded-lg bg-muted/50 p-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Región:</span>
                  <span className="font-medium">{selectedRegion?.name ?? 'Mundial'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Período:</span>
                  <span className="font-mono text-xs">{startDate} → {endDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Magnitud mínima:</span>
                  <span className="font-mono">Mw ≥ {minMagnitude?.[0]?.toFixed?.(1) ?? '4.5'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Límite:</span>
                  <span className="font-mono">{(limit?.[0] ?? 2000)?.toLocaleString?.()} registros</span>
                </div>
              </div>

              <div className="rounded-lg bg-blue-50 dark:bg-blue-950/30 p-4 text-xs text-blue-700 dark:text-blue-300">
                <p className="font-semibold mb-1">Fuente de Datos</p>
                <p>USGS Earthquake Hazards Program — Estándar FDSN. Acceso público sin autenticación. Cobertura: 1900—presente.</p>
              </div>

              {result && !result?.error && (
                <div className="rounded-lg bg-green-50 dark:bg-green-950/30 p-4 space-y-2">
                  <div className="flex items-center gap-2 text-green-700 dark:text-green-300">
                    <CheckCircle className="h-4 w-4" />
                    <span className="text-sm font-semibold">Extracción Exitosa</span>
                  </div>
                  <div className="text-xs text-green-600 dark:text-green-400 space-y-1">
                    <p>Eventos obtenidos: <span className="font-mono font-bold">{result?.totalFeatures?.toLocaleString?.() ?? 0}</span></p>
                    <p>Eventos guardados: <span className="font-mono font-bold">{result?.savedCount?.toLocaleString?.() ?? 0}</span></p>
                  </div>
                </div>
              )}

              {result?.error && (
                <div className="rounded-lg bg-red-50 dark:bg-red-950/30 p-4">
                  <div className="flex items-center gap-2 text-red-700 dark:text-red-300">
                    <AlertCircle className="h-4 w-4" />
                    <span className="text-sm font-semibold">Error</span>
                  </div>
                  <p className="text-xs text-red-600 dark:text-red-400 mt-1">{result.error}</p>
                </div>
              )}
            </CardContent>
          </Card>
        </FadeIn>
      </div>
    </div>
  );
}
