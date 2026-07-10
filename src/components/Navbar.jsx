import { Link } from 'react-router-dom';
import { Menu, X, Phone, Mail, Search, User, Mountain } from 'lucide-react';
import { useState, useEffect } from 'react';
import './Navbar.css';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40); // trigger after top bar is scrolled past
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="site-header">
      {/* Top Bar */}
      <div className={`top-bar ${scrolled ? 'hide-top-bar' : ''}`}>
        <div className="container top-bar-container">
          <div className="top-bar-left">
            <a href="https://wa.me/919746860367" className="top-bar-item">
              <Phone size={14} /> +91 97468 60367
            </a>
            <a href="mailto:info@southerntrekkers.com" className="top-bar-item">
              <Mail size={14} /> info@southerntrekkers.com
            </a>
          </div>
          <div className="top-bar-right">
            <Link to="/gallery" className="top-bar-link">Photo Gallery</Link>
            <Link to="/about" className="top-bar-link">About Us</Link>
            <div className="top-bar-socials">
              <a href="#" aria-label="Instagram">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </a>
              <a href="#" aria-label="Facebook">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
              </a>
              <a href="#" aria-label="Twitter">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path></svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container nav-container">
          <div className="nav-logo">
            <Link to="/" style={{ textDecoration: 'none' }}>
              <img 
                src="/logo.png" 
                alt="Southern Trekkers Logo" 
                style={{ height: '70px', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }} 
              />
            </Link>
          </div>
          
          <div className={`nav-links ${isOpen ? 'active' : ''}`}>
            <Link to="/" className="nav-link" onClick={closeMenu}>Home</Link>
            <Link to="/upcoming-trekking" className="nav-link" onClick={closeMenu}>Upcoming Trekking</Link>
            <Link to="/tours" className="nav-link" onClick={closeMenu}>Tours</Link>
            <Link to="/gallery" className="nav-link" onClick={closeMenu}>Gallery</Link>
            <Link to="/about" className="nav-link" onClick={closeMenu}>About</Link>
            <Link to="/contact" className="nav-link" onClick={closeMenu}>Contact</Link>
          </div>

          <div className="nav-icons">
            <button className="icon-btn" aria-label="Search"><Search size={22} /></button>
            <button className="icon-btn profile-btn" aria-label="Profile"><User size={22} /></button>
            <button className="mobile-toggle" onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
}
