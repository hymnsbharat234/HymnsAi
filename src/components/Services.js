import React, { useState } from 'react';
import './Services.css';

const Services = () => {
  const [expandedService, setExpandedService] = useState(null);

  const services = [
    {
      icon: '🤖',
      title: 'AI Product Development',
      description: 'End-to-end development of AI-powered products tailored to your business needs.',
      details: [
        'Natural Language Processing (NLP) Applications',
        'Computer Vision Solutions',
        'Chatbots & Conversational AI',
        'Recommendation Systems',
        'Predictive Analytics Platforms',
        'Voice Recognition & Speech-to-Text',
        'Image & Video Analysis Tools',
        'AI-Powered Mobile Applications',
        'Intelligent Automation Systems',
        'AI-Driven E-commerce Solutions'
      ]
    },
    {
      icon: '🧠',
      title: 'Agentic AI Models',
      description: 'Build autonomous AI agents that can reason, plan, and execute complex tasks independently.',
      details: [
        'Autonomous Decision-Making Agents',
        'Multi-Agent Systems',
        'Reinforcement Learning Agents',
        'Goal-Oriented AI Agents',
        'Task Planning & Execution Agents',
        'Self-Learning AI Systems',
        'Adaptive AI Agents',
        'Collaborative Agent Networks'
      ]
    },
    {
      icon: '🔧',
      title: 'AI Consulting',
      description: 'Expert guidance on AI strategy, implementation, and optimization for your organization.',
      details: [
        'AI Strategy Development',
        'Technology Assessment',
        'ROI Analysis & Planning',
        'AI Roadmap Creation',
        'Team Training & Workshops',
        'Best Practices Implementation',
        'Performance Optimization',
        'Risk Assessment & Mitigation'
      ]
    },
    {
      icon: '📊',
      title: 'Machine Learning Solutions',
      description: 'Custom ML models and algorithms designed to solve your specific business challenges.',
      details: [
        'Supervised Learning Models',
        'Unsupervised Learning Solutions',
        'Deep Learning Networks',
        'Neural Network Architecture',
        'Model Training & Optimization',
        'Feature Engineering',
        'Model Deployment & MLOps',
        'A/B Testing & Validation'
      ]
    },
    {
      icon: '🔄',
      title: 'AI Integration',
      description: 'Seamlessly integrate AI capabilities into your existing systems and workflows.',
      details: [
        'API Integration Services',
        'Legacy System Modernization',
        'Cloud AI Integration',
        'Real-time Data Processing',
        'Workflow Automation',
        'Third-party Tool Integration',
        'Microservices Architecture',
        'Scalable Infrastructure Setup'
      ]
    },
    {
      icon: '🎯',
      title: 'Custom AI Solutions',
      description: 'Bespoke AI solutions built from the ground up to meet your unique requirements.',
      details: [
        'Industry-Specific Solutions',
        'Tailored Algorithm Development',
        'Custom Model Architecture',
        'Domain-Specific AI Applications',
        'White-label AI Products',
        'Enterprise AI Platforms',
        'Research & Development',
        'Proof of Concept Development'
      ]
    },
    {
      icon: '💰',
      title: 'Affiliate Marketing',
      description: 'Comprehensive affiliate marketing solutions to drive revenue and expand your reach through strategic partnerships.',
      details: [
        'Affiliate Program Setup & Management',
        'Partner Recruitment & Onboarding',
        'Commission Structure Design',
        'Performance Tracking & Analytics',
        'Affiliate Marketing Strategy Development',
        'Multi-Channel Affiliate Campaigns',
        'Affiliate Portal Development',
        'Payment Processing & Automation',
        'Compliance & Fraud Prevention',
        'Affiliate Relationship Management',
        'ROI Optimization & Reporting',
        'AI-Powered Affiliate Matching'
      ]
    }
  ];

  const toggleService = (index) => {
    setExpandedService(expandedService === index ? null : index);
  };

  return (
    <section id="services" className="services">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Our Services</h2>
          <p className="section-subtitle">
            Comprehensive AI solutions to accelerate your business growth
          </p>
        </div>
        <div className="services-grid">
          {services.map((service, index) => (
            <div 
              key={index} 
              className={`service-card ${expandedService === index ? 'expanded' : ''}`}
            >
              <div className="service-icon">{service.icon}</div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
              
              <button 
                className="service-toggle-btn"
                onClick={() => toggleService(index)}
                aria-expanded={expandedService === index}
              >
                {expandedService === index ? 'Hide Details' : 'View Details'}
                <span className={`toggle-icon ${expandedService === index ? 'expanded' : ''}`}>▼</span>
              </button>

              {expandedService === index && (
                <div className="service-details">
                  <h4 className="details-title">Types of {service.title}:</h4>
                  <ul className="details-list">
                    {service.details.map((detail, detailIndex) => (
                      <li key={detailIndex} className="detail-item">
                        <span className="detail-bullet">•</span>
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;

