import React from 'react';
import { cn } from '@/lib/utils';

// Solid and matte on purpose: no stars show through, no gradients, just a flat bar
// with a glowing bottom edge. Shared by the header and the brand bar in the left rail.
export const SOLID_BAR =
  'bg-white text-black shadow-[0_1px_0_rgba(0,0,0,0.14),0_10px_30px_-10px_rgba(0,0,0,0.3)] ' +
  'dark:bg-[#0a0a0a] dark:text-white dark:shadow-[0_1px_0_rgba(255,255,255,0.3),0_10px_36px_-8px_rgba(255,255,255,0.24)]';

// Same look for a side rail: solid and matte, with the glowing edge on the side that meets the content
// (bottom edge when the rail is stacked on top, right edge on wide screens).
export const SOLID_RAIL =
  'bg-white text-black shadow-[0_1px_0_rgba(0,0,0,0.14),0_10px_30px_-10px_rgba(0,0,0,0.3)] ' +
  'lg:shadow-[1px_0_0_rgba(0,0,0,0.14),10px_0_30px_-10px_rgba(0,0,0,0.3)] ' +
  'dark:bg-[#0a0a0a] dark:text-white dark:shadow-[0_1px_0_rgba(255,255,255,0.3),0_10px_36px_-8px_rgba(255,255,255,0.24)] ' +
  'dark:lg:shadow-[1px_0_0_rgba(255,255,255,0.3),10px_0_36px_-8px_rgba(255,255,255,0.24)]';

interface HeaderProps {
  children: React.ReactNode;
  className?: string;
}

export function Header({ children, className }: HeaderProps) {
  return (
    <header
      className={cn(
        'sticky top-0 z-30 flex items-center justify-between gap-4 px-6 py-4 lg:px-10',
        SOLID_BAR,
        className
      )}
    >
      {children}
    </header>
  );
}
