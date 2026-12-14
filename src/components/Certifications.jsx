import { FaAward, FaCertificate } from 'react-icons/fa';
import { profileData } from '../data/profileData';

export default function Certifications() {
  return (
    <section id="certifications" className="section section--white">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">
            <FaAward /> Certifications
          </span>
          <h2 className="section-title">Verified Training &amp; Certifications</h2>
          <p className="section-subtitle">
            Formal certifications strengthening React App Development, Full Stack Development,
            JavaScript, and C programming.
          </p>
        </div>

        <div className="cert-grid">
          {profileData.certifications.map((cert, index) => (
            <article key={cert.id} className="cert-card">
              <div className="cert-header">
                <div className="cert-badge-icon">
                  {index === 0 ? <FaAward /> : <FaCertificate />}
                </div>
                <div>
                  <span className="cert-issuer">{cert.issuer}</span>
                  <h3 className="cert-title">{cert.title}</h3>
                </div>
              </div>

              <p className="cert-desc">{cert.description}</p>

              <div className="cert-skills">
                <span className="cert-skills-label">Covered Skills:</span>
                {cert.skills.map((skill) => (
                  <span key={skill} className="cert-skill-pill">
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
