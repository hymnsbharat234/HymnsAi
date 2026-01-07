import React from 'react';
import './Hero.css';

const Hero = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="hero">
      <div className="hero-background">
        <div className="gradient-overlay"></div>
      </div>
      <div className="container">
        <div className="hero-content">
          <h1 className="hero-title">
            Building the Future of
            <span className="gradient-text"> AI Products</span>
          </h1>
          <p className="hero-subtitle">
            We specialize in developing cutting-edge AI solutions and agentic AI models 
            that transform businesses and drive innovation.
          </p>
          <div className="hero-buttons">
            <button 
              className="btn btn-primary"
              onClick={() => scrollToSection('contact')}
            >
              Get Started
            </button>
            <button 
              className="btn btn-secondary"
              onClick={() => scrollToSection('services')}
            >
              Our Services
            </button>
          </div>
        </div>
        <div className="hero-visual">
          <div className="floating-card card-1">
            <div className="card-icon">🤖</div>
            <div className="card-text">AI Models</div>
          </div>
          <div className="floating-card card-2">
            <div className="card-icon">⚡</div>
            <div className="card-text">Agentic AI</div>
          </div>
          <div className="floating-card card-3">
            <div className="card-icon">🚀</div>
            <div className="card-text">Innovation</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;


