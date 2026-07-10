import './Gallery.css';

export default function Gallery() {
  const images = [
    '/images/hampta trek.png',
    '/images/chimmini.png',
    '/images/kedarkantha.png',
    '/images/mountain.png',
    '/images/sar trek.webp',
    '/images/forest_trek_1783319544169.png',
    '/images/munnar_trek_1783319533455.png',
    '/images/lakshadweep_tour_1783319580693.png',
    '/images/sikkim_tour_1783319554707.png'
  ];

  return (
    <div className="page-wrapper">
      <div className="page-header" style={{
        backgroundImage: "url('/images/mountain.png')",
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
          <h1 style={{ fontSize: '3rem', color: '#fff', marginBottom: '10px' }}>Our Gallery</h1>
          <p style={{ fontSize: '1.2rem', opacity: 0.9 }}>Memories from our incredible expeditions.</p>
        </div>
      </div>

      <section className="section bg-light">
        <div className="container">
          <div className="gallery-grid">
            {images.map((src, index) => (
              <div className="gallery-item" key={index}>
                <img src={src} alt={`Trekking gallery ${index + 1}`} loading="lazy" />
                <div className="gallery-overlay">
                  <span>View</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
