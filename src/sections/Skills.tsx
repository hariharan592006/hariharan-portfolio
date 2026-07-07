import React, { useState } from 'react';
import { motion } from 'motion/react';
import { LuTerminal, LuCode, LuLayers, LuDatabase, LuCpu, LuWrench, LuSlidersHorizontal } from 'react-icons/lu';
import { skillsData, Skill } from '../data/portfolioData';
import '../styles/Skills.css';

export default function Skills() {
  const [minProficiency, setMinProficiency] = useState(40);

  // Group categories with headers representing the 6 requested groups
  const skillCategories = [
    {
      id: 'programming',
      title: 'Programming Languages',
      icon: LuTerminal,
    },
    {
      id: 'frontend',
      title: 'Frontend Development',
      icon: LuCode,
    },
    {
      id: 'backend',
      title: 'Backend Engineering',
      icon: LuLayers,
    },
    {
      id: 'database',
      title: 'Databases & Cloud Storage',
      icon: LuDatabase,
    },
    {
      id: 'ai',
      title: 'Artificial Intelligence',
      icon: LuCpu,
    },
    {
      id: 'tools',
      title: 'Workflow & Developer Tools',
      icon: LuWrench,
    },
  ];

  // Helper to filter skills of a specific category matching the minimum proficiency level
  const getFilteredSkills = (category: string): Skill[] => {
    return skillsData.filter(
      (skill) => skill.category === category && skill.level >= minProficiency
    );
  };

  return (
    <section id="skills" className="section">
      {/* Title */}
      <div className="section-title-wrapper" id="skills-header-section">
        <span className="section-badge">02 // Capabilities</span>
        <h2 className="section-title">Technical Expertise</h2>
        <p className="section-desc">
          Professional proficiencies and development capabilities. Use the interactive live slider below to filter my skills by proficiency level.
        </p>
      </div>

      <div className="skills-container" id="skills-main-area">
        {/* Interactive Filter Slider */}
        <div className="skills-filter-panel" id="skills-filter-widget">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ color: 'var(--color-primary-accent)', display: 'inline-flex', alignItems: 'center' }}><LuSlidersHorizontal size={18} /></span>
            <span style={{ fontSize: '14px', fontWeight: '500' }}>Live Skill Filter</span>
          </div>

          <div className="proficiency-slider-wrapper">
            <span className="proficiency-slider-label">Min Proficiency:</span>
            <input
              type="range"
              min="40"
              max="95"
              step="5"
              value={minProficiency}
              onChange={(e) => setMinProficiency(Number(e.target.value))}
              className="custom-range-slider"
              id="proficiency-range-input"
            />
            <span className="proficiency-slider-val">{minProficiency}%</span>
          </div>
        </div>

        {/* Categories Bento Grid */}
        <div className="skills-bento-grid" id="skills-bento-layout">
          {skillCategories.map((cat) => {
            const CatIcon = cat.icon;
            const filteredSkills = getFilteredSkills(cat.id);

            return (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.5 }}
                className="glass-card skill-category-card glow-hover-accent"
                key={cat.id}
                id={`skills-cat-card-${cat.id}`}
              >
                {/* Category Header */}
                <div className="skill-category-header">
                  <span className="skill-category-icon" style={{ display: 'inline-flex', alignItems: 'center' }}><CatIcon size={22} /></span>
                  <h3 className="skill-category-title">{cat.title}</h3>
                </div>

                {/* Skills Grid (Premium Chips instead of Progress Bars) */}
                <div className="skills-chips-grid">
                  {filteredSkills.length > 0 ? (
                    filteredSkills.map((skill, sIdx) => {
                      const SkillIcon = skill.icon;
                      return (
                        <motion.div 
                          className="skill-premium-chip" 
                          key={sIdx}
                          initial={{ scale: 0.95, opacity: 0 }}
                          whileInView={{ scale: 1, opacity: 1 }}
                          viewport={{ once: true }}
                          whileHover={{ y: -3, scale: 1.02 }}
                          id={`skill-row-${skill.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                        >
                          <div className="skill-chip-content">
                            <span className="skill-chip-icon"><SkillIcon size={14} /></span>
                            <span className="skill-chip-name">{skill.name}</span>
                          </div>
                          <div className="skill-chip-level">
                            <span className="level-dot" />
                            {skill.level}%
                          </div>
                        </motion.div>
                      );
                    })
                  ) : (
                    <div style={{ color: 'var(--text-muted)', fontSize: '13px', fontStyle: 'italic', padding: '12px 0' }}>
                      No skills match this filter criteria. Decrease the filter slider value.
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
