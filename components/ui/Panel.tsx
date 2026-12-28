import React from 'react';
import { cn } from '@/lib/utils';

interface PanelProps {
  children: React.ReactNode;
  className?: string;
}

export function Panel({ children, className }: PanelProps) {
  return (
    <div
      className={cn(
        'p-5 border border-neutral-300 bg-white/90 text-black',
        'shadow-[0_1px_2px_rgba(0,0,0,0.04),0_14px_34px_-16px_rgba(0,0,0,0.18)]',
        'transition-[box-shadow,border-color] duration-300',
        'hover:border-neutral-500 hover:shadow-[0_1px_2px_rgba(0,0,0,0.05),0_22px_46px_-14px_rgba(0,0,0,0.3)]',
        'dark:border-neutral-700 dark:bg-black/85 dark:text-white dark:shadow-[0_0_32px_rgba(255,255,255,0.05)]',
        'dark:hover:border-neutral-500 dark:hover:shadow-[0_0_46px_rgba(255,255,255,0.14)]',
        className
      )}
    >
      {children}
    </div>
  );
}
