import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Navbar } from '../sections/Navbar';
import { Hero } from '../sections/Hero';
import { About } from '../sections/About';
import { Skills } from '../sections/Skills';
import { Projects } from '../sections/Projects';
import { Services } from '../sections/Services';
import { Experience } from '../sections/Experience';
import { Certifications } from '../sections/Certifications';
import { Testimonials } from '../sections/Testimonials';
import { Contact } from '../sections/Contact';
import { Footer } from '../sections/Footer';

export const Home = () => {
  return (
    <>
      {/* Dynamic SEO metadata inject tags for Hafiz Muhammad Soban */}
      <Helmet>
        <title>Hafiz Muhammad Soban | Web & WordPress Developer</title>
        <meta name="description" content="Portfolio website of Hafiz Muhammad Soban - Software Engineering Student and WordPress Developer Intern at Bytecraft Technologies, based in Karachi, Pakistan." />
        <meta name="keywords" content="Hafiz Muhammad Soban, Soban Hashmani, Web Developer Karachi, WordPress Developer Karachi, Aptech Pakistan, Bytecraft Technologies, Elementor Developer, PHP Laravel Developer" />
        
        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Hafiz Muhammad Soban | Web & WordPress Developer" />
        <meta property="og:description" content="Explore my projects, services, skills, and coding history in web and WordPress applications." />
        <meta property="og:url" content="https://sobanhashmani.github.io" />
        <meta property="og:image" content="https://sobanhashmani.github.io/og-image.jpg" />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Hafiz Muhammad Soban | Web & WordPress Developer" />
        <meta name="twitter:description" content="Explore my projects, services, skills, and coding history in web and WordPress applications." />
        <meta name="twitter:image" content="https://sobanhashmani.github.io/og-image.jpg" />

        {/* Structured Data (Schema.org) for search engine indexing */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            "name": "Hafiz Muhammad Soban",
            "alternateName": "Soban Hashmani",
            "jobTitle": "Web & WordPress Developer",
            "worksFor": {
              "@type": "Organization",
              "name": "Bytecraft Technologies"
            },
            "alumniOf": {
              "@type": "EducationalOrganization",
              "name": "Aptech Pakistan"
            },
            "url": "https://sobanhashmani.github.io",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Karachi",
              "addressRegion": "Sindh",
              "addressCountry": "Pakistan"
            },
            "sameAs": [
              "https://www.linkedin.com/in/soban-hashmani-a771b3333"
            ],
            "description": "Software Engineering Student and WordPress Developer building responsive client sites."
          })}
        </script>
      </Helmet>

      {/* Structured Sections layout */}
      <div className="relative min-h-screen text-theme-text overflow-hidden bg-theme-bg">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Services />
          <Experience />
          <Certifications />
          <Testimonials />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Home;
