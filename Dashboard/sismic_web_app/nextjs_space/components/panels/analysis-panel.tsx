'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Brain, Play, Loader2, TrendingUp, BarChart3, Target } from 'lucide-react';
import { toast } from 'sonner';
import { FadeIn } from '@/components/ui/animate';
import dynamic from 'next/dynamic';

const ScatterAnalysisChart = dynamic(() => import('@/components/charts/scatter-analysis-chart'), { ssr: false, loading: () => <div className="h-[350px] flex items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-muted-foreground" /></div> });
const TrendAnalysisChart = dynamic(() => import('@/components/charts/trend-analysis-chart'), { ssr: false, loading: () => <div className="h-[350px] flex items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-muted-foreground" /></div> });
const CorrelationMatrix = dynamic(() => import('@/components/charts/correlation-matrix'), { ssr: false, loading: () => <div className="h-[350px] flex items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-muted-foreground" /></div> });
const ClassificationChart = dynamic(() => import('@/components/charts/classification-chart'), { ssr: false, loading: () => <div className="h-[350px] flex items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-muted-foreground" /></div> });

const MODELS = [
  { id: 'regression', name: 'Regresión Lineal (Profundidad → Magnitud)', icon: TrendingUp },
  { id: 'trend', name: 'Análisis de Tendencia Temporal', icon: BarChart3 },
  { id: 'correlation', name: 'Matriz de Correlación', icon: Target },
  { id: 'classification', name: 'Análisis de Riesgo de Tsunami', icon: Brain },
];

