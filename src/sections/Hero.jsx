import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaDownload, FaArrowRight } from 'react-icons/fa';
import { personalInfo } from '../data/portfolioData';
import { Magnetic } from '../components/Magnetic';
import profileImg from '../assets/images/IMG-20260509-WA0013.jpg';

const roles = [
  "Web Developer",
  "WordPress Developer",
  "Elementor Expert"
];

export const Hero = () => {
  const [roleIdx, setRoleIdx] = useState(0);
  const [roleText, setRoleText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer;
    const currentFullWord = roles[roleIdx];
    const typingSpeed = isDeleting ? 40 : 100;

    if (!isDeleting && roleText === currentFullWord) {
      // Hold word before deleting
      timer = setTimeout(() => setIsDeleting(true), 1500);
    } else if (isDeleting && roleText === '') {
      setIsDeleting(false);
      setRoleIdx((prev) => (prev + 1) % roles.length);
    } else {
      timer = setTimeout(() => {
        setRoleText(
          isDeleting
            ? currentFullWord.substring(0, roleText.length - 1)
            : currentFullWord.substring(0, roleText.length + 1)
        );
      }, typingSpeed);
    }

    return () => clearTimeout(timer);
  }, [roleText, isDeleting, roleIdx]);

  const handleCTAClick = (e, id) => {
    e.preventDefault();
    const target = document.querySelector(id);
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 80,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10">

        {/* Left Grid: Introduction, Titles, CTAs */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">

          {/* Subtitle Introduction */}
          <motion.h3
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg md:text-xl text-theme-muted font-medium mb-3"
          >
            Hi there, I am
          </motion.h3>

          {/* Animated Name Title */}
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-theme-text mb-4"
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary via-indigo-400 to-brand-accent">
              {personalInfo.name}
            </span>{" "}
            {personalInfo.lastName}
          </motion.h1>

          {/* Interactive Role Typing Text */}
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-2xl md:text-3xl font-bold text-theme-text mb-6 h-10 flex items-center"
          >
            I'm a&nbsp;
            <span className="text-brand-accent border-r-2 border-brand-accent pr-1 animate-[blink_0.75s_infinite]">
              {roleText}
            </span>
          </motion.h2>

          {/* Short Bio Summary */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="text-theme-muted text-sm md:text-base leading-relaxed max-w-xl mb-8"
          >
            {personalInfo.subtitle} Dedicated to building high-fidelity client solutions using cutting-edge methodologies.
          </motion.p>

          {/* Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="flex flex-wrap items-center gap-4 w-full sm:w-auto"
          >
            {/* CTA 1: Contact Trigger */}
            <Magnetic range={50}>
              <a
                href="#contact"
                onClick={(e) => handleCTAClick(e, '#contact')}
                className="shimmer-btn group flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-brand-primary text-white font-bold text-sm shadow-[0_0_20px_rgba(124,58,237,0.3)] hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(124,58,237,0.45)] active:scale-95 transition-all duration-300 focus:outline-none"
              >
                Hire Me <FaArrowRight className="text-xs transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </Magnetic>

            {/* CTA 2: Resume Download */}
            <Magnetic range={50}>
              <a
                href={personalInfo.resumeUrl}
                download="Hafiz_M_Soban_CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-theme-surface border border-theme-border text-theme-text font-bold text-sm hover:-translate-y-1 hover:border-brand-accent hover:text-brand-accent hover:shadow-[0_10px_25px_rgba(6,182,212,0.18)] active:scale-95 transition-all duration-300 focus:outline-none"
              >
                Download CV <FaDownload className="text-xs transition-transform duration-300 group-hover:translate-y-0.5" />
              </a>
            </Magnetic>
          </motion.div>

        </div>

        {/* Right Grid: Visual Coding Art Illustration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="lg:col-span-5 flex justify-center items-center relative"
        >
          {/* Neon background circle light overlay */}
          <motion.div
            animate={{ scale: [1, 1.12, 1], opacity: [0.35, 0.6, 0.35] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute w-72 h-72 rounded-full bg-brand-primary/25 blur-3xl pointer-events-none"
          />

          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="relative w-full max-w-[340px] aspect-square rounded-[32px] overflow-hidden border-2 border-theme-border/50 shadow-2xl group flex items-center justify-center p-1 bg-theme-surface/40 backdrop-blur-sm z-10 hover:-translate-y-1.5 hover:shadow-[0_24px_50px_rgba(124,58,237,0.28)] transition-all duration-500"
          >
            {/* Interactive border glow ring */}
            <div className="absolute inset-0 border border-brand-accent/30 rounded-[30px] opacity-100 group-hover:border-brand-primary/50 transition-colors duration-300 pointer-events-none z-10" />
            <img
              src={profileImg}
              alt="Hafiz Muhammad Soban"
              className="w-full h-full object-cover rounded-[28px] group-hover:scale-105 transition-transform duration-700 ease-out select-none"
            />
          </motion.div>

        </motion.div>

      </div>

    </section>
  );
};

export default Hero;
