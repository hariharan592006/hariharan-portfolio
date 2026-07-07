import React from 'react';
import { motion } from 'motion/react';
import { LuMapPin, LuAward, LuCpu, LuBookOpen, LuGraduationCap } from 'react-icons/lu';
import { personalInfo } from '../data/portfolioData';
import '../styles/About.css';

export default function About() {
  const infoCards = [
    {
      label: 'Institution',
      value: 'PSNA College of Engg & Tech',
      icon: LuGraduationCap,
    },
    {
      label: 'Academics',
      value: 'B.Tech AI & Data Science',
      icon: LuBookOpen,
    },
    {
      label: 'Core Focus',
      value: 'AI Applications & Web Dev',
      icon: LuCpu,
    },
    {
      label: 'Location',
      value: personalInfo.location,
      icon: LuMapPin,
    },
  ];

  return (
    <section id="about" className="section">
      {/* Title */}
      <div className="section-title-wrapper" id="about-header-section">
        <span className="section-badge">01 // Profile</span>
        <h2 className="section-title">About Me</h2>
        <p className="section-desc">
          Get to know my academic background, technical focus, and aspirations.
        </p>
      </div>

      <div className="about-grid">
        {/* Main Bio Glass Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="glass-card about-main-card glow-hover-accent"
          id="about-card-left"
        >
          <div>
            <h3 className="about-bio-title" id="about-bio-heading">Aspiring AI Engineer & Full Stack Developer</h3>
            {personalInfo.aboutText.map((paragraph, idx) => (
              <p key={idx} className="about-bio-text" id={`about-bio-paragraph-${idx}`}>
                {paragraph}
              </p>
            ))}
          </div>

          {/* Social Icons Drawer */}
          <div className="about-socials-wrapper" id="about-social-drawer">
            {personalInfo.socials.map((social, idx) => {
              const IconComp = social.icon;
              return (
                <a
                  key={idx}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="about-social-icon"
                  title={social.name}
                  id={`about-social-${social.name.toLowerCase()}`}
                >
                  <IconComp size={18} />
                </a>
              );
            })}
          </div>

          {/* Bento Subgrid */}
          <div className="about-bento-subgrid" id="about-bento-grid">
            {infoCards.map((card, idx) => {
              const IconComp = card.icon;
              return (
                <div className="about-info-item" key={idx} id={`about-info-card-${idx}`}>
                  <div className="about-info-icon-wrapper">
                    <IconComp size={18} />
                  </div>
                  <div>
                    <div className="about-info-label">{card.label}</div>
                    <div className="about-info-value">{card.value}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Dynamic Statistics & Credentials Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="glass-card about-portrait-card glow-hover-secondary"
          id="about-card-right"
        >
          <div className="about-terminal-inner" id="about-terminal-frame">
            <div className="terminal-header">
              <div className="terminal-dots">
                <span className="t-dot t-red" />
                <span className="t-dot t-yellow" />
                <span className="t-dot t-green" />
              </div>
              <span className="terminal-title">academics.sh</span>
            </div>

            <div className="terminal-body">
              <div className="terminal-line">
                <span className="t-prompt">$</span> cat psna_metrics.json
              </div>
              
              <div className="terminal-output">
                <p className="t-json-bracket">&#123;</p>
                <p className="t-json-prop">  "student": <span className="t-json-val">"Hariharan S"</span>,</p>
                <p className="t-json-prop">  "department": <span className="t-json-val">"AI & Data Science"</span>,</p>
                <p className="t-json-prop">  "currentCGPA": <span className="t-json-val">"8.95"</span>,</p>
                <p className="t-json-prop">  "hackathons": <span className="t-json-val">"Selected ISRO Hackathon"</span>,</p>
                <p className="t-json-prop">  "expoParticipation": <span className="t-json-val">"VISAI Expo 2nd Prize"</span>,</p>
                <p className="t-json-prop">  "majorProjectsCount": <span className="t-json-val">"5+"</span>,</p>
                <p className="t-json-prop">  "technologiesLearned": <span className="t-json-val">"10+"</span></p>
                <p className="t-json-bracket">&#125;</p>
              </div>

              <div className="terminal-line mt-4">
                <span className="t-prompt">$</span> npm run build:future
              </div>
              <div className="terminal-output text-success">
                <p>✔ Compiling dreams into scalable code...</p>
                <p>✔ Loaded machine learning classifiers.</p>
                <p>✔ Configured web socket client relays.</p>
                <p className="font-bold text-highlight">🚀 Ready for freelance & internship roles!</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
