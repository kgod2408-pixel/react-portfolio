import React from "react";
import { Link, NavLink } from "react-router-dom";

function Skills() {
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
          <p className="eyebrow">Capabilities</p>
          <h1>Tools I design and <span>build with.</span></h1>
        </section>

        <section className="skills-section">

          <div className="skills-category">
            <div className="category-heading">
              <h2>Design</h2>
              <span>4 Tools</span>
            </div>

            <div className="skills-grid">

              <div className="skill-card">
                <div className="skill-info">
                  <h3>Photoshop</h3>
                  <span>80%</span>
                </div>

                <div className="progress-track">
                  <div className="progress-fill"
                    style={{ width: "80%" }}>
                  </div>
                </div>
              </div>

              <div className="skill-card">
                <div className="skill-info">
                  <h3>Lightroom</h3>
                  <span>80%</span>
                </div>

                <div className="progress-track">
                  <div className="progress-fill"
                    style={{ width: "80%" }}>
                  </div>
                </div>
              </div>

              <div className="skill-card">
                <div className="skill-info">
                  <h3>Illustrator</h3>
                  <span>30%</span>
                </div>

                <div className="progress-track">
                  <div className="progress-fill"
                    style={{ width: "30%" }}>
                  </div>
                </div>
              </div>

              <div className="skill-card">
                <div className="skill-info">
                  <h3>Premiere Pro</h3>
                  <span>80%</span>
                </div>

                <div className="progress-track">
                  <div className="progress-fill"
                    style={{ width: "80%" }}>
                  </div>
                </div>
              </div>

            </div>
          </div>

          <div className="skills-category">
            <div className="category-heading">
              <h2>Front-End</h2>
              <span>3 Tools</span>
            </div>

            <div className="skills-grid">

              <div className="skill-card">
                <div className="skill-info">
                  <h3>HTML</h3>
                  <span>60%</span>
                </div>

                <div className="progress-track">
                  <div className="progress-fill"
                    style={{ width: "60%" }}>
                  </div>
                </div>
              </div>

              <div className="skill-card">
                <div className="skill-info">
                  <h3>CSS</h3>
                  <span>70%</span>
                </div>

                <div className="progress-track">
                  <div className="progress-fill"
                    style={{ width: "70%" }}>
                  </div>
                </div>
              </div>

              <div className="skill-card">
                <div className="skill-info">
                  <h3>JavaScript</h3>
                  <span>40%</span>
                </div>

                <div className="progress-track">
                  <div className="progress-fill"
                    style={{ width: "40%" }}>
                  </div>
                </div>
              </div>

            </div>
          </div>

          <div className="skills-category">
            <div className="category-heading">
              <h2>Back-End</h2>
              <span>3 Tools</span>
            </div>

            <div className="skills-grid">

              <div className="skill-card">
                <div className="skill-info">
                  <h3>PHP</h3>
                  <span>60%</span>
                </div>

                <div className="progress-track">
                  <div className="progress-fill"
                    style={{ width: "60%" }}>
                  </div>
                </div>
              </div>

              <div className="skill-card">
                <div className="skill-info">
                  <h3>MySQL</h3>
                  <span>90%</span>
                </div>

                <div className="progress-track">
                  <div className="progress-fill"
                    style={{ width: "90%" }}>
                  </div>
                </div>
              </div>

              <div className="skill-card">
                <div className="skill-info">
                  <h3>MongoDB</h3>
                  <span>90%</span>
                </div>

                <div className="progress-track">
                  <div className="progress-fill"
                    style={{ width: "90%" }}>
                  </div>
                </div>
              </div>

            </div>
          </div>

          <div className="skills-category">
            <div className="category-heading">
              <h2>Creative</h2>
              <span>3 Areas</span>
            </div>

            <div className="skills-grid">

              <div className="skill-card">
                <div className="skill-info">
                  <h3>UI/UX</h3>
                  <span>70%</span>
                </div>

                <div className="progress-track">
                  <div className="progress-fill"
                    style={{ width: "70%" }}>
                  </div>
                </div>
              </div>

              <div className="skill-card">
                <div className="skill-info">
                  <h3>Photography</h3>
                  <span>90%</span>
                </div>

                <div className="progress-track">
                  <div className="progress-fill"
                    style={{ width: "90%" }}>
                  </div>
                </div>
              </div>

              <div className="skill-card">
                <div className="skill-info">
                  <h3>Video Editing</h3>
                  <span>90%</span>
                </div>

                <div className="progress-track">
                  <div className="progress-fill"
                    style={{ width: "90%" }}>
                  </div>
                </div>
              </div>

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

export default Skills;