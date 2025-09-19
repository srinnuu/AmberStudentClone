import React from 'react';
import { Filter } from 'lucide-react';

const PropertyFilter = ({ filters, setFilters }) => {
  const amenitiesList = ['WiFi', 'Parking', 'Kitchen', 'Gym', 'Pool', 'Laundry', 'Study Room'];

  const handleAmenityChange = (amenity) => {
    const updatedAmenities = filters.amenities.includes(amenity)
      ? filters.amenities.filter(a => a !== amenity)
      : [...filters.amenities, amenity];
    
    setFilters(prev => ({ ...prev, amenities: updatedAmenities }));
  };

  return (
    <div className="property-filter">
      <div className="filter-header">
        <Filter size={20} />
        <h3>Filters</h3>
      </div>
      
      <div className="filter-section">
        <h4>Location</h4>
        <input
          type="text"
          placeholder="Enter city or area"
          value={filters.location}
          onChange={(e) => setFilters(prev => ({ ...prev, location: e.target.value }))}
          className="filter-input"
        />
      </div>
      
      <div className="filter-section">
        <h4>Price Range (per week)</h4>
        <div className="price-range">
          <input
            type="range"
            min="0"
            max="1000"
            value={filters.priceRange[1]}
            onChange={(e) => setFilters(prev => ({ 
              ...prev, 
              priceRange: [0, parseInt(e.target.value)] 
            }))}
            className="price-slider"
          />
          <div className="price-labels">
            <span>£0</span>
            <span>£{filters.priceRange[1]}</span>
          </div>
        </div>
      </div>
      
      <div className="filter-section">
        <h4>Property Type</h4>
        <select
          value={filters.propertyType}
          onChange={(e) => setFilters(prev => ({ ...prev, propertyType: e.target.value }))}
          className="filter-select"
        >
          <option value="">All Types</option>
          <option value="studio">Studio</option>
          <option value="ensuite">Ensuite</option>
          <option value="shared">Shared</option>
        </select>
      </div>
      
      <div className="filter-section">
        <h4>Amenities</h4>
        <div className="amenities-list">
          {amenitiesList.map(amenity => (
            <label key={amenity} className="amenity-checkbox">
              <input
                type="checkbox"
                checked={filters.amenities.includes(amenity)}
                onChange={() => handleAmenityChange(amenity)}
              />
              <span>{amenity}</span>
            </label>
          ))}
        </div>
      </div>
      
      <button 
        className="clear-filters"
        onClick={() => setFilters({
          location: '',
          priceRange: [0, 1000],
          propertyType: '',
          amenities: []
        })}
      >
        Clear All Filters
      </button>
    </div>
  );
};

export default PropertyFilter;