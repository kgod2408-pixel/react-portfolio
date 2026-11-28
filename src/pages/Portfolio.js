import React from "react";
import { Link, NavLink } from "react-router-dom";

function Portfolio() {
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
          <p className="eyebrow">Selected Work</p>
          <h1>Projects built with <span>intent.</span></h1>
        </section>

        <section className="portfolio-section">
          <div className="portfolio-grid">

            <div className="project-card">
              <div className="project-image">
                <span>01</span>
              </div>

              <div className="project-content">
                <p className="project-category">Web Design</p>

                <h2>Personal Portfolio Website</h2>

                <p>
                  A six-page dark-themed personal portfolio website
                  showcasing my projects, skills, services and experience.
                </p>

                <Link to="/" className="btn-outline">
                  View Project
                </Link>
              </div>
            </div>

            <div className="project-card">
              <div className="project-image">
                <span>02</span>
              </div>

              <div className="project-content">
                <p className="project-category">Front-End Dev</p>

                <h2>Amazon India Homepage Clone</h2>

                <p>
                  A pixel-close clone of the Amazon India homepage
                  built with pure HTML5/CSS3, featuring a CSS-only
                  carousel and a responsive product grid.
                </p>

                <button className="btn-outline" disabled>
                  View Project
                </button>
              </div>
            </div>

            <div className="project-card">
              <div className="project-image">
                <span>03</span>
              </div>

              <div className="project-content">
                <p className="project-category">Programming</p>

                <h2>Student Grade System</h2>

                <p>
                  A Python/Jupyter Notebook project for recording
                  and calculating student grades.
                </p>

                <a
                  href="https://github.com/kgod2408-pixel/Student-Grade-sys"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-outline"
                >
                  View Project
                </a>
              </div>
            </div>

            <div className="project-card">
              <div className="project-image">
                <span>04</span>
              </div>

              <div className="project-content">
                <p className="project-category">Data Analysis</p>

                <h2>Student Performance Analysis</h2>

                <p>
                  An exploratory data analysis project studying
                  patterns in student performance data.
                </p>

                <a
                  href="https://github.com/kgod2408-pixel/Project3-Student-Performance-Analysis"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-outline"
                >
                  View Project
                </a>
              </div>
            </div>

            <div className="project-card">
              <div className="project-image">
                <span>05</span>
              </div>

              <div className="project-content">
                <p className="project-category">Programming</p>

                <h2>Random Number List Generator</h2>

                <p>
                  A Python utility that generates and works with
                  randomized lists of numbers.
                </p>

                <a
                  href="https://github.com/kgod2408-pixel/Project-1-of-5-Random-number-list-generator-"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-outline"
                >
                  View Project
                </a>
              </div>
            </div>

            <div className="project-card">
              <div className="project-image">
                <span>06</span>
              </div>

              <div className="project-content">
                <p className="project-category">Programming</p>

                <h2>Electricity Bill Generator</h2>

                <p>
                  A Python program that calculates and generates
                  electricity bills based on usage.
                </p>

                <a
                  href="https://github.com/kgod2408-pixel/Project-2-of-5-Electricity-Bill-Generator-"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-outline"
                >
                  View Project
                </a>
              </div>
            </div>

            <div className="project-card">
              <div className="project-image">
                <span>07</span>
              </div>

              <div className="project-content">
                <p className="project-category">Programming</p>

                <h2>Odd/Even Counter in List</h2>

                <p>
                  A Python script that counts odd and even numbers
                  within a given list.
                </p>

                <a
                  href="https://github.com/kgod2408-pixel/Project-3-of-5-Odd-Even-counter-in-list-"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-outline"
                >
                  View Project
                </a>
              </div>
            </div>

            <div className="project-card">
              <div className="project-image">
                <span>08</span>
              </div>

              <div className="project-content">
                <p className="project-category">Programming</p>

                <h2>Animal Movement System</h2>

                <p>
                  A Python project simulating movement logic for
                  animals within a defined system.
                </p>

                <a
                  href="https://github.com/kgod2408-pixel/Project-4-of-5-animal-movement-system-"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-outline"
                >
                  View Project
                </a>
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

export default Portfolio;