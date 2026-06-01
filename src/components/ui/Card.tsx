'use client';

import React from 'react';
import { motion } from 'framer-motion';

type CardProps = {
  children: React.ReactNode;
  className?: string;
  hoverGlow?: boolean;
  onClick?: () => void;
};

export default function Card({ children, className = '', hoverGlow = true, onClick }: CardProps) {
  const Component = onClick ? motion.button : motion.div;
  
  return (
    <Component
      onClick={onClick}
      whileHover={onClick ? { scale: 1.01 } : undefined}
      whileTap={onClick ? { scale: 0.99 } : undefined}
      className={`glass-panel rounded-3xl p-6 ${hoverGlow ? 'hover-glow shadow-md hover:shadow-lg' : 'shadow-sm'} ${
        onClick ? 'cursor-pointer text-left w-full focus:outline-none focus:ring-2 focus:ring-primary-blue/40' : ''
      } ${className}`}
    >
      {children}
    </Component>
  );
}
