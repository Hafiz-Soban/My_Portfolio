import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaQuoteLeft, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { testimonials } from '../data/portfolioData';
import { GlassCard } from '../components/GlassCard';

export const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right
  const timerRef = useRef(null);

  const startAutoplay = () => {
    stopAutoplay();
    timerRef.current = setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
    }, 6000);
  };

  const stopAutoplay = () => {
    if (timerRef.current) clearInterval(timerRef.current);
  };

  useEffect(() => {
    startAutoplay();
    return () => stopAutoplay();
  }, [activeIndex]);

  const handlePrev = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  // Slider animation states
  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 120 : -120,
      opacity: 0,
      scale: 0.95
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: { duration: 0.4, ease: 'easeOut' }
    },
    exit: (dir) => ({
      x: dir > 0 ? -120 : 120,
      opacity: 0,
      scale: 0.95,
      transition: { duration: 0.4, ease: 'easeIn' }
    })
  };

  const current = testimonials[activeIndex];

  return (
    <section 
      className="py-20 bg-theme-bg relative overflow-hidden border-t border-theme-border/20"
      onMouseEnter={stopAutoplay}
      onMouseLeave={startAutoplay}
    >
      <div className="max-w-4xl mx-auto px-6 md:px-8 relative z-10 flex flex-col items-center">
        
        {/* Heading */}
        <div className="flex flex-col items-center text-center mb-16 select-none">
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand-primary mb-2">
            07 / Client Reviews
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-theme-text">
            Testimonials
          </h2>
          <div className="w-12 h-1 bg-brand-primary rounded-full mt-4" />
        </div>

        {/* Carousel Slider Panel */}
        <div className="w-full relative min-h-[300px] flex items-center justify-center">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={activeIndex}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="w-full"
            >
              <GlassCard className="p-8 md:p-10 border-theme-border/40 hover:border-brand-primary/20 shadow-2xl relative select-none">
                
                {/* Floating quote symbol decoration */}
                <span className="absolute top-6 right-8 text-brand-primary/10 text-6xl md:text-7xl pointer-events-none">
                  <FaQuoteLeft />
                </span>

                <div className="flex flex-col md:flex-row gap-8 items-center md:items-start text-center md:text-left">
                  
                  {/* Client Avatar Image */}
                  <div className="w-20 h-20 rounded-2xl overflow-hidden border-2 border-brand-accent/30 shrink-0 shadow-lg select-none">
                    <img 
                      src={current.avatar} 
                      alt={current.name} 
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Quote Body text and Client Info */}
                  <div className="flex-1">
                    <p className="text-theme-muted text-sm md:text-base italic leading-relaxed mb-6">
                      "{current.quote}"
                    </p>
                    
                    <div>
                      <h4 className="text-md md:text-lg font-bold text-theme-text">
                        {current.name}
                      </h4>
                      <p className="text-xs font-semibold text-brand-accent uppercase tracking-wider mt-1">
                        {current.role} &bull; <span className="text-theme-muted">{current.company}</span>
                      </p>
                    </div>
                  </div>

                </div>

              </GlassCard>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation Buttons and Indicators */}
        <div className="flex items-center justify-between w-full max-w-[200px] mt-8">
          <button
            onClick={handlePrev}
            className="p-3 rounded-full bg-theme-surface border border-theme-border text-theme-text hover:text-brand-accent hover:border-brand-accent/40 transition-colors focus:outline-none"
            aria-label="Previous testimonial"
          >
            <FaChevronLeft className="text-xs" />
          </button>

          {/* Dot navigation indicators */}
          <div className="flex gap-2">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setDirection(idx > activeIndex ? 1 : -1);
                  setActiveIndex(idx);
                }}
                className={`w-2 h-2 rounded-full transition-all ${
                  idx === activeIndex ? 'w-5 bg-brand-primary' : 'bg-theme-border/60 hover:bg-theme-text'
                }`}
                aria-label={`Go to testimonial ${idx + 1}`}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            className="p-3 rounded-full bg-theme-surface border border-theme-border text-theme-text hover:text-brand-accent hover:border-brand-accent/40 transition-colors focus:outline-none"
            aria-label="Next testimonial"
          >
            <FaChevronRight className="text-xs" />
          </button>
        </div>

      </div>
    </section>
  );
};

export default Testimonials;
