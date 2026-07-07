import React, { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { LuMail, LuMapPin, LuSend, LuCheck, LuInfo, LuPhone } from 'react-icons/lu';
import emailjs from '@emailjs/browser';
import { personalInfo } from '../data/portfolioData';
import '../styles/Contact.css';

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.message) {
      setStatus('error');
      setStatusMessage('Please fill in all required fields.');
      return;
    }

    setStatus('loading');

    // Retrieve keys from environments if available
    const metaEnv = (import.meta as any).env || {};
    const serviceId = metaEnv.VITE_EMAILJS_SERVICE_ID;
    const templateId = metaEnv.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = metaEnv.VITE_EMAILJS_PUBLIC_KEY;

    if (serviceId && templateId && publicKey) {
      // Real EmailJS deployment integration
      emailjs
        .sendForm(serviceId, templateId, formRef.current!, publicKey)
        .then(() => {
          setStatus('success');
          setStatusMessage('Your message was sent successfully! I will get back to you shortly.');
          setFormData({ name: '', email: '', subject: '', message: '' });
        })
        .catch((err) => {
          console.error('EmailJS Error:', err);
          setStatus('error');
          setStatusMessage('Failed to deliver message via EmailJS. Please try again.');
        });
    } else {
      // Elegant Simulation Mode (Failsafe for sandbox context)
      setTimeout(() => {
        setStatus('success');
        setStatusMessage(
          'Message sent successfully! (Simulated Mode - EmailJS config is pending setup in environment settings).'
        );
        setFormData({ name: '', email: '', subject: '', message: '' });
      }, 1500);
    }
  };

  const contactDetails = [
    {
      title: 'Email Address',
      val: personalInfo.email,
      icon: LuMail,
    },
    {
      title: 'Office Location',
      val: personalInfo.location,
      icon: LuMapPin,
    },
    {
      title: 'Direct Line',
      val: personalInfo.phone,
      icon: LuPhone,
    },
  ];

  return (
    <section id="contact" className="section" style={{ paddingBottom: '120px' }}>
      {/* Title */}
      <div className="section-title-wrapper" id="contact-header-section">
        <span className="section-badge">06 // Correspondence</span>
        <h2 className="section-title">Get In Touch</h2>
        <p className="section-desc">
          Have an interesting project proposal, internship opportunities, or a freelance technical position? Send a message and let's discuss details.
        </p>
      </div>

      <div className="contact-grid">
        {/* Left Side Details */}
        <div className="contact-info-column" id="contact-details-panel">
          {contactDetails.map((det, idx) => {
            const Icon = det.icon;
            return (
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="glass-card contact-info-card glow-hover-accent"
                key={idx}
                id={`contact-detail-${idx}`}
              >
                <div className="contact-icon-wrapper">
                  <Icon size={22} />
                </div>
                <div className="contact-info-details">
                  <span className="contact-info-title">{det.title}</span>
                  <span className="contact-info-val">{det.val}</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Right Side Glass Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="glass-card contact-form-card glow-hover-accent"
          id="contact-form-panel"
        >
          {/* Success / Error notification */}
          {status === 'success' && (
            <div className="contact-status-msg success" id="form-status-success">
              <LuCheck size={18} />
              <span>{statusMessage}</span>
            </div>
          )}

          {status === 'error' && (
            <div className="contact-status-msg error" id="form-status-error">
              <LuInfo size={18} />
              <span>{statusMessage}</span>
            </div>
          )}

          <form ref={formRef} onSubmit={handleFormSubmit} className="contact-form" id="contact-form-el">
            <div className="form-row-half">
              {/* Name */}
              <div className="form-group">
                <label className="form-label" htmlFor="name-input">Your Name *</label>
                <input
                  type="text"
                  id="name-input"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="John Doe"
                  className="form-input"
                  required
                />
              </div>

              {/* Email */}
              <div className="form-group">
                <label className="form-label" htmlFor="email-input">Your Email *</label>
                <input
                  type="email"
                  id="email-input"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="john@example.com"
                  className="form-input"
                  required
                />
              </div>
            </div>

            {/* Subject */}
            <div className="form-group">
              <label className="form-label" htmlFor="subject-input">Subject</label>
              <input
                type="text"
                id="subject-input"
                name="subject"
                value={formData.subject}
                onChange={handleInputChange}
                placeholder="Project Collaboration"
                className="form-input"
              />
            </div>

            {/* Message */}
            <div className="form-group">
              <label className="form-label" htmlFor="message-input">Your Message *</label>
              <textarea
                id="message-input"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                placeholder="Describe your project, timeline, or requirements in detail..."
                className="form-input form-textarea"
                required
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={status === 'loading'}
              className="btn-accent contact-btn-submit"
              id="submit-contact-btn"
              style={{ width: '100%' }}
            >
              {status === 'loading' ? (
                <span>Sending Message...</span>
              ) : (
                <>
                  <span>Send Message</span>
                  <LuSend size={16} />
                </>
              )}
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
