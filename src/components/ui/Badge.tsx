import React from 'react';
import { cn } from '../../lib/utils';

interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'success' | 'warning' | 'violet';
}

export const Badge = React.forwardRef<HTMLDivElement, BadgeProps>(
  ({ className, variant = 'default', ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
          {
            'bg-slate-800 text-slate-100': variant === 'default',
            'bg-green-500/10 text-green-400 border border-green-500/20': variant === 'success',
            'bg-amber-500/10 text-amber-400 border border-amber-500/20': variant === 'warning',
            'bg-violet-500/10 text-violet-300 border border-violet-500/20': variant === 'violet',
          },
          className
        )}
        {...props}
      />
    );
  }
);
Badge.displayName = 'Badge';
