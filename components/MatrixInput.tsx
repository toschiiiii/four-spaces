import React, { useRef } from 'react';

interface MatrixInputProps {
  rows: number;
  cols: number;
  values: string[];
  onChange: (index: number, val: string) => void;
  onSubmit?: () => void;
}

export function MatrixInput({ rows, cols, values, onChange, onSubmit }: MatrixInputProps) {
  const refs = useRef<Array<HTMLInputElement | null>>([]);

  const focusCell = (r: number, c: number) => {
    if (r < 0 || r >= rows || c < 0 || c >= cols) return;
    const el = refs.current[r * cols + c];
    el?.focus();
    el?.select();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, r: number, c: number) => {
    switch (e.key) {
      case 'ArrowUp':
        e.preventDefault();
        focusCell(r - 1, c);
        break;
      case 'ArrowDown':
        e.preventDefault();
        focusCell(r + 1, c);
        break;
      case 'ArrowLeft':
        if (e.currentTarget.selectionStart === 0) {
          e.preventDefault();
          focusCell(r, c - 1);
        }
        break;
      case 'ArrowRight':
        if (e.currentTarget.selectionEnd === e.currentTarget.value.length) {
          e.preventDefault();
          focusCell(r, c + 1);
        }
        break;
      case 'Enter':
        e.preventDefault();
        onSubmit?.();
        break;
    }
  };

  return (
    <div
      className="grid gap-2"
      style={{
        gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
        maxWidth: `${cols * 76}px`,
      }}
    >
      {Array.from({ length: rows * cols }).map((_, i) => {
        const r = Math.floor(i / cols);
        const c = i % cols;
        return (
          <input
            key={i}
            ref={el => {
              refs.current[i] = el;
            }}
            type="text"
            inputMode="decimal"
            aria-label={`Row ${r + 1}, column ${c + 1}`}
            value={values[i]}
            placeholder="0"
            onChange={e => onChange(i, e.target.value)}
            onKeyDown={e => handleKeyDown(e, r, c)}
            onFocus={e => e.currentTarget.select()}
            className="w-full min-w-0 h-[48px] text-center font-mono text-[15px] bg-transparent border border-neutral-400 placeholder:text-neutral-300 focus:outline-none focus:border-black focus:border-2 transition-colors dark:border-neutral-600 dark:bg-black/60 dark:placeholder:text-neutral-700 dark:focus:border-white dark:focus:shadow-[0_0_14px_rgba(255,255,255,0.35)]"
          />
        );
      })}
    </div>
  );
}
