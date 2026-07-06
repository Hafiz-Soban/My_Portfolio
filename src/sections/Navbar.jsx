import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBars, FaTimes } from 'react-icons/fa';
import { ThemeToggle } from '../components/ThemeToggle';
import { Magnetic } from '../components/Magnetic';

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      // Background color shift transition
      setIsScrolled(window.scrollY > 20);

      // Section tracker to set active links on scrolling
      const scrollPosition = window.scrollY + 120;
      for (const item of navItems) {
        const target = document.querySelector(item.href);
        if (target) {
          const top = target.offsetTop;
          const height = target.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.href.replace('#', ''));
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setIsOpen(false);
    const target = document.querySelector(href);
    if (target) {
      // Lenis smooth scroll behavior (or native smooth fallback)
      window.scrollTo({
        top: target.offsetTop - 80,
        behavior: 'smooth',
      });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
          isScrolled 
            ? 'py-4 bg-theme-bg/75 border-b border-theme-border/30 backdrop-blur-md shadow-premium' 
            : 'py-6 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-8 flex items-center justify-between">
          
          {/* Logo Branding */}
          <a 
            href="#home" 
            onClick={(e) => handleNavClick(e, '#home')}
            className="text-2xl font-black tracking-wider text-theme-text select-none group"
          >
            SOBAN
            <span className="text-brand-accent group-hover:animate-pulse">.</span>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8">
            <ul className="flex items-center gap-6">
              {navItems.map((item) => {
                const isActive = activeSection === item.href.replace('#', '');
                return (
                  <li key={item.label}>
                    <Magnetic range={40}>
                      <a
                        href={item.href}
                        onClick={(e) => handleNavClick(e, item.href)}
                        className={`text-sm font-medium transition-colors relative py-2 px-1 focus:outline-none ${
                          isActive 
                            ? 'text-brand-accent font-semibold' 
                            : 'text-theme-muted hover:text-theme-text'
                        }`}
                      >
                        {item.label}
                        {isActive && (
                          <motion.div
                            layoutId="activeIndicator"
                            className="absolute bottom-0 left-0 w-full h-[2px] bg-brand-accent rounded-full"
                            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                          />
                        )}
                      </a>
                    </Magnetic>
                  </li>
                );
              })}
            </ul>
            
            {/* Theme Toggle Wrapper */}
            <div className="h-6 w-[1px] bg-theme-border/50" />
            <ThemeToggle />
          </nav>

          {/* Mobile Navigation Trigger & Toggle Wrapper */}
          <div className="flex items-center gap-4 lg:hidden">
            <ThemeToggle />
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2.5 rounded-full bg-theme-surface border border-theme-border text-theme-text focus:outline-none"
              aria-label="Toggle Menu"
            >
              {isOpen ? <FaTimes className="text-lg" /> : <FaBars className="text-lg" />}
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Drawer Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-30 pt-24 bg-theme-bg border-b border-theme-border/30 backdrop-blur-lg lg:hidden"
          >
            <ul className="flex flex-col items-center gap-6 p-6">
              {navItems.map((item) => {
                const isActive = activeSection === item.href.replace('#', '');
                return (
                  <li key={item.label} className="w-full text-center">
                    <a
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.href)}
                      className={`text-lg font-bold block py-2.5 px-4 rounded-xl transition-all ${
                        isActive 
                          ? 'bg-brand-primary/10 text-brand-primary border border-brand-primary/20' 
                          : 'text-theme-muted hover:text-theme-text hover:bg-theme-surface'
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
