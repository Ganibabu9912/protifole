import React, { useState } from 'react';
import './Contact.css';

function Contact() {
  const [form, setForm] = useState({ 
    name: '', 
    email: '', 
    subject: '',
    message: '' 
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate form submission
    setTimeout(() => {
      setSubmitted(true);
      setLoading(false);
      setForm({ name: '', email: '', subject: '', message: '' });
      // Here you can add actual email sending logic or API call
    }, 2000);
  };

  const contactInfo = [
    {
      icon: "📧",
      title: "Email",
      value: "ganni905984@gmail.com",
      link: "mailto:ganni905984@gmail.com"
    },
    {
      icon: "📱",
      title: "Phone",
      value: "+91 9059842054",
      link: "tel:+919059842054"
    },
    {
      icon: "📍",
      title: "Location",
      value: "Kakinada District, Thondangi Mandal, India",
      link: "#"
    }
  ];

  const socialLinks = [
    {
      icon: "🐙",
      name: "GitHub",
      url: "https://github.com/Ganibabu9912",
      color: "#333"
    },
    {
      icon: "💼",
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/ganni-babu-pandi/",
      color: "#0077b5"
    },
    {
      icon: "📧",
      name: "Gmail",
      url: "mailto:ganni905984@gmail.com",
      color: "#ea4335"
    }
  ];

  return (
    <section className="contact" id="contact">
      <div className="contact-container">
        <div className="contact-header">
          <h2>Get In Touch</h2>
          <p>I'm always interested in hearing about new opportunities and exciting projects. Let's work together!</p>
        </div>

        <div className="contact-content">
          {/* Contact Information */}
          <div className="contact-info">
            <h3>Let's Connect</h3>
            <div className="contact-info-grid">
              {contactInfo.map((info, index) => (
                <div key={index} className="contact-item">
                  <div className="contact-icon">{info.icon}</div>
                  <div className="contact-details">
                    <h4>{info.title}</h4>
                    <a href={info.link} target="_blank" rel="noopener noreferrer">
                      {info.value}
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {/* Social Links */}
            <div className="social-links-section">
              <h4>Follow Me</h4>
              <div className="social-links">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link"
                    style={{ '--social-color': social.color }}
                  >
                    <span className="social-icon">{social.icon}</span>
                    <span className="social-name">{social.name}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="contact-form">
            <h3>Send Me a Message</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Enter your full name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Enter your email address"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  placeholder="What's this about?"
                  value={form.subject}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Tell me about your project or opportunity..."
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows="6"
                />
              </div>

              <button 
                type="submit" 
                className="submit-btn"
                disabled={loading}
              >
                {loading ? 'Sending Message...' : 'Send Message'}
              </button>

              {submitted && (
                <div className="success-message">
                  <h4>✅ Message Sent Successfully!</h4>
                  <p>Thank you for reaching out. I'll get back to you within 24 hours.</p>
                </div>
              )}
            </form>
          </div>
        </div>

        {/* Additional Info */}
        <div className="contact-footer">
          <div className="availability">
            <h4>🕒 Availability</h4>
            <p>I'm currently available for freelance work and full-time opportunities.</p>
          </div>
          <div className="response-time">
            <h4>⚡ Response Time</h4>
            <p>I typically respond within 24 hours during business days.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
