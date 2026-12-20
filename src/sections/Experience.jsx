import React, { useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FaBriefcase, FaGraduationCap } from 'react-icons/fa';
import { timeline } from '../data/portfolioData';
import { GlassCard } from '../components/GlassCard';

// Register GSAP ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

export const Experience = () => {
  const sectionRef = useRef(null);
  const lineRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  useEffect(() => {
    // Animate the vertical drawing line progress as page scrolls
    const element = lineRef.current;
    if (!element) return;

    const anim = gsap.fromTo(
      element,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 60%',
          end: 'bottom 80%',
          scrub: true,
        },
      }
    );

    return () => {
      if (anim.scrollTrigger) anim.scrollTrigger.kill();
      anim.kill();
    };
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="py-20 bg-theme-bg relative overflow-hidden border-t border-theme-border/20"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col items-start text-left mb-16">
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand-primary mb-2">
            05 / History & Achievements
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-theme-text">
            Experience & Education
          </h2>
          <div className="w-12 h-1 bg-brand-primary rounded-full mt-4" />
        </div>

        {/* Timeline container */}
        <div className="relative mt-12 max-w-4xl mx-auto">
          
          {/* Main Background static track line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-theme-border/30 transform md:-translate-x-1/2 pointer-events-none" />

          {/* GSAP drawing line overlay */}
          <div
            ref={lineRef}
            className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2.5px] bg-gradient-to-b from-brand-primary via-indigo-500 to-brand-accent transform md:-translate-x-1/2 origin-top pointer-events-none shadow-[0_0_8px_#7C3AED]"
          />

          {/* Timeline Nodes */}
          <div className="flex flex-col gap-12">
            {timeline.map((item, idx) => {
              const isEven = idx % 2 === 0;
              const isWork = item.type === 'experience';
              
              return (
                <div
                  key={item.id}
                  className={`flex flex-col md:flex-row relative items-start md:items-center ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  
                  {/* Glowing Node Marker Bullet */}
                  <div className="absolute left-4 md:left-1/2 w-8 h-8 rounded-full bg-theme-surface border-2 border-brand-primary transform -translate-x-[15px] md:-translate-x-1/2 flex items-center justify-center text-xs text-brand-primary z-10 shadow-[0_0_10px_rgba(124,58,237,0.3)] hover:scale-125 transition-transform duration-300">
                    {isWork ? <FaBriefcase /> : <FaGraduationCap />}
                  </div>

                  {/* Left spacing for content alignment */}
                  <div className="w-full md:w-1/2 pl-12 md:pl-0 md:px-8">
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? 40 : -40 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ type: 'spring', stiffness: 80, damping: 15, delay: idx * 0.15 }}
                    >
                      <GlassCard className="card-shine p-6 md:p-8 hover:-translate-y-1.5 hover:border-brand-primary/40 hover:shadow-[0_14px_35px_rgba(124,58,237,0.15)] transition-all duration-300 relative">
                        {/* Dynamic duration indicator tag */}
                        <span className="text-xs font-bold uppercase tracking-wider text-brand-accent block mb-2">
                          {item.duration}
                        </span>

                        {/* Node Job / School description headings */}
                        <h3 className="text-xl font-bold text-theme-text mb-1">
                          {item.role}
                        </h3>
                        <div className="flex flex-wrap items-center gap-2 mb-4">
                          <span className="text-sm font-semibold text-brand-primary">
                            {item.company}
                          </span>
                          <span className="text-xs px-2 py-0.5 rounded bg-theme-border/40 border border-theme-border/60 text-theme-muted font-medium">
                            {item.status}
                          </span>
                        </div>

                        {/* Short intro descriptive paragraph */}
                        <p className="text-theme-muted text-xs md:text-sm leading-relaxed mb-4">
                          {item.description}
                        </p>

                        {/* Nested bullets achievements lists */}
                        <div className="flex flex-col gap-2.5 pt-3 border-t border-theme-border/20">
                          {item.achievements.map((bullet, bIdx) => (
                            <div key={bIdx} className="flex gap-2.5 items-start">
                              <span className="w-1.5 h-1.5 rounded-full bg-brand-primary shrink-0 mt-1.5" />
                              <p className="text-xs md:text-sm text-theme-muted leading-relaxed select-none">
                                {bullet}
                              </p>
                            </div>
                          ))}
                        </div>

                      </GlassCard>
                    </motion.div>
                  </div>

                  {/* Empty placeholder divider column on desktop */}
                  <div className="hidden md:block w-1/2" />

                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};

export default Experience;
