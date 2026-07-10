import { Clock, MapPin } from 'lucide-react';
import './PackageCard.css';

export default function PackageCard({ pkg }) {
  return (
    <div className="package-card">

      <div className="package-image-container">
        {pkg.image ? (
          <img src={pkg.image} alt={pkg.title} className="package-image" />
        ) : (
          <div className="package-image-placeholder"></div>
        )}
        <div className="package-duration-badge">
          <Clock size={14} /> {pkg.duration}
        </div>
      </div>
      <div className="package-content">
        <h3 className="package-title">{pkg.title}</h3>
        
        <div className="itinerary-preview">
          <h4 className="itinerary-title">Itinerary Overview</h4>
          <ul className="itinerary-list">
            {pkg.days.slice(0, 3).map((day, index) => (
              <li key={index}>
                <span className="day-badge">Day {day.day}</span>
                <p className="day-desc">{day.desc}</p>
              </li>
            ))}
            {pkg.days.length > 3 && (
              <li className="more-days">+{pkg.days.length - 3} more days...</li>
            )}
          </ul>
        </div>
      </div>
      <div className="package-footer">
        <button className="btn btn-outline w-100">View Details</button>
        <button className="btn btn-primary w-100 mt-2">Enquire Now</button>
      </div>
    </div>
  );
}
