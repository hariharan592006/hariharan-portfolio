import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LuArrowUpRight, LuSend, LuDownload } from 'react-icons/lu';
import { personalInfo } from '../data/portfolioData';
import '../styles/Hero.css';

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationFrameId = useRef<number | null>(null);
  const [roleIndex, setRoleIndex] = useState(0);

  // Cycle animated roles
  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % personalInfo.animatedRoles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Core canvas interactive animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = canvas.parentElement?.clientWidth || 400);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 150);

    const handleResize = () => {
      if (canvas && canvas.parentElement) {
        width = canvas.width = canvas.parentElement.clientWidth;
        height = canvas.height = canvas.parentElement.clientHeight;
      }
    };

    window.addEventListener('resize', handleResize);

    // Particle waves settings (Warm premium colors)
    let phase = 0;
    const wavesCount = 3;
    const colors = [
      'rgba(255, 107, 0, 0.25)',  // Orange Accent
      'rgba(255, 138, 61, 0.2)',  // Peach Secondary Accent
      'rgba(255, 209, 102, 0.15)' // Highlight Yellow
    ];

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      phase += 0.02;

      for (let i = 0; i < wavesCount; i++) {
        ctx.beginPath();
        ctx.lineWidth = i === 0 ? 2 : 1;
        ctx.strokeStyle = colors[i];

        const amplitude = 25 - i * 6;
        const frequency = 0.008 + i * 0.003;

        for (let x = 0; x < width; x++) {
          const y =
            height / 2 +
            Math.sin(x * frequency + phase + i * 2) * amplitude +
            Math.cos(x * 0.002 - phase * 0.5) * (amplitude * 0.5);

          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.stroke();
      }

      animationFrameId.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, []);

  const handleCtaClick = (e: React.MouseEvent, targetId: string) => {
    e.preventDefault();
    const el = document.querySelector(targetId);
    if (el) {
      const top = (el as HTMLElement).offsetTop - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="section hero-section-container">
      <div className="hero-grid">
        {/* Left Side Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="hero-content"
          id="hero-left-content"
        >
          {/* Active Status Badge */}
          <div className="hero-badge" id="hero-badge">
            <span className="hero-badge-dot" />
            <span className="hero-badge-text">{personalInfo.availabilityBadge}</span>
          </div>

          <span className="hero-title-greeting" id="hero-greeting">Hi, my name is</span>
          
          <h1 className="hero-main-title" id="hero-display-title">
            {personalInfo.name} <br />
            <span className="hero-headline">{personalInfo.headline}</span>
          </h1>

          {/* Animated Roles */}
          <div className="hero-roles-container" style={{ minHeight: '40px', display: 'flex', alignItems: 'center', marginBottom: '20px' }}>
            <span style={{ fontSize: '18px', fontWeight: '500', color: 'var(--text-secondary)', marginRight: '8px' }}>I'm a</span>
            <AnimatePresence mode="wait">
              <motion.span
                key={roleIndex}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
                style={{
                  fontSize: '18px',
                  fontWeight: '700',
                  fontFamily: 'var(--font-display)',
                  color: 'var(--color-primary-accent)',
                  textShadow: '0 0 10px rgba(255, 107, 0, 0.2)'
                }}
              >
                {personalInfo.animatedRoles[roleIndex]}
              </motion.span>
            </AnimatePresence>
          </div>

          <p className="hero-tagline" id="hero-description-tagline">
            {personalInfo.tagline}
          </p>

          {/* Action CTAs (View Projects, Download Resume, Contact Me) */}
          <div className="hero-ctas" id="hero-cta-buttons">
            <a
              href="#projects"
              onClick={(e) => handleCtaClick(e, '#projects')}
              className="btn-accent"
              id="cta-projects"
            >
              View Projects
              <LuArrowUpRight size={18} />
            </a>
            <a
              href="#resume"
              className="btn-secondary"
              id="cta-resume"
            >
              <LuDownload size={16} />
              Download Resume
            </a>
            <a
              href="#contact"
              onClick={(e) => handleCtaClick(e, '#contact')}
              className="btn-secondary"
              id="cta-contact"
            >
              Contact Me
              <LuSend size={16} />
            </a>
          </div>

          {/* Stats Overlay */}
          <div className="hero-stats-row" id="hero-numerical-stats">
            {personalInfo.stats.map((stat, idx) => {
              const IconComp = stat.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + idx * 0.1, duration: 0.5 }}
                  className="hero-stat-item"
                  id={`stat-box-${idx}`}
                >
                  <span className="hero-stat-val">
                    {stat.value}
                  </span>
                  <span className="hero-stat-label">
                    {stat.label}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Right Side Glass Code Console */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="hero-visual-panel"
          id="hero-right-visual"
        >
          <div className="visual-glowing-circle" />
          
          <div className="hero-console-card" id="console-terminal">
            <div className="console-header">
              <div className="console-dots">
                <span className="console-dot red" />
                <span className="console-dot yellow" />
                <span className="console-dot green" />
              </div>
              <span className="console-tab">hariharan.ts</span>
            </div>
            
            <div className="console-body">
              <p><span className="code-comment">// Technical Profile Overview</span></p>
              <p>
                <span className="code-keyword">const</span> developer = &#123;
              </p>
              <p style={{ paddingLeft: '16px' }}>
                <span className="code-property">name</span>: <span className="code-string">"{personalInfo.name}"</span>,
              </p>
              <p style={{ paddingLeft: '16px' }}>
                <span className="code-property">discipline</span>: <span className="code-string">"AI & Full Stack"</span>,
              </p>
              <p style={{ paddingLeft: '16px' }}>
                <span className="code-property">focusAreas</span>: [
              </p>
              <p style={{ paddingLeft: '32px' }}>
                <span className="code-string">"Intelligent AI"</span>, <span className="code-string">"Modern Web"</span>,
              </p>
              <p style={{ paddingLeft: '32px' }}>
                <span className="code-string">"IoT Integration"</span>, <span className="code-string">"Computer Vision"</span>
              </p>
              <p style={{ paddingLeft: '16px' }}>
                ],
              </p>
              <p style={{ paddingLeft: '16px' }}>
                <span className="code-property">academics</span>: &#123;
              </p>
              <p style={{ paddingLeft: '32px' }}>
                <span className="code-property">degree</span>: <span className="code-string">"B.Tech AI & DS"</span>,
              </p>
              <p style={{ paddingLeft: '32px' }}>
                <span className="code-property">cgpa</span>: <span className="code-number">8.95</span>
              </p>
              <p style={{ paddingLeft: '16px' }}>
                &#125;,
              </p>
              <p style={{ paddingLeft: '16px' }}>
                <span className="code-property">openForOpportunities</span>: <span className="code-keyword">true</span>
              </p>
              <p>&#125;;</p>

              {/* Interactive Waves */}
              <div className="hero-canvas-container" id="visual-wave-container">
                <span className="canvas-label">Interactive Aura wave</span>
                <canvas ref={canvasRef} id="canvas-waves" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
