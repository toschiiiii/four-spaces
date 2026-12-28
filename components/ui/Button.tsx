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
          ? 'bg-black text-white border-black shadow-[0_8px_20px_-8px_rgba(0,0,0,0.55)] hover:bg-white hover:text-black hover:shadow-[0_12px_28px_-8px_rgba(0,0,0,0.45)] dark:bg-white dark:text-black dark:border-white dark:shadow-none dark:animate-[btn-glow_3.6s_ease-in-out_infinite] dark:hover:animate-none dark:hover:bg-black dark:hover:text-white dark:hover:shadow-[0_0_30px_rgba(255,255,255,0.6)]'
          : 'bg-transparent text-black border-neutral-400 hover:border-black hover:bg-black hover:text-white hover:shadow-[0_10px_24px_-10px_rgba(0,0,0,0.5)] dark:text-white dark:border-neutral-600 dark:hover:border-white dark:hover:bg-white dark:hover:text-black dark:hover:shadow-[0_0_22px_rgba(255,255,255,0.45)]',
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
