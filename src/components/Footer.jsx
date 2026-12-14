import { FaEnvelope, FaPhoneAlt } from 'react-icons/fa';
import { profileData } from '../data/profileData';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  const { personal, navLinks } = profileData;

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <h3>{personal.name}</h3>
            <p>{personal.tagline}</p>
          </div>

          <div>
            <h4 className="footer-heading">Quick Navigation</h4>
            <ul className="footer-nav-list">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a href={`#${link.id}`}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">Contact Information</h4>
            <div className="footer-contact-list">
              <a href={`tel:${personal.phone}`} className="footer-contact-item">
                <FaPhoneAlt />
                <span>{personal.phone}</span>
              </a>
              <a href={`mailto:${personal.email}`} className="footer-contact-item">
                <FaEnvelope />
                <span>{personal.email}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            &copy; {CURRENT_YEAR} {personal.name}. All rights reserved.
          </span>
          <span>Built with React.js, Vite &amp; React Icons</span>
        </div>
      </div>
    </footer>
  );
}
