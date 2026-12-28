import React from 'react';

interface VectorCardProps {
  vectorString: string;
}

export function VectorCard({ vectorString }: VectorCardProps) {
  const lines = vectorString
    .split('\n')
    .map(s => s.trim())
    .filter(s => s.length > 0);

  const values: string[] = [];
  for (const line of lines) {
    if (line.startsWith('(')) continue;
    if (line.startsWith('[') && line.endsWith(']')) {
      const inner = line.slice(1, -1).trim();
      if (inner.length > 0) values.push(inner);
      continue;
    }
    if (line.length > 0) values.push(line);
  }

  if (values.length === 0) values.push('0');

  return (
    <div className="p-3 border border-neutral-300 dark:border-neutral-700 min-w-[60px] flex justify-center transition-shadow dark:hover:shadow-[0_0_20px_rgba(255,255,255,0.22)] hover:shadow-[0_8px_20px_-10px_rgba(0,0,0,0.3)]">
      <div className="relative inline-flex">
        <div className="absolute left-0 top-0 bottom-0 w-2 border-l border-t border-b border-black dark:border-white" />
        <div className="absolute right-0 top-0 bottom-0 w-2 border-r border-t border-b border-black dark:border-white" />

        <div className="flex flex-col items-center px-4 py-0.5 gap-1">
          {values.map((v, i) => (
            <span key={i} className="font-mono text-[15px] leading-none min-w-[20px] text-center whitespace-nowrap">
              {v}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
