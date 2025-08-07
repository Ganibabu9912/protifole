import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';
import myImage from '../assets/IMG_20250806_220752.jpg';

function Hero() {
  const navigate = useNavigate();

  const handleContactClick = () => {
    navigate('/contact');
  };

  const handleProjectsClick = () => {
    navigate('/projects');
  };

  return (
    <section className="home-section" id="home">
      <div className="text-content">
        <h1>Hi, I'm <span className="green">GANIBABU</span></h1>
        <h2>Full-Stack Developer</h2>
        <p>
          I build modern web applications that merge creativity with technology.<br />
          Passionate about clean code, UI/UX, and solving real-world problems.<br />
          Transforming ideas into elegant digital solutions.
        </p>
        <div className="cta-container">
          <button onClick={handleContactClick} className="cta-btn">Let's Connect</button>
          <button onClick={handleProjectsClick} className="cta-btn secondary">View My Work</button>
        </div>
      </div>
      <div className="image-content">
        <img src={myImage} alt="Ganibabu - Full Stack Developer" />
      </div>
    </section>
  );
}

export default Hero;
