import React from 'react';
import { Link } from 'react-router-dom';

const ContactCTA = () => {
  return (
    <section className="relative z-10 w-full py-section-gap border-t border-border-subtle bg-background">
      <div className="max-w-container-max mx-auto px-gutter flex flex-col items-center text-center">
        <div className="inline-flex items-center gap-2 mb-stack-md bg-white/5 backdrop-blur-xl border border-white/10 px-4 py-2 rounded-full border border-border-subtle">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.5)]"></span>
          <span className="font-label-mono text-label-mono text-text-muted uppercase tracking-widest">SYSTEM_READY</span>
        </div>
        <h2 className="font-headline-xl-mobile md:font-headline-xl text-primary mb-stack-lg max-w-3xl">
          INITIATE CONNECTION SEQUENCE
        </h2>
        <p className="font-body-lg text-text-muted max-w-2xl mb-stack-lg">
          Ready to deploy scalable architectures and intelligent systems? Transition to the communication relay to establish a secure link.
        </p>
        <Link 
          to="/contact" 
          className="bg-primary text-bg-base px-8 py-4 rounded font-label-mono text-label-mono uppercase tracking-widest font-bold hover:shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:-translate-y-px transition-all duration-200 flex items-center gap-2"
        >
          OPEN_COMLINK
          <span className="material-symbols-outlined text-[18px]">terminal</span>
        </Link>
      </div>
    </section>
  );
};

export default ContactCTA;
