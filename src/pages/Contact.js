import React from "react";
import { Link, NavLink } from "react-router-dom";

function Contact() {
  function handleSubmit(e) {
    e.preventDefault();
    alert("The contact form is not connected to a backend yet.");
  }

  return (
    <div>
      <header>
        <nav className="navbar">
          <Link to="/" className="logo">AS<span>.</span></Link>

          <ul className="nav-links">
            <li><NavLink to="/" end>Home</NavLink></li>
            <li><NavLink to="/about">About</NavLink></li>
            <li><NavLink to="/portfolio">Portfolio</NavLink></li>
            <li><NavLink to="/skills">Skills</NavLink></li>
            <li><NavLink to="/services">Services</NavLink></li>
            <li><NavLink to="/contact">Contact</NavLink></li>
          </ul>
        </nav>
      </header>

      <main>
        <section className="page-header">
          <p className="eyebrow">Get In Touch</p>
          <h1>Let's build something <span>considered.</span></h1>
        </section>

        <section className="contact-section">
          <div className="contact-grid">

            <div className="contact-info-card">
              <h2>Contact Information</h2>

              <div className="contact-info-item">
                <div className="contact-icon">
                  <i className="fa-solid fa-envelope"></i>
                </div>

                <div>
                  <h3>Email</h3>

                  <a href="mailto:aayushshridhar9@gmail.com">
                    aayushshridhar9@gmail.com
                  </a>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-icon">
                  <i className="fa-solid fa-phone"></i>
                </div>

                <div>
                  <h3>Phone</h3>

                  <a href="tel:+918485975621">
                    +91 84859 75621
                  </a>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-icon">
                  <i className="fa-solid fa-location-dot"></i>
                </div>

                <div>
                  <h3>Location</h3>
                  <p>Ahmedabad, Gujarat, India</p>
                </div>
              </div>

              <div className="contact-socials">
                <h3>Follow Me</h3>

                <div className="social-links">
                  <a
                    href="https://www.instagram.com/shutters_of_aayush"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Instagram"
                  >
                    <i className="fa-brands fa-instagram"></i>
                  </a>

                  <a
                    href="https://www.linkedin.com/in/aayush-shridhar-589529396/"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                  >
                    <i className="fa-brands fa-linkedin"></i>
                  </a>

                  <a
                    href="https://github.com/kgod2408-pixel"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                  >
                    <i className="fa-brands fa-github"></i>
                  </a>
                </div>
              </div>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <h2>Send a Message</h2>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Name</label>

                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="Your full name"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email</label>

                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="you@example.com"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="subject">Subject</label>

                <input
                  type="text"
                  id="subject"
                  name="subject"
                  placeholder="What's this about?"
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>

                <textarea
                  id="message"
                  name="message"
                  placeholder="Tell me a little about your project..."
                  rows="6"
                  required
                ></textarea>
              </div>

              <button type="submit" className="btn-primary">
                Send Message
              </button>
            </form>

          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-content">
          <div className="footer-brand">
            <Link to="/" className="logo">AS<span>.</span></Link>

            <p>
              Building clean front-end experiences and capturing
              stories through the lens.
            </p>
          </div>

          <div className="footer-links">
            <h3>Quick Links</h3>
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/portfolio">Portfolio</Link>
            <Link to="/skills">Skills</Link>
          </div>

          <div className="footer-links">
            <h3>Get in Touch</h3>
            <Link to="/services">Services</Link>
            <Link to="/contact">Contact</Link>
            <a href="mailto:aayushshridhar9@gmail.com">
              aayushshridhar9@gmail.com
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 Aayush Shridhar. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default Contact;