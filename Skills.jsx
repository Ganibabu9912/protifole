import React from 'react';
import './Skills.css';

function Skills() {
  return (
    <section className="skills" id="skills">
      <h2>Skills</h2>
      <div className="skills-description">
        <p>
          I'm a passionate Full-Stack Developer with hands-on experience in building responsive and dynamic web applications. 
          My skill set includes HTML, CSS, JavaScript, and UI/UX design, which form the foundation of my frontend development expertise. 
          I have developed complex interfaces using React and Angular, ensuring seamless user experiences across devices.
        </p>
        <p>
          On the backend, I work with Node.js and Java, designing secure and scalable REST APIs. 
          My projects are supported by MySQL databases, where I manage data with strong relational models. 
          With a keen eye for design and usability, I also apply UI/UX principles to create interfaces that are not only functional but also visually engaging.
        </p>
      </div>
      <div className="skills-categories">
        <div className="skill-category">
          <h3>Frontend Development</h3>
          <div className="skills-list">
            <div className="skill-card"><span role="img" aria-label="HTML">🌐</span> HTML5</div>
            <div className="skill-card"><span role="img" aria-label="CSS">🎨</span> CSS3</div>
            <div className="skill-card"><span role="img" aria-label="JavaScript">⚡</span> JavaScript</div>
            <div className="skill-card"><span role="img" aria-label="React">⚛️</span> React.js</div>
            <div className="skill-card"><span role="img" aria-label="Angular">🅰️</span> Angular</div>
          </div>
        </div>
        
        <div className="skill-category">
          <h3>Backend Development</h3>
          <div className="skills-list">
            <div className="skill-card"><span role="img" aria-label="Node">🟩</span> Node.js</div>
            <div className="skill-card"><span role="img" aria-label="Java">☕</span> Java</div>
            <div className="skill-card"><span role="img" aria-label="Spring">🍃</span> Spring Boot</div>
            <div className="skill-card"><span role="img" aria-label="Express">🚂</span> Express.js</div>
            <div className="skill-card"><span role="img" aria-label="REST">🔗</span> REST APIs</div>
          </div>
        </div>
        
        <div className="skill-category">
          <h3>Database & Tools</h3>
          <div className="skills-list">
            <div className="skill-card"><span role="img" aria-label="MySQL">🐬</span> MySQL</div>
            <div className="skill-card"><span role="img" aria-label="WebSocket">🔌</span> WebSocket</div>
            <div className="skill-card"><span role="img" aria-label="Postman">📮</span> Postman</div>
            <div className="skill-card"><span role="img" aria-label="Git">📚</span> Git</div>
            <div className="skill-card"><span role="img" aria-label="GitHub">🐙</span> GitHub</div>
          </div>
        </div>
        
        <div className="skill-category">
          <h3>Design & UX</h3>
          <div className="skills-list">
            <div className="skill-card"><span role="img" aria-label="UI/UX">🎯</span> UI/UX Design</div>
            <div className="skill-card"><span role="img" aria-label="Responsive">📱</span> Responsive Design</div>
            <div className="skill-card"><span role="img" aria-label="User Experience">👥</span> User Experience</div>
            <div className="skill-card"><span role="img" aria-label="Design Principles">✨</span> Design Principles</div>
            <div className="skill-card"><span role="img" aria-label="Accessibility">♿</span> Accessibility</div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;
