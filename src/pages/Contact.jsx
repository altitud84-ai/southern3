import { contactInfo } from '../data/packages';
import { MapPin, Phone, Mail, Send } from 'lucide-react';
import './Contact.css';

export default function Contact() {
  return (
    <div className="page-wrapper">
      <div className="page-header" style={{
        backgroundImage: "url('/images/lakshadweep_tour_1783319580693.png')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        padding: '120px 0 80px',
        color: '#fff',
        textAlign: 'center',
        position: 'relative'
      }}>
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, 
          backgroundColor: 'rgba(10, 25, 47, 0.7)'
        }}></div>
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <h1 style={{ fontSize: '3rem', color: '#fff', marginBottom: '10px' }}>Contact Us</h1>
          <p style={{ fontSize: '1.2rem', opacity: 0.9 }}>Get in touch with us to plan your next adventure.</p>
        </div>
      </div>

      <section className="section bg-light">
        <div className="container">
          <div className="grid grid-2" style={{ gap: '50px' }}>
            
            {/* Contact Information */}
            <div className="contact-info-section">
              <h2 className="section-title" style={{ textAlign: 'left' }}>Get In Touch</h2>
              <p style={{ marginBottom: '30px', color: 'var(--text-light)' }}>
                Have questions about our treks or tours? Need help planning your expedition? Reach out to us using the details below or fill out the form.
              </p>
              
              <div className="contact-details">
                <div className="contact-card">
                  <div className="contact-card-icon"><MapPin size={24} /></div>
                  <div>
                    <h4>Our Location</h4>
                    <p style={{ whiteSpace: 'pre-line' }}>{contactInfo.address}</p>
                  </div>
                </div>
                
                <div className="contact-card">
                  <div className="contact-card-icon"><Phone size={24} /></div>
                  <div>
                    <h4>Phone Numbers</h4>
                    <p>{contactInfo.phones[0]}<br />{contactInfo.phones[1]}</p>
                  </div>
                </div>
                
                <div className="contact-card">
                  <div className="contact-card-icon"><Mail size={24} /></div>
                  <div>
                    <h4>Email Address</h4>
                    <p>{contactInfo.email}</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Contact Form */}
            <div className="contact-form-section">
              <div className="form-container">
                <h3 style={{ marginBottom: '20px', color: 'var(--primary)' }}>Send Us a Message</h3>
                <form onSubmit={(e) => e.preventDefault()}>
                  <div className="input-group">
                    <label className="input-label">Full Name</label>
                    <input type="text" className="input-field" placeholder="John Doe" required />
                  </div>
                  
                  <div className="input-group">
                    <label className="input-label">Email Address</label>
                    <input type="email" className="input-field" placeholder="john@example.com" required />
                  </div>
                  
                  <div className="input-group">
                    <label className="input-label">Interested In</label>
                    <select className="input-field" required>
                      <option value="">Select an option</option>
                      <option value="trekking">Trekking</option>
                      <option value="tours">Tours</option>
                      <option value="general">General Inquiry</option>
                    </select>
                  </div>
                  
                  <div className="input-group">
                    <label className="input-label">Message</label>
                    <textarea className="input-field" placeholder="How can we help you?" required></textarea>
                  </div>
                  
                  <button type="submit" className="btn btn-primary w-100">
                    Send Message <Send size={18} />
                  </button>
                </form>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
