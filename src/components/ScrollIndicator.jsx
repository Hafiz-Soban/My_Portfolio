import React from 'react';
import { useScrollProgress } from '../hooks/useScrollProgress';

export const ScrollIndicator = () => {
  const progress = useScrollProgress();

  return (
    <div className="fixed top-0 left-0 w-full h-[3px] bg-theme-border/20 z-[99999] pointer-events-none">
      <div 
        className="h-full bg-gradient-to-r from-brand-primary to-brand-accent transition-all duration-75 rounded-r-full shadow-[0_0_8px_#06B6D4]"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
};

export default ScrollIndicator;
