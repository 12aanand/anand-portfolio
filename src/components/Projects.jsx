import React from 'react';

const Projects = () => {
  const projects = [
    {
      title: 'Social Media Platform',
      description: 'Developed a social media platform that allows users to create posts, like, comment, share reels and engage in real-time chat.',
      features: [
        'Designed the backend using Spring Boot and Spring Security',
        'Developed the frontend with React.js',
        'Integrated video processing module for uploading and sharing reels'
      ],
      technologies: ['Spring Boot', 'Spring Security', 'React.js', 'MySQL']
    },
    {
      title: 'Challenges Monthly App',
      description: 'Created a Monthly Challenges application with list of challenges for each month.',
      features: [
        'Developed backend using Spring Boot',
        'Designed frontend using React.js and Bootstrap',
        'Managed user data and progress updates'
      ],
      technologies: ['Spring Boot', 'React.js', 'Bootstrap']
    }
  ];

  return (
    <section className="projects" id="projects">
      <div className="container">
        <h2 className="section-title">Academic Projects</h2>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div className="project-card" key={index}>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <h4>Key Features:</h4>
              <ul>
                {project.features.map((feature, i) => (
                  <li key={i}>{feature}</li>
                ))}
              </ul>
              <div className="tech-tags">
                {project.technologies.map((tech, i) => (
                  <span key={i}>{tech}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;