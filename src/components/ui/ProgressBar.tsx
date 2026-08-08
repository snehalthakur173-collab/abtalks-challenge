import React from 'react';
import { cn } from '../../lib/utils';

interface ProgressBarProps extends React.HTMLAttributes<HTMLDivElement> {
  progress: number; // 0 to 100
  colorClass?: string;
  heightClass?: string;
}

export const ProgressBar = React.forwardRef<HTMLDivElement, ProgressBarProps>(
  ({ className, progress, colorClass = 'bg-emerald-500', heightClass = 'h-2', ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn('w-full overflow-hidden rounded-full bg-slate-800', heightClass, className)}
        {...props}
      >
        <div
          className={cn('h-full w-full flex-1 transition-all duration-1000 ease-out', colorClass)}
          style={{ transform: `translateX(-${100 - (progress || 0)}%)` }}
        />
      </div>
    );
  }
);
ProgressBar.displayName = 'ProgressBar';
