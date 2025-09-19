import React from 'react';
import { Users, Award, Globe, Heart, Shield, Clock } from 'lucide-react';
import Footer from '../components/Footer';

const About = () => {
  const stats = [
    { number: '500K+', label: 'Students Helped' },
    { number: '50+', label: 'Cities Worldwide' },
    { number: '10K+', label: 'Verified Properties' },
    { number: '4.8/5', label: 'Average Rating' }
  ];

  const values = [
    {
      icon: <Shield size={48} />,
      title: 'Trust & Safety',
      description: 'Every property is verified and inspected to ensure the highest standards of safety and quality for our students.'
    },
    {
      icon: <Heart size={48} />,
      title: 'Student-Centric',
      description: 'We understand student needs and design our services specifically to make accommodation search stress-free.'
    },
    {
      icon: <Globe size={48} />,
      title: 'Global Reach',
      description: 'With properties in over 50 cities worldwide, we help students find homes wherever their education takes them.'
    },
    {
      icon: <Clock size={48} />,
      title: '24/7 Support',
      description: 'Our dedicated support team is available around the clock to assist students with any queries or concerns.'
    }
  ];

  const team = [
    {
      name: 'Sarah Johnson',
      role: 'CEO & Founder',
      image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Former international student with a passion for helping others find their perfect home away from home.'
    },
    {
      name: 'Michael Chen',
      role: 'CTO',
      image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Tech enthusiast focused on creating seamless digital experiences for students worldwide.'
    },
    {
      name: 'Emma Rodriguez',
      role: 'Head of Operations',
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Ensures every property meets our high standards and every student has a smooth booking experience.'
    },
    {
      name: 'David Thompson',
      role: 'Head of Student Success',
      image: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Dedicated to providing exceptional support and guidance throughout the student accommodation journey.'
    }
  ];

  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="hero-background">
          <img 
            src="https://images.pexels.com/photos/1595391/pexels-photo-1595391.jpeg?auto=compress&cs=tinysrgb&w=1600" 
            alt="Students studying together"
          />
          <div className="hero-overlay"></div>
        </div>
        <div className="container">
          <div className="about-hero-content">
            <h1>About AmberStudent</h1>
            <p>Empowering students worldwide to find their perfect home away from home</p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="mission-section">
        <div className="container">
          <div className="mission-content">
            <div className="mission-text">
              <h2>Our Mission</h2>
              <p>
                At AmberStudent, we believe that finding the right accommodation shouldn't be a barrier to pursuing your dreams. 
                We're dedicated to simplifying the student housing search process, connecting students with verified, 
                high-quality accommodations in cities around the world.
              </p>
              <p>
                Since our founding in 2016, we've helped over 500,000 students find their perfect home, 
                making the transition to student life smoother and more exciting. Our platform combines 
                cutting-edge technology with personalized support to ensure every student finds not just a place to stay, 
                but a community to belong to.
              </p>
            </div>
            <div className="mission-image">
              <img 
                src="https://images.pexels.com/photos/1438081/pexels-photo-1438081.jpeg?auto=compress&cs=tinysrgb&w=800" 
                alt="Students in accommodation"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-item">
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="values-section">
        <div className="container">
          <div className="section-header">
            <h2>Our Values</h2>
            <p>The principles that guide everything we do</p>
          </div>
          <div className="values-grid">
            {values.map((value, index) => (
              <div key={index} className="value-card">
                <div className="value-icon">
                  {value.icon}
                </div>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="team-section">
        <div className="container">
          <div className="section-header">
            <h2>Meet Our Team</h2>
            <p>The passionate people behind AmberStudent</p>
          </div>
          <div className="team-grid">
            {team.map((member, index) => (
              <div key={index} className="team-card card">
                <div className="team-image">
                  <img src={member.image} alt={member.name} />
                </div>
                <div className="team-content">
                  <h3>{member.name}</h3>
                  <div className="team-role">{member.role}</div>
                  <p>{member.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="about-cta">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Find Your Perfect Student Home?</h2>
            <p>Join thousands of students who have found their ideal accommodation through AmberStudent</p>
            <div className="cta-buttons">
              <a href="/properties" className="btn btn-primary">Browse Properties</a>
              <a href="/signup" className="btn btn-secondary">Create Account</a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;