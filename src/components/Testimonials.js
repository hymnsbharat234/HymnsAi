import React, { useState, useEffect } from 'react';
import './Testimonials.css';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: 'Sarah Johnson',
      company: 'Emmy Ai Assistant App',
      location: 'USA',
      role: 'CEO',
      content: 'Hymns Ai delivered an exceptional AI assistant app that transformed how our users manage their daily events. The LLM integration is seamless and the React Native app performs flawlessly. Highly recommended!',
      rating: 5,
      icon: '👤'
    },
    {
      id: 2,
      name: 'Marco Rossi',
      company: 'Yliway',
      location: 'Italy',
      role: 'Founder',
      content: 'The WhatsApp automation solution from Hymns Ai revolutionized our order processing system. Orders now come in automatically and our team can focus on customer service. Outstanding work!',
      rating: 5,
      icon: '👤'
    },
    {
      id: 3,
      name: 'David Chen',
      company: 'GenAI Content Studio',
      location: 'Global',
      role: 'CTO',
      content: 'Working with Hymns Ai on our GenAI platform was a game-changer. Their expertise in LLM models and generative AI helped us create cutting-edge content generation tools. Exceptional team!',
      rating: 5,
      icon: '👤'
    },
    {
      id: 4,
      name: 'Emily Watson',
      company: 'LLM Analytics Platform',
      location: 'USA',
      role: 'Product Manager',
      content: 'The LLM-powered analytics platform exceeded our expectations. Natural language querying and automated report generation have made data analysis so much more accessible. Great partnership!',
      rating: 5,
      icon: '👤'
    },
    {
      id: 5,
      name: 'Alex Thompson',
      company: 'AI Code Assistant',
      location: 'Global',
      role: 'Lead Developer',
      content: 'Hymns Ai built an incredible code assistant that has significantly improved our development workflow. The AI-powered suggestions are accurate and context-aware. Top-notch development!',
      rating: 5,
      icon: '👤'
    },
    {
      id: 6,
      name: 'Sophie Laurent',
      company: 'Conversational AI Platform',
      location: 'Europe',
      role: 'Director of Innovation',
      content: 'The conversational AI platform with custom LLM models has transformed our customer support. The RAG architecture provides accurate, context-aware responses. Excellent technical expertise!',
      rating: 5,
      icon: '👤'
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, 5000); // Auto-rotate every 5 seconds

    return () => clearInterval(interval);
  }, [testimonials.length]);

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
    );
  };

  const goToNext = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
    );
  };

  return (
    <section id="testimonials" className="testimonials">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Client Testimonials</h2>
          <p className="section-subtitle">
            What our clients say about working with Hymns Ai
          </p>
        </div>

        <div className="testimonials-slider">
          <button 
            className="slider-btn prev-btn" 
            onClick={goToPrevious}
            aria-label="Previous testimonial"
          >
            ‹
          </button>

          <div className="testimonials-container">
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.id}
                className={`testimonial-card ${
                  index === currentIndex ? 'active' : ''
                } ${index < currentIndex ? 'prev' : ''} ${
                  index > currentIndex ? 'next' : ''
                }`}
              >
                <div className="testimonial-content">
                  <div className="quote-icon">"</div>
                  <p className="testimonial-text">{testimonial.content}</p>
                  <div className="testimonial-rating">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <span key={i} className="star">★</span>
                    ))}
                  </div>
                </div>
                <div className="testimonial-author">
                  <div className="author-avatar">{testimonial.icon}</div>
                  <div className="author-info">
                    <h4 className="author-name">{testimonial.name}</h4>
                    <p className="author-role">{testimonial.role}</p>
                    <p className="author-company">
                      {testimonial.company} • {testimonial.location}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button 
            className="slider-btn next-btn" 
            onClick={goToNext}
            aria-label="Next testimonial"
          >
            ›
          </button>
        </div>

        <div className="testimonials-dots">
          {testimonials.map((_, index) => (
            <button
              key={index}
              className={`dot ${index === currentIndex ? 'active' : ''}`}
              onClick={() => goToSlide(index)}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

