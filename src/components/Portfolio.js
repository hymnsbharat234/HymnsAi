import React from 'react';
import './Portfolio.css';

const Portfolio = () => {
  const projects = [
    {
      id: 1,
      client: 'Emmy Ai Assistant App',
      location: 'USA',
      description: 'An innovative AI-powered assistant app that helps users create and manage their day-to-day event planners through an intelligent AI assistant.',
      technologies: ['Python', 'LLM Models', 'React Native'],
      features: [
        'AI-powered event planning assistant',
        'Day-to-day event management',
        'Intelligent scheduling and reminders',
        'Natural language processing for user interactions',
        'Cross-platform mobile application'
      ],
      icon: '📅',
      color: 'gradient-1'
    },
    {
      id: 2,
      client: 'Yliway',
      location: 'Italy',
      description: 'WhatsApp automation solution that enables businesses to receive and process customer orders directly through WhatsApp, streamlining the order management process.',
      technologies: ['WhatsApp API', 'Automation', 'Backend Integration'],
      features: [
        'Automated order processing via WhatsApp',
        'Real-time order notifications',
        'Customer communication automation',
        'Order management system integration',
        'Multi-language support for Italian market'
      ],
      icon: '💬',
      color: 'gradient-2'
    },
    {
      id: 3,
      client: 'MlackTree',
      location: 'Global',
      description: 'A modern social platform that connects users and enables seamless social interactions, content sharing, and community building.',
      technologies: ['React Native', 'Node.js', 'Database', 'Real-time Communication'],
      features: [
        'User profiles and authentication',
        'Social feed and content sharing',
        'Real-time messaging and notifications',
        'Community features and groups',
        'Content moderation and safety',
        'Responsive web and mobile design'
      ],
      icon: '🌳',
      color: 'gradient-3'
    },
    {
      id: 4,
      client: 'GenAI Content Studio',
      location: 'Global',
      description: 'Advanced generative AI platform for creating high-quality content including text, images, and multimedia using state-of-the-art LLM models.',
      technologies: ['GPT-4', 'Stable Diffusion', 'Python', 'FastAPI', 'React'],
      features: [
        'Text generation with custom LLM fine-tuning',
        'Image generation using diffusion models',
        'Content personalization and customization',
        'Multi-modal content creation',
        'API integration for seamless workflows',
        'Real-time content generation pipeline'
      ],
      icon: '🎨',
      color: 'gradient-1'
    },
    {
      id: 5,
      client: 'LLM-Powered Analytics Platform',
      location: 'USA',
      description: 'Intelligent analytics platform leveraging large language models to extract insights, generate reports, and provide natural language querying of complex datasets.',
      technologies: ['LLM Models', 'Python', 'TensorFlow', 'PostgreSQL', 'React'],
      features: [
        'Natural language data querying',
        'Automated report generation',
        'Sentiment analysis and text mining',
        'Predictive analytics with LLM integration',
        'Custom model fine-tuning',
        'Real-time data processing and insights'
      ],
      icon: '📊',
      color: 'gradient-2'
    },
    {
      id: 6,
      client: 'AI Code Assistant',
      location: 'Global',
      description: 'Intelligent code generation and assistance tool powered by advanced LLM models, helping developers write better code faster with AI-powered suggestions.',
      technologies: ['Codex/Claude', 'Python', 'TypeScript', 'VS Code Extension', 'OpenAI API'],
      features: [
        'Intelligent code completion and generation',
        'Multi-language code support',
        'Code review and optimization suggestions',
        'Documentation generation',
        'Bug detection and fixing recommendations',
        'Context-aware code assistance'
      ],
      icon: '💻',
      color: 'gradient-3'
    },
    {
      id: 7,
      client: 'Conversational AI Platform',
      location: 'Europe',
      description: 'Enterprise-grade conversational AI platform built with custom LLM models for customer support, virtual assistants, and intelligent chatbots.',
      technologies: ['Custom LLM', 'RAG Architecture', 'Python', 'Vector DB', 'WebSocket'],
      features: [
        'Custom fine-tuned LLM models',
        'Retrieval-Augmented Generation (RAG)',
        'Multi-turn conversation handling',
        'Context-aware responses',
        'Integration with enterprise systems',
        'Multi-language support and localization'
      ],
      icon: '🤖',
      color: 'gradient-1'
    }
  ];

  return (
    <section id="portfolio" className="portfolio">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Our Work</h2>
          <p className="section-subtitle">
            Showcasing successful AI solutions we've delivered for clients worldwide
          </p>
        </div>
        <div className="portfolio-grid">
          {projects.map((project) => (
            <div key={project.id} className="portfolio-card">
              <div className={`portfolio-header ${project.color}`}>
                <div className="portfolio-icon">{project.icon}</div>
                <div className="portfolio-client-info">
                  <h3 className="portfolio-client">{project.client}</h3>
                  <span className="portfolio-location">📍 {project.location}</span>
                </div>
              </div>
              <div className="portfolio-body">
                <p className="portfolio-description">{project.description}</p>
                
                <div className="portfolio-technologies">
                  <h4 className="tech-title">Technologies Used:</h4>
                  <div className="tech-tags">
                    {project.technologies.map((tech, index) => (
                      <span key={index} className="tech-tag">{tech}</span>
                    ))}
                  </div>
                </div>

                <div className="portfolio-features">
                  <h4 className="features-title">Key Features:</h4>
                  <ul className="features-list">
                    {project.features.map((feature, index) => (
                      <li key={index} className="feature-item">
                        <span className="feature-check">✓</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;

