import { FaCode, FaDatabase, FaLaptopCode, FaLayerGroup, FaUser } from 'react-icons/fa';
import { profileData } from '../data/profileData';

const interestIcons = [FaLayerGroup, FaCode, FaLaptopCode, FaDatabase];

export default function About() {
  const { about } = profileData;

  return (
    <section id="about" className="section section--white">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">
            <FaUser /> About Me
          </span>
          <h2 className="section-title">Focused on Building Reliable Software</h2>
          <p className="section-subtitle">
            Academic foundation in Computer Science paired with hands-on Full Stack Internship and
            API-driven web development experience.
          </p>
        </div>

        <div className="about-grid">
          <div className="about-story">
            <h3 className="about-story-title">
              <FaLaptopCode color="#6d28d9" /> Resume-Based Introduction
            </h3>
            <p>{about.introduction}</p>
            <p>{about.detail}</p>
          </div>

          <div className="about-interests">
            {about.interests.map((item, idx) => {
              const Icon = interestIcons[idx % interestIcons.length];
              return (
                <article key={item.title} className="interest-card">
                  <div className="interest-icon">
                    <Icon />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
