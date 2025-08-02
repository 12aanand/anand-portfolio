import React from 'react';

const Education = () => {
  return (
    <section className="education" id="education">
      <div className="container">
        <h2 className="section-title">Education</h2>
        
        {/* BTech */}
        <div className="education-item">
          <h3>Bachelor of Technology (BTech) in Computer Science</h3>
          <h4>Biju Patnaik University of Technology (BPUT), Odisha</h4>
          <p className="date">Expected Graduation: May 2026</p>
          <p className="gpa">CGPA: 8.5 (Current)</p>
          <p>Trident Academy of Technology, Bhubaneswar</p>
          <p>Relevant coursework: Software Design, Programming Languages, Data Structures</p>
        </div>

        {/* 12th */}
        <div className="education-item">
          <h3>Class XII (Senior Secondary)</h3>
          <h4>State Board (JAC Jharkhand)</h4>
          <p className="date">Year of Completion: 2022</p>
          <p className="gpa">Percentage: 78%</p>
        </div>

        {/* 10th */}
        <div className="education-item">
          <h3>Class X (Secondary)</h3>
          <h4>Central Board of Secondary Education (CBSE)</h4>
          <p className="date">Year of Completion: 2020</p>
          <p className="gpa">Percentage: 74%</p>
        </div>
      </div>
    </section>
  );
};

export default Education;