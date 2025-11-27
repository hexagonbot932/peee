import React, { useState, useEffect } from 'react';
import { portfolioData } from '../mock';
import { Mail, Instagram, Play, MapPin, Calendar, ExternalLink } from 'lucide-react';
import '../styles/portfolio.css';

const Home = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, path) => {
    if (path.startsWith('#')) {
      e.preventDefault();
      const element = document.querySelector(path);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <div className="portfolio-container">
      {/* Navigation */}
      <nav className={`portfolio-nav ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-content">
          <div className="nav-logo">{portfolioData.hero.name}</div>
          <ul className="nav-menu">
            {portfolioData.navigation.map((item, index) => (
              <li key={index}>
                <a 
                  href={item.path} 
                  onClick={(e) => handleNavClick(e, item.path)}
                  className="nav-link"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-left">
            <div className="hero-subtitle">Filmmaker & Visual Artist</div>
            <h1 className="hero-title">{portfolioData.hero.title}</h1>
            <p className="hero-description">{portfolioData.hero.subtitle}</p>
            <div className="hero-cta">
              <button className="btn-primary" onClick={() => document.querySelector('#work').scrollIntoView({ behavior: 'smooth' })}>
                <Play size={18} />
                View Work
              </button>
              <button className="btn-secondary" onClick={() => document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' })}>
                Get in Touch
              </button>
            </div>
          </div>
          <div className="hero-right">
            <div className="hero-image-container">
              <img 
                src={portfolioData.hero.image} 
                alt={portfolioData.hero.name}
                className="hero-image"
              />
              <div className="hero-image-overlay"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="stats-grid">
          {portfolioData.stats.map((stat, index) => (
            <div key={index} className="stat-item">
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Repeating Text Pattern */}
      <div className="text-pattern">
        <div className="pattern-scroll">
          {Array(20).fill(null).map((_, i) => (
            <span key={i}>studio • frame • capture • </span>
          ))}
        </div>
      </div>

      {/* Editorial Section */}
      <section className="editorial-section">
        <div className="editorial-grid">
          {portfolioData.editorialImages.map((image, index) => (
            <div key={image.id} className={`editorial-item editorial-item-${index + 1}`}>
              <img src={image.url} alt={image.caption} className="editorial-image" />
              <div className="editorial-caption">{image.caption}</div>
            </div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about-section">
        <div className="about-content">
          <div className="about-label">About</div>
          <h2 className="about-title">{portfolioData.about.title}</h2>
          <div className="about-grid">
            <div className="about-text">
              <p>{portfolioData.about.description}</p>
            </div>
            <div className="about-approach">
              <h3 className="approach-title">My Approach</h3>
              <p>{portfolioData.about.approach}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Work Section */}
      <section id="work" className="work-section">
        <div className="work-header">
          <h2 className="section-title">Featured Work</h2>
          <p className="section-subtitle">Selected projects that define my creative journey</p>
        </div>
        <div className="work-grid">
          {portfolioData.projects.map((project) => (
            <div key={project.id} className="work-card">
              <div className="work-image-wrapper">
                <img src={project.image} alt={project.title} className="work-image" />
                <div className="work-overlay">
                  <button className="work-view-btn">
                    <Play size={24} />
                  </button>
                </div>
              </div>
              <div className="work-info">
                <div className="work-meta">
                  <span className="work-category">{project.category}</span>
                  <span className="work-year">{project.year}</span>
                </div>
                <h3 className="work-title">{project.title}</h3>
                <p className="work-description">{project.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Showcases Section */}
      <section id="showcases" className="showcases-section">
        <div className="showcases-header">
          <h2 className="section-title">Upcoming Showcases</h2>
        </div>
        <div className="showcases-grid">
          {portfolioData.showcases.map((showcase) => (
            <div key={showcase.id} className="showcase-card">
              <div className="showcase-type">{showcase.type}</div>
              <h3 className="showcase-title">{showcase.title}</h3>
              <p className="showcase-description">{showcase.description}</p>
              <div className="showcase-details">
                <div className="showcase-detail">
                  <Calendar size={16} />
                  <span>{showcase.date}</span>
                </div>
                <div className="showcase-detail">
                  <MapPin size={16} />
                  <span>{showcase.location}</span>
                </div>
              </div>
              <button className="showcase-btn">
                Learn More
                <ExternalLink size={16} />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact-section">
        <div className="contact-content">
          <div className="contact-left">
            <h2 className="contact-title">Let's Create Together</h2>
            <p className="contact-description">
              Whether you're looking to bring a story to life or collaborate on a creative project, 
              I'd love to hear from you.
            </p>
            <div className="contact-info">
              <div className="contact-item">
                <Mail size={20} />
                <span>{portfolioData.contact.email}</span>
              </div>
              <div className="contact-item">
                <MapPin size={20} />
                <span>{portfolioData.contact.location}</span>
              </div>
              <div className="contact-item">
                <Instagram size={20} />
                <span>{portfolioData.contact.social.instagram}</span>
              </div>
            </div>
          </div>
          <div className="contact-right">
            <form className="contact-form" onSubmit={(e) => {
              e.preventDefault();
              alert('Thank you for your message! This is a demo form.');
            }}>
              <div className="form-group">
                <input type="text" placeholder="Your Name" className="form-input" required />
              </div>
              <div className="form-group">
                <input type="email" placeholder="Your Email" className="form-input" required />
              </div>
              <div className="form-group">
                <textarea placeholder="Your Message" className="form-textarea" rows="4" required></textarea>
              </div>
              <button type="submit" className="btn-primary full-width">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-left">
            <div className="footer-logo">{portfolioData.hero.name}</div>
            <p className="footer-tagline">Crafting visual stories that inspire</p>
          </div>
          <div className="footer-right">
            <div className="footer-social">
              <a href="#" className="social-link">Instagram</a>
              <a href="#" className="social-link">Vimeo</a>
              <a href="#" className="social-link">Behance</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2025 {portfolioData.hero.name}. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
