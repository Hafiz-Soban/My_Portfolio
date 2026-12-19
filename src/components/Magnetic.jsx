import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';

export const Magnetic = ({ children, range = 60 }) => {
  const ref = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (!ref.current) return;

    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    
    // Middle point coordinate calculation
    const centerX = left + width / 2;
    const centerY = top + height / 2;

    // Displacement vector
    const dx = clientX - centerX;
    const dy = clientY - centerY;

    // Displacement magnitude
    const distance = Math.sqrt(dx * dx + dy * dy);

    if (distance < range) {
      // Attract element using fractional force factor (e.g., 35%)
      const forceFactor = 0.35;
      setPosition({ x: dx * forceFactor, y: dy * forceFactor });
    } else {
      // Revert when cursor exits threshold radius
      setPosition({ x: 0, y: 0 });
    }
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: 'spring', stiffness: 160, damping: 14, mass: 0.1 }}
      className="inline-block"
    >
      {children}
    </motion.div>
  );
};

export default Magnetic;
