'use client';

import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Activity, Database, Filter, BarChart3, Brain, Download, BookOpen } from 'lucide-react';
import { DashboardPanel } from '@/components/panels/dashboard-panel';
import { ExtractionPanel } from '@/components/panels/extraction-panel';
import { FiltersPanel } from '@/components/panels/filters-panel';
import { VisualizationsPanel } from '@/components/panels/visualizations-panel';
import { AnalysisPanel } from '@/components/panels/analysis-panel';
import { ExportPanel } from '@/components/panels/export-panel';
import { GlossaryPanel } from '@/components/panels/glossary-panel';
import { motion } from 'framer-motion';

export function SismoApp() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [refreshKey, setRefreshKey] = useState(0);

  const triggerRefresh = () => setRefreshKey((k: number) => k + 1);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-lg">
        <div className="mx-auto max-w-[1200px] px-4 py-3 flex items-center gap-3">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="flex items-center gap-2"
          >
            <div className="h-9 w-9 rounded-lg bg-primary flex items-center justify-center">
              <Activity className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="font-display text-lg font-bold tracking-tight leading-tight">SismoAnalytics</h1>
              <p className="text-[10px] text-muted-foreground leading-tight">Análisis Sísmico en Tiempo Real</p>
            </div>
          </motion.div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-[1200px] px-4 py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 sm:grid-cols-7 h-auto p-1">
            <TabsTrigger value="dashboard" className="flex items-center gap-1.5 text-xs py-2">
              <Activity className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Dashboard</span>
            </TabsTrigger>
            <TabsTrigger value="extraction" className="flex items-center gap-1.5 text-xs py-2">
              <Database className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Extracción</span>
            </TabsTrigger>
            <TabsTrigger value="filters" className="flex items-center gap-1.5 text-xs py-2">
              <Filter className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Filtros</span>
            </TabsTrigger>
            <TabsTrigger value="visualizations" className="flex items-center gap-1.5 text-xs py-2">
              <BarChart3 className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Gráficos</span>
            </TabsTrigger>
            <TabsTrigger value="analysis" className="flex items-center gap-1.5 text-xs py-2">
              <Brain className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Análisis</span>
            </TabsTrigger>
            <TabsTrigger value="export" className="flex items-center gap-1.5 text-xs py-2">
              <Download className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Exportar</span>
            </TabsTrigger>
            <TabsTrigger value="glossary" className="flex items-center gap-1.5 text-xs py-2">
              <BookOpen className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Glosario</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard">
            <DashboardPanel refreshKey={refreshKey} />
          </TabsContent>
          <TabsContent value="extraction">
            <ExtractionPanel onComplete={triggerRefresh} />
          </TabsContent>
          <TabsContent value="filters">
            <FiltersPanel />
          </TabsContent>
          <TabsContent value="visualizations">
            <VisualizationsPanel />
          </TabsContent>
          <TabsContent value="analysis">
            <AnalysisPanel />
          </TabsContent>
          <TabsContent value="export">
            <ExportPanel />
          </TabsContent>
          <TabsContent value="glossary">
            <GlossaryPanel />
          </TabsContent>
        </Tabs>
      </main>

      {/* Footer */}
      <footer className="border-t mt-12">
        <div className="mx-auto max-w-[1200px] px-4 py-4 flex items-center justify-between text-xs text-muted-foreground">
          <span>SismoAnalytics — Datos USGS Earthquake Catalog</span>
          <span>UIDE — Ciencias de la Computación 2026</span>
        </div>
      </footer>
    </div>
  );
}
