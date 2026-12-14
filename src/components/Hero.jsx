import { FaArrowRight, FaDownload, FaEnvelope, FaUser } from 'react-icons/fa';
import { profileData } from '../data/profileData';

export default function Hero() {
  const { personal, summary } = profileData;

  return (
    <section id="home" className="hero">
      <div className="hero-orb hero-orb--one" aria-hidden="true" />
      <div className="hero-orb hero-orb--two" aria-hidden="true" />

      <div className="container hero-grid">
        <div>
          <span className="hero-pill">
            <span className="hero-pill-dot" aria-hidden="true" />
            Open to Entry-Level Software &amp; Full Stack Roles
          </span>

          <h1 className="hero-name">{personal.name}</h1>
          <p className="hero-role">{personal.roleTitle}</p>

          <p className="hero-summary">{summary}</p>

          <div className="hero-actions">
            <a href="#profile" className="btn btn-primary">
              <FaUser />
              View Profile
            </a>

            <a
              href={personal.resumeFile}
              download={personal.resumeDownloadName}
              className="btn btn-secondary"
            >
              <FaDownload />
              Download Resume
            </a>

            <a href="#contact" className="btn btn-secondary">
              <FaEnvelope />
              Contact Me
              <FaArrowRight />
            </a>
          </div>

          <div className="hero-stats">
            <div className="hero-stat">
              <span className="hero-stat-value">77.43%</span>
              <span className="hero-stat-label">B.Sc Computer Science</span>
            </div>
            <div className="hero-stat">
              <span className="hero-stat-value">Full Stack</span>
              <span className="hero-stat-label">Besant Technologies Intern</span>
            </div>
            <div className="hero-stat">
              <span className="hero-stat-value">Masala Box</span>
              <span className="hero-stat-label">API-Based Recipe Web App</span>
            </div>
          </div>
        </div>

        <div className="hero-photo-wrap">
          <div className="hero-photo-card">
            <div className="hero-photo-frame">
              <img
                src={personal.profileImage}
                alt={`Professional portfolio visual for ${personal.name}`}
                className="hero-photo-img"
              />
            </div>
            <p className="hero-photo-caption">{personal.profileImageNote}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
