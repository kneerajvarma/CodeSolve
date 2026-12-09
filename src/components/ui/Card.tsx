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
        'bg-zinc-900/80 border border-zinc-800/90 rounded-xl p-5 shadow-sm transition-all duration-200 text-zinc-100 dark:bg-zinc-900/80 dark:border-zinc-800/90 light:bg-white light:border-zinc-200 light:text-zinc-900 light:shadow-sm',
        hoverEffect && 'hover:border-zinc-700/80 hover:shadow-md hover:-translate-y-0.5',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};
