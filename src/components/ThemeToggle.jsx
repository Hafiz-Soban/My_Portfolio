import React from 'react';
import { motion } from 'framer-motion';
import { FaSun, FaMoon } from 'react-icons/fa';
import { useTheme } from '../contexts/ThemeContext';

export const ThemeToggle = () => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="p-3 rounded-full bg-theme-surface border border-theme-border text-theme-text shadow-premium hover:text-brand-accent transition-colors duration-200 relative overflow-hidden focus:outline-none w-11 h-11 flex items-center justify-center"
      aria-label="Toggle Theme"
    >
      <motion.div
        initial={false}
        animate={{
          y: isDark ? 40 : 0,
          opacity: isDark ? 0 : 1,
          rotate: isDark ? 90 : 0
        }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="absolute flex items-center justify-center"
      >
        <FaSun className="text-lg text-yellow-500" />
      </motion.div>
      <motion.div
        initial={false}
        animate={{
          y: isDark ? 0 : -40,
          opacity: isDark ? 1 : 0,
          rotate: isDark ? 0 : -90
        }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="absolute flex items-center justify-center"
      >
        <FaMoon className="text-lg text-brand-accent" />
      </motion.div>
    </button>
  );
};

export default ThemeToggle;
