'use client';
import { motion } from 'framer-motion';
import React from 'react';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'left' | 'right';
  style?: React.CSSProperties;
}

const GlassCard: React.FC<GlassCardProps> = ({ children, className = '', delay = 0, direction = 'up', style = {} }) => {
  const variants = {
    hidden: {
      opacity: 0,
      y: direction === 'up' ? 30 : 0,
      x: direction === 'left' ? -30 : direction === 'right' ? 30 : 0,
      scale: 0.98, // Reduced scale delta for less browser repaint work
    },
    visible: {
      opacity: 1,
      y: 0,
      x: 0,
      scale: 1,
      transition: {
        duration: 0.6, // Faster duration feels snappier and locks resources for less time
        delay: delay * 0.5, // Reduce delay to prevent "waiting" feel
        ease: "easeOut" as const
      }
    }
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      variants={variants}
      className={`glass-panel ${className}`}
      style={{
        padding: '24px',
        willChange: 'opacity, transform', // Hint to browser for GPU layering
        backfaceVisibility: 'hidden', // Prevent flickering
        ...style
      }}
    >
      {children}
    </motion.div>
  );
};

export default GlassCard;
