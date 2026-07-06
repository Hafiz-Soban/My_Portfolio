import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaEye } from 'react-icons/fa';
import { projects } from '../data/portfolioData';
import { GlassCard } from '../components/GlassCard';
import { TiltCard } from '../components/TiltCard';
import { ProjectModal } from '../components/ProjectModal';

const categories = ['All', 'Web', 'Mobile', 'WordPress'];

export const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredProjects = activeFilter === 'All'
    ? projects
    : projects.filter(p => p.category === activeFilter);

  const handleOpenModal = (project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  return (
    <section 
      id="projects" 
      className="py-20 bg-theme-bg relative overflow-hidden border-t border-theme-border/20"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        
        {/* Header Heading */}
        <div className="flex flex-col items-start text-left mb-12">
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand-primary mb-2">
            03 / Showcase Portfolio
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-theme-text">
            Featured Projects
          </h2>
          <div className="w-12 h-1 bg-brand-primary rounded-full mt-4" />
        </div>

        {/* Filter Navigation Category Tabs */}
        <div className="flex flex-wrap gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-6 py-2.5 rounded-full text-xs md:text-sm font-semibold transition-all relative focus:outline-none ${
                activeFilter === cat 
                  ? 'text-white bg-brand-primary shadow-[0_0_15px_rgba(124,58,237,0.35)]' 
                  : 'text-theme-muted bg-theme-surface border border-theme-border hover:text-theme-text'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid layout */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.35, ease: 'easeInOut' }}
              >
                <TiltCard maxTilt={6} className="h-full">
                  <GlassCard 
                    className="p-0 border-theme-border/40 hover:border-brand-primary/30 flex flex-col h-full group overflow-hidden cursor-pointer"
                    hover={false}
                    onClick={() => handleOpenModal(project)}
                  >
                    
                    {/* Media Image display block with hover zoom overlay */}
                    <div className="relative h-60 overflow-hidden select-none border-b border-theme-border/30">
                      <img 
                        src={project.image} 
                        alt={project.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                      />
                      {/* Dark overlay backdrop */}
                      <div className="absolute inset-0 bg-[#050816]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px]">
                        <span className="p-3.5 rounded-full bg-brand-primary text-white text-md shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                          <FaEye />
                        </span>
                      </div>
                      
                      {/* Floating Category tag badge */}
                      <span className="absolute top-4 left-4 px-3 py-1 text-[10px] font-bold uppercase tracking-wider rounded-full bg-[#050816]/75 border border-white/10 text-brand-accent backdrop-blur-sm">
                        {project.category}
                      </span>
                    </div>

                    {/* Project text details */}
                    <div className="p-6 flex flex-col flex-1">
                      <h3 className="text-xl font-bold text-theme-text group-hover:text-brand-accent transition-colors mb-2">
                        {project.title}
                      </h3>
                      <p className="text-theme-muted text-xs md:text-sm leading-relaxed mb-6 flex-1 line-clamp-2">
                        {project.description}
                      </p>

                      {/* Stack badges list */}
                      <div className="flex flex-wrap gap-1.5 mb-6">
                        {project.tech.slice(0, 4).map((techName) => (
                          <span 
                            key={techName}
                            className="px-2.5 py-1 text-[10px] font-semibold tracking-wide bg-theme-hover border border-theme-border text-theme-muted rounded-md"
                          >
                            {techName}
                          </span>
                        ))}
                        {project.tech.length > 4 && (
                          <span className="px-2.5 py-1 text-[10px] font-semibold tracking-wide bg-theme-hover border border-theme-border text-theme-muted rounded-md">
                            +{project.tech.length - 4}
                          </span>
                        )}
                      </div>

                      {/* Direct External Links block */}
                      <div className="flex items-center gap-4 mt-auto">
                        <button
                          onClick={(e) => { e.stopPropagation(); handleOpenModal(project); }}
                          className="text-xs font-bold text-brand-accent hover:underline flex items-center gap-1.5 focus:outline-none"
                        >
                          View Case Study <FaEye />
                        </button>
                        
                        <div className="flex items-center gap-2 ml-auto">
                          {project.github && (
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="p-2.5 rounded-full bg-theme-surface border border-theme-border text-theme-text hover:text-brand-accent hover:border-brand-accent/40 transition-all focus:outline-none"
                              title="Github Repository"
                            >
                              <FaGithub className="text-sm" />
                            </a>
                          )}
                          {project.demo && (
                            <a
                              href={project.demo}
                              target="_blank"
                              rel="noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="p-2.5 rounded-full bg-theme-surface border border-theme-border text-theme-text hover:text-brand-accent hover:border-brand-accent/40 transition-all focus:outline-none"
                              title="Live Demo"
                            >
                              <FaExternalLinkAlt className="text-xs" />
                            </a>
                          )}
                        </div>
                      </div>

                    </div>

                  </GlassCard>
                </TiltCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>

      {/* Case Study Details Modal Overlay */}
      <ProjectModal 
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />

    </section>
  );
};

export default Projects;
