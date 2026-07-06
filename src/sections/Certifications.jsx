import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FaCertificate, FaExternalLinkAlt } from 'react-icons/fa';
import { certifications } from '../data/portfolioData';
import { GlassCard } from '../components/GlassCard';
import { TiltCard } from '../components/TiltCard';

export const Certifications = () => {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 100, damping: 15 }
    }
  };

  return (
    <section 
      ref={containerRef}
      className="py-20 bg-theme-bg relative overflow-hidden border-t border-theme-border/20"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="flex flex-col items-start text-left mb-16">
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand-accent mb-2">
            06 / Verified Credentials
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-theme-text">
            Certifications
          </h2>
          <div className="w-12 h-1 bg-brand-accent rounded-full mt-4" />
        </div>

        {/* Certifications Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {certifications.map((cert) => (
            <motion.div key={cert.id} variants={itemVariants}>
              <TiltCard maxTilt={10} className="h-full">
                <GlassCard className="h-full flex flex-col justify-between p-6 border-theme-border/40 hover:border-brand-primary/30 group relative overflow-hidden">
                  
                  {/* Left Top decorative color flash orbs */}
                  <div className={`absolute -top-12 -right-12 w-24 h-24 rounded-full bg-gradient-to-br ${cert.badgeColor} blur-2xl opacity-10 group-hover:scale-150 transition-transform duration-500 pointer-events-none`} />

                  <div>
                    {/* Glowing certification symbol badge wrapper */}
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${cert.badgeColor} text-white flex items-center justify-center text-lg mb-5 shadow-lg select-none`}>
                      <FaCertificate />
                    </div>

                    {/* Cert Title and Issuers */}
                    <h3 className="text-md font-bold text-theme-text group-hover:text-brand-accent transition-colors leading-snug mb-2">
                      {cert.title}
                    </h3>
                    <p className="text-xs font-semibold text-brand-primary mb-1">
                      {cert.issuer}
                    </p>
                  </div>

                  {/* Dates & External Redirect Link */}
                  <div className="flex items-center justify-between mt-6 pt-4 border-t border-theme-border/20">
                    <span className="text-[10px] text-theme-muted font-medium">
                      {cert.issueDate}
                    </span>
                    <a
                      href={cert.link}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2 rounded-lg bg-theme-surface border border-theme-border text-theme-muted group-hover:text-brand-accent group-hover:border-brand-accent/40 transition-colors text-xs focus:outline-none"
                      title="Verify Credential"
                    >
                      <FaExternalLinkAlt />
                    </a>
                  </div>

                </GlassCard>
              </TiltCard>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default Certifications;
