import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { 
  FaCode, FaWordpress, FaMobileAlt, FaDatabase, FaPaintBrush 
} from 'react-icons/fa';
import { services } from '../data/portfolioData';
import { GlassCard } from '../components/GlassCard';
import { TiltCard } from '../components/TiltCard';

// Helper to map icon string database key to actual React Icon components
const iconMap = {
  FaCode: FaCode,
  FaWordpress: FaWordpress,
  FaMobile: FaMobileAlt,
  FaDatabase: FaDatabase,
  FaPaintBrush: FaPaintBrush
};

export const Services = () => {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 35 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 100, damping: 15 }
    }
  };

  return (
    <section 
      id="services" 
      ref={containerRef}
      className="py-20 bg-theme-bg relative overflow-hidden border-t border-theme-border/20"
    >
      {/* Dynamic blurred radial glow orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-brand-accent/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        
        {/* Title Heading */}
        <div className="flex flex-col items-start text-left mb-16">
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand-accent mb-2">
            04 / Custom Offerings
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-theme-text">
            Services I Offer
          </h2>
          <div className="w-12 h-1 bg-brand-accent rounded-full mt-4" />
        </div>

        {/* Services Flex Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service) => {
            const IconComponent = iconMap[service.icon] || FaCode;
            
            return (
              <motion.div key={service.id} variants={cardVariants}>
                <TiltCard maxTilt={10} className="h-full">
                  <GlassCard className="card-shine h-full flex flex-col items-start p-8 border-theme-border/40 hover:-translate-y-1.5 hover:border-brand-primary/40 hover:shadow-[0_16px_38px_rgba(124,58,237,0.15)] transition-all duration-300 group relative overflow-hidden">
                    {/* Corner gradient backdrop lights */}
                    <div className="absolute -top-12 -right-12 w-24 h-24 rounded-full bg-brand-primary/5 blur-2xl group-hover:scale-150 transition-transform duration-500 pointer-events-none" />
                    
                    {/* Glowing Circular Icon wrapper */}
                    <div className="w-14 h-14 rounded-2xl bg-brand-primary/10 text-brand-primary flex items-center justify-center text-3xl group-hover:bg-brand-primary group-hover:text-white group-hover:scale-110 group-hover:-rotate-3 transition-all duration-300 shadow-[0_0_15px_rgba(124,58,237,0.15)] mb-6 select-none">
                      <IconComponent />
                    </div>

                    {/* Service title and descriptions */}
                    <h3 className="text-xl font-bold text-theme-text group-hover:text-brand-accent transition-colors mb-3">
                      {service.title}
                    </h3>
                    
                    <p className="text-theme-muted text-xs md:text-sm leading-relaxed mb-4 flex-1">
                      {service.description}
                    </p>

                    <div className="w-full pt-4 border-t border-theme-border/20 text-left relative">
                      <p className="text-xs text-theme-muted group-hover:text-theme-text transition-colors leading-relaxed">
                        {service.details}
                      </p>
                      <span className="block h-[2px] w-0 group-hover:w-full bg-gradient-to-r from-brand-primary to-brand-accent transition-all duration-500 mt-4 rounded-full" />
                    </div>

                  </GlassCard>
                </TiltCard>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
};

export default Services;
