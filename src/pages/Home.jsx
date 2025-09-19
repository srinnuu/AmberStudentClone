import React from 'react';
import Hero from '../components/Hero';
import FeaturedProperties from '../components/FeaturedProperties';
import Features from '../components/Features';
import Footer from '../components/Footer';

const Home = () => {
  return (
    <div className="home">
      <Hero />
      <FeaturedProperties />
      <Features />
      <Footer />
    </div>
  );
};

export default Home;