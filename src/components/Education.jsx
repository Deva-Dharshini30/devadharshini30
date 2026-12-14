import { FaGraduationCap } from 'react-icons/fa';
import { profileData } from '../data/profileData';

export default function Education() {
  return (
    <section id="education" className="section section--grey">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">
            <FaGraduationCap /> Education
          </span>
          <h2 className="section-title">Academic Background</h2>
          <p className="section-subtitle">
            Complete educational qualifications from school through Bachelor of Science in Computer
            Science.
          </p>
        </div>

        <div className="timeline">
          {profileData.education.map((edu) => (
            <article key={edu.id} className="timeline-item">
              <div className="timeline-marker" aria-hidden="true">
                <FaGraduationCap />
              </div>

              <div className="timeline-card">
                <div className="timeline-top">
                  <div>
                    <span className="timeline-level">{edu.level}</span>
                    <h3 className="timeline-qualification">{edu.qualification}</h3>
                    <p className="timeline-institution">{edu.institution}</p>
                  </div>
                  <span className="timeline-percentage-badge">Percentage: {edu.percentage}</span>
                </div>

                <p className="timeline-highlights">{edu.highlights}</p>

                <div
                  className="timeline-progress-track"
                  role="progressbar"
                  aria-valuenow={edu.scoreValue}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={`${edu.qualification} percentage ${edu.percentage}`}
                >
                  <div
                    className="timeline-progress-bar"
                    style={{ width: `${edu.scoreValue}%` }}
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
