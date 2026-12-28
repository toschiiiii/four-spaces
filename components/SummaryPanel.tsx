import React from 'react';
import { Panel } from './ui/Panel';
import { checkOrthogonal } from '@/lib/analysis';

interface SummaryPanelProps {
  rows: number;
  cols: number;
  rank: number;
  colSpace: string[];
  rowSpace: string[];
  nullSpace: string[];
  leftNullSpace: string[];
}

export function SummaryPanel({ rows, cols, rank, colSpace, rowSpace, nullSpace, leftNullSpace }: SummaryPanelProps) {
  const nullity = cols - rank;
  const leftNullity = rows - rank;

  const table = [
    { space: 'C(A)', inside: `ℝ${rows}`, dim: rank },
    { space: 'R(A)', inside: `ℝ${cols}`, dim: rank },
    { space: 'N(A)', inside: `ℝ${cols}`, dim: nullity },
    { space: 'N(Aᵗ)', inside: `ℝ${rows}`, dim: leftNullity },
  ];

  const checks = [
    checkOrthogonal('R(A) ⟂ N(A)', rowSpace, nullSpace),
    checkOrthogonal('C(A) ⟂ N(Aᵗ)', colSpace, leftNullSpace),
  ];

  return (
    <Panel>
      <div className="flex flex-col gap-6 md:flex-row md:items-start md:gap-10">
        <div className="shrink-0">
          <p className="text-[10px] font-medium uppercase tracking-widest text-neutral-500">Rank</p>
          <p className="font-mono text-6xl leading-none mt-1 dark:[text-shadow:0_0_28px_rgba(255,255,255,0.45)]">{rank}</p>
          <p className="font-mono text-xs text-neutral-500 mt-3">
            {rows} x {cols} matrix
          </p>
        </div>

        <div className="flex-1 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-[10px] font-medium uppercase tracking-widest text-neutral-500">
                <th className="pb-2 font-medium">Space</th>
                <th className="pb-2 font-medium">Lives in</th>
                <th className="pb-2 font-medium text-right">Dimension</th>
              </tr>
            </thead>
            <tbody className="font-mono">
              {table.map(row => (
                <tr key={row.space} className="border-t border-neutral-300 dark:border-neutral-700">
                  <td className="py-2">{row.space}</td>
                  <td className="py-2">{row.inside}</td>
                  <td className="py-2 text-right">{row.dim}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="md:w-64 space-y-4 text-xs">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-widest text-neutral-500 mb-1">Rank-nullity</p>
            <p className="font-mono">
              {rank} + {nullity} = {cols} <span className="text-neutral-500">(columns)</span>
            </p>
            <p className="font-mono">
              {rank} + {leftNullity} = {rows} <span className="text-neutral-500">(rows)</span>
            </p>
          </div>

          <div>
            <p className="text-[10px] font-medium uppercase tracking-widest text-neutral-500 mb-1">Orthogonality</p>
            {checks.map(c => (
              <p key={c.label} className="font-mono">
                {c.label}{' '}
                <span className="text-neutral-500">
                  {c.pairs === 0 ? '(trivial)' : c.holds ? `✓ ${c.pairs} dot products = 0` : '✗ failed'}
                </span>
              </p>
            ))}
          </div>
        </div>
      </div>
    </Panel>
  );
}
