import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { personalInfo } from '../data/portfolioData';
import { GlassCard } from '../components/GlassCard';

export const About = () => {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 100, damping: 15 }
    }
  };

  return (
    <section 
      id="about" 
      ref={containerRef}
      className="py-20 bg-theme-bg relative overflow-hidden border-t border-theme-border/20"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="flex flex-col items-start text-left mb-16">
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand-primary mb-2">
            01 / Professional Journey
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-theme-text">
            About Me
          </h2>
          <div className="w-12 h-1 bg-brand-primary rounded-full mt-4" />
        </div>

        {/* Grid Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start"
        >
          
          {/* Left Column: Biography & Stats */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            <motion.div variants={itemVariants}>
              <h3 className="text-xl md:text-2xl font-bold text-theme-text mb-4">
                Who I Am
              </h3>
              <p className="text-theme-muted text-sm md:text-base leading-relaxed mb-4">
                {personalInfo.bio}
              </p>
              <p className="text-theme-muted text-sm md:text-base leading-relaxed">
                My objective is to always bridge the gap between creative visual designs and robust production-ready code. I approach development with high analytical rigor, testing edge cases, responsiveness, and performance parameters thoroughly.
              </p>
            </motion.div>

            {/* Stats Grid */}
            <motion.div 
              variants={itemVariants} 
              className="grid grid-cols-2 gap-4"
            >
              {personalInfo.stats.map((stat, idx) => (
                <GlassCard 
                  key={idx} 
                  className="flex flex-col items-start gap-1 p-5 relative overflow-hidden group hover:border-brand-accent/30"
                >
                  {/* Subtle hover background highlight */}
                  <div className="absolute top-0 right-0 w-24 h-24 rounded-full bg-brand-accent/5 blur-2xl group-hover:scale-150 transition-transform duration-500" />
                  
                  <span className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-accent tracking-tight select-none">
                    {stat.value}
                  </span>
                  <span className="text-xs md:text-sm font-semibold text-theme-muted group-hover:text-theme-text transition-colors">
                    {stat.label}
                  </span>
                </GlassCard>
              ))}
            </motion.div>
          </div>

          {/* Right Column: Highlights & Fun Facts */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <motion.div variants={itemVariants}>
              <h3 className="text-xl md:text-2xl font-bold text-theme-text mb-4">
                Fun Profile Facts
              </h3>
              
              {/* Fun Facts list */}
              <div className="flex flex-col gap-4">
                {personalInfo.funFacts.map((fact, idx) => (
                  <GlassCard 
                    key={idx} 
                    className="p-4 border-l-4 border-l-brand-primary hover:border-l-brand-accent transition-all duration-300"
                    hover={false}
                  >
                    <div className="flex gap-3.5 items-start">
                      <span className="flex items-center justify-center w-5 h-5 rounded-full bg-brand-primary/10 text-brand-primary text-xs font-bold shrink-0 mt-0.5 select-none">
                        {idx + 1}
                      </span>
                      <p className="text-xs md:text-sm text-theme-muted leading-relaxed select-none">
                        {fact}
                      </p>
                    </div>
                  </GlassCard>
                ))}
              </div>
            </motion.div>
          </div>

        </motion.div>

      </div>
    </section>
  );
};

export default About;
