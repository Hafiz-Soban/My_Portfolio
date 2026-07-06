import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { FaHome } from 'react-icons/fa';
import { ParticleBackground } from '../components/ParticleBackground';
import { Magnetic } from '../components/Magnetic';
import { GlassCard } from '../components/GlassCard';

export const NotFound = () => {
  return (
    <>
      <Helmet>
        <title>404 - Page Not Found | Soban Anjum</title>
        <meta name="robots" content="noindex, follow" />
      </Helmet>

      <div className="relative min-h-screen flex items-center justify-center p-6 text-center select-none overflow-hidden">
        {/* Floating particles background */}
        <ParticleBackground />

        {/* 404 Glass Box Panel */}
        <GlassCard className="max-w-md w-full p-8 md:p-12 border-theme-border/40 flex flex-col items-center shadow-2xl relative z-10">
          
          <h1 className="text-8xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-accent glow-text-primary animate-pulse select-none">
            404
          </h1>
          
          <h2 className="text-2xl font-bold text-theme-text mt-4 mb-2 select-none">
            Lost In Space?
          </h2>
          
          <p className="text-theme-muted text-xs md:text-sm leading-relaxed mb-8 select-none">
            The page you are trying to visit does not exist, has been removed, or is temporarily unavailable.
          </p>

          {/* Magnetic redirect trigger */}
          <Magnetic range={40}>
            <Link
              to="/"
              className="flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-brand-primary text-white font-bold text-sm shadow-[0_0_15px_rgba(124,58,237,0.3)] hover:opacity-90 transition-opacity focus:outline-none"
            >
              <FaHome className="text-sm" /> Return to Home
            </Link>
          </Magnetic>

        </GlassCard>
      </div>
    </>
  );
};

export default NotFound;
