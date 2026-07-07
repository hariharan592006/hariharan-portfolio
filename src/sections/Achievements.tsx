import React from 'react';
import { motion } from 'motion/react';
import { achievementsData } from '../data/portfolioData';
import '../styles/Achievements.css';

export default function Achievements() {
  return (
    <section id="achievements" className="section">
      {/* Title */}
      <div className="section-title-wrapper" id="achievements-header-section">
        <span className="section-badge">05 // Milestones</span>
        <h2 className="section-title">Achievements</h2>
        <p className="section-desc">
          Key competitive recognitions, hackathon events, and engineering milestones.
        </p>
      </div>

      {/* Achievements Timeline/Grid */}
      <div className="achievements-grid" id="achievements-grid-layout">
        {achievementsData.map((achievement, idx) => {
          const AchIcon = achievement.icon;
          return (
            <motion.div
              key={achievement.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -6, scale: 1.01 }}
              className="glass-card achievement-card glow-hover-accent"
              id={`achievement-card-${achievement.id}`}
            >
              <div className="achievement-icon-box">
                <AchIcon size={24} />
              </div>
              <div className="achievement-card-content">
                <h3 className="achievement-card-title">{achievement.title}</h3>
                {achievement.subtitle && (
                  <div className="achievement-card-subtitle">{achievement.subtitle}</div>
                )}
                <p className="achievement-card-desc">{achievement.description}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
