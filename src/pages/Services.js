import React from "react";
import { Link, NavLink } from "react-router-dom";

function Services() {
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
          <p className="eyebrow">What I Offer</p>
          <h1>Services built around <span>your product.</span></h1>
        </section>

        <section className="services-section">
          <div className="services-grid">

            <div className="service-card">
              <div className="service-icon">
                <i className="fa-solid fa-pen-nib"></i>
              </div>

              <h2>UI Design</h2>

              <p>
                Interface design systems that balance visual clarity
                with brand personality, from wireframe to final pixel.
              </p>

              <Link to="/contact" className="service-link">
                Get in Touch
              </Link>
            </div>

            <div className="service-card">
              <div className="service-icon">
                <i className="fa-solid fa-display"></i>
              </div>

              <h2>Website Design</h2>

              <p>
                Full website design across marketing, product and
                portfolio sites, tailored to how your audience
                reads and scans.
              </p>

              <Link to="/contact" className="service-link">
                Get in Touch
              </Link>
            </div>

            <div className="service-card">
              <div className="service-icon">
                <i className="fa-solid fa-code"></i>
              </div>

              <h2>Front-End Development</h2>

              <p>
                Semantic, accessible, hand-written HTML and CSS
                that turns a design file into a fast, responsive site.
              </p>

              <Link to="/contact" className="service-link">
                Get in Touch
              </Link>
            </div>

            <div className="service-card">
              <div className="service-icon">
                <i className="fa-solid fa-image"></i>
              </div>

              <h2>Photo Editing</h2>

              <p>
                Retouching, color grading and compositing for
                portfolios, campaigns and product photography.
              </p>

              <Link to="/contact" className="service-link">
                Get in Touch
              </Link>
            </div>

            <div className="service-card">
              <div className="service-icon">
                <i className="fa-solid fa-film"></i>
              </div>

              <h2>Video Editing</h2>

              <p>
                Short-form and brand video edits with attention
                to pacing, sound design and color consistency.
              </p>

              <Link to="/contact" className="service-link">
                Get in Touch
              </Link>
            </div>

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

export default Services;