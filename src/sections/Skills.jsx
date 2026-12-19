import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { skills } from '../data/portfolioData';
import { GlassCard } from '../components/GlassCard';
import { TiltCard } from '../components/TiltCard';

const categories = [
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend & Database' },
  { id: 'wordpress', label: 'WordPress Core' },
  { id: 'mobile', label: 'Mobile App' },
  { id: 'tools', label: 'Tools & AI' },
];

export const Skills = () => {
  const [activeTab, setActiveTab] = useState('frontend');
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  const activeSkillsList = skills[activeTab] || [];

  return (
    <section 
      id="skills" 
      ref={containerRef}
      className="py-20 bg-theme-bg relative overflow-hidden border-t border-theme-border/20"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col items-start text-left mb-12">
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand-accent mb-2">
            02 / Expertise Details
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-theme-text">
            Technical Skills
          </h2>
          <div className="w-12 h-1 bg-brand-accent rounded-full mt-4" />
        </div>

        {/* Tab Selection Navigation */}
        <div className="flex flex-wrap gap-2.5 mb-12 pb-2 border-b border-theme-border/20">
          {categories.map((cat) => {
            const isActive = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`px-5 py-3.5 rounded-xl text-xs sm:text-sm font-semibold transition-all relative focus:outline-none ${
                  isActive 
                    ? 'text-brand-accent font-bold' 
                    : 'text-theme-muted hover:text-theme-text'
                }`}
              >
                <span className="relative z-10">{cat.label}</span>
                {isActive && (
                  <motion.div
                    layoutId="activeSkillTab"
                    className="absolute inset-0 bg-theme-surface border border-theme-border rounded-xl shadow-premium"
                    transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Interactive Skills Card Grid */}
        <div className="min-h-[260px] relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6"
            >
              {activeSkillsList.map((skill, idx) => {
                const SkillIcon = skill.icon;
                
                // SVG circular progress specs
                const radius = 32;
                const circumference = 2 * Math.PI * radius;
                const offset = circumference - (skill.level / 100) * circumference;

                return (
                  <TiltCard key={skill.name} maxTilt={10}>
                    <GlassCard className="h-full flex flex-col justify-between items-center text-center p-6 border-theme-border/40 hover:border-theme-border group relative overflow-hidden">
                      {/* Glow blur background circles mapping skill colors */}
                      <div 
                        className="absolute -top-12 -right-12 w-24 h-24 rounded-full blur-2xl opacity-0 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none"
                        style={{ backgroundColor: skill.color }}
                      />

                      {/* Icon & Name */}
                      <div className="flex flex-col items-center gap-3">
                        <div 
                          className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl transition-all duration-300"
                          style={{ 
                            color: skill.color, 
                            backgroundColor: `${skill.color}15`,
                            boxShadow: `0 0 15px ${skill.color}10`
                          }}
                        >
                          <SkillIcon />
                        </div>
                        <h4 className="text-md font-bold text-theme-text group-hover:text-brand-accent transition-colors">
                          {skill.name}
                        </h4>
                      </div>

                      {/* Animated circular progress indicator */}
                      <div className="relative w-20 h-20 flex items-center justify-center mt-6">
                        <svg className="w-full h-full transform -rotate-90">
                          {/* Inner ring */}
                          <circle
                            cx="40"
                            cy="40"
                            r={radius}
                            className="stroke-theme-border/30 fill-none"
                            strokeWidth="4"
                          />
                          {/* Colored path ring */}
                          <motion.circle
                            cx="40"
                            cy="40"
                            r={radius}
                            className="fill-none"
                            strokeWidth="4.5"
                            strokeLinecap="round"
                            style={{ 
                              stroke: skill.color,
                              strokeDasharray: circumference,
                              strokeDashoffset: isInView ? offset : circumference,
                            }}
                            transition={{ duration: 1.2, ease: "easeOut" }}
                          />
                        </svg>
                        <span className="absolute text-xs font-extrabold text-theme-text select-none">
                          {skill.level}%
                        </span>
                      </div>

                    </GlassCard>
                  </TiltCard>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Soft Skills Section Panel */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-16 pt-8 border-t border-theme-border/20 flex flex-col items-start"
        >
          <h3 className="text-lg font-bold text-theme-text mb-6">
            Core Professional Attributes
          </h3>
          <div className="flex flex-wrap gap-3">
            {skills.softSkills.map((s, idx) => (
              <span
                key={idx}
                className="px-4.5 py-2.5 text-xs font-semibold rounded-full bg-theme-surface border border-theme-border text-theme-text shadow-premium hover:text-brand-primary hover:border-brand-primary/30 transition-all select-none"
              >
                {s}
              </span>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Skills;
