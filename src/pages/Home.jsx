import { Link } from 'react-router-dom';
import { projects, testimonials } from '../data/projectsData';
import './Home.css';

const Home = () => {
  const featuredProjects = projects.slice(0, 3);

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-image">
          <img 
            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1600&q=80" 
            alt="Modern Architecture"
          />
          <div className="hero-overlay"></div>
        </div>
        <div className="hero-content">
          <h1 className="hero-title">Designing Spaces That Inspire</h1>
          <p className="hero-subtitle">
            Where architectural excellence meets timeless elegance
          </p>
          <div className="hero-buttons">
            <Link to="/projects" className="btn btn-primary">View Projects</Link>
            <Link to="/contact" className="btn btn-secondary">Contact Studio</Link>
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="section about-preview">
        <div className="container">
          <div className="section-grid">
            <div className="section-text">
              <h2>Crafting Architectural Excellence Since 2006</h2>
              <p>
                Atelier is a full-service architecture and design studio dedicated to creating 
                spaces that transcend the ordinary. With over 18 years of experience, we blend 
                innovative design thinking with meticulous attention to detail.
              </p>
              <p>
                Our philosophy centers on understanding the unique narrative of each project, 
                translating vision into built form that resonates with purpose and beauty.
              </p>
              <Link to="/about" className="link-arrow">Learn More About Us →</Link>
            </div>
            <div className="section-image">
              <img 
                src="https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=800&q=80" 
                alt="Studio"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <h3 className="stat-number">150+</h3>
              <p className="stat-label">Projects Completed</p>
            </div>
            <div className="stat-item">
              <h3 className="stat-number">18</h3>
              <p className="stat-label">Years of Excellence</p>
            </div>
            <div className="stat-item">
              <h3 className="stat-number">25+</h3>
              <p className="stat-label">Awards Won</p>
            </div>
            <div className="stat-item">
              <h3 className="stat-number">12</h3>
              <p className="stat-label">Countries</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="section featured-projects">
        <div className="container">
          <div className="section-header">
            <h2>Featured Projects</h2>
            <Link to="/projects" className="link-arrow">View All Projects →</Link>
          </div>
          <div className="projects-grid">
            {featuredProjects.map(project => (
              <Link to={`/projects/${project.id}`} key={project.id} className="project-card">
                <div className="project-image">
                  <img src={project.image} alt={project.name} />
                  <div className="project-overlay">
                    <span className="project-category">{project.category}</span>
                  </div>
                </div>
                <div className="project-info">
                  <h3>{project.name}</h3>
                  <p className="project-location">{project.location}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section testimonials-section">
        <div className="container">
          <h2 className="section-title-center">What Our Clients Say</h2>
          <div className="testimonials-grid">
            {testimonials.map(testimonial => (
              <div key={testimonial.id} className="testimonial-card">
                <p className="testimonial-text">"{testimonial.text}"</p>
                <div className="testimonial-author">
                  <p className="author-name">{testimonial.name}</p>
                  <p className="author-role">{testimonial.role}</p>
                  <p className="author-location">{testimonial.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Start Your Project?</h2>
            <p>Let's collaborate to bring your architectural vision to life</p>
            <Link to="/contact" className="btn btn-primary">Get In Touch</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
