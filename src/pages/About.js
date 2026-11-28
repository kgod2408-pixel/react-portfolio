import React from "react";
import { Link, NavLink } from "react-router-dom";

function About() {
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
        <section className="page-header">
          <p className="eyebrow">About Me</p>

          <h1>
            The person behind the <span>pixels.</span>
          </h1>
        </section>

        <section className="about-section">

          <div className="about-left">

            <div className="about-image">
              <div className="profile-initials">
                AS
              </div>
            </div>

            <div className="about-card">
              <h2>Personal Information</h2>

              <div className="personal-info">
                <p>
                  <strong>Full Name:</strong> Aayush Shridhar
                </p>

                <p>
                  <strong>Based In:</strong> Ahmedabad, India
                </p>

                <p>
                  <strong>Email:</strong> aayushshridhar9@gmail.com
                </p>

                <p>
                  <strong>Availability:</strong> Freelance & Full-time
                </p>
              </div>
            </div>

            <div className="about-card">
              <h2>Interests</h2>

              <div className="interest-tags">
                <span>Photography</span>
                <span>Travelling</span>
                <span>Minimalism</span>
              </div>
            </div>

          </div>

          <div className="about-right">

            <div className="about-card">
              <h2>Biography</h2>

              <p>
                Just a boy passionate about front-end development,
                photography and editing. I love bringing ideas to life
                on screen — whether that's building a clean, responsive
                interface, framing the right shot, or shaping raw
                footage into something worth watching.
              </p>
            </div>

            <div className="about-card">
              <h2>Career Objective</h2>

              <p>
                To grow into a skilled Full Stack Developer, building
                complete digital products end-to-end — from responsive
                front-end interfaces to the systems that power them —
                while continuing to bring a creative eye from
                photography and editing into every project I work on.
              </p>
            </div>

            <div className="about-card">
              <h2>Education</h2>

              <div className="timeline">
                <div className="timeline-item">

                  <span className="date">
                    2023 — 2026
                  </span>

                  <h3>
                    B.Sc. IT, Data Management and Visual Insights
                  </h3>

                  <p>
                    Center for Professional Courses,
                    Gujarat University
                  </p>

                </div>
              </div>
            </div>

            <div className="about-card">
              <h2>Experience</h2>

              <div className="timeline">
                <div className="timeline-item">

                  <h3>Intern, Grass IT Solutions</h3>

                  <p>
                    Worked on Python development during the internship.
                  </p>

                </div>
              </div>
            </div>

            <Link to="/contact" className="btn-primary">
              Get in Touch
            </Link>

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

export default About;