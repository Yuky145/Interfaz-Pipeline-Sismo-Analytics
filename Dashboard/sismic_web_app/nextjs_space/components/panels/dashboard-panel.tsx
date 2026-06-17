'use client';

import { useEffect, useState, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Activity, TrendingUp, Waves, MapPin, AlertTriangle, Clock, Globe } from 'lucide-react';
import { motion } from 'framer-motion';
import { FadeIn, Stagger, StaggerItem } from '@/components/ui/animate';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

interface DashboardPanelProps {
  refreshKey: number;
}

function AnimatedCounter({ value, decimals = 0, suffix = '' }: { value: number; decimals?: number; suffix?: string }) {
  const [display, setDisplay] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const target = value ?? 0;
    const duration = 1200;
    const start = performance.now();
    const animate = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(eased * target);
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [value]);

  return (
    <span ref={ref} className="font-mono font-bold">
      {decimals > 0 ? display?.toFixed?.(decimals) ?? '0' : Math.round(display)?.toLocaleString?.() ?? '0'}{suffix}
    </span>
  );
}

export function DashboardPanel({ refreshKey }: DashboardPanelProps) {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      setLoading(true);
      try {
        const res = await fetch('/api/stats');
        const data = await res.json();
        setStats(data);
      } catch (e: any) {
        console.error('Error loading stats:', e);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, [refreshKey]);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[1,2,3,4].map((i: number) => (
            <Card key={i} className="animate-pulse">
              <CardContent className="p-4">
                <div className="h-16 bg-muted rounded" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  const total = stats?.total ?? 0;
  const isEmpty = total === 0;

  const statCards = [
    { icon: Activity, label: 'Total Eventos', value: total, color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-950/30' },
    { icon: TrendingUp, label: 'Magnitud Promedio', value: stats?.avgMagnitude ?? 0, decimals: 2, color: 'text-orange-500', bg: 'bg-orange-50 dark:bg-orange-950/30' },
    { icon: AlertTriangle, label: 'Magnitud Máxima', value: stats?.maxMagnitude ?? 0, decimals: 1, color: 'text-red-500', bg: 'bg-red-50 dark:bg-red-950/30' },
    { icon: Waves, label: 'Alertas Tsunami', value: stats?.tsunamiCount ?? 0, color: 'text-cyan-500', bg: 'bg-cyan-50 dark:bg-cyan-950/30' },
  ];

  return (
    <div className="space-y-6">
      <FadeIn>
        <div className="flex items-center gap-2 mb-2">
          <Globe className="h-5 w-5 text-primary" />
          <h2 className="font-display text-2xl font-bold tracking-tight">Panel de Control Sísmico</h2>
        </div>
        <p className="text-sm text-muted-foreground">
          Resumen general de la actividad sísmica registrada en la base de datos.
        </p>
      </FadeIn>

      {isEmpty ? (
        <FadeIn>
          <Card className="border-dashed">
            <CardContent className="p-8 text-center">
              <Database className="h-12 w-12 mx-auto mb-4 text-muted-foreground/40" />
              <h3 className="font-display text-lg font-semibold mb-2">Sin datos aún</h3>
              <p className="text-sm text-muted-foreground">
                Ve a la pestaña <strong>Extracción</strong> para consultar la API USGS y poblar la base de datos con eventos sísmicos.
              </p>
            </CardContent>
          </Card>
        </FadeIn>
      ) : (
        <>
          {/* Stat Cards */}
          <Stagger className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {statCards.map((card: any, i: number) => (
              <StaggerItem key={i}>
                <Card className="overflow-hidden">
                  <CardContent className="p-4">
                    <div className={`inline-flex p-2 rounded-lg mb-2 ${card.bg}`}>
                      <card.icon className={`h-4 w-4 ${card.color}`} />
                    </div>
                    <p className="text-xs text-muted-foreground mb-1">{card.label}</p>
                    <div className="text-2xl">
                      <AnimatedCounter value={card.value} decimals={card.decimals ?? 0} />
                    </div>
                  </CardContent>
                </Card>
              </StaggerItem>
            ))}
          </Stagger>

          {/* Bottom Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Latest Event */}
            <FadeIn delay={0.2}>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <Clock className="h-4 w-4 text-primary" />
                    Evento Más Reciente
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {stats?.latestEvent ? (
                    <div className="space-y-2">
                      <p className="font-semibold text-sm">{stats.latestEvent?.place ?? 'Ubicación desconocida'}</p>
                      <div className="flex flex-wrap gap-2">
                        <span className="inline-flex items-center gap-1 text-xs bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 px-2 py-1 rounded-full">
                          <TrendingUp className="h-3 w-3" />
                          Mw {stats.latestEvent?.magnitude?.toFixed?.(1) ?? '?'}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 px-2 py-1 rounded-full">
                          <MapPin className="h-3 w-3" />
                          {stats.latestEvent?.depthKm?.toFixed?.(0) ?? '?'} km
                        </span>
                        {stats.latestEvent?.tsunami === 1 && (
                          <span className="inline-flex items-center gap-1 text-xs bg-cyan-100 dark:bg-cyan-900/30 text-cyan-700 dark:text-cyan-300 px-2 py-1 rounded-full">
                            <Waves className="h-3 w-3" />
                            Tsunami
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {stats.latestEvent?.eventTime
                          ? format(new Date(stats.latestEvent.eventTime), "d 'de' MMMM yyyy, HH:mm", { locale: es })
                          : 'Fecha desconocida'}
                      </p>
                    </div>
                  ) : (
                    <p className="text-sm text-muted-foreground">No hay eventos registrados</p>
                  )}
                </CardContent>
              </Card>
            </FadeIn>

            {/* By Region */}
            <FadeIn delay={0.3}>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <Globe className="h-4 w-4 text-primary" />
                    Eventos por Región
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {(stats?.byRegion ?? []).length > 0 ? (
                      (stats.byRegion ?? []).map((r: any, i: number) => (
                        <div key={i} className="flex items-center justify-between text-sm">
                          <span className="capitalize">{r?.region ?? 'desconocido'}</span>
                          <div className="flex items-center gap-3">
                            <span className="text-muted-foreground text-xs">Prom. Mw {r?.avgMag ?? 0}</span>
                            <span className="font-mono font-semibold">{r?.count?.toLocaleString?.() ?? 0}</span>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="text-sm text-muted-foreground">Sin datos</p>
                    )}
                  </div>
                </CardContent>
              </Card>
            </FadeIn>
          </div>

          {/* Recent Events Table */}
          <FadeIn delay={0.4}>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm flex items-center gap-2">
                  <Activity className="h-4 w-4 text-primary" />
                  Últimos 10 Eventos
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-2 font-medium text-muted-foreground">Fecha</th>
                        <th className="text-left py-2 font-medium text-muted-foreground">Lugar</th>
                        <th className="text-right py-2 font-medium text-muted-foreground">Magnitud</th>
                        <th className="text-right py-2 font-medium text-muted-foreground">Prof. (km)</th>
                        <th className="text-center py-2 font-medium text-muted-foreground">Tsunami</th>
                      </tr>
                    </thead>
                    <tbody>
                      {(stats?.recentEvents ?? []).map((eq: any, i: number) => (
                        <tr key={i} className="border-b border-muted/40 hover:bg-muted/30 transition-colors">
                          <td className="py-2 font-mono">
                            {eq?.eventTime
                              ? format(new Date(eq.eventTime), 'dd/MM/yy HH:mm')
                              : '-'}
                          </td>
                          <td className="py-2 max-w-[200px] truncate">{eq?.place ?? '-'}</td>
                          <td className="py-2 text-right font-mono font-semibold">
                            <span className={`${(eq?.magnitude ?? 0) >= 6 ? 'text-red-500' : (eq?.magnitude ?? 0) >= 5 ? 'text-orange-500' : 'text-foreground'}`}>
                              {eq?.magnitude?.toFixed?.(1) ?? '-'}
                            </span>
                          </td>
                          <td className="py-2 text-right font-mono">{eq?.depthKm?.toFixed?.(0) ?? '-'}</td>
                          <td className="py-2 text-center">
                            {eq?.tsunami === 1 ? (
                              <span className="text-cyan-500">●</span>
                            ) : (
                              <span className="text-muted-foreground">–</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </FadeIn>
        </>
      )}
    </div>
  );
}

// Re-export for the empty state icon
function Database(props: any) {
  return (
    <svg xmlns="https://media.istockphoto.com/id/1142582206/vector/database-vector-line-icon-simple-thin-line-icon-premium-quality-design-element.webp?b=1&s=612x612&w=0&k=20&c=saU8q83EwhN3Fz9NNRDAl0EK1jzoGBk0bZJLFxSZ3ps=" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...(props ?? {})}>
      <ellipse cx="12" cy="5" rx="9" ry="3"/>
      <path d="M3 5V19A9 3 0 0 0 21 19V5"/>
      <path d="M3 12A9 3 0 0 0 21 12"/>
    </svg>
  );
}
