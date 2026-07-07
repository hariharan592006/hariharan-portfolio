import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LuArrowUpRight, LuGithub, LuCpu, LuTerminal, LuCode, LuLayers, LuGlobe } from 'react-icons/lu';
import { projectsData } from '../data/portfolioData';
import '../styles/Projects.css';

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');

  // Derive categories dynamically from portfolioData.ts
  const categories = ['All', ...Array.from(new Set(projectsData.map(p => p.category)))];

  const filteredProjects = activeFilter === 'All'
    ? projectsData
    : projectsData.filter(p => p.category === activeFilter);

  // Helper to choose a fitting icon for each project category
  const getProjectIcon = (projectId: string) => {
    switch (projectId) {
      case 'smart-waste':
        return LuCpu;
      case 'timetable-gen':
        return LuTerminal;
      case 'projenius':
        return LuCode;
      case 'iot-academy':
        return LuLayers;
      case 'isro-hackathon':
        return LuGlobe;
      default:
        return LuCode;
    }
  };

  return (
    <section id="projects" className="section">
      {/* Title */}
      <div className="section-title-wrapper" id="projects-header-section">
        <span className="section-badge">03 // Portfolio</span>
        <h2 className="section-title">Featured Works</h2>
        <p className="section-desc">
          A curated selection of engineering works demonstrating algorithmic models, IoT automation, and high-performance React architectures.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="projects-filter-bar" id="project-filters">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveFilter(category)}
            className={`projects-filter-btn ${activeFilter === category ? 'active' : ''}`}
            id={`filter-${category.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <motion.div 
        layout
        className="projects-grid" 
        id="projects-display-grid"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, index) => {
            const ProjectIcon = getProjectIcon(project.id);
            return (
              <motion.div
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="glass-card project-card glow-hover-accent"
                key={project.id}
                id={`project-card-${project.id}`}
              >
                {/* Abstract Premium Visual instead of Demo Unsplash Image */}
                <div className="project-card-image-wrapper">
                  <div className="project-abstract-bg">
                    <div className="abstract-grid-pattern" />
                    <div 
                      className="abstract-glow-overlay" 
                      style={{ background: project.gradient }}
                    />
                    <motion.div 
                      className="abstract-icon-wrapper"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                    >
                      <ProjectIcon size={42} />
                    </motion.div>
                  </div>
                  <span className="project-category-badge">{project.category}</span>
                </div>

                {/* Card Body */}
                <div className="project-card-body">
                  <h3 className="project-card-title">{project.title}</h3>
                  <p className="project-card-desc">{project.description}</p>

                  {/* Tech Tags */}
                  <div className="project-tech-list">
                    {project.tech.map((techItem, techIdx) => (
                      <span className="project-tech-tag" key={techIdx}>
                        {techItem}
                      </span>
                    ))}
                  </div>

                  {/* Bottom Action Links */}
                  <div className="project-actions">
                    <a 
                      href={project.liveUrl} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="project-action-link"
                      id={`live-link-${project.id}`}
                    >
                      Launch App
                      <LuArrowUpRight size={16} />
                    </a>
                    <a 
                      href={project.githubUrl} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="project-action-link"
                      id={`github-link-${project.id}`}
                    >
                      <LuGithub size={16} />
                      View Source
                    </a>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
