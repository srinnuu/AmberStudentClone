import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Wifi, Car, Utensils } from 'lucide-react';

const FeaturedProperties = () => {
  const properties = [
    {
      id: 1,
      name: "Campus View Residences",
      location: "London, UK",
      price: "£300",
      period: "per week",
      image: "https://images.pexels.com/photos/1029599/pexels-photo-1029599.jpeg?auto=compress&cs=tinysrgb&w=800",
      amenities: ["WiFi", "Parking", "Kitchen"],
      rating: 4.8,
      type: "Ensuite"
    },
    {
      id: 2,
      name: "University Heights",
      location: "Manchester, UK",
      price: "£250",
      period: "per week",
      image: "https://images.pexels.com/photos/271795/pexels-photo-271795.jpeg?auto=compress&cs=tinysrgb&w=800",
      amenities: ["WiFi", "Gym", "Kitchen"],
      rating: 4.6,
      type: "Studio"
    },
    {
      id: 3,
      name: "Central Student Hub",
      location: "Birmingham, UK",
      price: "£280",
      period: "per week",
      image: "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800",
      amenities: ["WiFi", "Parking", "Laundry"],
      rating: 4.7,
      type: "Shared"
    },
    {
      id: 4,
      name: "Modern Living Quarters",
      location: "Edinburgh, UK",
      price: "£320",
      period: "per week",
      image: "https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg?auto=compress&cs=tinysrgb&w=800",
      amenities: ["WiFi", "Kitchen", "Study Room"],
      rating: 4.9,
      type: "Ensuite"
    }
  ];

  const getAmenityIcon = (amenity) => {
    switch (amenity) {
      case 'WiFi': return <Wifi size={16} />;
      case 'Parking': return <Car size={16} />;
      case 'Kitchen': return <Utensils size={16} />;
      default: return null;
    }
  };

  return (
    <section className="featured-properties">
      <div className="container">
        <div className="section-header">
          <h2>Featured Properties</h2>
          <p>Handpicked accommodations from top-rated providers</p>
        </div>
        
        <div className="properties-grid">
          {properties.map(property => (
            <Link 
              key={property.id} 
              to={`/property/${property.id}`}
              className="property-card card"
            >
              <div className="property-image">
                <img src={property.image} alt={property.name} />
                <div className="property-type">{property.type}</div>
              </div>
              
              <div className="property-content">
                <h3>{property.name}</h3>
                <div className="property-location">
                  <MapPin size={16} />
                  <span>{property.location}</span>
                </div>
                
                <div className="property-amenities">
                  {property.amenities.map(amenity => (
                    <div key={amenity} className="amenity">
                      {getAmenityIcon(amenity)}
                      <span>{amenity}</span>
                    </div>
                  ))}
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
          ))}
        </div>
        
        <div className="section-footer">
          <Link to="/properties" className="btn btn-primary">
            View All Properties
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProperties;