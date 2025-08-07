import React from 'react';
import './Projects.css';
import lmsIcon from '../assets/lms-icon.svg';
import chatIcon from '../assets/chat-icon.svg';
import foodIcon from '../assets/food-icon.svg';

const projects = [
  {
    title: 'Learning Management System',
    description: 'A full-fledged Learning Management System (LMS) using Angular for the frontend, Node.js for the backend, and MySQL as the database. This system enables users to register for courses, log in securely, and access personalized dashboards. Admins can manage course content, monitor student progress, and oversee user activities. I implemented RESTful APIs to handle communication between frontend and backend and ensured seamless data flow. The platform also supports responsive design for accessibility across devices, making it suitable for educational institutions and online course providers.',
    tech: ['Angular', 'Node.js', 'MySQL', 'RESTful APIs', 'Responsive Design'],
    image: lmsIcon,
    demo: '#',
    github: 'https://github.com/Ganibabu9912/angulardomainproject',
  },
  {
    title: 'Real-Time Chat Application',
    description: 'A real-time chat application built using Spring Boot and Advanced Java for the backend, with MySQL as the data store. The application supports multi-user chat rooms, instant messaging, and user authentication. It utilizes WebSocket technology to ensure real-time message delivery without page refresh. I focused on building a scalable backend architecture with robust REST APIs and implemented security features like session management and input validation. This project demonstrates my backend development skills and understanding of real-time systems and Java-based server-side programming.',
    tech: ['Spring Boot', 'Advanced Java', 'MySQL', 'WebSocket', 'REST APIs'],
    image: chatIcon,
    demo: '#',
    github: 'https://github.com/Ganibabu9912/Real-Time-Chat-Application',
  },
  {
    title: 'Online Food Ordering System',
    description: 'An Online Food Ordering System using React for the frontend, Node.js for the backend, and MySQL for the database. The system allows users to browse menus, add items to the cart, place orders, and track their order status in real-time. Admins can update food items, manage users, and handle order records. I used REST APIs to integrate frontend and backend, and tested them thoroughly using Postman. The user interface is designed to be modern, clean, and user-friendly, offering a smooth food ordering experience across web platforms.',
    tech: ['React', 'Node.js', 'MySQL', 'REST APIs', 'Postman'],
    image: foodIcon,
    demo: '#',
    github: '#',
  },
];

function Projects() {
  return (
    <section className="projects" id="projects">
      <h2>Projects</h2>
      <div className="projects-list">
        {projects.map((project, idx) => (
          <div className="project-card" key={idx}>
            <img src={project.image} alt={project.title} className="project-img" />
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="project-tech">
              {project.tech.map((t, i) => (
                <span className="tech-item" key={i}>{t}</span>
              ))}
            </div>
            <div className="project-links">
              <a href={project.demo} target="_blank" rel="noopener noreferrer">Live Demo</a>
              <a href={project.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
