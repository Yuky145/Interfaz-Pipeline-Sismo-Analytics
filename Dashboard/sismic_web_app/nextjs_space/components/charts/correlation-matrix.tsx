'use client';

interface Props {
  matrix: Record<string, Record<string, number>>;
  columns: string[];
}

const LABELS: Record<string, string> = {
  magnitude: 'Magnitud',
  depthKm: 'Profundidad',
  sig: 'Significancia',
  nst: 'Estaciones',
  gap: 'Gap',
  rms: 'RMS',
};

function getColor(val: number): string {
  const v = val ?? 0;
  if (v > 0.7) return 'bg-red-500 text-white';
  if (v > 0.4) return 'bg-orange-400 text-white';
  if (v > 0.1) return 'bg-yellow-300 text-yellow-900';
  if (v > -0.1) return 'bg-gray-100 dark:bg-gray-800 text-foreground';
  if (v > -0.4) return 'bg-blue-200 text-blue-900';
  if (v > -0.7) return 'bg-blue-400 text-white';
  return 'bg-blue-600 text-white';
}

export default function CorrelationMatrix({ matrix, columns }: Props) {
  const cols = columns ?? [];

  return (
    <div className="overflow-x-auto h-full flex items-center justify-center">
      <div>
        <table className="text-xs">
          <thead>
            <tr>
              <th className="p-2" />
              {cols.map((c: string) => (
                <th key={c} className="p-2 font-medium text-center min-w-[60px]">
                  <span className="text-[10px]">{LABELS[c] ?? c}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {cols.map((row: string) => (
              <tr key={row}>
                <td className="p-2 font-medium text-right">
                  <span className="text-[10px]">{LABELS[row] ?? row}</span>
                </td>
                {cols.map((col: string) => {
                  const val = matrix?.[row]?.[col] ?? 0;
                  return (
                    <td key={col} className={`p-2 text-center font-mono text-[11px] rounded ${getColor(val)}`}>
                      {val?.toFixed?.(2) ?? '0'}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>

        <div className="flex items-center justify-center gap-1 mt-4 text-[10px]">
          <span className="bg-blue-600 text-white px-2 py-0.5 rounded">-1.0</span>
          <span className="bg-blue-200 text-blue-900 px-2 py-0.5 rounded">-0.5</span>
          <span className="bg-gray-100 dark:bg-gray-800 px-2 py-0.5 rounded">0</span>
          <span className="bg-orange-400 text-white px-2 py-0.5 rounded">0.5</span>
          <span className="bg-red-500 text-white px-2 py-0.5 rounded">1.0</span>
        </div>
      </div>
    </div>
  );
}
