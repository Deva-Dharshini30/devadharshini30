import { useState } from 'react';
import {
  FaCheckCircle,
  FaEnvelope,
  FaLinkedin,
  FaPaperPlane,
  FaPhoneAlt,
} from 'react-icons/fa';
import { profileData } from '../data/profileData';

const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function Contact() {
  const { personal } = profileData;
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [submittedSender, setSubmittedSender] = useState('');

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!formData.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.subject.trim()) {
      nextErrors.subject = 'Please enter a subject.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (submitted) {
      setSubmitted(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmittedSender(formData.name.trim());
    setSubmitted(true);
    setErrors({});
    setFormData(initialForm);
  };

  return (
    <section id="contact" className="section section--navy">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">
            <FaEnvelope /> Contact
          </span>
          <h2 className="section-title">Get In Touch</h2>
          <p className="section-subtitle">
            Available for entry-level software developer opportunities, internships, and placement
            interviews.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-info-card">
            <h3>Direct Contact Details</h3>
            <p className="contact-info-lead">
              Reach out directly via phone or email, or send a message using the contact form.
            </p>

            <div className="contact-methods">
              <a href={`tel:${personal.phone}`} className="contact-method-link">
                <div className="contact-method-icon">
                  <FaPhoneAlt />
                </div>
                <div>
                  <span className="contact-method-label">Phone</span>
                  <span className="contact-method-value">{personal.phone}</span>
                </div>
              </a>

              <a href={`mailto:${personal.email}`} className="contact-method-link">
                <div className="contact-method-icon">
                  <FaEnvelope />
                </div>
                <div>
                  <span className="contact-method-label">Email</span>
                  <span className="contact-method-value">{personal.email}</span>
                </div>
              </a>

              {personal.linkedin && (
                <a
                  href={personal.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-method-link"
                >
                  <div className="contact-method-icon">
                    <FaLinkedin />
                  </div>
                  <div>
                    <span className="contact-method-label">LinkedIn</span>
                    <span className="contact-method-value">{personal.linkedin}</span>
                  </div>
                </a>
              )}
            </div>
          </div>

          <form className="contact-form-card" onSubmit={handleSubmit} noValidate>
            <h3>Send a Message</h3>

            <div className="form-grid">
              <div className="form-field">
                <label htmlFor="contact-name">Your Name</label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                />
                {errors.name && <p className="form-error">{errors.name}</p>}
              </div>

              <div className="form-field">
                <label htmlFor="contact-email">Your Email</label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                />
                {errors.email && <p className="form-error">{errors.email}</p>}
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="contact-subject">Subject</label>
              <input
                id="contact-subject"
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Placement inquiry / Interview opportunity"
              />
              {errors.subject && <p className="form-error">{errors.subject}</p>}
            </div>

            <div className="form-field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message here..."
              />
              {errors.message && <p className="form-error">{errors.message}</p>}
            </div>

            <button type="submit" className="btn btn-primary">
              <FaPaperPlane />
              Send Message
            </button>

            {submitted && (
              <div className="form-status" role="status" aria-live="polite">
                <FaCheckCircle />
                <span>
                  Thank you, {submittedSender}! Your message has been recorded in this frontend
                  preview. For direct contact, please email {personal.email}.
                </span>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
