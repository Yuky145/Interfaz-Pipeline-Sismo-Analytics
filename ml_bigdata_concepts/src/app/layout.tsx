import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Glosario ML & Big Data',
  description:
    'Glosario interactivo de conceptos de Machine Learning y Big Data con búsqueda, filtros por categoría y exportación a PDF.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
