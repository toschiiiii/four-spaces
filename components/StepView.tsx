import React from 'react';
import { CalculationStep } from '@/lib/math';
import { cn } from '@/lib/utils';

interface StepViewProps {
  step: CalculationStep;
  pivotColumns: Set<number>;
  highlightPivots: boolean;
}

export function StepView({ step, pivotColumns, highlightPivots }: StepViewProps) {
  const { matrixState, isPivotStep } = step;
  
  return (
    <div className={cn(
      "p-3 border transition-colors duration-200",
      isPivotStep 
        ? "border-black dark:border-white" 
        : "border-neutral-300 dark:border-neutral-700"
    )}>
      <div 
        className="grid gap-x-2 gap-y-1"
        style={{ gridTemplateColumns: `repeat(${matrixState.cols}, minmax(0, 1fr))` }}
      >
        {matrixState.data.map((row, r) => (
          row.map((val, c) => {
            const isHighlighted = highlightPivots && pivotColumns.has(c);
            return (
              <div 
                key={`${r}-${c}`}
                className={cn(
                  "flex items-center justify-center w-[36px] h-[24px] rounded font-mono text-[13px] font-medium",
                  isHighlighted ? "bg-black text-white dark:bg-white dark:text-black dark:shadow-[0_0_10px_rgba(255,255,255,0.55)]" : "text-neutral-900 dark:text-neutral-100"
                )}
              >
                {val.toString()}
              </div>
            );
          })
        ))}
      </div>
    </div>
  );
}
