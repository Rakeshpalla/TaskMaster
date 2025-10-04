import React from 'react';
import { motion } from 'framer-motion';
import Hero from './components/Hero';
import About from './components/About';
import Vision from './components/Vision';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Education from './components/Education';
import Leadership from './components/Leadership';
import Footer from './components/Footer';
import { portfolioData } from './data/portfolioData';

function App() {
  return (
    <div className="App">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-200">
        <div className="container-max">
          <div className="flex items-center justify-between py-4">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="text-xl font-bold gradient-text"
            >
              Portfolio
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="hidden md:flex space-x-8"
            >
              <a href="#about" className="text-gray-700 hover:text-primary-600 transition-colors">
                About
              </a>
              <a href="#experience" className="text-gray-700 hover:text-primary-600 transition-colors">
                Experience
              </a>
              <a href="#projects" className="text-gray-700 hover:text-primary-600 transition-colors">
                Projects
              </a>
              <a href="#skills" className="text-gray-700 hover:text-primary-600 transition-colors">
                Skills
              </a>
              <a href="#contact" className="text-gray-700 hover:text-primary-600 transition-colors">
                Contact
              </a>
            </motion.div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main>
        <Hero personal={portfolioData.personal} />
        
        <section id="about">
          <About about={portfolioData.about} />
        </section>
        
        <section id="vision">
          <Vision vision={portfolioData.vision} />
        </section>
        
        <section id="skills">
          <Skills skills={portfolioData.skills} />
        </section>
        
        <section id="experience">
          <Experience experience={portfolioData.experience} />
        </section>
        
        <section id="projects">
          <Projects projects={portfolioData.projects} />
        </section>
        
        <section id="education">
          <Education education={portfolioData.education} />
        </section>
        
        <section id="leadership">
          <Leadership leadership={portfolioData.leadership} />
        </section>
        
        <section id="contact">
          <Footer personal={portfolioData.personal} />
        </section>
      </main>
    </div>
  );
}

export default App;



