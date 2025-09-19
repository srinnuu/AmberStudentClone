import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for stored user data on component mount
    const storedUser = localStorage.getItem('amberstudent_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = (email, password) => {
    // Check if user exists in localStorage
    const users = JSON.parse(localStorage.getItem('amberstudent_users') || '[]');
    const existingUser = users.find(u => u.email === email && u.password === password);
    
    if (existingUser) {
      const userSession = {
        id: existingUser.id,
        email: existingUser.email,
        firstName: existingUser.firstName,
        lastName: existingUser.lastName
      };
      setUser(userSession);
      localStorage.setItem('amberstudent_user', JSON.stringify(userSession));
      return { success: true };
    }
    
    return { success: false, error: 'Invalid email or password' };
  };

  const signup = (userData) => {
    // Get existing users or create empty array
    const users = JSON.parse(localStorage.getItem('amberstudent_users') || '[]');
    
    // Check if user already exists
    const existingUser = users.find(u => u.email === userData.email);
    if (existingUser) {
      return { success: false, error: 'User already exists with this email' };
    }
    
    // Create new user
    const newUser = {
      id: Date.now().toString(),
      ...userData,
      createdAt: new Date().toISOString()
    };
    
    users.push(newUser);
    localStorage.setItem('amberstudent_users', JSON.stringify(users));
    
    // Auto login after signup
    const userSession = {
      id: newUser.id,
      email: newUser.email,
      firstName: newUser.firstName,
      lastName: newUser.lastName
    };
    setUser(userSession);
    localStorage.setItem('amberstudent_user', JSON.stringify(userSession));
    
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('amberstudent_user');
    localStorage.removeItem('amberstudent_bookings');
  };

  const addBooking = (propertyData, bookingDetails) => {
    if (!user) return { success: false, error: 'User not authenticated' };
    
    const bookings = JSON.parse(localStorage.getItem('amberstudent_bookings') || '[]');
    
    const newBooking = {
      id: Date.now().toString(),
      userId: user.id,
      propertyId: propertyData.id,
      propertyName: propertyData.name,
      location: propertyData.location,
      price: propertyData.price,
      period: propertyData.period,
      moveInDate: bookingDetails.moveInDate,
      duration: bookingDetails.duration,
      status: 'Confirmed',
      bookedAt: new Date().toISOString()
    };
    
    bookings.push(newBooking);
    localStorage.setItem('amberstudent_bookings', JSON.stringify(bookings));
    
    return { success: true, booking: newBooking };
  };

  const getUserBookings = () => {
    if (!user) return [];
    
    const bookings = JSON.parse(localStorage.getItem('amberstudent_bookings') || '[]');
    return bookings.filter(booking => booking.userId === user.id);
  };

  const value = {
    user,
    login,
    signup,
    logout,
    loading,
    addBooking,
    getUserBookings
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};