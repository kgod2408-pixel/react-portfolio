import React from "react";
import { Link, NavLink } from "react-router-dom";

function Index() {
  return (
    <div>
      <header>
        <nav className="navbar">
          <Link to="/" className="logo">
            AS<span>.</span>
          </Link>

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
        <section className="hero">
          <div className="hero-content">

            <p className="eyebrow">
              Available for freelance work
            </p>

            <h1>Aayush <span>Shridhar</span></h1>

            <h2>
              Front-End Developer, Photographer & Editor
            </h2>

            <p className="description">
              I build clean, responsive front-end experiences and
              capture stories through the lens — blending code,
              photography and editing into work that feels
              considered from every angle.
            </p>

            <div className="btn-row">
              <Link to="/about" className="btn-primary">
                About Me
              </Link>

              <Link to="/portfolio" className="btn-outline">
                View Portfolio
              </Link>

              <Link to="/contact" className="btn-outline">
                Contact Me
              </Link>
            </div>

            <div className="social-links">
              <a
                href="https://www.instagram.com/shutters_of_aayush"
                target="_blank"
                rel="noreferrer"
              >
                Instagram
              </a>

              <a
                href="https://www.linkedin.com/in/aayush-shridhar-589529396/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </a>

              <a
                href="https://github.com/kgod2408-pixel"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
            </div>
          </div>

          <div className="hero-image">
            <div className="profile-initials">
              AS
            </div>
          </div>

        </section>
      </main>

      <footer className="footer">
        <div className="footer-content">

          <div className="footer-brand">
            <Link to="/" className="logo">
              AS<span>.</span>
            </Link>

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
          <p>
            © 2026 Aayush Shridhar. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default Index;