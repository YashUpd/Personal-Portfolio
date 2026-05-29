import React from 'react';
import { Link } from 'react-router-dom';

const TopNavBar = () => {
  return (
    <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-xl border-b border-white/10">
      <div className="flex justify-between items-center max-w-container-max mx-auto px-gutter h-20">
        {/* Brand */}
        <Link className="font-label-mono text-body-md font-bold tracking-tighter text-primary" to="/">
          ENGINEER_CORE
        </Link>
        {/* Navigation Links (Web) */}
        <div className="hidden md:flex items-center gap-gutter font-label-mono text-label-mono uppercase tracking-widest">
          <a className="text-text-muted hover:text-primary hover:bg-white/5 transition-all duration-150 px-2 py-1 rounded-DEFAULT active:scale-95 transition-transform" href="#about">STAL</a>
          <a className="text-text-muted hover:text-primary hover:bg-white/5 transition-all duration-150 px-2 py-1 rounded-DEFAULT active:scale-95 transition-transform" href="#manifesto">MANIFESTO</a>
          <a className="text-text-muted hover:text-primary hover:bg-white/5 transition-all duration-150 px-2 py-1 rounded-DEFAULT active:scale-95 transition-transform" href="#systems">SYSTEMS</a>
          <Link className="text-text-muted hover:text-primary hover:bg-white/5 transition-all duration-150 px-2 py-1 rounded-DEFAULT active:scale-95 transition-transform" to="/contact">CONTACT</Link>
        </div>
        {/* Trailing Action */}
        <a className="font-label-mono text-label-mono uppercase tracking-widest text-bg-base bg-primary px-4 py-2 rounded-DEFAULT hover:bg-white/90 transition-colors duration-200 active:scale-95 transition-transform border border-primary" href="/Yash_Upadhyay_Resume.pdf" target="_blank" rel="noopener noreferrer" download>
          RESUME.SYS
        </a>
      </div>
    </nav>
  );
};

export default TopNavBar;
