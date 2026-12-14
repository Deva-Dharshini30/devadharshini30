import { FaCheckCircle, FaCogs, FaLaptopCode, FaUtensils } from 'react-icons/fa';
import { profileData } from '../data/profileData';

export default function Projects() {
  return (
    <section id="projects" className="section section--lavender">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">
            <FaLaptopCode /> Projects
          </span>
          <h2 className="section-title">Featured Project Showcase</h2>
          <p className="section-subtitle">
            API-based responsive frontend application designed for fast ingredient-based recipe
            discovery.
          </p>
        </div>

        {profileData.projects.map((project) => (
          <article key={project.id} className="project-showcase">
            <div className="project-banner">
              <div>
                <span className="project-kicker">
                  <FaUtensils /> {project.title}
                </span>
                <h3 className="project-name">{project.name}</h3>
                <p className="project-subtitle">
                  Responsive Recipe Search Application Powered by Asynchronous REST API Calls
                </p>
              </div>

              <div className="project-stack" aria-label="Technology Stack">
                {project.techStack.map((tech) => (
                  <span key={tech} className="tech-pill">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="project-content">
              <p className="project-desc">{project.description}</p>

              <div className="project-columns">
                <div className="project-box">
                  <h4 className="project-box-title">
                    <FaCheckCircle color="#6d28d9" /> Main Features
                  </h4>
                  <ul className="project-feature-list">
                    {project.features.map((feature) => (
                      <li key={feature} className="project-feature-item">
                        <FaCheckCircle />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="project-box">
                  <h4 className="project-box-title">
                    <FaCogs color="#6d28d9" /> Technical Implementation
                  </h4>
                  <div className="implementation-tags">
                    {project.technicalImplementation.map((tech) => (
                      <span key={tech} className="implementation-chip">
                        <FaCogs />
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
