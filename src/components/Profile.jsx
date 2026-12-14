import {
  FaBriefcase,
  FaCode,
  FaEnvelope,
  FaGraduationCap,
  FaPhoneAlt,
  FaTools,
  FaUniversity,
  FaUser,
} from 'react-icons/fa';
import { profileData } from '../data/profileData';

const highlightIcons = [
  FaUser,
  FaGraduationCap,
  FaUniversity,
  FaBriefcase,
  FaPhoneAlt,
  FaEnvelope,
  FaCode,
  FaTools,
];

export default function Profile() {
  const { personal, profileHighlights } = profileData;

  return (
    <section id="profile" className="section section--lavender">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">
            <FaUser /> My Profile
          </span>
          <h2 className="section-title">Personal, Contact &amp; Academic Snapshot</h2>
          <p className="section-subtitle">
            Quick overview of personal credentials, contact details, and core academic standing.
          </p>
        </div>

        <div className="profile-card">
          <aside className="profile-sidebar">
            <div>
              <div className="profile-avatar-mini">
                <img src={personal.profileImage} alt={personal.name} />
              </div>
              <h3>{personal.name}</h3>
              <p className="profile-sidebar-role">{personal.roleTitle}</p>
            </div>

            <div className="profile-sidebar-contact">
              <div className="profile-sidebar-item">
                <FaPhoneAlt />
                <span>{personal.phone}</span>
              </div>
              <div className="profile-sidebar-item">
                <FaEnvelope />
                <span>{personal.email}</span>
              </div>
            </div>
          </aside>

          <div className="profile-details-grid">
            {profileHighlights.map((item, idx) => {
              const Icon = highlightIcons[idx % highlightIcons.length];
              return (
                <div key={item.label} className="profile-detail-box">
                  <div className="profile-detail-label">
                    <Icon />
                    <span>{item.label}</span>
                  </div>
                  <p className="profile-detail-value">{item.value}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
