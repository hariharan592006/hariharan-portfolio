import { LuArrowUp } from 'react-icons/lu';
import '../styles/Footer.css';

export default function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer className="footer-wrapper" id="main-footer">
      <div className="footer-container">
        {/* Left Side Info */}
        <div className="footer-text">
          &copy; {new Date().getFullYear()} Hariharan S. Built with <span>React 19</span> &amp; <span>Framer Motion</span>.
        </div>

        {/* Right Side Scroll-to-Top Action */}
        <div className="footer-right">
          <button 
            onClick={handleScrollToTop} 
            className="scroll-to-top-btn"
            title="Scroll to Top"
            aria-label="Scroll to top of page"
            id="back-to-top-btn"
          >
            <LuArrowUp size={18} />
          </button>
        </div>
      </div>
    </footer>
  );
}
