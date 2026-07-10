import { Link } from 'react-router-dom';
import { contactInfo } from '../data/packages';
import { MapPin, Phone, Mail } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid grid grid-3">
          <div className="footer-brand">
            <img src="/logo.png" alt="Southern Trekkers" className="footer-logo" />
            <p className="footer-desc">
              Every Journey Begins with a Dream. We Turn It Into an Experience.
            </p>
            <div className="social-links">
              <a href="#" className="social-icon">FB</a>
              <a href="#" className="social-icon">IG</a>
              <a href="#" className="social-icon">X</a>
            </div>
          </div>
          
          <div className="footer-links">
            <h4 className="footer-title">Quick Links</h4>
            <ul>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/upcoming-trekking">Upcoming Treks</Link></li>
              <li><Link to="/tours">Tours</Link></li>
              <li><Link to="/gallery">Gallery</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
          
          <div className="footer-contact">
            <h4 className="footer-title">Contact Us</h4>
            <ul className="contact-list">
              <li>
                <MapPin size={18} className="contact-icon" />
                <span>{contactInfo.address}</span>
              </li>
              <li>
                <Phone size={18} className="contact-icon" />
                <span>{contactInfo.phones.join(', ')}</span>
              </li>
              <li>
                <Mail size={18} className="contact-icon" />
                <span>{contactInfo.email}</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Southern Trekkers. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
