import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaLock, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { projects } from '../data/portfolioData';
import { GlassCard } from '../components/GlassCard';
import { ProjectModal } from '../components/ProjectModal';

const categories = ['All', 'WordPress', 'Shopify'];
const PROJECTS_PER_PAGE = 4;

const getDomain = (url) => {
  if (!url || url === '#') return 'preview.local';
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
};

export const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredProjects = activeFilter === 'All'
    ? projects
    : projects.filter((p) => p.category === activeFilter);

  const totalPages = Math.ceil(filteredProjects.length / PROJECTS_PER_PAGE);
  const paginatedProjects = filteredProjects.slice(
    (currentPage - 1) * PROJECTS_PER_PAGE,
    currentPage * PROJECTS_PER_PAGE
  );

  const handleFilterChange = (cat) => {
    setActiveFilter(cat);
    setCurrentPage(1);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    const section = document.querySelector('#projects');
    if (section) {
      window.scrollTo({
        top: section.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  };

  const handleOpenModal = (project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  return (
    <section
      id="projects"
      className="py-24 bg-theme-bg relative overflow-hidden border-t border-theme-border/20"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">

        {/* Header Heading & Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div className="flex flex-col items-start text-left max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand-primary mb-2">
              03 / Selected Works
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-theme-text tracking-tight">
              Featured Projects
            </h2>
            <div className="w-12 h-1 bg-brand-primary rounded-full mt-4 mb-4" />
            <p className="text-theme-muted text-sm md:text-base leading-relaxed">
              Live client websites crafted with clean layouts, responsive grids, and conversion-focused user experiences. Hover any preview to scroll the full page.
            </p>
          </div>

          {/* Filter Navigation Category Tabs */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const count = cat === 'All'
                ? projects.length
                : projects.filter((p) => p.category === cat).length;
              return (
                <button
                  key={cat}
                  onClick={() => handleFilterChange(cat)}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs md:text-sm font-semibold transition-all focus:outline-none ${
                    activeFilter === cat
                      ? 'text-white bg-brand-primary shadow-[0_0_20px_rgba(124,58,237,0.35)]'
                      : 'text-theme-muted bg-theme-surface border border-theme-border hover:text-theme-text hover:border-brand-primary/30'
                  }`}
                >
                  <span>{cat}</span>
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full ${
                      activeFilter === cat
                        ? 'bg-white/20 text-white'
                        : 'bg-theme-hover text-theme-muted'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Gallery Grid Layout */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {paginatedProjects.map((project, index) => {
              const isFeatured = index === 0 && paginatedProjects.length % 2 === 1;
              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                  className={isFeatured ? 'md:col-span-2' : ''}
                >
                  <GlassCard
                    className={`p-0 border-theme-border/40 hover:border-brand-primary/40 hover:-translate-y-1.5 flex flex-col h-full group overflow-hidden cursor-pointer transition-all duration-300 shadow-lg hover:shadow-[0_20px_50px_rgba(124,58,237,0.16)] ${
                      isFeatured ? 'lg:grid lg:grid-cols-12' : ''
                    }`}
                    hover={false}
                    onClick={() => handleOpenModal(project)}
                  >
                    {/* Browser Mockup Frame with Full-Page Scroll-on-Hover */}
                    <div
                      className={`flex flex-col bg-[#0b1021] border-b border-theme-border/30 ${
                        isFeatured ? 'lg:col-span-7 lg:border-b-0 lg:border-r' : ''
                      }`}
                    >
                      {/* Browser Chrome Top Bar */}
                      <div className="flex items-center justify-between px-4 py-2.5 bg-[#0f152b] border-b border-white/10 select-none">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
                          <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
                          <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
                        </div>

                        <div className="flex items-center gap-1.5 px-3 py-1 rounded-md bg-white/5 border border-white/10 text-xs text-slate-300 font-mono max-w-[210px] truncate">
                          <FaLock className="text-[9px] text-emerald-400 shrink-0" />
                          <span className="truncate">{getDomain(project.demo)}</span>
                        </div>

                        <span className="px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider rounded-full bg-brand-primary/20 border border-brand-primary/30 text-brand-accent">
                          {project.category}
                        </span>
                      </div>

                      {/* Full-Page Screenshot Viewport */}
                      <div
                        className={`relative overflow-hidden select-none bg-[#070b18] ${
                          isFeatured ? 'h-72 sm:h-80 lg:h-[380px]' : 'h-72 sm:h-80'
                        }`}
                      >
                        <img
                          src={project.image}
                          alt={`${project.title} full page preview`}
                          loading="lazy"
                          className="w-full h-auto block transition-transform duration-[6000ms] ease-in-out will-change-transform group-hover:-translate-y-[calc(100%-18rem)] sm:group-hover:-translate-y-[calc(100%-20rem)]"
                        />

                        {/* Subtle bottom gradient + scroll hint */}
                        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#050816]/85 via-[#050816]/30 to-transparent flex items-end justify-between px-4 pb-3 transition-opacity duration-300 group-hover:opacity-0">
                          <span className="text-xs font-medium text-slate-200 bg-[#050816]/75 border border-white/10 px-3 py-1 rounded-full backdrop-blur-sm">
                            Hover to scroll full page
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Project Text Details */}
                    <div
                      className={`p-6 md:p-8 flex flex-col flex-1 justify-between ${
                        isFeatured ? 'lg:col-span-5' : ''
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span className="text-xs font-bold uppercase tracking-wider text-brand-accent">
                            {project.type || project.category}
                          </span>
                          <span className="text-xs font-semibold text-brand-success">
                            {project.status}
                          </span>
                        </div>

                        <h3 className="text-xl md:text-2xl font-extrabold text-theme-text group-hover:text-brand-accent transition-colors mb-3">
                          {project.title}
                        </h3>

                        <p className="text-theme-muted text-xs md:text-sm leading-relaxed mb-6 line-clamp-3">
                          {project.description}
                        </p>
                      </div>

                      {/* Direct External Links */}
                      <div className="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-theme-border/30 mt-auto">
                        <div className="flex items-center gap-2">
                          {project.github && project.github !== '#' && (
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-theme-surface border border-theme-border text-theme-text hover:text-brand-accent hover:border-brand-accent/40 transition-all focus:outline-none"
                              title="GitHub Repository"
                            >
                              <FaGithub className="text-sm" />
                            </a>
                          )}
                          {project.demo && project.demo !== '#' && (
                            <a
                              href={project.demo}
                              target="_blank"
                              rel="noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-primary text-white text-xs font-bold shadow-[0_0_15px_rgba(124,58,237,0.3)] hover:opacity-90 hover:scale-105 active:scale-95 transition-all duration-200 focus:outline-none"
                            >
                              <span>Visit Live Site</span>
                              <FaExternalLinkAlt className="text-[10px]" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </GlassCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 mt-12">
            <button
              type="button"
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              aria-label="Previous page"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-theme-surface border border-theme-border text-theme-text hover:border-brand-primary/50 hover:text-brand-accent transition-all disabled:opacity-40 disabled:pointer-events-none focus:outline-none"
            >
              <FaChevronLeft className="text-xs" />
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                type="button"
                onClick={() => handlePageChange(page)}
                className={`w-10 h-10 rounded-full text-xs md:text-sm font-bold transition-all focus:outline-none ${
                  currentPage === page
                    ? 'bg-brand-primary text-white shadow-[0_0_20px_rgba(124,58,237,0.35)]'
                    : 'bg-theme-surface border border-theme-border text-theme-muted hover:text-theme-text hover:border-brand-primary/40'
                }`}
              >
                {page}
              </button>
            ))}

            <button
              type="button"
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              aria-label="Next page"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-theme-surface border border-theme-border text-theme-text hover:border-brand-primary/50 hover:text-brand-accent transition-all disabled:opacity-40 disabled:pointer-events-none focus:outline-none"
            >
              <FaChevronRight className="text-xs" />
            </button>
          </div>
        )}

        {filteredProjects.length === 0 && (
          <div className="text-center py-16 px-6 rounded-2xl bg-theme-surface/50 border border-theme-border/40">
            <p className="text-theme-text font-bold text-lg mb-1">
              {activeFilter} Projects Coming Soon
            </p>
            <p className="text-theme-muted text-sm">
              Selected {activeFilter} storefronts and case studies will be listed here shortly.
            </p>
          </div>
        )}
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
