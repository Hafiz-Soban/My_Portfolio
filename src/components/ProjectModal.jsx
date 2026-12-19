import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaGithub, FaExternalLinkAlt, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

export const ProjectModal = ({ project, isOpen, onClose }) => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  // Reset image slider when switching projects
  useEffect(() => {
    setActiveImageIndex(0);
  }, [project]);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.documentElement.classList.add('lenis-stopped');
    } else {
      document.documentElement.classList.remove('lenis-stopped');
    }
    return () => {
      document.documentElement.classList.remove('lenis-stopped');
    };
  }, [isOpen]);

  if (!project) return null;

  const handlePrevImage = (e) => {
    e.stopPropagation();
    setActiveImageIndex((prev) => 
      prev === 0 ? project.screenshots.length - 1 : prev - 1
    );
  };

  const handleNextImage = (e) => {
    e.stopPropagation();
    setActiveImageIndex((prev) => 
      prev === project.screenshots.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4 md:p-6 overflow-y-auto">
          {/* Backdrop Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#050816]/80 backdrop-blur-md"
          />

          {/* Modal Container Card */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 30 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 30 }}
            transition={{ type: 'spring', duration: 0.5, bounce: 0.2 }}
            className="relative w-full max-w-5xl bg-theme-surface border border-theme-border rounded-3xl overflow-hidden shadow-2xl z-10 max-h-[90vh] flex flex-col"
          >
            {/* Header close button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-full bg-theme-bg/60 border border-theme-border/40 text-theme-text hover:text-brand-accent transition-colors z-20 focus:outline-none"
              aria-label="Close modal"
            >
              <FaTimes className="text-lg" />
            </button>

            {/* Scrollable Modal Content */}
            <div className="overflow-y-auto flex-1 custom-scrollbar">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-6 md:p-8">
                
                {/* Left Side: Full-Page Scrollable Screenshot Preview */}
                <div className="lg:col-span-7 flex flex-col gap-4">
                  <div className="relative h-[320px] sm:h-[400px] md:h-[460px] bg-[#070b18] rounded-2xl overflow-y-auto custom-scrollbar group select-none border border-theme-border/40">
                    <img
                      src={project.screenshots[activeImageIndex]}
                      alt={`${project.title} screenshot ${activeImageIndex + 1}`}
                      className="w-full h-auto block"
                    />

                    {/* Carousel Nav Controls */}
                    {project.screenshots.length > 1 && (
                      <>
                        <button
                          onClick={handlePrevImage}
                          className="sticky left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-theme-bg/85 border border-theme-border/50 text-white hover:text-brand-accent transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100"
                        >
                          <FaChevronLeft className="text-xs" />
                        </button>
                        <button
                          onClick={handleNextImage}
                          className="sticky right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-theme-bg/85 border border-theme-border/50 text-white hover:text-brand-accent transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100"
                        >
                          <FaChevronRight className="text-xs" />
                        </button>

                        {/* Dot indicator indicators */}
                        <div className="sticky bottom-4 left-1/2 -translate-x-1/2 flex justify-center gap-2">
                          {project.screenshots.map((_, idx) => (
                            <button
                              key={idx}
                              onClick={(e) => { e.stopPropagation(); setActiveImageIndex(idx); }}
                              className={`w-2 h-2 rounded-full transition-all ${
                                idx === activeImageIndex ? 'w-5 bg-brand-accent' : 'bg-white/40'
                              }`}
                            />
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                  
                  {/* Long Description and Features */}
                  <div>
                    <h3 className="text-xl font-bold text-theme-text mb-2">About The Project</h3>
                    <p className="text-theme-muted text-sm leading-relaxed mb-4">{project.details}</p>
                    
                    <h4 className="text-md font-bold text-theme-text mb-2">Key Features</h4>
                    <ul className="list-disc pl-5 text-theme-muted text-sm space-y-1.5">
                      {project.features.map((feature, idx) => (
                        <li key={idx}>{feature}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Right Side: Metadata / Tech Info / Links */}
                <div className="lg:col-span-5 flex flex-col gap-6">
                  {/* Title & Metadata Card */}
                  <div>
                    <span className="px-3 py-1 text-xs font-semibold uppercase tracking-wider rounded-full bg-brand-primary/10 text-brand-primary border border-brand-primary/20">
                      {project.category}
                    </span>
                    <h2 className="text-2xl md:text-3xl font-extrabold text-theme-text mt-3">
                      {project.title}
                    </h2>
                  </div>

                  {/* Project details card */}
                  <div className="p-5 rounded-2xl bg-theme-bg/60 border border-theme-border/50 flex flex-col gap-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-theme-muted">Duration:</span>
                      <span className="font-medium text-theme-text">{project.duration}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-theme-muted">Status:</span>
                      <span className={`font-semibold ${
                        project.status === 'Completed' ? 'text-brand-success' : 'text-brand-warning'
                      }`}>
                        {project.status}
                      </span>
                    </div>
                  </div>

                  {/* Tech stack badges */}
                  <div>
                    <h4 className="text-sm font-bold uppercase tracking-wider text-theme-muted mb-2.5">
                      Technologies Used
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((t, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1.5 text-xs font-medium bg-theme-hover border border-theme-border text-theme-text rounded-lg"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Challenges & Solutions */}
                  <div className="flex flex-col gap-4">
                    <div className="p-4 rounded-xl border border-brand-error/20 bg-brand-error/5">
                      <h4 className="text-sm font-bold text-brand-error mb-1">The Challenge</h4>
                      <p className="text-xs text-theme-muted leading-relaxed">{project.challenges}</p>
                    </div>
                    <div className="p-4 rounded-xl border border-brand-success/20 bg-brand-success/5">
                      <h4 className="text-sm font-bold text-brand-success mb-1">The Solution</h4>
                      <p className="text-xs text-theme-muted leading-relaxed">{project.solutions}</p>
                    </div>
                  </div>

                  {/* Action link buttons */}
                  <div className="flex gap-4 mt-auto">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-theme-hover border border-theme-border text-theme-text hover:bg-theme-border hover:text-brand-accent transition-colors font-medium text-sm focus:outline-none"
                      >
                        <FaGithub /> GitHub
                      </a>
                    )}
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-brand-primary text-white hover:opacity-90 transition-opacity font-semibold text-sm shadow-[0_0_15px_rgba(124,58,237,0.3)] focus:outline-none"
                      >
                        Live Demo <FaExternalLinkAlt className="text-xs" />
                      </a>
                    )}
                  </div>

                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ProjectModal;
