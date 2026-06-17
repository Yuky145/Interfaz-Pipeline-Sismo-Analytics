'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Filter, RotateCcw, Search, ChevronLeft, ChevronRight, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { FadeIn } from '@/components/ui/animate';
import { format } from 'date-fns';

export function FiltersPanel() {
  const [minMag, setMinMag] = useState([0]);
  const [maxMag, setMaxMag] = useState([10]);
  const [minDepth, setMinDepth] = useState([0]);
  const [maxDepth, setMaxDepth] = useState([700]);
  const [alert, setAlert] = useState('all');
  const [tsunami, setTsunami] = useState('');
  const [region, setRegion] = useState('');
  const [data, setData] = useState<any[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);

  const fetchData = async (p: number = 1) => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: String(p),
        pageSize: '25',
        minMag: String(minMag?.[0] ?? 0),
        maxMag: String(maxMag?.[0] ?? 10),
        minDepth: String(minDepth?.[0] ?? 0),
        maxDepth: String(maxDepth?.[0] ?? 700),
        ...(alert !== 'all' ? { alert } : {}),
        ...(tsunami ? { tsunami } : {}),
        ...(region ? { region } : {}),
      });
      const res = await fetch(`/api/earthquakes?${params.toString()}`);
      const json = await res.json();
      setData(json?.data ?? []);
      setTotal(json?.total ?? 0);
      setPage(json?.page ?? 1);
      setTotalPages(json?.totalPages ?? 1);
    } catch (e: any) {
      console.error('Filter error:', e);
      toast.error('Error al filtrar datos');
    } finally {
      setLoading(false);
    }
  };

  const handleApply = () => {
    setPage(1);
    fetchData(1);
  };

  const handleReset = () => {
    setMinMag([0]);
    setMaxMag([10]);
    setMinDepth([0]);
    setMaxDepth([700]);
    setAlert('all');
    setTsunami('');
    setRegion('');
    setData([]);
    setTotal(0);
  };

  return (
    <div className="space-y-6">
      <FadeIn>
        <div className="flex items-center gap-2 mb-2">
          <Filter className="h-5 w-5 text-primary" />
          <h2 className="font-display text-2xl font-bold tracking-tight">Filtros Dinámicos</h2>
        </div>
        <p className="text-sm text-muted-foreground">
          Aplica filtros avanzados para explorar los datos sísmicos almacenados.
        </p>
      </FadeIn>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Filters Card */}
        <FadeIn delay={0.1}>
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Parámetros de Filtrado</CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              {/* Magnitude Range */}
              <div className="space-y-2">
                <div className="flex justify-between">
                  <Label className="text-xs">Rango de Magnitud</Label>
                  <span className="text-xs font-mono text-muted-foreground">
                    {minMag?.[0]?.toFixed?.(1) ?? '0'} – {maxMag?.[0]?.toFixed?.(1) ?? '10'}
                  </span>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] w-8">Min</span>
                    <Slider value={minMag} onValueChange={setMinMag} min={0} max={10} step={0.5} />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] w-8">Max</span>
                    <Slider value={maxMag} onValueChange={setMaxMag} min={0} max={10} step={0.5} />
                  </div>
                </div>
              </div>

              {/* Depth Range */}
              <div className="space-y-2">
                <div className="flex justify-between">
                  <Label className="text-xs">Rango de Profundidad (km)</Label>
                  <span className="text-xs font-mono text-muted-foreground">
                    {minDepth?.[0] ?? 0} – {maxDepth?.[0] ?? 700}
                  </span>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] w-8">Min</span>
                    <Slider value={minDepth} onValueChange={setMinDepth} min={0} max={700} step={10} />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] w-8">Max</span>
                    <Slider value={maxDepth} onValueChange={setMaxDepth} min={0} max={700} step={10} />
                  </div>
                </div>
              </div>

              {/* Alert Select */}
              <div className="space-y-2">
                <Label className="text-xs">Nivel de Alerta PAGER</Label>
                <Select value={alert} onValueChange={setAlert}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todos</SelectItem>
                    <SelectItem value="green">Verde</SelectItem>
                    <SelectItem value="yellow">Amarillo</SelectItem>
                    <SelectItem value="orange">Naranja</SelectItem>
                    <SelectItem value="red">Rojo</SelectItem>
                    <SelectItem value="unknown">Sin alerta</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Tsunami Select */}
              <div className="space-y-2">
                <Label className="text-xs">Riesgo de Tsunami</Label>
                <Select value={tsunami} onValueChange={setTsunami}>
                  <SelectTrigger>
                    <SelectValue placeholder="Todos" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all_tsunami">Todos</SelectItem>
                    <SelectItem value="1">Con alerta</SelectItem>
                    <SelectItem value="0">Sin alerta</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Region */}
              <div className="space-y-2">
                <Label className="text-xs">Región</Label>
                <Select value={region || 'all_regions'} onValueChange={(v: string) => setRegion(v === 'all_regions' ? '' : v)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Todas" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all_regions">Todas</SelectItem>
                    <SelectItem value="global">Mundial</SelectItem>
                    <SelectItem value="ecuador">Ecuador</SelectItem>
                    <SelectItem value="california">California</SelectItem>
                    <SelectItem value="japan">Japón</SelectItem>
                    <SelectItem value="chile">Chile</SelectItem>
                    <SelectItem value="mexico">México</SelectItem>
                    <SelectItem value="indonesia">Indonesia</SelectItem>
                    <SelectItem value="turkey">Turquía</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex gap-2">
                <Button onClick={handleApply} className="flex-1" disabled={loading}>
                  {loading ? <Loader2 className="h-4 w-4 animate-spin mr-1" /> : <Search className="h-4 w-4 mr-1" />}
                  Aplicar
                </Button>
                <Button onClick={handleReset} variant="outline">
                  <RotateCcw className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </FadeIn>

        {/* Results Table */}
        <FadeIn delay={0.2} className="lg:col-span-2">
          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm">Resultados</CardTitle>
                {total > 0 && (
                  <Badge variant="secondary" className="font-mono text-xs">
                    {total?.toLocaleString?.()} registros
                  </Badge>
                )}
              </div>
            </CardHeader>
            <CardContent>
              {(data?.length ?? 0) === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                  <Filter className="h-10 w-10 mx-auto mb-3 opacity-30" />
                  <p className="text-sm">Aplica filtros para ver los resultados</p>
                </div>
              ) : (
                <>
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-2 font-medium text-muted-foreground">Fecha</th>
                          <th className="text-left py-2 font-medium text-muted-foreground">Lugar</th>
                          <th className="text-right py-2 font-medium text-muted-foreground">Mag</th>
                          <th className="text-right py-2 font-medium text-muted-foreground">Prof.</th>
                          <th className="text-center py-2 font-medium text-muted-foreground">Alerta</th>
                          <th className="text-center py-2 font-medium text-muted-foreground">Tsunami</th>
                        </tr>
                      </thead>
                      <tbody>
                        {(data ?? []).map((eq: any, i: number) => (
                          <tr key={eq?.id ?? i} className="border-b border-muted/30 hover:bg-muted/20 transition-colors">
                            <td className="py-1.5 font-mono">
                              {eq?.eventTime ? format(new Date(eq.eventTime), 'dd/MM/yy HH:mm') : '-'}
                            </td>
                            <td className="py-1.5 max-w-[180px] truncate">{eq?.place ?? '-'}</td>
                            <td className="py-1.5 text-right font-mono font-semibold">
                              <span className={`${(eq?.magnitude ?? 0) >= 6 ? 'text-red-500' : (eq?.magnitude ?? 0) >= 5 ? 'text-orange-500' : ''}`}>
                                {eq?.magnitude?.toFixed?.(1) ?? '-'}
                              </span>
                            </td>
                            <td className="py-1.5 text-right font-mono">{eq?.depthKm?.toFixed?.(0) ?? '-'}</td>
                            <td className="py-1.5 text-center">
                              <AlertBadge alert={eq?.alert} />
                            </td>
                            <td className="py-1.5 text-center">
                              {eq?.tsunami === 1 ? <span className="text-cyan-500 font-bold">●</span> : <span className="text-muted-foreground">–</span>}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Pagination */}
                  <div className="flex items-center justify-between mt-4">
                    <span className="text-xs text-muted-foreground">
                      Página {page} de {totalPages}
                    </span>
                    <div className="flex gap-1">
                      <Button
                        variant="outline"
                        size="sm"
                        disabled={page <= 1}
                        onClick={() => { setPage(page - 1); fetchData(page - 1); }}
                      >
                        <ChevronLeft className="h-3 w-3" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        disabled={page >= totalPages}
                        onClick={() => { setPage(page + 1); fetchData(page + 1); }}
                      >
                        <ChevronRight className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        </FadeIn>
      </div>
    </div>
  );
}

function AlertBadge({ alert }: { alert: string | null | undefined }) {
  const a = alert ?? 'unknown';
  const colors: Record<string, string> = {
    green: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300',
    yellow: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300',
    orange: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300',
    red: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300',
    unknown: 'bg-muted text-muted-foreground',
  };
  return (
    <span className={`inline-block px-1.5 py-0.5 rounded text-[10px] font-medium ${colors[a] ?? colors.unknown}`}>
      {a === 'unknown' ? '-' : a}
    </span>
  );
}
