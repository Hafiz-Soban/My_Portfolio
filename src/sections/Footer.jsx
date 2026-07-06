import React from 'react';
import { FaGithub, FaLinkedin, FaEnvelope, FaArrowUp } from 'react-icons/fa';
import { Magnetic } from '../components/Magnetic';

export const Footer = () => {
  const handleScrollTop = (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 bg-theme-bg border-t border-theme-border/20 relative overflow-hidden select-none">
      
      {/* Glow highlight bottom decoration */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-80 h-32 bg-brand-primary/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10 flex flex-col items-center gap-8">
        
        {/* Back To Top Floating Action */}
        <Magnetic range={40}>
          <a
            href="#home"
            onClick={handleScrollTop}
            className="p-3 rounded-full bg-theme-surface border border-theme-border text-theme-text hover:text-brand-accent hover:border-brand-accent/40 shadow-premium transition-all text-sm flex items-center justify-center focus:outline-none"
            aria-label="Back to top"
            title="Scroll to Top"
          >
            <FaArrowUp />
          </a>
        </Magnetic>

        {/* Brand name & Current coding status */}
        <div className="text-center">
          <h3 className="text-xl font-extrabold tracking-wider text-theme-text">
            SOBAN<span className="text-brand-accent">.</span>
          </h3>
          <p className="text-xs font-semibold text-brand-primary uppercase tracking-widest mt-2">
            WordPress Developer Intern &bull; Aspiring Full Stack Developer
          </p>
        </div>

        {/* Social vectors */}
        <div className="flex items-center gap-4 text-theme-muted">
          {[
            { icon: FaLinkedin, href: 'https://www.linkedin.com/in/soban-hashmani-a771b3333' },
            { icon: FaGithub, href: '#' },
            { icon: FaEnvelope, href: 'mailto:sobanhashmani@gmail.com' }
          ].map((item, idx) => {
            const SocialIcon = item.icon;
            return (
              <Magnetic key={idx} range={30}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 rounded-full bg-theme-surface border border-theme-border text-theme-text hover:text-brand-accent transition-colors text-xs focus:outline-none"
                >
                  <SocialIcon />
                </a>
              </Magnetic>
            );
          })}
        </div>

        {/* Copyright notice */}
        <div className="text-center text-[10px] md:text-xs text-theme-muted pt-4 border-t border-theme-border/20 w-full max-w-md">
          <p>&copy; {currentYear} Hafiz Muhammad Soban. All rights reserved.</p>
          <p className="mt-1 text-[10px] text-theme-muted/70">
            Crafted with React, Tailwind CSS v4 & Framer Motion.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
