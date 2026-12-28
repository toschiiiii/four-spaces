'use client';

import * as React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '@/components/ThemeProvider';
import { cn } from '@/lib/utils';

export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = resolvedTheme === 'dark';

  return (
    <button
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      className={cn(
        'p-2.5 border border-neutral-400 text-black transition-all hover:shadow-[0_10px_24px_-10px_rgba(0,0,0,0.5)]',
        'hover:bg-black hover:text-white hover:border-black',
        'dark:border-neutral-600 dark:text-white dark:hover:bg-white dark:hover:text-black dark:hover:border-white dark:hover:shadow-[0_0_20px_rgba(255,255,255,0.45)]',
        className
      )}
      aria-label="Toggle theme"
    >
      {!mounted ? (
        <Sun className="w-4 h-4 opacity-0" />
      ) : isDark ? (
        <Sun className="w-4 h-4" />
      ) : (
        <Moon className="w-4 h-4" />
      )}
    </button>
  );
}
