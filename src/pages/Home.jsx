import React from 'react';
import Hero from '../components/Hero';
import About from '../components/About';
import Projects from '../components/Projects';
import Contact from '../components/Contact';

const Home = ({ deferBelowFold = false }) => {
  return (
    <main id="home-main">
      <Hero />
      {!deferBelowFold && (
        <>
          <Projects />
          <About />
          <Contact />
        </>
      )}
    </main>
  );
};

export default Home;
