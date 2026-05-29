import React from 'react';
import ThreeBackground from './ThreeBackground';

const HeroAndAbout = () => {
  return (
    <>
      <div className="fixed inset-0 bg-grid-pattern pointer-events-none z-0"></div>
      <div className="glow-overlay z-0"></div>
      
      {/* HERO SECTION */}
      <section className="relative z-10 min-h-[90vh] flex items-center max-w-container-max mx-auto px-gutter py-section-gap">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter w-full">
          {/* Left Content: Typography & Details */}
          <div className="col-span-1 lg:col-span-6 flex flex-col justify-center space-y-stack-lg z-10">
            {/* Status Indicator */}
            <div className="flex flex-wrap items-center gap-2 font-label-mono text-label-caps text-text-muted fade-in-up">
              <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]"></span>
              <span>UP_TIME: 99.9%</span><span className="mx-2 opacity-30 hidden md:inline">|</span>
              <span>SYSTEM_ID: 0x8F9A</span><span className="mx-2 opacity-30 hidden md:inline">|</span>
              <span>MEM: 1.2GB/16GB</span><span className="mx-2 opacity-30 hidden md:inline">|</span>
              <span>LATENCY: 14MS</span><span className="mx-2 opacity-30 hidden md:inline">|</span>
              <span>LOSS: 0.00%</span>
            </div>
            {/* Main Headline */}
            <div className="space-y-4 fade-in-up delay-100">
              <h1 className="font-headline-xl-mobile md:font-headline-xl text-headline-xl-mobile md:text-headline-xl text-primary">
                YASH UPADHYAY
              </h1>
              <p className="font-body-lg text-body-lg text-text-muted max-w-xl">
                B.Tech Computer Science and Engineering Student (2027). Building intelligent, scalable applications with a focus on AI and full-stack development.
              </p>
            </div>
            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-stack-sm fade-in-up delay-200">
              <a className="font-label-mono text-label-mono bg-primary text-bg-base px-6 py-3 rounded-DEFAULT hover:shadow-[0_0_15px_rgba(255,255,255,0.2)] transition-all duration-150" href="https://www.linkedin.com/in/yash-upd/" target="_blank" rel="noopener noreferrer">
                LINKEDIN
              </a>
              <a className="font-label-mono text-label-mono border border-border-subtle bg-transparent text-primary px-6 py-3 rounded-DEFAULT hover:bg-white/5 transition-colors duration-150" href="#portfolio">
                PORTFOLIO
              </a>
            </div>
            <div className="mt-8 flex flex-col gap-3 fade-in-up delay-300">
              <p className="font-label-mono text-[10px] text-text-muted tracking-widest uppercase">Active_Nodes // Stack_Status</p>
              <div className="flex flex-wrap gap-2"> 
                <div className="flex items-center gap-2 px-3 py-1.5 border border-white/10 rounded bg-white/5"> 
                  <span className="w-1 h-1 rounded-full bg-blue-400"></span> 
                  <span className="font-label-mono text-[11px] text-primary">AI_MODELS</span> 
                </div> 
                <div className="flex items-center gap-2 px-3 py-1.5 border border-white/10 rounded bg-white/5"> 
                  <span className="w-1 h-1 rounded-full bg-purple-400"></span> 
                  <span className="font-label-mono text-[11px] text-primary">REACT_NATIVE</span> 
                </div> 
                <div className="flex items-center gap-2 px-3 py-1.5 border border-white/10 rounded bg-white/5"> 
                  <span className="w-1 h-1 rounded-full bg-emerald-400"></span> 
                  <span className="font-label-mono text-[11px] text-primary">NODE_BACKEND</span> 
                </div> 
              </div>
            </div>
          </div>
          {/* Right Content: Technical Visualization Container */}
          <div className="col-span-1 lg:col-span-6 h-[400px] lg:h-auto min-h-[500px] relative rounded-xl border border-border-subtle bg-surface-container-low/50 backdrop-blur-md overflow-hidden fade-in-up delay-300">
            {/* Top Bar of Container */}
            <div className="h-8 border-b border-border-subtle bg-surface-container-high/50 flex items-center px-4 justify-between relative z-20">
              <div className="flex gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-border-subtle"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-border-subtle"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-border-subtle"></div>
              </div>
              <span className="font-label-mono text-label-caps text-text-muted">viz_engine_v1.2.0</span>
            </div>
            {/* Visualization Canvas */}
            <div className="absolute inset-0 top-8 bg-surface-container-low/20" id="three-container">
              <ThreeBackground />
              {/* Radial gradient overlay to soften edges */}
              <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(circle at center, transparent 0%, #0e0e0e 120%)' }}></div>
            </div>
            <div className="absolute bottom-4 left-4 font-label-mono text-[9px] text-text-muted/60 pointer-events-none flex flex-col gap-1 z-20">
              <span id="stat-x">X: 0.00</span>
              <span id="stat-y">Y: 0.00</span>
              <span id="stat-z">Z: 30.00</span>
            </div>
            <div className="absolute bottom-4 right-4 font-label-mono text-[9px] text-text-muted/60 pointer-events-none text-right flex flex-col gap-1 z-20">
              <span id="stat-fps">FPS: 60.00</span>
              <span id="stat-vert">VERT_COUNT: 0</span>
              <span>DRAW_CALLS: 2</span>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="relative z-10 max-w-container-max mx-auto px-gutter py-section-gap border-t border-border-subtle" id="about">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter lg:gap-stack-lg">
          {/* Left: Sidebar / Metadata */}
          <div className="col-span-1 lg:col-span-4 space-y-stack-md lg:pr-8 border-b lg:border-b-0 lg:border-r border-border-subtle pb-8 lg:pb-0 fade-in-up">
            <h2 className="font-label-mono text-label-caps text-primary tracking-widest mb-stack-lg">
              SYS_INFO // 01
            </h2>
            {/* Technical Chips Container */}
            <div className="space-y-4">
              <div className="bg-surface-container-low/30 border border-border-subtle rounded-lg p-4 backdrop-blur-sm">
                <span className="block font-label-mono text-[10px] text-text-muted mb-2">CURRENT_STACK</span>
                <div className="flex flex-wrap gap-2">
                  <div className="flex flex-col gap-2 w-full"> 
                    <div className="flex justify-between items-center"> 
                      <span className="font-label-mono text-label-caps text-primary">Python &amp; ML</span> 
                      <span className="font-label-mono text-[9px] text-text-muted">TensorFlow / PyTorch</span> 
                    </div> 
                    <div className="flex justify-between items-center"> 
                      <span className="font-label-mono text-label-caps text-primary">React &amp; RN</span> 
                      <span className="font-label-mono text-[9px] text-text-muted">Frontend / Mobile</span> 
                    </div> 
                    <div className="flex justify-between items-center"> 
                      <span className="font-label-mono text-label-caps text-primary">Node.js</span> 
                      <span className="font-label-mono text-[9px] text-text-muted">Express / APIs</span> 
                    </div> 
                    <div className="flex justify-between items-center"> 
                      <span className="font-label-mono text-label-caps text-primary">MongoDB</span> 
                      <span className="font-label-mono text-[9px] text-text-muted">Database</span> 
                    </div> 
                  </div>
                </div>
              </div>
              <div className="bg-surface-container-low/30 border border-border-subtle rounded-lg p-4 backdrop-blur-sm flex justify-between items-center">
                <span className="font-label-mono text-[10px] text-text-muted">LOC</span>
                <span className="font-label-mono text-label-caps text-primary">BMU / INDIA</span>
              </div>
              <div className="bg-surface-container-low/30 border border-border-subtle rounded-lg p-4 backdrop-blur-sm flex justify-between items-center">
                <span className="font-label-mono text-[10px] text-text-muted">STATUS</span>
                <span className="font-label-mono text-label-caps text-primary flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  STUDYING &amp; BUILDING
                </span>
              </div>
            </div>
          </div>
          {/* Right: Narrative Content */}
          <div className="col-span-1 lg:col-span-8 flex flex-col justify-center py-8 lg:py-0 pl-0 lg:pl-8 fade-in-up delay-100">
            <h3 className="font-headline-lg text-headline-lg text-primary mb-stack-md">
              THE_ENGINEERING_MINDSET
            </h3>
            <div className="space-y-6 font-body-lg text-body-lg text-text-muted max-w-2xl">
              <p>
                My journey at BML Munjal University has been driven by a passion for Artificial Intelligence and Full Stack development. I solve complex problems by building robust, intelligent applications that bridge the gap between algorithmic rigor and intuitive user experiences.
              </p>
              <p>
                The philosophy is simple: complexity should live in the architecture, not the user experience. By leveraging machine learning models, modern web frameworks, and scalable databases, I create software that adapts and performs effortlessly under pressure.
              </p>
            </div>
            {/* Decorative elements */}
            <div className="mt-stack-lg flex items-center gap-4 opacity-50">
              <div className="h-px bg-border-subtle grow"></div>
              <span className="material-symbols-outlined text-sm">memory</span>
              <div className="h-px bg-border-subtle grow"></div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default HeroAndAbout;
