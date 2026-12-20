import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaEnvelope, FaMapMarkerAlt, FaPaperPlane, FaCheckCircle, FaSpinner, FaPhoneAlt } from 'react-icons/fa';
import confetti from 'canvas-confetti';
import { personalInfo } from '../data/portfolioData';
import { GlassCard } from '../components/GlassCard';

export const Contact = () => {
  const formRef = useRef(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    bot_trap: '' // Honeypot spam protection
  });
  
  const [formErrors, setFormErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [errorMessage, setErrorMessage] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear errors immediately when typing
    if (formErrors[name]) {
      setFormErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const errors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.name.trim()) {
      errors.name = 'Full Name is required.';
    } else if (formData.name.trim().length < 2) {
      errors.name = 'Name must be at least 2 characters.';
    }

    if (!formData.email.trim()) {
      errors.email = 'Email Address is required.';
    } else if (!emailRegex.test(formData.email)) {
      errors.email = 'Please enter a valid email address.';
    }

    if (!formData.subject.trim()) {
      errors.subject = 'Subject is required.';
    }

    if (!formData.message.trim()) {
      errors.message = 'Message content is required.';
    } else if (formData.message.trim().length < 10) {
      errors.message = 'Message must be at least 10 characters.';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    
    // Spam protection check (honeypot)
    if (formData.bot_trap.trim() !== '') {
      setStatus('success'); // Silently pretend to succeed to spambots
      return;
    }

    if (!validateForm()) return;

    setStatus('submitting');
    setErrorMessage('');

    // Web3Forms Access Key for sobanhashmani@gmail.com
    const WEB3FORMS_ACCESS_KEY = 'ba5558aa-c626-4e5b-b376-1cb9b2c7ed3e';

    try {
      let response;

      if (WEB3FORMS_ACCESS_KEY) {
        response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
          },
          body: JSON.stringify({
            access_key: WEB3FORMS_ACCESS_KEY,
            name: formData.name.trim(),
            email: formData.email.trim(),
            subject: `Portfolio Inquiry: ${formData.subject.trim()}`,
            message: formData.message.trim(),
            from_name: formData.name.trim()
          })
        });
      } else {
        const payload = new FormData();
        payload.append('name', formData.name.trim());
        payload.append('email', formData.email.trim());
        payload.append('subject', formData.subject.trim());
        payload.append('message', formData.message.trim());
        payload.append('_subject', `Portfolio Inquiry: ${formData.subject.trim()}`);

        response = await fetch(`https://formsubmit.co/ajax/${personalInfo.email}`, {
          method: 'POST',
          headers: {
            Accept: 'application/json'
          },
          body: payload
        });
      }

      const result = await response.json().catch(() => ({}));
      if (!response.ok || (result.success !== 'true' && result.success !== true)) {
        throw new Error(result.message || 'Unable to send message right now.');
      }

      setStatus('success');

      // Trigger canvas confetti shower celebration
      confetti({
        particleCount: 120,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#7C3AED', '#06B6D4', '#22C55E']
      });

      // Clear fields
      setFormData({ name: '', email: '', subject: '', message: '', bot_trap: '' });
    } catch (err) {
      console.error('Email submission error:', err);
      setErrorMessage(
        err.message || 'An error occurred sending the message. Please try again later.'
      );
      setStatus('error');
    }
  };

  return (
    <section 
      id="contact" 
      className="py-20 bg-theme-bg relative overflow-hidden border-t border-theme-border/20"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        
        {/* Title Header */}
        <div className="flex flex-col items-start text-left mb-16 select-none">
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand-primary mb-2">
            08 / Reach Out
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-theme-text">
            Get In Touch
          </h2>
          <div className="w-12 h-1 bg-brand-primary rounded-full mt-4" />
        </div>

        {/* Form & Info Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct info panels */}
          <div className="lg:col-span-5 flex flex-col gap-6 w-full">
            
            <h3 className="text-2xl font-bold text-theme-text mb-2 select-none">
              Let's connect.
            </h3>
            
            <p className="text-theme-muted text-sm md:text-base leading-relaxed mb-6 select-none">
              Have an exciting project proposal, freelance inquiry, or internship opportunity? Drop a line using the form, or reach out directly. I respond within 24 hours.
            </p>

            {/* Information list cards */}
            <div className="flex flex-col gap-4">
              
              {/* Location Card */}
              <GlassCard className="card-shine group flex items-center gap-4 p-5 hover:-translate-y-1 hover:border-brand-primary/40 hover:shadow-[0_10px_25px_rgba(124,58,237,0.12)] transition-all duration-300" hover={false}>
                <div className="w-12 h-12 rounded-xl bg-brand-primary/10 text-brand-primary flex items-center justify-center text-xl shrink-0 group-hover:scale-110 group-hover:bg-brand-primary group-hover:text-white transition-all duration-300">
                  <FaMapMarkerAlt />
                </div>
                <div className="text-left select-none">
                  <span className="text-xs uppercase font-bold tracking-wider text-theme-muted">Location</span>
                  <p className="text-sm font-semibold text-theme-text mt-0.5 leading-snug">{personalInfo.location}</p>
                </div>
              </GlassCard>

              {/* Email Address Card */}
              <GlassCard className="card-shine group flex items-center gap-4 p-5 hover:-translate-y-1 hover:border-brand-primary/40 hover:shadow-[0_10px_25px_rgba(124,58,237,0.12)] transition-all duration-300" hover={false}>
                <div className="w-12 h-12 rounded-xl bg-brand-primary/10 text-brand-primary flex items-center justify-center text-xl shrink-0 group-hover:scale-110 group-hover:bg-brand-primary group-hover:text-white transition-all duration-300">
                  <FaEnvelope />
                </div>
                <div className="text-left">
                  <span className="text-xs uppercase font-bold tracking-wider text-theme-muted">Direct Mail</span>
                  <a href={`mailto:${personalInfo.email}`} className="text-sm font-semibold text-theme-text hover:text-brand-accent transition-colors block mt-0.5">
                    {personalInfo.email}
                  </a>
                </div>
              </GlassCard>

              {/* Phone Card */}
              <GlassCard className="card-shine group flex items-center gap-4 p-5 hover:-translate-y-1 hover:border-brand-primary/40 hover:shadow-[0_10px_25px_rgba(124,58,237,0.12)] transition-all duration-300" hover={false}>
                <div className="w-12 h-12 rounded-xl bg-brand-primary/10 text-brand-primary flex items-center justify-center text-xl shrink-0 group-hover:scale-110 group-hover:bg-brand-primary group-hover:text-white transition-all duration-300">
                  <FaPhoneAlt />
                </div>
                <div className="text-left">
                  <span className="text-xs uppercase font-bold tracking-wider text-theme-muted">Phone Contact</span>
                  <a href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`} className="text-sm font-semibold text-theme-text hover:text-brand-accent transition-colors block mt-0.5">
                    {personalInfo.phone}
                  </a>
                </div>
              </GlassCard>

            </div>
          </div>

          {/* Right Column: Contact validation form */}
          <div className="lg:col-span-7 w-full">
            <GlassCard className="p-6 md:p-8 hover:border-brand-primary/20" hover={false}>
              
              <AnimatePresence mode="wait">
                {status === 'success' ? (
                  /* Success Frame */
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="flex flex-col items-center justify-center py-10 text-center select-none"
                  >
                    <FaCheckCircle className="text-5xl text-brand-success mb-4 animate-bounce" />
                    <h3 className="text-xl font-bold text-theme-text mb-2">Message Sent Successfully!</h3>
                    <p className="text-theme-muted text-xs md:text-sm max-w-sm mb-6">
                      Thank you for reaching out. I have received your submission and will get back to you shortly.
                    </p>
                    <button
                      onClick={() => setStatus('idle')}
                      className="px-6 py-2.5 rounded-full bg-theme-surface border border-theme-border text-theme-text hover:border-brand-primary/30 font-semibold text-xs transition-colors focus:outline-none"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                ) : (
                  /* Main Interactive Form */
                  <motion.form
                    ref={formRef}
                    onSubmit={handleFormSubmit}
                    initial={{ opacity: 1 }}
                    className="flex flex-col gap-5 text-left"
                  >
                    
                    {/* Bot Trap input - Honeypot spam protector */}
                    <input
                      type="text"
                      name="bot_trap"
                      value={formData.bot_trap}
                      onChange={handleInputChange}
                      className="hidden"
                      tabIndex="-1"
                      autoComplete="off"
                    />

                    {/* Name & Email Group row */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      
                      {/* Name input */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-bold text-theme-text select-none">Full Name</label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          className={`px-4.5 py-3 rounded-xl bg-theme-bg/60 border text-sm text-theme-text focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary/20 transition-all ${
                            formErrors.name ? 'border-brand-error' : 'border-theme-border/70'
                          }`}
                          placeholder="Your Name"
                          disabled={status === 'submitting'}
                        />
                        {formErrors.name && (
                          <span className="text-xs text-brand-error font-medium select-none">{formErrors.name}</span>
                        )}
                      </div>

                      {/* Email input */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-bold text-theme-text select-none">Email Address</label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          className={`px-4.5 py-3 rounded-xl bg-theme-bg/60 border text-sm text-theme-text focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary/20 transition-all ${
                            formErrors.email ? 'border-brand-error' : 'border-theme-border/70'
                          }`}
                          placeholder="your.email@example.com"
                          disabled={status === 'submitting'}
                        />
                        {formErrors.email && (
                          <span className="text-xs text-brand-error font-medium select-none">{formErrors.email}</span>
                        )}
                      </div>

                    </div>

                    {/* Subject input */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold text-theme-text select-none">Subject</label>
                      <input
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleInputChange}
                        className={`px-4.5 py-3 rounded-xl bg-theme-bg/60 border text-sm text-theme-text focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary/20 transition-all ${
                          formErrors.subject ? 'border-brand-error' : 'border-theme-border/70'
                        }`}
                        placeholder="Project Collaboration"
                        disabled={status === 'submitting'}
                      />
                      {formErrors.subject && (
                        <span className="text-xs text-brand-error font-medium select-none">{formErrors.subject}</span>
                      )}
                    </div>

                    {/* Message textarea input */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold text-theme-text select-none">Message</label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        rows="5"
                        className={`px-4.5 py-3 rounded-xl bg-theme-bg/60 border text-sm text-theme-text focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary/20 transition-all resize-none ${
                          formErrors.message ? 'border-brand-error' : 'border-theme-border/70'
                        }`}
                        placeholder="Tell me about your project requirements..."
                        disabled={status === 'submitting'}
                      />
                      {formErrors.message && (
                        <span className="text-xs text-brand-error font-medium select-none">{formErrors.message}</span>
                      )}
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="shimmer-btn group mt-2 w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-brand-primary text-white font-bold text-sm shadow-[0_0_15px_rgba(124,58,237,0.3)] hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(124,58,237,0.45)] active:scale-[0.99] transition-all duration-300 disabled:opacity-50 cursor-pointer focus:outline-none"
                    >
                      {status === 'submitting' ? (
                        <>
                          Sending Message <FaSpinner className="animate-spin text-sm" />
                        </>
                      ) : (
                        <>
                          Send Message <FaPaperPlane className="text-xs transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
                        </>
                      )}
                    </button>
                    
                    {status === 'error' && (
                      <div className="mt-2 p-3.5 rounded-xl bg-brand-error/10 border border-brand-error/30 text-center flex flex-col items-center gap-2">
                        <span className="text-xs font-medium text-brand-error select-none">
                          {errorMessage || 'An error occurred sending the message. Please try again later.'}
                        </span>
                        <a
                          href={`mailto:${personalInfo.email}?subject=${encodeURIComponent(formData.subject || 'Portfolio Inquiry')}&body=${encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`)}`}
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-accent hover:underline"
                        >
                          <FaEnvelope /> Open in Email App instead
                        </a>
                      </div>
                    )}

                  </motion.form>
                )}
              </AnimatePresence>

            </GlassCard>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Contact;
