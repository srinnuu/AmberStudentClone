import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, Calendar, Users } from 'lucide-react';

const Hero = () => {
  const [searchData, setSearchData] = useState({
    location: '',
    moveIn: '',
    duration: '',
    occupancy: ''
  });
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    navigate('/properties', { state: { searchData } });
  };

  return (
    <section className="hero">
      <div className="hero-background">
        <img 
          src="https://images.pexels.com/photos/1370704/pexels-photo-1370704.jpeg?auto=compress&cs=tinysrgb&w=1600" 
          alt="Student accommodation"
        />
        <div className="hero-overlay"></div>
      </div>
      
      <div className="container">
        <div className="hero-content">
          <h1>Find Your Perfect Student Home</h1>
          <p>Discover thousands of verified student accommodations worldwide. Book with confidence and start your student journey.</p>
          
          <form className="search-form" onSubmit={handleSearch}>
            <div className="search-field">
              <MapPin size={20} />
              <input
                type="text"
                placeholder="Enter city or university"
                value={searchData.location}
                onChange={(e) => setSearchData({...searchData, location: e.target.value})}
              />
            </div>
            
            <div className="search-field">
              <Calendar size={20} />
              <input
                type="date"
                value={searchData.moveIn}
                onChange={(e) => setSearchData({...searchData, moveIn: e.target.value})}
              />
            </div>
            
            <div className="search-field">
              <select
                value={searchData.duration}
                onChange={(e) => setSearchData({...searchData, duration: e.target.value})}
              >
                <option value="">Duration</option>
                <option value="3-months">3 Months</option>
                <option value="6-months">6 Months</option>
                <option value="12-months">12 Months</option>
                <option value="24-months">24 Months</option>
              </select>
            </div>
            
            <div className="search-field">
              <Users size={20} />
              <select
                value={searchData.occupancy}
                onChange={(e) => setSearchData({...searchData, occupancy: e.target.value})}
              >
                <option value="">Occupancy</option>
                <option value="single">Single</option>
                <option value="shared">Shared</option>
                <option value="studio">Studio</option>
              </select>
            </div>
            
            <button type="submit" className="search-btn">
              <Search size={20} />
              Search
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Hero;