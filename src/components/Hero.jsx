import React from 'react';

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <h1>Hi, I'm <span>Anandkumar</span></h1>
        <h2>Computer Science Student & Java Developer</h2>
        <p>Motivated 3rd-year student with strong foundation in Java programming and software development.</p>
        <div className="contact-info">
          <p><i className="fas fa-phone"></i> 9572742447</p>
          <p><i className="fas fa-envelope"></i> anandkr102004@gmail.com</p>
        </div>
        <a href="#projects" className="btn">View My Work</a>
      </div>
    </section>
  );
};

export default Hero;