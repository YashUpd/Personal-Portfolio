import React, { useEffect, useRef } from 'react';

const Experience = () => {
  const containerRef = useRef(null);
  const traceGlowRef = useRef(null);

  useEffect(() => {
    const traceGlow = traceGlowRef.current;
    const container = containerRef.current;
    
    if (traceGlow && container) {
      const handleScroll = () => {
        const rect = container.getBoundingClientRect();
        const containerTop = rect.top;
        const containerHeight = rect.height;
        const windowHeight = window.innerHeight;
        
        let scrollPercent = 0;
        
        if (containerTop < windowHeight && containerTop > -containerHeight) {
            const scrolledIntoView = windowHeight - containerTop;
            const totalScrollable = containerHeight + windowHeight;
            scrollPercent = Math.max(0, Math.min(1, scrolledIntoView / totalScrollable));
            
            const glowPosition = scrollPercent * containerHeight;
            
            traceGlow.style.opacity = '1';
            traceGlow.style.top = `${glowPosition}px`;
        } else {
            traceGlow.style.opacity = '0';
        }
      };

      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
    }
  }, []);

  return (
    <section id="experience" className="relative z-10 w-full pt-32 bg-background">
      {/* Header Section */}
      <header className="pb-16 px-gutter max-w-container-max mx-auto relative z-10">
        <div className="flex flex-col items-center text-center gap-stack-md">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 backdrop-blur-md mb-4">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
            <span className="font-label-mono text-label-mono text-text-muted">SYSTEM.STATE: ACTIVE</span>
          </div>
          <h1 className="font-headline-xl text-headline-xl md:font-headline-xl md:text-headline-xl tracking-tight text-primary">Professional Manifesto</h1>
          <p className="font-body-lg text-body-lg text-text-muted max-w-2xl mt-4">
            Execution logs and system architecture of my professional journey. Focused on scalable engineering, deep learning, and robust system design.
          </p>
        </div>
      </header>

      {/* Main Content: Timeline */}
      <div className="max-w-container-max mx-auto px-gutter pb-section-gap relative z-10">
        {/* Document Reference */}
        <div className="mb-section-gap flex justify-center">
          <div className="relative group p-1 rounded-xl bg-linear-to-b from-white/10 to-transparent inline-block">
            <div className="bg-surface-container-low rounded-lg overflow-hidden border border-border-subtle p-stack-md flex items-center gap-stack-md backdrop-blur-xl">
              <div className="w-16 h-20 bg-surface-container rounded border border-white/5 overflow-hidden shrink-0 relative">
                <div className="absolute inset-0 bg-cover bg-top opacity-50 filter grayscale" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAfj7sW_PQrxRNoSAK2FD73jJeP1NfsSx6qbdzvBNc0kSeQeVkfLzr6wk7ut4HsLT74dh6ibSdC7rP_BjeHl6mbC3gRnuCQiKnsiKDrj4P_UcURB4wyp7EfoWSVp0EWTygPKtDFU1Ob4FoTB9nhFDP2ggzip6TN9h4ldDvRYtP0EAfjD311OM7w6dy_atBBRw9JXgRgW-iBswvRYDJzHksCBGFDGnNr9EVCZgCQBhv6lMj7lTUKxxsg8v6sKgxLXauLSlOhq7r3JoIs')" }}></div>
                <div className="absolute inset-0 bg-linear-to-t from-surface to-transparent"></div>
              </div>
              <div>
                <div className="font-label-mono text-label-mono text-text-muted mb-1">SOURCE_DATA</div>
                <div className="font-body-md text-body-md text-primary font-medium">Yash_Upadhyay_Resume.pdf</div>
                <a className="font-label-mono text-label-mono text-primary opacity-70 hover:opacity-100 flex items-center gap-1 mt-2 transition-opacity" href="/Yash_Upadhyay_Resume.pdf" target="_blank" rel="noopener noreferrer" download>
                  <span className="material-symbols-outlined text-[14px]">download</span> EXTRACT_FILE
                </a>
              </div>
            </div>
          </div>
        </div>

        <div ref={containerRef} className="relative timeline-spine py-10" id="timeline-container">
          <div ref={traceGlowRef} className="trace-glow" id="trace-glow"></div>
          
          {/* Node 1: Mobile App Dev Intern */}
          <div className="relative flex flex-col md:flex-row justify-between items-center md:items-start w-full mb-section-gap group timeline-node">
            {/* Left Side: Metric HUDs */}
            <div className="w-full md:w-5/12 md:text-right pr-0 md:pr-10 mb-8 md:mb-0 relative">
              <div className="md:absolute right-0 top-0 w-full md:w-auto flex flex-row md:flex-col gap-4 justify-start md:justify-end md:pr-10 z-10 pl-12 md:pl-0">
                <div className="bg-surface/60 backdrop-blur-md border border-white/10 rounded-lg p-4 w-32 shrink-0 transition-all duration-300 group-hover:border-white/30 group-hover:bg-surface/80">
                  <div className="font-label-mono text-label-mono text-text-muted mb-2 flex items-center justify-between">
                    DEV_TIME
                    <span className="material-symbols-outlined text-[12px] text-primary">arrow_downward</span>
                  </div>
                  <div className="font-headline-lg text-headline-lg text-primary">30%</div>
                  <div className="w-full bg-surface-container h-1 mt-2 rounded-full overflow-hidden">
                    <div className="bg-primary h-full w-[70%] rounded-full opacity-50"></div>
                  </div>
                </div>
                <div className="bg-surface/60 backdrop-blur-md border border-white/10 rounded-lg p-4 w-32 shrink-0 transition-all duration-300 group-hover:border-white/30 group-hover:bg-surface/80 md:-ml-8 mt-0 md:mt-4">
                  <div className="font-label-mono text-label-mono text-text-muted mb-2 flex items-center justify-between">
                    LATENCY
                    <span className="material-symbols-outlined text-[12px] text-primary">arrow_downward</span>
                  </div>
                  <div className="font-headline-lg text-headline-lg text-primary">22%</div>
                  <div className="w-full bg-surface-container h-1 mt-2 rounded-full overflow-hidden">
                    <div className="bg-primary h-full w-[78%] rounded-full opacity-50"></div>
                  </div>
                </div>
              </div>
            </div>
            {/* Center Node Marker */}
            <div className="absolute left-5 md:left-1/2 transform -translate-x-1/2 w-4 h-4 bg-background border-2 border-primary rounded-full z-20 group-hover:bg-primary transition-colors duration-300 shadow-[0_0_10px_rgba(255,255,255,0)] group-hover:shadow-[0_0_15px_rgba(255,255,255,0.5)]"></div>
            
            {/* Right Side: Content */}
            <div className="w-full md:w-5/12 pl-12 md:pl-10 relative">
              <div className="bg-surface-container-low/50 backdrop-blur-xl border border-white/5 rounded-xl p-6 transition-all duration-300 hover:border-white/20 hover:bg-surface-container-low/80 relative overflow-hidden group-hover:transform group-hover:translate-x-2">
                <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-white/20 to-transparent"></div>
                <div className="font-label-mono text-label-mono text-text-muted mb-2 flex items-center gap-2">
                  <span className="material-symbols-outlined text-[14px]">calendar_today</span>
                  JUN 2025 - AUG 2025
                </div>
                <h3 className="font-headline-lg text-headline-lg text-primary mb-1">Mobile App Dev Intern</h3>
                <div className="font-body-md text-body-md text-text-muted mb-6 flex items-center gap-2">
                  <span className="material-symbols-outlined text-[16px]">business</span>
                  @ USTART
                </div>
                <div className="space-y-4 font-body-md text-body-md text-on-surface">
                  <p className="flex items-start gap-2">
                    <span className="material-symbols-outlined text-[16px] text-text-muted mt-1 shrink-0">commit</span>
                    Engineered and implemented <span className="text-primary font-medium">75% of application screens</span>, establishing core visual language and interaction patterns.
                  </p>
                  <p className="flex items-start gap-2">
                    <span className="material-symbols-outlined text-[16px] text-text-muted mt-1 shrink-0">commit</span>
                    Architected reusable UI components, driving a <span className="text-primary font-medium">30% reduction in overall development time</span> for subsequent feature rollouts.
                  </p>
                  <p className="flex items-start gap-2">
                    <span className="material-symbols-outlined text-[16px] text-text-muted mt-1 shrink-0">commit</span>
                    Optimized state management and API integration layers, resulting in a <span className="text-primary font-medium">22% decrease in perceived latency</span>.
                  </p>
                </div>
                <div className="mt-6 flex flex-wrap gap-2">
                  <span className="font-label-mono text-label-mono px-2 py-1 rounded bg-white/5 border border-white/10 text-text-muted">Flutter</span>
                  <span className="font-label-mono text-label-mono px-2 py-1 rounded bg-white/5 border border-white/10 text-text-muted">Dart</span>
                  <span className="font-label-mono text-label-mono px-2 py-1 rounded bg-white/5 border border-white/10 text-text-muted">State Management</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Node 2: Education */}
          <div className="relative flex flex-col md:flex-row justify-between items-center md:items-start w-full group timeline-node">
            {/* Left Side: Content */}
            <div className="w-full md:w-5/12 md:text-right pr-0 md:pr-10 mb-8 md:mb-0 order-2 md:order-1 pl-12 md:pl-0 mt-8 md:mt-0">
              <div className="bg-surface-container-low/50 backdrop-blur-xl border border-white/5 rounded-xl p-6 transition-all duration-300 hover:border-white/20 hover:bg-surface-container-low/80 relative overflow-hidden group-hover:transform md:group-hover:-translate-x-2">
                <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-white/20 to-transparent"></div>
                <div className="font-label-mono text-label-mono text-text-muted mb-2 flex items-center md:justify-end gap-2">
                  <span className="material-symbols-outlined text-[14px]">school</span>
                  2023 - 2027
                </div>
                <h3 className="font-headline-lg text-headline-lg text-primary mb-1">B.Tech CSE Student</h3>
                <div className="font-body-md text-body-md text-text-muted mb-6 flex items-center md:justify-end gap-2">
                  <span className="material-symbols-outlined text-[16px]">account_balance</span>
                  @ BML Munjal University
                </div>
                <div className="space-y-4 font-body-md text-body-md text-on-surface text-left md:text-right flex flex-col md:items-end">
                  <div className="bg-white/5 border border-white/10 rounded-lg p-3 inline-block mb-2">
                    <div className="font-label-mono text-label-mono text-text-muted mb-1 text-left">CURRENT_CGPA</div>
                    <div className="font-headline-lg text-headline-lg text-primary">7.64</div>
                  </div>
                  <p>
                    Comprehensive study of computer science fundamentals with specialized focus tracks.
                  </p>
                </div>
                <div className="mt-6 flex flex-wrap gap-2 md:justify-end">
                  <span className="font-label-mono text-label-mono px-2 py-1 rounded bg-white/5 border border-white/10 text-text-muted">Artificial Intelligence</span>
                  <span className="font-label-mono text-label-mono px-2 py-1 rounded bg-white/5 border border-white/10 text-text-muted">Full-Stack Dev</span>
                  <span className="font-label-mono text-label-mono px-2 py-1 rounded bg-white/5 border border-white/10 text-text-muted">OOP</span>
                  <span className="font-label-mono text-label-mono px-2 py-1 rounded bg-white/5 border border-white/10 text-text-muted">System Design</span>
                </div>
              </div>
            </div>
            
            {/* Center Node Marker */}
            <div className="absolute left-5 md:left-1/2 transform -translate-x-1/2 w-4 h-4 bg-background border-2 border-primary rounded-full z-20 group-hover:bg-primary transition-colors duration-300 shadow-[0_0_10px_rgba(255,255,255,0)] group-hover:shadow-[0_0_15px_rgba(255,255,255,0.5)] order-1 md:order-2 top-0 md:top-auto"></div>
            
            {/* Right Side: Visual representation */}
            <div className="w-full md:w-5/12 pl-12 md:pl-10 order-3 hidden md:block">
              <div className="grid grid-cols-2 gap-4 opacity-50 group-hover:opacity-100 transition-opacity duration-500">
                <div className="border border-white/10 rounded-lg p-4 bg-surface/30 backdrop-blur-sm flex flex-col items-center justify-center gap-2 aspect-square">
                  <span className="material-symbols-outlined text-[32px] text-text-muted">data_object</span>
                  <span className="font-label-mono text-label-mono text-[10px] text-text-muted">DATA_STRUCTURES</span>
                </div>
                <div className="border border-white/10 rounded-lg p-4 bg-surface/30 backdrop-blur-sm flex flex-col items-center justify-center gap-2 aspect-square mt-8">
                  <span className="material-symbols-outlined text-[32px] text-text-muted">memory</span>
                  <span className="font-label-mono text-label-mono text-[10px] text-text-muted">ALGORITHMS</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Experience;
