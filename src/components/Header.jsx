import { useState } from "react";
import { FaBars, FaGithub, FaLinkedin, FaTimes } from "react-icons/fa";

// Header.jsx - Mobile-friendly version
const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header">
      <nav className="navbar">
        <div className="logo">ANAND KUMAR</div>
        
        {/* Mobile Menu Button */}
        <button 
          className="mobile-menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

        {/* Navigation Links */}
        <ul className={`nav-links ${menuOpen ? 'active' : ''}`}>
          {['About', 'Skills', 'Projects', 'Experience', 'Education'].map((item) => (
            <li key={item}>
              <a 
                href={`#${item.toLowerCase()}`} 
                onClick={() => setMenuOpen(false)}
              >
                {item}
              </a>
            </li>
          ))}
        </ul>

        {/* Social Icons - hide on small mobile */}
        <div className="social-icons">
          <a href="https://github.com/12aanand" aria-label="GitHub">
            <FaGithub />
          </a>
          <a href="https://linkedin.com/in/anand-kumar-282058289" aria-label="LinkedIn">
            <FaLinkedin />
          </a>
        </div>
      </nav>
    </header>
  );
};
export default Header;