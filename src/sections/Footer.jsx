import React, { useState } from 'react';
import { FaArrowUp, FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaPaperPlane, FaCheckCircle, FaSpinner } from 'react-icons/fa';
import { personalInfo } from '../data/portfolioData';

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export const Footer = () => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subStatus, setSubStatus] = useState('idle'); // idle | submitting | success | error
  const [subMessage, setSubMessage] = useState('');

  const handleScrollTo = (e, href) => {
    e.preventDefault();
    if (href === '#home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.querySelector(href);
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 80,
        behavior: 'smooth',
      });
    }
  };

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    const email = newsletterEmail.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setSubStatus('error');
      setSubMessage('Please enter a valid email address.');
      return;
    }

    setSubStatus('submitting');
    setSubMessage('');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: 'ba5558aa-c626-4e5b-b376-1cb9b2c7ed3e',
          email,
          subject: 'New Portfolio Newsletter Subscriber',
          message: `New newsletter subscription from: ${email}`,
          from_name: 'Portfolio Newsletter',
        }),
      });

      const result = await response.json().catch(() => ({}));
      if (!response.ok || (result.success !== 'true' && result.success !== true)) {
        throw new Error(result.message || 'Subscription failed.');
      }

      setSubStatus('success');
      setSubMessage('Subscribed! Thank you for joining.');
      setNewsletterEmail('');
    } catch {
      setSubStatus('error');
      setSubMessage('Could not subscribe right now. Please try again.');
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-theme-surface/40 border-t border-theme-border/30 relative overflow-hidden">
      {/* Subtle ambient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-32 bg-brand-primary/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8 pt-16 pb-10 relative z-10">
        {/* Main 4-Column Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-theme-border/30">

          {/* Column 1: Brand & Summary */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <a
              href="#home"
              onClick={(e) => handleScrollTo(e, '#home')}
              className="text-2xl font-black tracking-wider text-theme-text w-fit"
            >
              SOBAN
            </a>
            <p className="text-xs font-semibold text-brand-primary uppercase tracking-wider">
              Junior CMS Developer &bull; WordPress &amp; Shopify
            </p>
            <p className="text-sm text-theme-muted leading-relaxed max-w-sm">
              Building fast, responsive WordPress and Shopify websites that look sharp, perform smoothly, and are easy to manage after launch.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <h4 className="text-lg font-bold text-theme-text">Quick Links</h4>
            <ul className="flex flex-col gap-2.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleScrollTo(e, link.href)}
                    className="text-sm text-theme-muted hover:text-brand-accent hover:translate-x-1.5 transition-all duration-200 inline-block"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Information */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            <h4 className="text-lg font-bold text-theme-text">Contact Info</h4>
            <ul className="flex flex-col gap-3.5 text-sm text-theme-muted">
              <li className="flex items-start gap-3">
                <FaEnvelope className="text-brand-accent mt-1 shrink-0" />
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="hover:text-brand-accent transition-colors break-all"
                >
                  {personalInfo.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <FaPhoneAlt className="text-brand-accent mt-1 shrink-0" />
                <a
                  href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`}
                  className="hover:text-brand-accent transition-colors"
                >
                  {personalInfo.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-brand-accent mt-1 shrink-0" />
                <span className="leading-snug">{personalInfo.location}</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            <h4 className="text-lg font-bold text-theme-text">Newsletter</h4>
            <p className="text-sm text-theme-muted leading-relaxed">
              Subscribe for updates on recent projects, CMS tips, and availability.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="flex flex-col gap-2.5">
              <div className="flex items-center rounded-xl bg-theme-bg/80 border border-theme-border focus-within:border-brand-primary transition-colors overflow-hidden">
                <input
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => {
                    setNewsletterEmail(e.target.value);
                    if (subStatus !== 'idle') setSubStatus('idle');
                  }}
                  placeholder="Enter your email"
                  disabled={subStatus === 'submitting'}
                  className="w-full px-3.5 py-2.5 bg-transparent text-sm text-theme-text placeholder:text-theme-muted/70 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={subStatus === 'submitting'}
                  aria-label="Subscribe to newsletter"
                  className="px-4 py-2.5 bg-brand-primary text-white hover:opacity-90 transition-opacity disabled:opacity-50 shrink-0 inline-flex items-center justify-center cursor-pointer focus:outline-none"
                >
                  {subStatus === 'submitting' ? (
                    <FaSpinner className="animate-spin text-sm" />
                  ) : (
                    <FaPaperPlane className="text-sm" />
                  )}
                </button>
              </div>

              {subMessage && (
                <p
                  className={`text-xs flex items-center gap-1.5 ${
                    subStatus === 'success' ? 'text-brand-success' : 'text-brand-error'
                  }`}
                >
                  {subStatus === 'success' && <FaCheckCircle className="shrink-0" />}
                  <span>{subMessage}</span>
                </p>
              )}
            </form>
          </div>
        </div>

        {/* Bottom Copyright & Back to Top Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-theme-muted">
          <p>&copy; {currentYear} Hafiz Muhammad Soban. All rights reserved.</p>

          <a
            href="#home"
            onClick={(e) => handleScrollTo(e, '#home')}
            className="group inline-flex items-center gap-2 px-4 py-2 rounded-full bg-theme-surface border border-theme-border text-theme-text hover:text-brand-accent hover:border-brand-accent/40 hover:-translate-y-1 hover:shadow-[0_8px_20px_rgba(6,182,212,0.18)] transition-all duration-300 text-xs font-semibold"
          >
            <span>Back to Top</span>
            <FaArrowUp className="text-xs transition-transform duration-300 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
