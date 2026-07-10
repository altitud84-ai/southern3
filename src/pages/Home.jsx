import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Mountain, Users, Star } from 'lucide-react';
import PackageCard from '../components/PackageCard';
import { treks, tours } from '../data/packages';
import './Home.css';

export default function Home() {
  const featuredTreks = treks.slice(0, 6);
  const featuredTours = tours.slice(0, 3);

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-overlay"></div>
        <div className="container hero-content">
          <h1 className="hero-title">Beyond Boundaries,<br/>Into the Wild</h1>
          <p className="hero-subtitle">Experience breathtaking landscapes with Southern Trekkers. Unforgettable journeys, expertly curated for the modern explorer.</p>
          <div className="hero-actions">
            <Link to="/upcoming-trekking" className="btn btn-accent">Explore Treks <ArrowRight size={20}/></Link>
            <Link to="/tours" className="btn btn-outline" style={{color: '#fff', borderColor: 'rgba(255,255,255,0.5)'}}>Discover Tours</Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <div className="container">
        <div className="stats-section grid grid-4">
          <div className="stat-item">
            <div className="stat-number">10+</div>
            <div className="stat-label">Years Experience</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">50+</div>
            <div className="stat-label">Destinations</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">5k+</div>
            <div className="stat-label">Happy Trekkers</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">100%</div>
            <div className="stat-label">Safety Record</div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <section className="section bg-light">
        <div className="container">
          <h2 className="section-title">Why Travel With Us</h2>
          <p className="section-subtitle">We don't just plan trips; we craft transformative experiences with uncompromising quality and safety.</p>
          <div className="grid grid-3 features-grid">
            <div className="feature-card">
              <div className="feature-icon"><Mountain size={38} /></div>
              <h3>Expert Guides</h3>
              <p>Certified, experienced mountaineers and local experts who ensure your safety and enrich your journey.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon"><Compass size={38} /></div>
              <h3>Curated Itineraries</h3>
              <p>Hand-picked routes balancing thrilling adventure with comfortable, premium accommodations.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon"><Users size={38} /></div>
              <h3>Exclusive Community</h3>
              <p>Join a network of passionate explorers. Travel with like-minded individuals and forge lifelong bonds.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Treks */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Signature Treks</h2>
          <p className="section-subtitle">Conquer majestic peaks and traverse hidden trails. Our premium trekking experiences await.</p>
          
          <div className="grid grid-3">
            {featuredTreks.map(trek => (
              <PackageCard key={trek.id} pkg={trek} />
            ))}
          </div>
          
          <div className="view-all-container">
            <Link to="/upcoming-trekking" className="btn btn-primary">View All Treks <ArrowRight size={18}/></Link>
          </div>
        </div>
      </section>

      {/* Featured Tours */}
      <section className="section" style={{backgroundColor: 'var(--bg-color)'}}>
        <div className="container">
          <h2 className="section-title">Premium Tours</h2>
          <p className="section-subtitle">Immerse yourself in culture, luxury, and nature with our meticulously planned guided tours.</p>
          
          <div className="grid grid-3">
            {featuredTours.map(tour => (
              <PackageCard key={tour.id} pkg={tour} />
            ))}
          </div>
          
          <div className="view-all-container">
            <Link to="/tours" className="btn btn-primary">View All Tours <ArrowRight size={18}/></Link>
          </div>
        </div>
      </section>

      {/* Premium Full-Width Image Banner */}
      <section className="premium-banner" style={{
        backgroundImage: "url('/images/mountain.png')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
        padding: '180px 0',
        position: 'relative',
        textAlign: 'center',
        color: '#fff'
      }}>
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, 
          background: 'linear-gradient(to bottom, rgba(10,25,47,0.3), rgba(10,25,47,0.8))'
        }}></div>
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <h2 style={{ fontSize: '4rem', fontWeight: 800, marginBottom: '20px', textShadow: '0 4px 15px rgba(0,0,0,0.5)' }}>Discover The Unseen</h2>
          <p style={{ fontSize: '1.4rem', maxWidth: '700px', margin: '0 auto', opacity: 0.9, textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}>Journeys crafted for those who seek the extraordinary. Elevate your spirit in the world's most pristine environments.</p>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section bg-light">
        <div className="container">
          <h2 className="section-title">Traveler Stories</h2>
          <p className="section-subtitle">Don't just take our word for it. Hear from those who have journeyed with us.</p>
          
          <div className="grid grid-3">
            <div className="testimonial-card">
              <div style={{color: '#F59E0B', marginBottom: '15px', display: 'flex', gap: '5px'}}>
                <Star size={20} fill="currentColor" /><Star size={20} fill="currentColor" /><Star size={20} fill="currentColor" /><Star size={20} fill="currentColor" /><Star size={20} fill="currentColor" />
              </div>
              <p className="testimonial-text">"The Kilimanjaro trek was impeccably organized. The guides were professional, and the equipment was top-tier. A truly life-changing experience."</p>
              <p className="testimonial-author">— Sarah Jenkins</p>
            </div>
            <div className="testimonial-card">
              <div style={{color: '#F59E0B', marginBottom: '15px', display: 'flex', gap: '5px'}}>
                <Star size={20} fill="currentColor" /><Star size={20} fill="currentColor" /><Star size={20} fill="currentColor" /><Star size={20} fill="currentColor" /><Star size={20} fill="currentColor" />
              </div>
              <p className="testimonial-text">"From the lush tea gardens of Munnar to the pristine beaches of Lakshadweep, every detail of our family tour was handled flawlessly."</p>
              <p className="testimonial-author">— Rajiv Menon</p>
            </div>
            <div className="testimonial-card">
              <div style={{color: '#F59E0B', marginBottom: '15px', display: 'flex', gap: '5px'}}>
                <Star size={20} fill="currentColor" /><Star size={20} fill="currentColor" /><Star size={20} fill="currentColor" /><Star size={20} fill="currentColor" /><Star size={20} fill="currentColor" />
              </div>
              <p className="testimonial-text">"I've traveled with many companies, but Southern Trekkers brings a level of luxury and deep local insight that is completely unmatched."</p>
              <p className="testimonial-author">— Elena Rossi</p>
            </div>
          </div>
        </div>
      </section>

      {/* About CTA */}
      <section className="section about-cta">
        <div className="container">
          <div className="about-cta-content">
            <h2>Your Next Adventure Awaits</h2>
            <p>Join thousands of explorers who have chosen Southern Trekkers for their ultimate travel experience. Let us turn your travel dreams into reality with our premium, expert-led journeys.</p>
            <Link to="/contact" className="btn btn-accent">Start Planning Today</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
