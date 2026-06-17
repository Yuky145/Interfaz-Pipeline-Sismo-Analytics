'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Download, FileJson, FileSpreadsheet, BarChart3, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { FadeIn } from '@/components/ui/animate';

export function ExportPanel() {
  const [region, setRegion] = useState('');
  const [stats, setStats] = useState<any>(null);
  const [loadingCsv, setLoadingCsv] = useState(false);
  const [loadingJson, setLoadingJson] = useState(false);

  useEffect(() => {
    fetch('/api/stats').then((r: any) => r?.json?.()).then((d: any) => setStats(d)).catch((e: any) => console.error(e));
  }, []);

  const handleExport = async (format: string) => {
    const setLoading = format === 'csv' ? setLoadingCsv : setLoadingJson;
    setLoading(true);
    try {
      const params = new URLSearchParams({ format, ...(region ? { region } : {}) });
      const res = await fetch(`/api/export?${params.toString()}`);

      if (format === 'csv') {
        const blob = await res.blob();
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `sismos_${region || 'todos'}.csv`;
        a.click();
        URL.revokeObjectURL(url);
      } else {
        const data = await res.json();
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `sismos_${region || 'todos'}.json`;
        a.click();
        URL.revokeObjectURL(url);
      }
      toast.success(`Archivo ${format.toUpperCase()} descargado`);
    } catch (e: any) {
      console.error('Export error:', e);
      toast.error('Error al exportar');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <FadeIn>
        <div className="flex items-center gap-2 mb-2">
          <Download className="h-5 w-5 text-primary" />
          <h2 className="font-display text-2xl font-bold tracking-tight">Exportar Datos</h2>
        </div>
        <p className="text-sm text-muted-foreground">
          Descarga los datos sísmicos en formato CSV o JSON para análisis externo.
        </p>
      </FadeIn>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Stats Summary */}
        <FadeIn delay={0.1}>
          <Card>
            <CardHeader>
              <CardTitle className="text-sm flex items-center gap-2">
                <BarChart3 className="h-4 w-4 text-primary" />
                Resumen Estadístico
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Total eventos:</span>
                  <span className="font-mono font-semibold">{stats?.total?.toLocaleString?.() ?? 0}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Magnitud promedio:</span>
                  <span className="font-mono">{stats?.avgMagnitude ?? 0}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Magnitud máxima:</span>
                  <span className="font-mono text-red-500">{stats?.maxMagnitude ?? 0}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Prof. promedio:</span>
                  <span className="font-mono">{stats?.avgDepth ?? 0} km</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Alertas tsunami:</span>
                  <span className="font-mono">{stats?.tsunamiCount ?? 0}</span>
                </div>
              </div>

              {/* Magnitude distribution */}
              {(stats?.magDistribution?.length ?? 0) > 0 && (
                <div className="pt-3 border-t space-y-2">
                  <p className="text-xs font-semibold">Distribución por Categoría</p>
                  {(stats?.magDistribution ?? []).map((d: any, i: number) => (
                    <div key={i} className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">{d?.category ?? '-'}</span>
                      <Badge variant="secondary" className="font-mono text-[10px]">{d?.count ?? 0}</Badge>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </FadeIn>

        {/* Export Options */}
        <FadeIn delay={0.2} className="md:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Opciones de Exportación</CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="space-y-2">
                <Label className="text-xs">Filtrar por Región</Label>
                <Select value={region || 'all_export'} onValueChange={(v: string) => setRegion(v === 'all_export' ? '' : v)}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Todas" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all_export">Todas las regiones</SelectItem>
                    <SelectItem value="global">Mundial</SelectItem>
                    <SelectItem value="ecuador">Ecuador</SelectItem>
                    <SelectItem value="california">California</SelectItem>
                    <SelectItem value="japan">Japón</SelectItem>
                    <SelectItem value="chile">Chile</SelectItem>
                    <SelectItem value="mexico">México</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button
                  onClick={() => handleExport('csv')}
                  disabled={loadingCsv}
                  className="flex flex-col items-center gap-3 p-6 rounded-lg border-2 border-dashed hover:border-primary hover:bg-primary/5 transition-all cursor-pointer disabled:opacity-50"
                >
                  {loadingCsv ? (
                    <Loader2 className="h-10 w-10 animate-spin text-muted-foreground" />
                  ) : (
                    <FileSpreadsheet className="h-10 w-10 text-green-600" />
                  )}
                  <div className="text-center">
                    <p className="font-semibold text-sm">Exportar CSV</p>
                    <p className="text-[10px] text-muted-foreground">Formato tabular compatible con Excel, Google Sheets, pandas</p>
                  </div>
                </button>

                <button
                  onClick={() => handleExport('json')}
                  disabled={loadingJson}
                  className="flex flex-col items-center gap-3 p-6 rounded-lg border-2 border-dashed hover:border-primary hover:bg-primary/5 transition-all cursor-pointer disabled:opacity-50"
                >
                  {loadingJson ? (
                    <Loader2 className="h-10 w-10 animate-spin text-muted-foreground" />
                  ) : (
                    <FileJson className="h-10 w-10 text-blue-600" />
                  )}
                  <div className="text-center">
                    <p className="font-semibold text-sm">Exportar JSON</p>
                    <p className="text-[10px] text-muted-foreground">Formato estructurado para APIs, JavaScript, procesamiento</p>
                  </div>
                </button>
              </div>

              <div className="rounded-lg bg-muted/50 p-3 text-xs text-muted-foreground">
                <p><strong>Nota:</strong> La exportación incluye todas las variables extraídas de USGS: ID, magnitud, tipo de magnitud, profundidad, coordenadas, lugar, fecha, tipo de evento, estado, alerta, tsunami, significancia, y más.</p>
              </div>
            </CardContent>
          </Card>
        </FadeIn>
      </div>
    </div>
  );
}
