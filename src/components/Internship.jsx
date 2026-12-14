import { FaBriefcase, FaCheckCircle } from 'react-icons/fa';
import { profileData } from '../data/profileData';

export default function Internship() {
  const { internship } = profileData;

  return (
    <section id="internship" className="section section--white">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">
            <FaBriefcase /> Internship Experience
          </span>
          <h2 className="section-title">Practical Full Stack Experience</h2>
          <p className="section-subtitle">
            Hands-on web application development covering responsive UIs, REST APIs, databases,
            authentication, and deployment.
          </p>
        </div>

        <article className="internship-card">
          <div className="internship-header">
            <div className="internship-title-group">
              <div className="internship-icon">
                <FaBriefcase />
              </div>
              <div>
                <h3>{internship.position}</h3>
                <p className="internship-org">{internship.organization}</p>
              </div>
            </div>

            <span className="internship-tag">Full Stack Web Development</span>
          </div>

          <div className="internship-body">
            <p className="internship-summary">{internship.description}</p>

            <h4 className="internship-subhead">Key Responsibilities &amp; Contributions</h4>
            <ul className="responsibility-list">
              {internship.responsibilities.map((item) => (
                <li key={item} className="responsibility-item">
                  <FaCheckCircle />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </article>
      </div>
    </section>
  );
}
