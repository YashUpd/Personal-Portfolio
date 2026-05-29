import React from 'react';
import TopNavBar from './TopNavBar';

const Contact = () => {
  return (
    <div className="bg-background text-on-background min-h-screen flex flex-col font-body-md text-body-md antialiased">
      <TopNavBar />
      
      <main className="grow relative flex items-center justify-center pt-32 pb-section-gap px-margin-mobile md:px-gutter">
        {/* Background Effect */}
        <div className="data-rain"></div>
        <div className="absolute inset-0 bg-linear-to-b from-background via-transparent to-background z-0 pointer-events-none"></div>
        
        <div className="w-full max-w-container-max z-10 grid grid-cols-1 md:grid-cols-12 gap-stack-lg md:gap-gutter">
          {/* Left Header Section */}
          <div className="col-span-1 md:col-span-5 flex flex-col justify-center">
            <div className="mb-stack-md flex items-center gap-stack-sm text-text-muted font-label-mono text-label-mono uppercase">
              <span className="w-2 h-2 bg-primary rounded-full animate-pulse"></span>
              <span>System Termination Sequence</span>
            </div>
            <h1 className="font-headline-xl-mobile md:font-headline-xl text-headline-xl-mobile md:text-headline-xl text-primary mb-stack-lg">
              INITIATE<br/>CONNECTION
            </h1>
            <p className="font-body-lg text-body-lg text-text-muted max-w-md mb-stack-lg">
              Ready to build sophisticated digital architectures? Transmit your parameters below. We specialize in transforming complex requirements into elegant, high-performance systems.
            </p>
            <div className="flex flex-col gap-stack-md mt-stack-lg border-t border-border-subtle pt-stack-lg">
              <h3 className="font-label-mono text-label-mono text-text-muted uppercase">Global Nodes</h3>
              <div className="flex gap-stack-md">
                <a className="flex items-center gap-stack-sm text-primary hover:text-secondary transition-colors bg-surface-container-low/60 backdrop-blur-md border border-white/5 px-4 py-2 rounded-lg" href="https://github.com/YashUpd" target="_blank" rel="noopener noreferrer">
                  <span className="material-symbols-outlined text-[20px]">code</span>
                  <span className="font-label-mono text-label-mono uppercase">GITHUB</span>
                </a>
                <a className="flex items-center gap-stack-sm text-primary hover:text-secondary transition-colors bg-surface-container-low/60 backdrop-blur-md border border-white/5 px-4 py-2 rounded-lg" href="https://www.linkedin.com/in/yash-upd/" target="_blank" rel="noopener noreferrer">
                  <span className="material-symbols-outlined text-[20px]">link</span>
                  <span className="font-label-mono text-label-mono uppercase">LINKEDIN</span>
                </a>
              </div>
            </div>
          </div>
          
          {/* Right Form Section */}
          <div className="col-span-1 md:col-span-7 md:pl-12">
            <div className="bg-surface-container-low/60 backdrop-blur-md border border-white/5 p-stack-lg md:p-[48px] rounded-xl relative overflow-hidden">
              {/* Form Header */}
              <div className="flex justify-between items-center border-b border-border-subtle pb-stack-md mb-stack-lg">
                <div className="font-label-mono text-label-mono text-text-muted uppercase tracking-widest">Command Input</div>
                <div className="text-xs font-mono text-text-muted opacity-50">v2.4.1_stable</div>
              </div>
              <form className="space-y-stack-md">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-stack-md">
                  <div className="space-y-stack-sm">
                    <label className="block font-label-mono text-label-mono text-primary uppercase" htmlFor="sys_id">SYS.ID // Name</label>
                    <input className="w-full input-command px-4 py-3 rounded text-primary font-body-md text-body-md placeholder-text-muted/50" id="sys_id" placeholder="Enter identifier" type="text"/>
                  </div>
                  <div className="space-y-stack-sm">
                    <label className="block font-label-mono text-label-mono text-primary uppercase" htmlFor="comlink">COMLINK // Email</label>
                    <input className="w-full input-command px-4 py-3 rounded text-primary font-body-md text-body-md placeholder-text-muted/50" id="comlink" placeholder="Enter channel" type="email"/>
                  </div>
                </div>
                <div className="space-y-stack-sm">
                  <label className="block font-label-mono text-label-mono text-primary uppercase" htmlFor="payload">PAYLOAD // Message</label>
                  <textarea className="w-full input-command px-4 py-3 rounded text-primary font-body-md text-body-md placeholder-text-muted/50 resize-none" id="payload" placeholder="Define operational parameters..." rows="5"></textarea>
                </div>
                <div className="pt-stack-md flex justify-end">
                  <button className="bg-primary text-bg-base px-8 py-3 rounded font-label-mono text-label-mono uppercase tracking-widest font-bold hover:shadow-[0_0_20px_rgba(255,255,255,0.15)] hover:-translate-y-px transition-all duration-150 flex items-center gap-2" type="submit">
                    Transmit Data
                    <span className="material-symbols-outlined text-[18px]">send</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </main>
      
      {/* Footer */}
      <footer className="w-full py-stack-lg border-t border-border-subtle flex flex-col md:flex-row justify-between items-center max-w-container-max mx-auto px-gutter gap-stack-md bg-background z-10 relative">
        <div className="font-label-mono text-label-caps text-primary">©2024 ARCHITECT_PROG. ALL RIGHTS RESERVED.</div>
        <div className="flex gap-stack-md">
          <a className="text-text-muted hover:text-primary transition-colors font-label-mono text-label-caps" href="https://github.com/YashUpd" target="_blank" rel="noopener noreferrer">GITHUB</a>
          <a className="text-text-muted hover:text-primary transition-colors font-label-mono text-label-caps" href="https://www.linkedin.com/in/yash-upd/" target="_blank" rel="noopener noreferrer">LINKEDIN</a>
          <a className="text-text-muted hover:text-primary transition-colors font-label-mono text-label-caps" href="#">SOURCE</a>
        </div>
      </footer>
    </div>
  );
};

export default Contact;
