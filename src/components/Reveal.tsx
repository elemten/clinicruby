import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { EASE_OUT } from '../lib/motion';
import { useMotionReady } from '../lib/MotionReady';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: 'div' | 'header';
}

export const Reveal: React.FC<RevealProps> = ({
  children,
  className = '',
  delay = 0,
  as = 'div',
}) => {
  const reduceMotion = useReducedMotion();
  const motionReady = useMotionReady();
  const Component = as === 'header' ? motion.header : motion.div;

  return (
    <Component
      className={className}
      initial={motionReady ? {
        opacity: reduceMotion ? 1 : 0,
        transform: reduceMotion ? 'none' : 'translateY(12px)',
      } : false}
      whileInView={{ opacity: 1, transform: reduceMotion ? 'none' : 'translateY(0)' }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: reduceMotion ? 0.2 : 0.25, delay: reduceMotion ? 0 : Math.min(delay, 0.04), ease: EASE_OUT }}
      data-reveal=""
      data-reveal-pending={motionReady && !reduceMotion ? 'true' : undefined}
      data-motion="transform"
    >
      {children}
    </Component>
  );
};
