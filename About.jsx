import React from 'react';
import './About.css';

function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-container">
        <div className="about-header">
          <h2>About <span className="green">Me</span></h2>
        </div>
        
        <div className="about-content">
          <div className="about-text">
            <h3>Passionate Full-Stack Developer & B.Tech Student</h3>
            <p>
              I am a dedicated <span className="highlight">4th Year B.Tech Student</span> with a passion for creating innovative web applications that solve real-world problems. Currently pursuing my Bachelor's degree in Technology, I combine academic knowledge with practical development skills to build modern, scalable applications.
            </p>
            <p>
              My journey in web development started during my academic years, where I discovered my passion for creating digital solutions. I specialize in building modern applications using cutting-edge technologies like <span className="highlight">React</span>, <span className="highlight">Node.js</span>, <span className="highlight">Angular</span>, and <span className="highlight">Spring Boot</span>.
            </p>
            <p>
              As a student developer, I believe in continuous learning and applying theoretical concepts to real-world projects. Every project I work on is an opportunity to enhance my skills, learn new technologies, and prepare for a successful career in software development.
            </p>
            
            <div className="about-stats">
              <div className="stat-item">
                <span className="stat-number">4th</span>
                <div className="stat-label">Year B.Tech</div>
              </div>
              <div className="stat-item">
                <span className="stat-number">5</span>
                <div className="stat-label">Projects Built</div>
              </div>
              <div className="stat-item">
                <span className="stat-number">6+</span>
                <div className="stat-label">Technologies</div>
              </div>
              <div className="stat-item">
                <span className="stat-number">100%</span>
                <div className="stat-label">Dedication</div>
              </div>
            </div>
            
            <div className="about-skills">
              <h4>Academic & Technical Skills</h4>
              <div className="skills-grid">
                <div className="skill-item">
                  <span>Full-Stack Development</span>
                </div>
                <div className="skill-item">
                  <span>Database Management</span>
                </div>
                <div className="skill-item">
                  <span>API Development</span>
                </div>
                <div className="skill-item">
                  <span>UI/UX Design</span>
                </div>
                <div className="skill-item">
                  <span>Problem Solving</span>
                </div>
                <div className="skill-item">
                  <span>Team Collaboration</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;