export function AnalysisPanel() {
  const [modelType, setModelType] = useState('regression');
  const [region, setRegion] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleAnalyze = async () => {
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch('/api/analysis', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ modelType, region }),
      });
      const data = await res.json();
      if (data?.error) {
        toast.error(data.error);
      } else {
        setResult(data);
        toast.success('Análisis completado');
      }
    } catch (e: any) {
      console.error('Analysis error:', e);
      toast.error('Error en el análisis');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <FadeIn>
        <div className="flex items-center gap-2 mb-2">
          <Brain className="h-5 w-5 text-primary" />
          <h2 className="font-display text-2xl font-bold tracking-tight">Análisis Estadístico</h2>
        </div>
        <p className="text-sm text-muted-foreground">
          Ejecuta modelos estadísticos y de análisis sobre los datos sísmicos almacenados.
        </p>
      </FadeIn>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Config */}
        <FadeIn delay={0.1}>
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Configuración del Modelo</CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="space-y-2">
                <Label className="text-xs">Tipo de Análisis</Label>
                <Select value={modelType} onValueChange={(v: string) => { setModelType(v); setResult(null); }}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {MODELS.map((m: any) => (
                      <SelectItem key={m?.id} value={m?.id ?? ''}>{m?.name ?? m?.id}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label className="text-xs">Región</Label>
                <Select value={region || 'all_analysis'} onValueChange={(v: string) => setRegion(v === 'all_analysis' ? '' : v)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Todas" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all_analysis">Todas</SelectItem>
                    <SelectItem value="global">Mundial</SelectItem>
                    <SelectItem value="ecuador">Ecuador</SelectItem>
                    <SelectItem value="california">California</SelectItem>
                    <SelectItem value="japan">Japón</SelectItem>
                    <SelectItem value="chile">Chile</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Model Info */}
              <div className="rounded-lg bg-muted/50 p-3 text-xs space-y-1">
                {modelType === 'regression' && (
                  <>
                    <p className="font-semibold">Regresión Lineal</p>
                    <p className="text-muted-foreground">Predice la magnitud a partir de la profundidad del hipocentro. Métricas: R², RMSE, MAE.</p>
                  </>
                )}
                {modelType === 'trend' && (
                  <>
                    <p className="font-semibold">Tendencia Temporal</p>
                    <p className="text-muted-foreground">Analiza la frecuencia mensual de eventos y detecta tendencias lineales en el tiempo.</p>
                  </>
                )}
                {modelType === 'correlation' && (
                  <>
                    <p className="font-semibold">Matriz de Correlación</p>
                    <p className="text-muted-foreground">Calcula la correlación de Pearson entre variables numéricas: magnitud, profundidad, significancia, estaciones, gap, RMS.</p>
                  </>
                )}
                {modelType === 'classification' && (
                  <>
                    <p className="font-semibold">Riesgo de Tsunami</p>
                    <p className="text-muted-foreground">Compara características de eventos con y sin alerta de tsunami para identificar patrones de riesgo.</p>
                  </>
                )}
              </div>

              <Button onClick={handleAnalyze} disabled={loading} className="w-full">
                {loading ? (
                  <><Loader2 className="h-4 w-4 mr-2 animate-spin" /> Analizando...</>
                ) : (
                  <><Play className="h-4 w-4 mr-2" /> Ejecutar Análisis</>
                )}
              </Button>
            </CardContent>
          </Card>
        </FadeIn>

        {/* Results */}
        <FadeIn delay={0.2} className="lg:col-span-2">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Resultados</CardTitle>
            </CardHeader>
            <CardContent>
              {!result ? (
                <div className="flex flex-col items-center justify-center h-[400px] text-muted-foreground">
                  <Brain className="h-12 w-12 mb-3 opacity-30" />
                  <p className="text-sm">Selecciona un modelo y ejecuta el análisis</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Metrics */}
                  {result?.metrics && (
                    <div className="grid grid-cols-3 gap-3">
                      {Object.entries(result.metrics ?? {}).map(([key, val]: [string, any]) => (
                        <div key={key} className="rounded-lg bg-muted/50 p-3 text-center">
                          <p className="text-[10px] text-muted-foreground uppercase tracking-wider">{key}</p>
                          <p className="text-lg font-mono font-bold">{typeof val === 'number' ? val?.toFixed?.(4) ?? val : val}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Classification summary */}
                  {result?.type === 'classification' && (
                    <div className="grid grid-cols-2 gap-3">
                      <div className="rounded-lg bg-cyan-50 dark:bg-cyan-950/30 p-3">
                        <p className="text-xs text-cyan-700 dark:text-cyan-300 font-semibold">Con Tsunami</p>
                        <p className="text-xl font-mono font-bold">{result?.tsunamiCount ?? 0}</p>
                        <p className="text-[10px] text-muted-foreground">Prom. Mw: {result?.tsunamiAvgMag ?? 0} | Prof: {result?.tsunamiAvgDepth ?? 0} km</p>
                      </div>
                      <div className="rounded-lg bg-muted/50 p-3">
                        <p className="text-xs font-semibold">Sin Tsunami</p>
                        <p className="text-xl font-mono font-bold">{result?.noTsunamiCount ?? 0}</p>
                        <p className="text-[10px] text-muted-foreground">Prom. Mw: {result?.noTsunamiAvgMag ?? 0} | Prof: {result?.noTsunamiAvgDepth ?? 0} km</p>
                      </div>
                    </div>
                  )}

                  {/* Trend summary */}
                  {result?.type === 'trend' && (
                    <div className="grid grid-cols-2 gap-3">
                      <div className="rounded-lg bg-muted/50 p-3 text-center">
                        <p className="text-[10px] text-muted-foreground uppercase">R²</p>
                        <p className="text-lg font-mono font-bold">{result?.r2?.toFixed?.(4) ?? 0}</p>
                      </div>
                      <div className="rounded-lg bg-muted/50 p-3 text-center">
                        <p className="text-[10px] text-muted-foreground uppercase">Pendiente</p>
                        <p className="text-lg font-mono font-bold">{result?.slope?.toFixed?.(4) ?? 0}</p>
                      </div>
                    </div>
                  )}

                  {/* Charts */}
                  <div className="h-[350px] w-full">
                    {result?.type === 'regression' && <ScatterAnalysisChart data={result?.scatter ?? []} />}
                    {result?.type === 'trend' && <TrendAnalysisChart months={result?.months ?? []} counts={result?.counts ?? []} avgMags={result?.avgMags ?? []} trendLine={result?.trendLine ?? []} />}
                    {result?.type === 'correlation' && <CorrelationMatrix matrix={result?.matrix ?? {}} columns={result?.columns ?? []} />}
                    {result?.type === 'classification' && <ClassificationChart data={result?.scatter ?? []} />}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </FadeIn>
      </div>
    </div>
  );
}
