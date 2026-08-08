import React, { useRef } from 'react';
import { cn } from '../../lib/utils';
import { motion, useMotionValue, useSpring, useTransform, useMotionTemplate } from 'framer-motion';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  glass?: boolean;
  interactive?: boolean;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, glass, interactive, children, ...props }, ref) => {
    const cardRef = useRef<HTMLDivElement>(null);
    
    // Tilt physics
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
    const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });
    
    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["5deg", "-5deg"]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-5deg", "5deg"]);
    
    // Spotlight physics
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);
    const spotlightX = useSpring(mouseX, { stiffness: 300, damping: 40 });
    const spotlightY = useSpring(mouseY, { stiffness: 300, damping: 40 });

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
      if (!cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      
      // For tilt
      const width = rect.width;
      const height = rect.height;
      const mX = e.clientX - rect.left;
      const mY = e.clientY - rect.top;
      x.set(mX / width - 0.5);
      y.set(mY / height - 0.5);
      
      // For spotlight
      mouseX.set(mX);
      mouseY.set(mY);
    };

    const handleMouseLeave = () => {
      x.set(0);
      y.set(0);
    };

    const innerContent = (
      <div
        ref={interactive ? undefined : ref}
        onMouseMove={interactive ? handleMouseMove : undefined}
        onMouseLeave={interactive ? handleMouseLeave : undefined}
        className={cn(
          'rounded-2xl border border-white/5 bg-zinc-950/60 backdrop-blur-xl shadow-2xl overflow-hidden h-full w-full relative z-10 group/card transition-colors',
          glass && 'backdrop-blur-2xl bg-white/5',
          interactive && 'cursor-pointer hover:border-emerald-500/30',
          className
        )}
        {...props}
      >
        {interactive && (
          <motion.div
            className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition duration-500 group-hover/card:opacity-100 z-0"
            style={{
              background: useMotionTemplate`
                radial-gradient(
                  400px circle at ${spotlightX}px ${spotlightY}px,
                  rgba(0, 255, 183, 0.15),
                  transparent 80%
                )
              `,
            }}
          />
        )}
        {/* Content */ }
        <div className="relative z-10 h-full flex flex-col w-full">
          {children}
        </div>
      </div>
    );

    if (interactive) {
      return (
        <motion.div
          ref={cardRef}
          style={{
            rotateX,
            rotateY,
            transformStyle: "preserve-3d",
            perspective: 1200,
          }}
          className="relative h-full w-full"
        >
          {innerContent}
        </motion.div>
      );
    }

    return innerContent;
  }
);
Card.displayName = 'Card';
