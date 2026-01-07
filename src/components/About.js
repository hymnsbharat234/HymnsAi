import React from 'react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">About Hymns Ai</h2>
          <p className="section-subtitle">
            Pioneering the next generation of artificial intelligence
          </p>
        </div>
        <div className="about-content">
          <div className="about-text">
            <p>
              Hymns Ai is a leading company dedicated to helping businesses develop 
              innovative AI products and agentic AI models. We combine cutting-edge 
              technology with deep expertise to deliver solutions that drive real value.
            </p>
            <p>
              Our team of AI specialists works closely with clients to understand their 
              unique challenges and create custom AI solutions that transform their 
              operations and unlock new possibilities.
            </p>
            <div className="about-stats">
              <div className="stat-item">
                <div className="stat-number">100+</div>
                <div className="stat-label">AI Projects</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">50+</div>
                <div className="stat-label">Happy Clients</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">5+</div>
                <div className="stat-label">Years Experience</div>
              </div>
            </div>
          </div>
          <div className="about-image">
            <div className="about-visual">
              <div className="visual-element element-1"></div>
              <div className="visual-element element-2"></div>
              <div className="visual-element element-3"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;


