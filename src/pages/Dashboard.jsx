import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Calendar, MapPin, CreditCard, Settings, Bell } from 'lucide-react';

const Dashboard = () => {
  const { user, getUserBookings } = useAuth();
  const [activeTab, setActiveTab] = useState('bookings');
  const [userBookings, setUserBookings] = useState([]);

  React.useEffect(() => {
    setUserBookings(getUserBookings());
  }, [getUserBookings]);

  const tabs = [
    { id: 'bookings', label: 'My Bookings', icon: <Calendar size={20} /> },
    { id: 'profile', label: 'Profile', icon: <Settings size={20} /> },
    { id: 'notifications', label: 'Notifications', icon: <Bell size={20} /> }
  ];

  return (
    <div className="dashboard">
      <div className="container">
        <div className="dashboard-header">
          <h1>Welcome back, {user.firstName}!</h1>
          <p>Manage your bookings and account settings</p>
        </div>
        
        <div className="dashboard-content">
          <div className="dashboard-sidebar">
            <div className="user-info">
              <div className="user-avatar">
                {user.firstName.charAt(0)}{user.lastName.charAt(0)}
              </div>
              <div>
                <h3>{user.firstName} {user.lastName}</h3>
                <p>{user.email}</p>
              </div>
            </div>
            
            <nav className="dashboard-nav">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  className={`nav-item ${activeTab === tab.id ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>
          
          <div className="dashboard-main">
            {activeTab === 'bookings' && (
              <div className="bookings-section">
                <h2>My Bookings</h2>
                {userBookings.length > 0 ? (
                  <div className="bookings-list">
                    {userBookings.map(booking => (
                      <div key={booking.id} className="booking-card card">
                        <div className="booking-info">
                          <h3>{booking.propertyName}</h3>
                          <div className="booking-details">
                            <div className="detail">
                              <MapPin size={16} />
                              <span>{booking.location}</span>
                            </div>
                            <div className="detail">
                              <Calendar size={16} />
                              <span>Move-in: {new Date(booking.moveInDate).toLocaleDateString()}</span>
                            </div>
                            <div className="detail">
                              <span>Duration: {booking.duration}</span>
                            </div>
                          </div>
                        </div>
                        <div className="booking-status">
                          <span className={`status ${booking.status.toLowerCase()}`}>
                            {booking.status}
                          </span>
                          <div className="booking-price">{booking.price}/{booking.period.replace('per ', '')}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="no-bookings">
                    <h3>No bookings yet</h3>
                    <p>Start exploring properties to make your first booking</p>
                    <a href="/properties" className="btn btn-primary">
                      Browse Properties
                    </a>
                  </div>
                )}
              </div>
            )}
            
            {activeTab === 'profile' && (
              <div className="profile-section">
                <h2>Profile Settings</h2>
                <div className="profile-form">
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">First Name</label>
                      <input
                        type="text"
                        value={user.firstName}
                        className="form-input"
                        readOnly
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Last Name</label>
                      <input
                        type="text"
                        value={user.lastName}
                        className="form-input"
                        readOnly
                      />
                    </div>
                  </div>
                  
                  <div className="form-group">
                    <label className="form-label">Email Address</label>
                    <input
                      type="email"
                      value={user.email}
                      className="form-input"
                      readOnly
                    />
                  </div>
                  
                  <button className="btn btn-primary">
                    Update Profile
                  </button>
                </div>
              </div>
            )}
            
            {activeTab === 'notifications' && (
              <div className="notifications-section">
                <h2>Notifications</h2>
                <div className="notification-item">
                  <div className="notification-content">
                    <h3>Booking Confirmation</h3>
                    <p>Your booking for Campus View Residences has been confirmed.</p>
                    <span className="notification-time">2 days ago</span>
                  </div>
                </div>
                <div className="notification-item">
                  <div className="notification-content">
                    <h3>Welcome to AmberStudent!</h3>
                    <p>Thank you for joining our community of students.</p>
                    <span className="notification-time">1 week ago</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;