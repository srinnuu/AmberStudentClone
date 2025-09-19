import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Wifi, Car, Utensils, Dumbbell, Waves } from 'lucide-react';

const PropertyCard = ({ property }) => {
  const getAmenityIcon = (amenity) => {
    switch (amenity) {
      case 'WiFi': return <Wifi size={16} />;
      case 'Parking': return <Car size={16} />;
      case 'Kitchen': return <Utensils size={16} />;
      case 'Gym': return <Dumbbell size={16} />;
      case 'Pool': return <Waves size={16} />;
      default: return null;
    }
  };

  return (
    <Link to={`/property/${property.id}`} className="property-card card">
      <div className="property-image">
        <img src={property.image} alt={property.name} />
        <div className="property-type">{property.type}</div>
        {property.featured && <div className="featured-badge">Featured</div>}
      </div>
      
      <div className="property-content">
        <h3>{property.name}</h3>
        <div className="property-location">
          <MapPin size={16} />
          <span>{property.location}</span>
        </div>
        
        <div className="property-amenities">
          {property.amenities.slice(0, 3).map(amenity => (
            <div key={amenity} className="amenity">
              {getAmenityIcon(amenity)}
              <span>{amenity}</span>
            </div>
          ))}
          {property.amenities.length > 3 && (
            <span className="amenity-count">+{property.amenities.length - 3}</span>
          )}
        </div>
        
        <div className="property-footer">
          <div className="property-price">
            <span className="price">{property.price}</span>
            <span className="period">{property.period}</span>
          </div>
          <div className="property-rating">
            <span>⭐ {property.rating}</span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default PropertyCard;