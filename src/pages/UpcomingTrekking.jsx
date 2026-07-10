import PackageCard from '../components/PackageCard';
import { treks } from '../data/packages';

export default function UpcomingTrekking() {
  return (
    <div className="page-wrapper">
      <div className="page-header" style={{
        backgroundImage: "url('/images/forest_trek_1783319544169.png')",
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
          <h1 style={{ fontSize: '3rem', color: '#fff', marginBottom: '10px' }}>Upcoming Trekking</h1>
          <p style={{ fontSize: '1.2rem', opacity: 0.9 }}>Discover our most popular domestic and international expeditions.</p>
        </div>
      </div>

      <section className="section bg-light">
        <div className="container">
          <div className="grid grid-3">
            {treks.map(trek => (
              <PackageCard key={trek.id} pkg={trek} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
