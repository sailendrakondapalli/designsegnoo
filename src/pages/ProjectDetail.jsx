import { useParams, Link } from 'react-router-dom';
import { projects } from '../data/projectsData';
import './ProjectDetail.css';

const ProjectDetail = () => {
  const { id } = useParams();
  const project = projects.find(p => p.id === parseInt(id));

  if (!project) {
    return (
      <div className="container" style={{ paddingTop: '10rem' }}>
        <h1>Project not found</h1>
        <Link to="/projects">← Back to Projects</Link>
      </div>
    );
  }

  return (
    <div className="project-detail">
      <section className="project-hero">
        <img src={project.image} alt={project.name} />
        <div className="project-hero-overlay"></div>
        <div className="project-hero-content">
          <div className="container">
            <span className="project-category-badge">{project.category}</span>
            <h1>{project.name}</h1>
            <p className="project-location-hero">{project.location}</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="project-details-grid">
            <div className="project-main-content">
              <h2>Project Overview</h2>
              <p>{project.description}</p>
              
              <h3>Design Approach</h3>
              <p>
                Our design philosophy for this project centered on creating a harmonious 
                relationship between the built environment and its natural surroundings. 
                Every material choice, spatial decision, and detail was carefully considered 
                to enhance the user experience while respecting the site's unique character.
              </p>
              
              <h3>Materials & Sustainability</h3>
              <p>
                We selected {project.materials.toLowerCase()} for their durability, aesthetic 
                qualities, and environmental performance. The project incorporates passive 
                design strategies, energy-efficient systems, and locally sourced materials 
                to minimize environmental impact.
              </p>
            </div>

            <div className="project-sidebar">
              <div className="project-info-box">
                <h4>Project Information</h4>
                <div className="info-item">
                  <span className="info-label">Client</span>
                  <span className="info-value">{project.client}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Location</span>
                  <span className="info-value">{project.location}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Year</span>
                  <span className="info-value">{project.year}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Area</span>
                  <span className="info-value">{project.area}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Category</span>
                  <span className="info-value">{project.category}</span>
                </div>
              </div>
            </div>
          </div>

          {project.gallery && project.gallery.length > 0 && (
            <div className="project-gallery">
              <h2>Project Gallery</h2>
              <div className="gallery-grid">
                {project.gallery.map((img, index) => (
                  <div key={index} className="gallery-item">
                    <img src={img} alt={`${project.name} ${index + 1}`} />
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="project-navigation">
            <Link to="/projects" className="btn btn-secondary">← Back to Projects</Link>
            <Link to="/contact" className="btn btn-primary">Start Your Project</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProjectDetail;
