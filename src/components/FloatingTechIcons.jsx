import React from 'react';
import { motion } from 'framer-motion';
import { FaReact, FaWordpress, FaJsSquare, FaGithub } from 'react-icons/fa';
import { SiFlutter, SiLaravel } from 'react-icons/si';

export const FloatingTechIcons = () => {
  const icons = [
    { icon: FaReact, color: 'text-[#61DAFB] shadow-[0_0_15px_rgba(97,218,251,0.15)]', top: '15%', left: '8%', duration: 4.2, delay: 0 },
    { icon: SiFlutter, color: 'text-[#02569B] shadow-[0_0_15px_rgba(2,86,155,0.15)]', top: '22%', right: '10%', duration: 5.0, delay: 0.6 },
    { icon: FaWordpress, color: 'text-[#21759B] shadow-[0_0_15px_rgba(33,117,155,0.15)]', top: '68%', left: '12%', duration: 6.2, delay: 1.2 },
    { icon: FaJsSquare, color: 'text-[#F7DF1E] shadow-[0_0_15px_rgba(247,223,30,0.15)]', top: '78%', right: '15%', duration: 4.8, delay: 0.3 },
    { icon: SiLaravel, color: 'text-[#FF2D20] shadow-[0_0_15px_rgba(255,45,32,0.15)]', top: '48%', right: '8%', duration: 5.6, delay: 0.9 },
    { icon: FaGithub, color: 'text-[#A855F7] shadow-[0_0_15px_rgba(168,85,247,0.15)]', top: '58%', left: '6%', duration: 5.2, delay: 0.4 },
  ];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 hidden md:block">
      {icons.map((item, idx) => {
        const IconComponent = item.icon;
        return (
          <motion.div
            key={idx}
            className={`absolute p-3 rounded-full bg-theme-surface/40 border border-theme-border/20 backdrop-blur-md text-2xl md:text-3xl ${item.color} flex items-center justify-center`}
            style={{ 
              top: item.top, 
              left: item.left || 'auto', 
              right: item.right || 'auto' 
            }}
            animate={{
              y: [0, -18, 0],
              rotate: [0, 8, -8, 0],
              scale: [1, 1.05, 0.95, 1]
            }}
            transition={{
              duration: item.duration,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut",
              delay: item.delay
            }}
          >
            <IconComponent />
          </motion.div>
        );
      })}
    </div>
  );
};

export default FloatingTechIcons;
