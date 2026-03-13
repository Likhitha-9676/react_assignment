import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-overlay"></div>
      <div className="container hero-content">
        <h1 className="hero-title">Elevate Your <span>Style</span>.</h1>
        <p className="hero-subtitle">Discover the new collection. Premium materials, timeless design.</p>
        <div className="hero-actions">
          <a href="#shop" className="btn-primary">Shop Collection</a>
          <a href="#lookbook" className="btn-secondary">View Lookbook</a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
