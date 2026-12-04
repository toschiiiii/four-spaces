import React from 'react';
import { cn } from '@/lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  className?: string;
  variant?: 'primary' | 'secondary';
}

export function Button({ children, className, variant = 'primary', ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        'flex items-center gap-2 px-4 py-2.5 text-[12px] font-medium uppercase tracking-widest',
        'border transition-colors duration-150 active:translate-y-px',
        'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black dark:focus-visible:outline-white',
        variant === 'primary'
          ? 'bg-black text-white border-black hover:bg-white hover:text-black dark:bg-white dark:text-black dark:border-white dark:hover:bg-black dark:hover:text-white'
          : 'bg-transparent text-black border-neutral-400 hover:border-black hover:bg-black hover:text-white dark:text-white dark:border-neutral-600 dark:hover:border-white dark:hover:bg-white dark:hover:text-black',
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
