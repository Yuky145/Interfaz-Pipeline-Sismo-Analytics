import { jsPDF } from 'jspdf';
import type { CategoryMeta, Concept } from '@/lib/glossary/types';

/**
 * Genera un PDF con los conceptos proporcionados (ya filtrados/buscados).
 * Incluye título, fecha, categoría y la definición completa de cada concepto.
 */
export function exportConceptsToPdf(
  concepts: Concept[],
  categories: CategoryMeta[],
  options?: { searchTerm?: string; activeCategoryLabel?: string }
) {
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginX = 48;
  const marginTop = 56;
  const marginBottom = 48;
  const contentWidth = pageWidth - marginX * 2;
  let y = marginTop;

  const categoryLabel = (id: string) =>
    categories.find((c) => c.id === id)?.label ?? id;

  const addPageIfNeeded = (needed: number) => {
    if (y + needed > pageHeight - marginBottom) {
      doc.addPage();
      y = marginTop;
    }
  };

  // ---- Encabezado ----
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(15, 23, 42);
  doc.text('Glosario ML & Big Data', marginX, y);
  y += 24;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(100, 116, 139);
  const fecha = new Date().toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  doc.text(`Generado el ${fecha}`, marginX, y);
  y += 14;

  const filtros: string[] = [];
  if (options?.activeCategoryLabel)
    filtros.push(`Categoría: ${options.activeCategoryLabel}`);
  if (options?.searchTerm) filtros.push(`Búsqueda: "${options.searchTerm}"`);
  filtros.push(`${concepts.length} concepto(s)`);
  doc.text(filtros.join('  ·  '), marginX, y);
  y += 10;

  doc.setDrawColor(226, 232, 240);
  doc.line(marginX, y, pageWidth - marginX, y);
  y += 22;

  // ---- Conceptos ----
  concepts.forEach((concept, index) => {
    const titleLines = doc.splitTextToSize(
      `${index + 1}. ${concept.name}`,
      contentWidth
    );
    const shortLines = doc.splitTextToSize(
      concept.shortDefinition,
      contentWidth
    );
    const descLines = doc.splitTextToSize(concept.description, contentWidth);

    const blockHeight =
      titleLines.length * 16 +
      shortLines.length * 13 +
      descLines.length * 13 +
      28;
    addPageIfNeeded(blockHeight);

    // Título del concepto
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(13);
    doc.setTextColor(15, 23, 42);
    doc.text(titleLines, marginX, y);
    y += titleLines.length * 16;

    // Categoría
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(9);
    doc.setTextColor(37, 99, 235);
    doc.text(`[${categoryLabel(concept.category)}]`, marginX, y);
    y += 14;

    // Definición corta
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(71, 85, 105);
    doc.text(shortLines, marginX, y);
    y += shortLines.length * 13 + 2;

    // Descripción
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.setTextColor(51, 65, 85);
    doc.text(descLines, marginX, y);
    y += descLines.length * 13 + 18;
  });

  // ---- Pie de página con numeración ----
  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i += 1) {
    doc.setPage(i);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(148, 163, 184);
    doc.text(
      `Página ${i} de ${totalPages}`,
      pageWidth - marginX,
      pageHeight - 24,
      { align: 'right' }
    );
  }

  doc.save('glosario-ml-bigdata.pdf');
}
