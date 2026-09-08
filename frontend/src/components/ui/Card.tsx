import React from 'react';
import { cn } from '../../utils/cn';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  className,
  hoverEffect = false,
  ...props
}) => {
  return (
    <div
      className={cn(
        'bg-white border border-slate-200/80 text-slate-900 shadow-[0_1px_3px_0_rgba(0,0,0,0.04)] dark:bg-zinc-900/80 dark:border-zinc-800/90 dark:text-zinc-100 rounded-xl p-5 transition-all duration-200',
        hoverEffect && 'hover:border-indigo-300 dark:hover:border-zinc-700/80 hover:shadow-md hover:shadow-indigo-500/5 hover:-translate-y-0.5',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};
