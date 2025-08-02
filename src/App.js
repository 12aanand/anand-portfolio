import React from 'react';
import './App.css';

import About from './components/About.jsx';

import Experience from './components/Experience.jsx';
import Projects from './components/Projects.jsx';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Education from './components/Education.jsx';
import Skills from './components/Skills.jsx';
import Footer from './components/Footer.jsx';

function App() {
  return (
    <div className="App">
      <h1>Hello</h1>
      <About/>
      <Header/>
      <Projects/>
      <Hero/>
      <Education/>
      <Experience/>
      <Skills/>
      <Footer/>
   

     
    </div>
  );
}

export default App;