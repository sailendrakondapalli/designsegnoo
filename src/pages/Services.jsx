import './Services.css';

const Services = () => {
  const services = [
    {
      id: 1,
      title: "Residential Architecture",
      description: "Custom homes and residential developments that reflect your lifestyle and aspirations. From contemporary villas to urban residences, we create living spaces that inspire.",
      features: ["Custom Home Design", "Renovations & Extensions", "Multi-Family Housing", "Luxury Estates"]
    },
    {
      id: 2,
      title: "Commercial Architecture",
      description: "Innovative commercial spaces that enhance brand identity and optimize functionality. We design offices, retail spaces, and mixed-use developments that drive business success.",
      features: ["Office Buildings", "Retail Spaces", "Hospitality Design", "Mixed-Use Developments"]
    },
    {
      id: 3,
      title: "Interior Design",
      description: "Sophisticated interior environments that seamlessly blend aesthetics with functionality. Our designs create memorable experiences through thoughtful material selection and spatial planning.",
      features: ["Residential Interiors", "Commercial Interiors", "Furniture Design", "Material Selection"]
    },
    {
      id: 4,
      title: "Urban Planning",
      description: "Strategic planning solutions that shape vibrant, sustainable communities. We create master plans that balance development needs with environmental stewardship.",
      features: ["Master Planning", "Site Analysis", "Zoning Studies", "Community Design"]
    },
    {
      id: 5,
      title: "3D Visualization",
      description: "Photorealistic renderings and animations that bring designs to life before construction begins. Our visualizations help clients envision the final result with clarity.",
      features: ["Architectural Renderings", "Virtual Tours", "Animation", "VR Experiences"]
    },
    {
      id: 6,
      title: "Consulting",
      description: "Expert guidance throughout the design and construction process. From feasibility studies to construction administration, we provide comprehensive support.",
      features: ["Feasibility Studies", "Code Compliance", "Construction Administration", "Project Management"]
    }
  ];

  return (
    <div className="services-page">
      <section className="page-hero">
        <div className="container">
          <h1>Our Services</h1>
          <p className="page-subtitle">Comprehensive architectural solutions tailored to your vision</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="services-intro">
            <h2>What We Offer</h2>
            <p>
              At Atelier, we provide a full spectrum of architectural and design services. 
              Our integrated approach ensures seamless coordination from concept to completion, 
              delivering projects that exceed expectations in quality, functionality, and beauty.
            </p>
          </div>

          <div className="services-grid">
            {services.map(service => (
              <div key={service.id} className="service-card">
                <h3>{service.title}</h3>
                <p className="service-description">{service.description}</p>
                <ul className="service-features">
                  {service.features.map((feature, index) => (
                    <li key={index}>{feature}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="process-section">
        <div className="container">
          <h2 className="section-title-center">Our Process</h2>
          <div className="process-grid">
            <div className="process-step">
              <div className="step-number">01</div>
              <h3>Discovery</h3>
              <p>We begin by understanding your vision, requirements, and site context through in-depth consultation.</p>
            </div>
            <div className="process-step">
              <div className="step-number">02</div>
              <h3>Concept Design</h3>
              <p>Our team develops initial design concepts, exploring creative solutions that align with your goals.</p>
            </div>
            <div className="process-step">
              <div className="step-number">03</div>
              <h3>Design Development</h3>
              <p>We refine the chosen concept, detailing materials, systems, and spatial relationships.</p>
            </div>
            <div className="process-step">
              <div className="step-number">04</div>
              <h3>Documentation</h3>
              <p>Comprehensive construction documents ensure your vision is accurately translated to the build team.</p>
            </div>
            <div className="process-step">
              <div className="step-number">05</div>
              <h3>Construction</h3>
              <p>We provide ongoing support during construction, ensuring quality and design intent are maintained.</p>
            </div>
            <div className="process-step">
              <div className="step-number">06</div>
              <h3>Completion</h3>
              <p>Final walkthroughs and documentation ensure every detail meets our exacting standards.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
