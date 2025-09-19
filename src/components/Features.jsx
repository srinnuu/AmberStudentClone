import React from 'react';
import { Shield, Clock, Heart, Award } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: <Shield size={48} />,
      title: "Verified Properties",
      description: "All our properties are thoroughly verified and inspected for quality and safety standards."
    },
    {
      icon: <Clock size={48} />,
      title: "24/7 Support",
      description: "Round-the-clock customer support to assist you with any queries or emergencies."
    },
    {
      icon: <Heart size={48} />,
      title: "Student-Friendly",
      description: "Properties specifically designed and managed with student needs and lifestyle in mind."
    },
    {
      icon: <Award size={48} />,
      title: "Best Price Guarantee",
      description: "We guarantee the best prices on student accommodation with no hidden fees."
    }
  ];

  return (
    <section className="features">
      <div className="container">
        <div className="section-header">
          <h2>Why Choose AmberStudent?</h2>
          <p>We make finding and booking student accommodation simple and stress-free</p>
        </div>
        
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">
                {feature.icon}
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;