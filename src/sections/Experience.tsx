import { motion } from 'motion/react';
import { experienceData } from '../data/portfolioData';
import '../styles/Experience.css';

export default function Experience() {
  return (
    <section id="experience" className="section">
      {/* Title */}
      <div className="section-title-wrapper" id="experience-header-section">
        <span className="section-badge">04 // History</span>
        <h2 className="section-title">Work Experience</h2>
        <p className="section-desc">
          A narrative of my professional journey, highlighting technical contributions, engineering leadership, and product architecture.
        </p>
      </div>

      {/* Timeline Wrapper */}
      <div className="experience-timeline" id="experience-timeline-container">
        {experienceData.map((exp, index) => (
          <div className="experience-item" key={exp.id} id={`exp-item-${exp.id}`}>
            {/* Timeline Dot */}
            <div className="experience-dot" />

            {/* Glowing Experience Card */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass-card experience-card glow-hover-purple"
              id={`exp-card-${exp.id}`}
            >
              {/* Card Header Row */}
              <div className="experience-role-row">
                <div>
                  <h3 className="experience-role-title">{exp.role}</h3>
                  <div className="experience-company-name">{exp.company}</div>
                </div>
                <span className="experience-period-badge">
                  {exp.period}
                </span>
              </div>

              {/* Descriptions bullet list */}
              <ul className="experience-desc-list">
                {exp.description.map((bullet, bIdx) => (
                  <li className="experience-desc-bullet" key={bIdx}>
                    {bullet}
                  </li>
                ))}
              </ul>

              {/* Technologies Pills */}
              <div className="experience-tech-row">
                {exp.tech.map((techItem, tIdx) => (
                  <span className="experience-tech-pill" key={tIdx}>
                    {techItem}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        ))}
      </div>
    </section>
  );
}
