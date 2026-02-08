import { team } from '../data/projectsData';
import './About.css';

const About = () => {
  return (
    <div className="about-page">
      <section className="page-hero">
        <div className="container">
          <h1>About Atelier</h1>
          <p className="page-subtitle">Crafting architectural excellence since 2006</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="content-grid">
            <div className="content-text">
              <h2>Our Story</h2>
              <p>
                Founded in 2006, Atelier Architecture Studio emerged from a vision to create 
                spaces that transcend conventional design boundaries. What began as a small 
                practice has evolved into an internationally recognized studio, celebrated 
                for our commitment to architectural excellence and innovation.
              </p>
              <p>
                Our journey has been defined by a relentless pursuit of perfection, an 
                unwavering dedication to our clients' visions, and a deep respect for the 
                environments we shape. Each project is an opportunity to push creative 
                boundaries while honoring timeless design principles.
              </p>
            </div>
            <div className="content-image">
              <img src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80" alt="Studio" />
            </div>
          </div>
        </div>
      </section>

      <section className="philosophy-section">
        <div className="container">
          <h2 className="section-title-center">Our Philosophy</h2>
          <div className="philosophy-grid">
            <div className="philosophy-item">
              <h3>Design Excellence</h3>
              <p>
                We believe great architecture emerges from the intersection of creativity, 
                functionality, and sustainability. Every design decision is intentional, 
                purposeful, and rooted in deep understanding.
              </p>
            </div>
            <div className="philosophy-item">
              <h3>Client Partnership</h3>
              <p>
                Your vision drives our process. We collaborate closely with clients, 
                translating aspirations into architectural reality through transparent 
                communication and shared creative exploration.
              </p>
            </div>
            <div className="philosophy-item">
              <h3>Sustainable Future</h3>
              <p>
                Environmental responsibility is woven into our design DNA. We create 
                buildings that minimize ecological impact while maximizing human comfort 
                and well-being.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section achievements-section">
        <div className="container">
          <h2 className="section-title-center">Achievements & Recognition</h2>
          <div className="achievements-grid">
            <div className="achievement-item">
              <h3>AIA Design Award</h3>
              <p>Excellence in Residential Architecture, 2023</p>
            </div>
            <div className="achievement-item">
              <h3>World Architecture Festival</h3>
              <p>Highly Commended, Commercial Category, 2022</p>
            </div>
            <div className="achievement-item">
              <h3>Architizer A+ Award</h3>
              <p>Winner, Interior Design, 2023</p>
            </div>
            <div className="achievement-item">
              <h3>LEED Platinum Certification</h3>
              <p>Multiple Projects, 2020-2024</p>
            </div>
          </div>
        </div>
      </section>

      <section className="team-section">
        <div className="container">
          <h2 className="section-title-center">Meet Our Team</h2>
          <div className="team-grid">
            {team.map(member => (
              <div key={member.id} className="team-card">
                <div className="team-image">
                  <img src={member.image} alt={member.name} />
                </div>
                <div className="team-info">
                  <h3>{member.name}</h3>
                  <p className="team-role">{member.role}</p>
                  <p className="team-expertise">{member.expertise}</p>
                  <p className="team-experience">{member.experience} of experience</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
