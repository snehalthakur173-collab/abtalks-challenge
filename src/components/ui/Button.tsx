import React, { useRef, useState } from 'react';
import { cn } from '../../lib/utils';
import { Loader2 } from 'lucide-react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import type { HTMLMotionProps } from 'framer-motion';

interface ButtonProps extends HTMLMotionProps<"button"> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  children?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', isLoading, children, ...props }, ref) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const buttonRef = useRef<HTMLButtonElement>(null);
    const [isHovered, setIsHovered] = useState(false);
    
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    
    // Snappy physics for the magnetic pull
    const mouseXSpring = useSpring(x, { stiffness: 150, damping: 15, mass: 0.1 });
    const mouseYSpring = useSpring(y, { stiffness: 150, damping: 15, mass: 0.1 });

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
      if (!containerRef.current || props.disabled || isLoading) return;
      const rect = containerRef.current.getBoundingClientRect();
      const hX = (e.clientX - rect.left - rect.width / 2) * 0.5; 
      const hY = (e.clientY - rect.top - rect.height / 2) * 0.5;
      x.set(hX);
      y.set(hY);
    };

    const handleMouseLeave = () => {
      x.set(0);
      y.set(0);
      setIsHovered(false);
    };

    return (
      <motion.div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onMouseEnter={() => setIsHovered(true)}
        style={{ x: mouseXSpring, y: mouseYSpring, perspective: 1000 }}
        className="relative inline-block"
      >
        {/* Intense Ambient Glow for Primary Button */}
        {variant === 'primary' && !props.disabled && !isLoading && (
          <motion.div 
            animate={{ 
              opacity: isHovered ? 0.8 : 0.4,
              scale: isHovered ? 1.1 : 0.95
            }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 bg-emerald-500 rounded-xl blur-xl transition-all duration-300 pointer-events-none z-0"
          />
        )}
        
        <motion.button
          ref={(node) => {
            buttonRef.current = node;
            if (typeof ref === 'function') ref(node);
            else if (ref) (ref as React.MutableRefObject<HTMLButtonElement | null>).current = node;
          }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95, rotateX: 10 }}
          disabled={isLoading || props.disabled}
          className={cn(
            'relative z-10 inline-flex items-center justify-center rounded-xl font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 focus:ring-offset-black disabled:opacity-50 disabled:pointer-events-none group overflow-hidden',
            {
              'bg-emerald-600 text-white shadow-inner shadow-white/20 border border-emerald-400/50': variant === 'primary',
              'bg-slate-800/80 backdrop-blur-md border border-white/10 text-slate-200 hover:bg-slate-700': variant === 'secondary',
              'border border-slate-700 bg-transparent hover:bg-slate-800 text-slate-200': variant === 'outline',
              'hover:bg-slate-800/50 text-slate-300 hover:text-slate-100': variant === 'ghost',
              'h-9 px-4 text-sm': size === 'sm',
              'h-11 px-6 text-base': size === 'md',
              'h-14 px-8 text-lg': size === 'lg',
              'w-full': className?.includes('w-full')
            },
            className
          )}
          {...props}
        >
          {/* Inner Shimmer */}
          {variant === 'primary' && (
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-[100%] group-hover:animate-[shimmer_1s_infinite]" />
          )}
          <span className="relative z-20 flex items-center">
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {children}
          </span>
        </motion.button>
      </motion.div>
    );
  }
);
Button.displayName = 'Button';
