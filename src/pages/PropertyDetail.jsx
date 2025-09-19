import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { MapPin, Star, Wifi, Car, Utensils, ChevronLeft, ChevronRight } from 'lucide-react';
import { mockProperties } from '../data/mockData';

const PropertyDetail = () => {
  const { id } = useParams();
  const { user, addBooking } = useAuth();
  const navigate = useNavigate();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [bookingData, setBookingData] = useState({
    moveInDate: '',
    duration: '12 Months'
  });
  const [isBooking, setIsBooking] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  
  const property = mockProperties.find(p => p.id === parseInt(id));
  
  if (!property) {
    return (
      <div className="property-not-found">
        <div className="container">
          <h2>Property not found</h2>
          <button onClick={() => navigate('/properties')} className="btn btn-primary">
            Back to Properties
          </button>
        </div>
      </div>
    );
  }

  const images = [
    property.image,
    "https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=800",
    "https://images.pexels.com/photos/1743229/pexels-photo-1743229.jpeg?auto=compress&cs=tinysrgb&w=800",
    "https://images.pexels.com/photos/1571463/pexels-photo-1571463.jpeg?auto=compress&cs=tinysrgb&w=800"
  ];

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleBooking = () => {
    if (!user) {
      navigate('/login');
      return;
    }
    
    if (!bookingData.moveInDate) {
      alert('Please select a move-in date');
      return;
    }
    
    setIsBooking(true);
    
    const result = addBooking(property, bookingData);
    
    if (result.success) {
      setBookingSuccess(true);
      setTimeout(() => {
        navigate('/dashboard');
      }, 2000);
    } else {
      alert('Booking failed. Please try again.');
    }
    
    setIsBooking(false);
  };

  const getAmenityIcon = (amenity) => {
    switch (amenity) {
      case 'WiFi': return <Wifi size={20} />;
      case 'Parking': return <Car size={20} />;
      case 'Kitchen': return <Utensils size={20} />;
      default: return null;
    }
  };

  return (
    <div className="property-detail">
      <div className="container">
        <button 
          onClick={() => navigate('/properties')} 
          className="back-button"
        >
          ← Back to Properties
        </button>
        
        <div className="property-header">
          <div className="property-info">
            <h1>{property.name}</h1>
            <div className="property-location">
              <MapPin size={20} />
              <span>{property.location}</span>
            </div>
            <div className="property-rating">
              <Star size={20} fill="currentColor" />
              <span>{property.rating} (245 reviews)</span>
            </div>
          </div>
          
          <div className="property-price-box">
            <div className="price">{property.price}</div>
            <div className="period">{property.period}</div>
          </div>
        </div>
        
        <div className="property-gallery">
          <div className="main-image">
            <img src={images[currentImageIndex]} alt={property.name} />
            <button className="gallery-nav prev" onClick={prevImage}>
              <ChevronLeft size={24} />
            </button>
            <button className="gallery-nav next" onClick={nextImage}>
              <ChevronRight size={24} />
            </button>
          </div>
          <div className="image-thumbnails">
            {images.map((image, index) => (
              <img
                key={index}
                src={image}
                alt={`${property.name} ${index + 1}`}
                className={`thumbnail ${index === currentImageIndex ? 'active' : ''}`}
                onClick={() => setCurrentImageIndex(index)}
              />
            ))}
          </div>
        </div>
        
        <div className="property-details">
          <div className="property-main">
            <div className="property-description">
              <h2>About this property</h2>
              <p>
                This beautiful {property.type.toLowerCase()} accommodation offers modern living spaces 
                designed specifically for students. Located in the heart of {property.location.split(',')[0]}, 
                you'll have easy access to universities, shopping centers, and entertainment venues.
              </p>
              <p>
                The property features high-speed internet, modern furnishings, and a supportive 
                community environment. Perfect for international and local students looking for 
                a comfortable and convenient place to call home during their studies.
              </p>
            </div>
            
            <div className="property-amenities-full">
              <h2>Amenities</h2>
              <div className="amenities-grid">
                {property.amenities.map(amenity => (
                  <div key={amenity} className="amenity-item">
                    {getAmenityIcon(amenity)}
                    <span>{amenity}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <div className="property-sidebar">
            <div className="booking-card card">
              <h3>Book this property</h3>
              <div className="booking-price">
                <span className="price">{property.price}</span>
                <span className="period">{property.period}</span>
              </div>
              
              <div className="booking-form">
                <div className="form-group">
                  <label>Move-in Date</label>
                  <input 
                    type="date" 
                    className="form-input"
                    value={bookingData.moveInDate}
                    onChange={(e) => setBookingData({...bookingData, moveInDate: e.target.value})}
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>
                <div className="form-group">
                  <label>Duration</label>
                  <select 
                    className="form-input"
                    value={bookingData.duration}
                    onChange={(e) => setBookingData({...bookingData, duration: e.target.value})}
                  >
                    <option value="3 Months">3 Months</option>
                    <option value="6 Months">6 Months</option>
                    <option value="12 Months">12 Months</option>
                    <option value="24 Months">24 Months</option>
                  </select>
                </div>
                
                {bookingSuccess ? (
                  <div className="success-message">
                    <span>✓ Booking confirmed! Redirecting to dashboard...</span>
                  </div>
                ) : (
                  <button 
                    className="btn btn-primary btn-full" 
                    onClick={handleBooking}
                    disabled={isBooking}
                  >
                    {isBooking ? 'Booking...' : (user ? 'Book Now' : 'Login to Book')}
                  </button>
                )}
              </div>
              
              <div className="booking-features">
                <div className="feature">✓ Free cancellation</div>
                <div className="feature">✓ No hidden fees</div>
                <div className="feature">✓ Instant confirmation</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetail;