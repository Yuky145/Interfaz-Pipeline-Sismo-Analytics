'use client';

import { useMemo, useState } from 'react';
import { categories, concepts } from '@/data/concepts';
import type { Category } from '@/types/concept';
import ConceptCard from '@/components/ConceptCard';
import { exportConceptsToPdf } from '@/components/exportPdf';

export default function HomePage() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<Category | 'todos'>(
    'todos'
  );

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    return concepts.filter((concept) => {
      const matchesCategory =
        activeCategory === 'todos' || concept.category === activeCategory;
      if (!matchesCategory) return false;
      if (!term) return true;
      return (
        concept.name.toLowerCase().includes(term) ||
        concept.shortDefinition.toLowerCase().includes(term) ||
        concept.description.toLowerCase().includes(term) ||
        (concept.tags ?? []).some((t) => t.toLowerCase().includes(term))
      );
    });
  }, [search, activeCategory]);

  const categoryMetaFor = (id: string) =>
    categories.find((c) => c.id === id);

  const handleExport = () => {
    if (filtered.length === 0) return;
    exportConceptsToPdf(filtered, categories, {
      searchTerm: search.trim() || undefined,
      activeCategoryLabel:
        activeCategory === 'todos'
          ? undefined
          : categoryMetaFor(activeCategory)?.label,
    });
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Encabezado */}
      <header className="mb-8 text-center">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Glosario <span className="text-brand-600">ML &amp; Big Data</span>
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-600 sm:text-base">
          Definiciones breves y claras de algoritmos de Machine Learning,
          conceptos de Big Data, preprocesamiento, métricas de evaluación y las
          variables de la matriz de correlación sísmica.
        </p>
      </header>

      {/* Controles */}
      <section className="mb-6 space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          {/* Buscador */}
          <div className="relative flex-1">
            <svg
              xmlns="https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/Bitmap_VS_SVG.svg/1280px-Bitmap_VS_SVG.svg.png"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar concepto, definición o etiqueta..."
              className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-10 pr-10 text-sm text-slate-900 shadow-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                aria-label="Limpiar búsqueda"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                ✕
              </button>
            )}
          </div>

          {/* Exportar PDF */}
          <button
            type="button"
            onClick={handleExport}
            disabled={filtered.length === 0}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
            >
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" x2="12" y1="15" y2="3" />
            </svg>
            Exportar PDF
          </button>
        </div>

        {/* Filtros por categoría */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition ${
                  isActive
                    ? 'bg-brand-600 text-white shadow-sm'
                    : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Contador de resultados */}
      <p className="mb-4 text-sm text-slate-500">
        Mostrando <span className="font-semibold text-slate-700">{filtered.length}</span>{' '}
        de {concepts.length} conceptos
      </p>

      {/* Grilla de conceptos */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((concept) => (
            <ConceptCard
              key={concept.id}
              concept={concept}
              categoryMeta={categoryMetaFor(concept.category)}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white py-16 text-center">
          <p className="text-slate-500">
            No se encontraron conceptos para tu búsqueda.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearch('');
              setActiveCategory('todos');
            }}
            className="mt-3 text-sm font-medium text-brand-600 hover:underline"
          >
            Limpiar filtros
          </button>
        </div>
      )}

      {/* Footer */}
      <footer className="mt-12 border-t border-slate-200 pt-6 text-center text-xs text-slate-400">
        Glosario interactivo de Machine Learning &amp; Big Data — Construido con
        Next.js, TypeScript y Tailwind CSS.
      </footer>
    </main>
  );
}
