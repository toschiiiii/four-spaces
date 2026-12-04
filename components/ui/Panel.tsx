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
        'p-5 border border-neutral-300 bg-white text-black',
        'dark:border-neutral-700 dark:bg-black dark:text-white',
        className
      )}
    >
      {children}
    </div>
  );
}
