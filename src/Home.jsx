import React from 'react';
import TopNavBar from './components/TopNavBar';
import HeroAndAbout from './components/HeroAndAbout';
import Experience from './components/Experience';
import Projects from './components/Projects';
import OpenSource from './components/OpenSource';
import ContactCTA from './components/ContactCTA';

const Home = () => {
  return (
    <div className="bg-background text-on-surface antialiased overflow-x-hidden min-h-screen relative selection:bg-primary selection:text-background">
      <TopNavBar />
      <HeroAndAbout />
      <Experience />
      <Projects />
      <OpenSource />
      <ContactCTA />
      
      {/* Home Footer */}
      <footer className="w-full py-stack-lg border-t border-white/5 bg-background relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center px-8 max-w-container-max mx-auto gap-stack-md">
          <div className="font-label-mono text-label-mono text-primary">© 2024 CORE_SYSTEMS. ALL RIGHTS RESERVED.</div>
          <div className="flex gap-stack-md">
            <a className="font-label-mono text-label-mono text-text-muted hover:text-primary transition-colors duration-200" href="https://github.com/YashUpd" target="_blank" rel="noopener noreferrer">GITHUB</a>
            <a className="font-label-mono text-label-mono text-text-muted hover:text-primary transition-colors duration-200" href="https://www.linkedin.com/in/yash-upd/" target="_blank" rel="noopener noreferrer">LINKEDIN</a>
            <a className="font-label-mono text-label-mono text-text-muted hover:text-primary transition-colors duration-200" href="#">SOURCE</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
