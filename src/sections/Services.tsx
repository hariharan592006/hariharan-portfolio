import React from 'react';
import { motion } from 'motion/react';
import { servicesData } from '../data/portfolioData';
import '../styles/Services.css';

export default function Services() {
  return (
    <section id="services" className="section">
      {/* Title */}
      <div className="section-title-wrapper" id="services-header-section">
        <span className="section-badge">04 // Offerings</span>
        <h2 className="section-title">My Services</h2>
        <p className="section-desc">
          Professional development services tailored to build modern, performant, and intelligent solutions.
        </p>
      </div>

      {/* Services Grid */}
      <div className="services-grid" id="services-grid-layout">
        {servicesData.map((service, idx) => {
          const ServiceIcon = service.icon;
          return (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="glass-card service-card glow-hover-accent"
              id={`service-card-${service.id}`}
            >
              <div className="service-icon-box">
                <ServiceIcon size={24} />
              </div>
              <h3 className="service-card-title">{service.title}</h3>
              <p className="service-card-desc">{service.description}</p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
