import React, { useState } from 'react';
import { Panel } from './ui/Panel';
import { VectorCard } from './VectorCard';
import { copyToClipboard } from '@/lib/utils';
import { vectorStringToLatex } from '@/lib/math';

interface SpaceSectionProps {
  title: string;
  dimension?: number;
  vectors: string[];
  explanation?: string;
  children?: React.ReactNode;
}

export function SpaceSection({ title, dimension, vectors, explanation, children }: SpaceSectionProps) {
  const [copied, setCopied] = useState(false);

  return (
    <Panel>
      <div className="flex items-start justify-between mb-3 gap-3">
        <div>
          <h3 className="text-[13px] font-semibold uppercase tracking-widest">{title}</h3>
          {dimension !== undefined && (
            <p className="mt-1 font-mono text-[11px] text-neutral-500 dark:text-neutral-400">dim = {dimension}</p>
          )}
        </div>

        {!children && vectors.length > 0 && (
          <button
            type="button"
            onClick={async () => {
              const vectorsLatex = vectors.map(vectorStringToLatex).join(', ');
              const spaceName = title.split(' ')[0];
              const latex =
                `\\begin{aligned}\n` +
                `\\text{${spaceName} Space } &= \\mathrm{span}\\langle ${vectorsLatex} \\rangle\n` +
                `\\end{aligned}`;
              await copyToClipboard(latex);
              setCopied(true);
              window.setTimeout(() => setCopied(false), 1200);
            }}
            className="shrink-0 px-3 py-1.5 text-[10px] font-medium uppercase tracking-widest border border-neutral-400 text-black hover:bg-black hover:text-white hover:border-black transition-colors dark:border-neutral-600 dark:text-white dark:hover:bg-white dark:hover:text-black dark:hover:border-white dark:hover:shadow-[0_0_18px_rgba(255,255,255,0.5)]"
          >
            {copied ? 'Copied' : 'Copy LaTeX'}
          </button>
        )}
      </div>

      {explanation && (
        <p className="text-xs text-neutral-600 dark:text-neutral-400 mb-4 leading-relaxed">{explanation}</p>
      )}

      {children ? (
        children
      ) : vectors.length === 0 ? (
        <p className="text-xs text-neutral-500">Waiting...</p>
      ) : (
        <div className="overflow-x-auto pb-2">
          <div className="flex items-start gap-4 w-max">
            {vectors.map((vec, i) => (
              <VectorCard key={i} vectorString={vec} />
            ))}
          </div>
        </div>
      )}
    </Panel>
  );
}
