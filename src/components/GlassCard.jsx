import React from 'react';

export const GlassCard = ({ children, className = '', hover = true }) => {
  return (
    <div
      className={`glassmorphism rounded-2xl p-6 border border-theme-border/40 text-theme-text transition-all duration-300 ${
        hover ? 'hover:-translate-y-1.5 hover:border-brand-primary/30 hover:shadow-premium' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
};

export default GlassCard;
