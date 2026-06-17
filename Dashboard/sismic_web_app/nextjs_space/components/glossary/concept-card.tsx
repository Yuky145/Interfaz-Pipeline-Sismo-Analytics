'use client';

import type { CategoryMeta, Concept } from '@/lib/glossary/types';

interface Props {
  concept: Concept;
  categoryMeta?: CategoryMeta;
}

export default function ConceptCard({ concept, categoryMeta }: Props) {
  return (
    <article className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="mb-3 flex items-start justify-between gap-3">
        <h3 className="text-lg font-semibold text-slate-900">{concept.name}</h3>
        {categoryMeta && (
          <span
            className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-medium ${categoryMeta.color}`}
          >
            {categoryMeta.label}
          </span>
        )}
      </div>

      <p className="mb-2 text-sm font-medium text-brand-600">
        {concept.shortDefinition}
      </p>

      <p className="text-sm leading-relaxed text-slate-600">
        {concept.description}
      </p>

      {concept.tags && concept.tags.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-1.5">
          {concept.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-slate-100 px-2 py-0.5 text-xs text-slate-500"
            >
              #{tag}
            </span>
          ))}
        </div>
      )}
    </article>
  );
}
