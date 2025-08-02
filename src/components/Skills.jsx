import React from 'react';

const Skills = () => {
  const skills = [
    { name: 'Java', level: 85 },
    { name: 'Core Java', level: 80 },
    { name: 'SQL', level: 75 },
    { name: 'Spring Boot', level: 70 },
    { name: 'HTML/CSS', level: 70 },
    { name: 'MySQL', level: 75 },
    { name: 'RESTful APIs', level: 70 },
    { name: 'Hibernate', level: 65 },
    { name: 'Spring Security', level: 65 },
  ];

  return (
    <section className="skills" id="skills">
      <div className="container">
        <h2 className="section-title">Technical Skills</h2>
        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div className="skill-item" key={index}>
              <h3>{skill.name}</h3>
              <div className="skill-bar">
                <div className="skill-level" style={{ width: `${skill.level}%` }}></div>
              </div>
              <span>{skill.level}%</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;