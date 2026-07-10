import PackageCard from '../components/PackageCard';
import { tours } from '../data/packages';

export default function Tours() {
  return (
    <div className="page-wrapper">
      <div className="page-header" style={{
        backgroundImage: "url('/images/sikkim_tour_1783319554707.png')",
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
          <h1 style={{ fontSize: '3rem', color: '#fff', marginBottom: '10px' }}>Tours Packages</h1>
          <p style={{ fontSize: '1.2rem', opacity: 0.9 }}>Curated travel experiences blending adventure, culture, and nature.</p>
        </div>
      </div>

      <section className="section bg-light">
        <div className="container">
          <div className="grid grid-3">
            {tours.map(tour => (
              <PackageCard key={tour.id} pkg={tour} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
