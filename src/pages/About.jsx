export default function About() {
  return (
    <div className="page-wrapper">
      <div className="page-header" style={{
        backgroundImage: "url('/images/mountain.png')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        padding: '160px 0 80px',
        color: '#fff',
        textAlign: 'center',
        position: 'relative'
      }}>
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, 
          backgroundColor: 'rgba(10, 25, 47, 0.7)'
        }}></div>
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <h1 style={{ fontSize: '3rem', color: '#fff', marginBottom: '10px' }}>About Us</h1>
          <p style={{ fontSize: '1.2rem', opacity: 0.9 }}>Every Journey Begins with a Dream. We Turn It Into an Experience.</p>
        </div>
      </div>

      <section className="section bg-light">
        <div className="container">
          <div className="grid grid-2" style={{ gap: '50px', alignItems: 'center' }}>
            <div>
              <h2 className="section-title" style={{ textAlign: 'left' }}>Who We Are</h2>
              <p style={{ marginBottom: '15px' }}>
                Southern Trekkers is a leading adventure travel community and expedition company dedicated to creating meaningful travel experiences through trekking, exploration, Responsible Tourism, and Eco Tourism. What began as a passion for mountains, nature, and adventure has evolved into a trusted travel brand, connecting people with breathtaking destinations across India and around the world.
              </p>
              <p style={{ marginBottom: '15px' }}>
                While trekking remains at the heart of everything we do, our journey extends far beyond the mountains. We design carefully curated domestic and international travel experiences that blend adventure, culture, nature, and authentic local experiences. Whether it’s a Himalayan expedition, a weekend trek in Kerala, a high-altitude challenge, or an international adventure, every journey is planned with the highest standards of safety, professionalism, and quality.
              </p>
              <p>
                At Southern Trekkers, we believe that travel should be accessible to everyone. Our mission is to make adventure affordable without compromising on safety, comfort, or the overall experience. Every itinerary is thoughtfully designed to ensure that travelers of all experience levels can explore with confidence and create memories that last a lifetime.
              </p>
            </div>
            <div>
              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '15px',
                height: '100%'
              }}>
                <img src="/images/hampta trek.png" alt="Trekkers" style={{ borderRadius: '12px', boxShadow: 'var(--shadow-lg)', width: '100%', height: '100%', objectFit: 'cover', gridRow: 'span 2' }} />
                <img src="/images/sar trek.webp" alt="Mountain Peak" style={{ borderRadius: '16px', boxShadow: 'var(--shadow-md)', width: '100%', height: '200px', objectFit: 'cover' }} />
                <img src="/images/forest_trek_1783319544169.png" alt="Adventure" style={{ borderRadius: '16px', boxShadow: 'var(--shadow-md)', width: '100%', height: '200px', objectFit: 'cover', transform: 'translateY(-20px)' }} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid grid-3">
            <div className="feature-card">
              <h3>Responsible Tourism</h3>
              <p>Responsible Tourism is at the core of everything we do. We believe that every journey should create a positive impact on the places we visit and the people who call them home. We actively support local communities, respect local cultures and traditions, encourage ethical travel practices, and promote local businesses.</p>
            </div>
            <div className="feature-card">
              <h3>Eco Tourism</h3>
              <p>Nature is our greatest inspiration, and protecting it is our responsibility. Through our Eco Tourism initiatives, we encourage environmentally conscious travel by following sustainable practices such as minimizing waste, reducing single-use plastics, respecting wildlife, protecting natural habitats, and promoting the Leave No Trace principles.</p>
            </div>
            <div className="feature-card">
              <h3>Sustainability</h3>
              <p>Sustainability is more than a commitment—it is a guiding principle behind every expedition we organize. We strive to balance adventure with environmental conservation, cultural preservation, and community well-being. By promoting responsible travel practices, we aim to reduce our environmental footprint.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-light">
        <div className="container">
          <h2 className="section-title">Our Vision & Mission</h2>
          <div className="grid grid-2" style={{ gap: '40px', marginTop: '40px' }}>
            <div style={{ backgroundColor: '#fff', padding: '40px', borderRadius: '12px', boxShadow: 'var(--shadow-md)' }}>
              <h3 style={{ color: 'var(--primary)', marginBottom: '20px', fontSize: '1.5rem' }}>Our Vision</h3>
              <p>To become one of India’s most trusted adventure travel brands by inspiring people to explore the world responsibly, promoting sustainable tourism, and building a vibrant community of passionate travelers and outdoor enthusiasts.</p>
            </div>
            <div style={{ backgroundColor: '#fff', padding: '40px', borderRadius: '12px', boxShadow: 'var(--shadow-md)' }}>
              <h3 style={{ color: 'var(--primary)', marginBottom: '20px', fontSize: '1.5rem' }}>Our Mission</h3>
              <ul style={{ paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <li>Make trekking and adventure travel safe, affordable, and accessible for everyone.</li>
                <li>Organize professionally managed expeditions across India and international destinations.</li>
                <li>Promote Responsible Tourism, Eco Tourism, and sustainable travel practices.</li>
                <li>Support local communities and preserve cultural heritage.</li>
                <li>Protect nature through environmentally responsible adventure travel.</li>
                <li>Create unforgettable experiences that inspire exploration and personal growth.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
