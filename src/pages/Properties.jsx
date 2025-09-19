import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import PropertyCard from '../components/PropertyCard';
import PropertyFilter from '../components/PropertyFilter';
import { mockProperties } from '../data/mockData';

const Properties = () => {
  const [properties, setProperties] = useState(mockProperties);
  const [filteredProperties, setFilteredProperties] = useState(mockProperties);
  const [filters, setFilters] = useState({
    location: '',
    priceRange: [0, 1000],
    propertyType: '',
    amenities: []
  });
  const location = useLocation();

  useEffect(() => {
    // Apply search data from Hero component if available
    if (location.state?.searchData) {
      const { location: searchLocation } = location.state.searchData;
      if (searchLocation) {
        setFilters(prev => ({ ...prev, location: searchLocation }));
      }
    }
  }, [location.state]);

  useEffect(() => {
    let filtered = properties;

    // Filter by location
    if (filters.location) {
      filtered = filtered.filter(property =>
        property.location.toLowerCase().includes(filters.location.toLowerCase())
      );
    }

    // Filter by price range
    filtered = filtered.filter(property => {
      const price = parseInt(property.price.replace(/[£$]/g, ''));
      return price >= filters.priceRange[0] && price <= filters.priceRange[1];
    });

    // Filter by property type
    if (filters.propertyType) {
      filtered = filtered.filter(property =>
        property.type.toLowerCase() === filters.propertyType.toLowerCase()
      );
    }

    // Filter by amenities
    if (filters.amenities.length > 0) {
      filtered = filtered.filter(property =>
        filters.amenities.every(amenity =>
          property.amenities.includes(amenity)
        )
      );
    }

    setFilteredProperties(filtered);
  }, [filters, properties]);

  return (
    <div className="properties-page">
      <div className="container">
        <div className="page-header">
          <h1>Student Accommodations</h1>
          <p>Find your perfect home away from home</p>
        </div>
        
        <div className="properties-content">
          <PropertyFilter filters={filters} setFilters={setFilters} />
          
          <div className="properties-main">
            <div className="properties-header">
              <h2>Available Properties ({filteredProperties.length})</h2>
            </div>
            
            <div className="properties-grid">
              {filteredProperties.map(property => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
            
            {filteredProperties.length === 0 && (
              <div className="no-results">
                <h3>No properties found</h3>
                <p>Try adjusting your filters or search criteria</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Properties;