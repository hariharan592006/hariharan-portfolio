import Navbar from './components/Navbar';
import AuraBackground from './components/AuraBackground';
import Hero from './sections/Hero';
import About from './sections/About';
import Projects from './sections/Projects';
import Skills from './sections/Skills';
import Services from './sections/Services';
import Experience from './sections/Experience';
import Achievements from './sections/Achievements';
import Contact from './sections/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      {/* Immersive background glowing effect and grids */}
      <AuraBackground />
      
      {/* Floating Header */}
      <Navbar />
      
      {/* Main Structural Layout */}
      <main style={{ position: 'relative', zIndex: 10 }}>
        {/* Hero Cover */}
        <Hero />
        
        {/* Personal Profile */}
        <About />
        
        {/* Capabilities Panel */}
        <Skills />
        
        {/* Portfolio Grids */}
        <Projects />

        {/* Services Offerings */}
        <Services />
        
        {/* History Timeline */}
        <Experience />

        {/* Milestones / Achievements */}
        <Achievements />
        
        {/* Interactive Correspondence Form */}
        <Contact />
      </main>
      
      {/* Footer bar */}
      <Footer />
    </>
  );
}
