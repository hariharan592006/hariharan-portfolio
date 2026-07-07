import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import '../styles/AuraBackground.css';

export default function AuraBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Motion values for spring smoothing
  const mouseX = useMotionValue(-1000);
  const mouseY = useMotionValue(-1000);
  
  const springConfig = { damping: 50, stiffness: 200, mass: 0.5 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        // Set coordinates relative to viewport
        mouseX.set(e.clientX);
        mouseY.set(e.clientY);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [mouseX, mouseY]);

  return (
    <div id="aura-bg" className="aura-background-wrapper" ref={containerRef}>
      {/* Background Pixel Grid pattern */}
      <div className="pixel-grid" id="bg-grid" />
      
      {/* Dynamic light blob follows user mouse */}
      <motion.div 
        id="mouse-glow"
        className="interactive-glow"
        style={{
          left: smoothX,
          top: smoothY,
        }}
      />
      
      {/* High-quality slow floating gradient auras */}
      <div className="static-blob-1" id="blob-purple" />
      <div className="static-blob-2" id="blob-cyan" />
      <div className="static-blob-3" id="blob-pink" />
      
      {/* Soft overlay mask for organic depth */}
      <div className="radial-mask" id="bg-mask" />
    </div>
  );
}
