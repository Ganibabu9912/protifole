import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  return (
    <nav className="navbar">
   <Link to="/" className="nav-brand">FullStack.dev</Link>
      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/skills">Skills</Link></li>
        <li><Link to="/projects">Projects</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>
      <div className="nav-social">
        <a href="https://github.com/Ganibabu9912" target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href="https://linkedin.com/in/ganni-babu-pandi/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
      </div>
    </nav>
  );
}

export default Navbar;
