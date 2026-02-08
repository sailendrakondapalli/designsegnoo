import { useState } from 'react';
import { Link } from 'react-router-dom';
import { projects } from '../data/projectsData';
import './Projects.css';

const Projects = () => {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Residential', 'Commercial', 'Interior Design'];

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <div className="projects-page">
      <section className="page-hero">
        <div className="container">
          <h1>Our Projects</h1>
          <p className="page-subtitle">A portfolio of architectural excellence</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="filter-buttons">
            {categories.map(cat => (
              <button
                key={cat}
                className={`filter-btn ${filter === cat ? 'active' : ''}`}
                onClick={() => setFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="projects-grid-page">
            {filteredProjects.map(project => (
              <Link to={`/projects/${project.id}`} key={project.id} className="project-card-page">
                <div className="project-image-page">
                  <img src={project.image} alt={project.name} />
                  <div className="project-overlay-page">
                    <span className="project-category-page">{project.category}</span>
                    <span className="view-project">View Project →</span>
                  </div>
                </div>
                <div className="project-info-page">
                  <h3>{project.name}</h3>
                  <p className="project-location-page">{project.location}</p>
                  <p className="project-year">{project.year}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Projects;
