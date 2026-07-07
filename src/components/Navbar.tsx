import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LuMenu, LuX, LuDownload } from 'react-icons/lu';
import '../styles/Navbar.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [activeSection, setActiveSection] = useState('hero');

  const navItems = [
    { name: 'Home', target: '#hero', id: 'hero' },
    { name: 'About', target: '#about', id: 'about' },
    { name: 'Skills', target: '#skills', id: 'skills' },
    { name: 'Projects', target: '#projects', id: 'projects' },
    { name: 'Services', target: '#services', id: 'services' },
    { name: 'Experience', target: '#experience', id: 'experience' },
    { name: 'Achievements', target: '#achievements', id: 'achievements' },
    { name: 'Contact', target: '#contact', id: 'contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Detect active section on scroll
      const scrollPosition = window.scrollY + 120;
      for (const item of navItems) {
        const el = document.querySelector(item.target);
        if (el) {
          const top = (el as HTMLElement).offsetTop;
          const height = (el as HTMLElement).offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.id);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent, target: string) => {
    e.preventDefault();
    const el = document.querySelector(target);
    if (el) {
      const top = (el as HTMLElement).offsetTop - 80;
      window.scrollTo({
        top,
        behavior: 'smooth',
      });
      setMobileMenuOpen(false);
    }
  };

  return (
    <>
      <header className={`navbar-header ${scrolled ? 'scrolled' : ''}`} id="main-header">
        <div className="navbar-container">
          {/* Logo */}
          <a href="#hero" className="logo-wrapper" onClick={(e) => handleNavClick(e, '#hero')} id="nav-logo">
            <div className="logo-dot"></div>
            <span className="logo-text">Hariharan<span> S</span></span>
          </a>

          {/* Desktop Links */}
          <nav className="nav-links-desktop" id="nav-desktop">
            {navItems.map((item, index) => (
              <div
                key={item.id}
                className="nav-item-wrapper"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <a
                  href={item.target}
                  className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
                  onClick={(e) => handleNavClick(e, item.target)}
                  id={`nav-link-${item.id}`}
                >
                  {item.name}
                </a>
                <AnimatePresence>
                  {hoveredIndex === index && (
                    <motion.div
                      layoutId="nav-hover"
                      className="nav-hover-pill"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                    />
                  )}
                </AnimatePresence>
              </div>
            ))}

            {/* Resume button */}
            <a href="#resume" className="nav-action-btn" id="resume-btn-desktop">
              <span style={{ marginRight: '6px', display: 'inline-flex', alignItems: 'center' }}><LuDownload /></span>
              Resume
            </a>
          </nav>

          {/* Mobile hamburger */}
          <button
            className="mobile-nav-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
            id="mobile-nav-btn"
          >
            {mobileMenuOpen ? <LuX size={24} /> : <LuMenu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="mobile-menu-overlay"
            id="mobile-menu-drawer"
          >
            <div className="mobile-menu-container">
              {navItems.map((item, index) => (
                <motion.a
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  key={item.id}
                  href={item.target}
                  className={`mobile-nav-link ${activeSection === item.id ? 'active' : ''}`}
                  onClick={(e) => handleNavClick(e, item.target)}
                  id={`mobile-nav-link-${item.id}`}
                >
                  {item.name}
                </motion.a>
              ))}

              <motion.a
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navItems.length * 0.05 }}
                href="#resume"
                className="mobile-action-btn"
                id="resume-btn-mobile"
              >
                <span style={{ marginRight: '8px', display: 'inline-flex', alignItems: 'center' }}><LuDownload /></span>
                Download Resume
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
