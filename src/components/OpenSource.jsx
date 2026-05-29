import React, { useMemo } from 'react';

const OpenSource = () => {
  // Generate simulated contribution graph
  const gridCells = useMemo(() => {
    const cols = 52;
    const rows = 7;
    const cells = [];
    const colors = [
      'bg-surface-container', // 0
      'bg-primary/20',        // 1
      'bg-primary/40',        // 2
      'bg-primary/60',        // 3
      'bg-primary'            // 4
    ];

    for (let c = 0; c < cols; c++) {
      for (let r = 0; r < rows; r++) {
        let intensity = 0;
        const rand = Math.random();
        if (rand > 0.95) intensity = 4;
        else if (rand > 0.85) intensity = 3;
        else if (rand > 0.70) intensity = 2;
        else if (rand > 0.50) intensity = 1;

        cells.push(
          <div 
            key={`${c}-${r}`}
            className={`w-[11px] h-[11px] rounded-[2px] hover:scale-125 hover:z-10 transition-transform ${colors[intensity]}`} 
            title={`Contribution level ${intensity}`} 
          />
        );
      }
    }
    return cells;
  }, []);

  return (
    <section id="open-source" className="grow pt-[120px] pb-section-gap w-full max-w-container-max mx-auto px-margin-mobile md:px-gutter relative">
      {/* Ambient Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-accent-glow blur-[120px] rounded-full pointer-events-none opacity-50"></div>
      
      {/* Section Header */}
      <header className="mb-section-gap relative z-10 text-center md:text-left flex flex-col items-center md:items-start">
        <div className="inline-flex items-center gap-2 mb-stack-md bg-white/5 backdrop-blur-xl border border-white/10 px-4 py-2 rounded-full border border-border-subtle">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
          <span className="font-label-mono text-label-mono text-text-muted uppercase tracking-widest">OS_Telemetry_Active</span>
        </div>
        <h1 className="font-headline-xl-mobile md:font-headline-xl text-headline-xl-mobile md:text-headline-xl text-primary mb-stack-sm">
          Open Source <br className="hidden md:block"/><span className="text-text-muted">&amp; Community</span>
        </h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mt-stack-md">
          A transparent log of architectural contributions, public repositories, and community engineering leadership. Code is logic; community is the runtime.
        </p>
      </header>

      {/* GitHub Contribution Graph Section */}
      <div className="mb-section-gap relative z-10">
        <div className="flex items-center justify-between mb-stack-lg border-b border-border-subtle pb-stack-sm">
          <h2 className="font-headline-lg text-headline-lg text-primary">System Contributions</h2>
          <span className="font-label-mono text-label-mono text-text-muted">Last 365 Days</span>
        </div>
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-stack-lg rounded-xl overflow-x-auto custom-scrollbar relative">
          {/* Decorative Frame */}
          <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-transparent via-primary/20 to-transparent"></div>
          <div className="min-w-[800px]">
            <div className="flex gap-2 mb-4 font-label-mono text-[10px] text-text-muted">
              <div className="w-8"></div>
              <div className="flex-1 flex justify-between px-2">
                <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span><span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span><span>Dec</span>
              </div>
            </div>
            <div className="flex gap-2">
              <div className="flex flex-col gap-2 font-label-mono text-[10px] text-text-muted justify-around py-1">
                <span>Mon</span>
                <span>Wed</span>
                <span>Fri</span>
              </div>
              <div className="flex-1 grid grid-rows-7 grid-flow-col gap-1">
                {gridCells}
              </div>
            </div>
            <div className="flex items-center justify-end gap-2 mt-stack-md font-label-mono text-[10px] text-text-muted">
              <span>Less</span>
              <div className="w-3 h-3 rounded-[2px] bg-surface-container"></div>
              <div className="w-3 h-3 rounded-[2px] bg-primary/20"></div>
              <div className="w-3 h-3 rounded-[2px] bg-primary/40"></div>
              <div className="w-3 h-3 rounded-[2px] bg-primary/60"></div>
              <div className="w-3 h-3 rounded-[2px] bg-primary"></div>
              <span>More</span>
            </div>
          </div>
        </div>
      </div>

      {/* Technical Repositories */}
      <div className="mb-section-gap relative z-10">
        <div className="flex items-center gap-4 mb-stack-lg border-b border-border-subtle pb-stack-sm">
          <span className="material-symbols-outlined text-primary text-[24px]">source</span>
          <h2 className="font-headline-lg text-headline-lg text-primary">Core Repositories</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-stack-md md:gap-gutter">
          {/* ScholarSphere Card */}
          <article className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-stack-lg flex flex-col justify-between hover:shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:border-white/30 transition-all duration-300 group cursor-pointer h-full min-h-[300px] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full pointer-events-none transition-transform group-hover:scale-110"></div>
            <div>
              <div className="flex justify-between items-start mb-stack-md">
                <h3 className="font-headline-lg text-[24px] text-primary flex items-center gap-2">
                  <span className="material-symbols-outlined text-text-muted">folder_open</span>
                  ScholarSphere
                </h3>
                <a className="text-text-muted hover:text-primary transition-colors" href="#">
                  <span className="material-symbols-outlined">open_in_new</span>
                </a>
              </div>
              <p className="font-body-md text-body-md text-on-surface-variant mb-stack-lg">
                An advanced academic resource management system utilizing microservices architecture. Designed for high availability and decentralized content distribution.
              </p>
              <div className="flex flex-wrap gap-2 mb-stack-lg">
                <span className="font-label-mono text-label-mono text-text-muted bg-surface-container px-2 py-1 rounded">TypeScript</span>
                <span className="font-label-mono text-label-mono text-text-muted bg-surface-container px-2 py-1 rounded">Node.js</span>
                <span className="font-label-mono text-label-mono text-text-muted bg-surface-container px-2 py-1 rounded">Docker</span>
                <span className="font-label-mono text-label-mono text-text-muted bg-surface-container px-2 py-1 rounded">PostgreSQL</span>
              </div>
            </div>
            <div className="flex items-center gap-stack-md pt-stack-md border-t border-border-subtle">
              <div className="flex items-center gap-1 text-text-muted font-label-mono text-label-mono">
                <span className="material-symbols-outlined text-[16px]">star</span>
                <span>128</span>
              </div>
              <div className="flex items-center gap-1 text-text-muted font-label-mono text-label-mono">
                <span className="material-symbols-outlined text-[16px]">fork_right</span>
                <span>42</span>
              </div>
              <div className="ml-auto font-label-mono text-[10px] text-text-muted uppercase">
                Updated 2h ago
              </div>
            </div>
          </article>

          {/* Votex Card */}
          <article className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-stack-lg flex flex-col justify-between hover:shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:border-white/30 transition-all duration-300 group cursor-pointer h-full min-h-[300px] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full pointer-events-none transition-transform group-hover:scale-110"></div>
            <div>
              <div className="flex justify-between items-start mb-stack-md">
                <h3 className="font-headline-lg text-[24px] text-primary flex items-center gap-2">
                  <span className="material-symbols-outlined text-text-muted">how_to_vote</span>
                  Votex
                </h3>
                <a className="text-text-muted hover:text-primary transition-colors" href="#">
                  <span className="material-symbols-outlined">open_in_new</span>
                </a>
              </div>
              <p className="font-body-md text-body-md text-on-surface-variant mb-stack-lg">
                Cryptographically secure decentralized voting protocol. Implements zero-knowledge proofs for absolute voter anonymity while ensuring verifiable tallies.
              </p>
              <div className="flex flex-wrap gap-2 mb-stack-lg">
                <span className="font-label-mono text-label-mono text-text-muted bg-surface-container px-2 py-1 rounded">Rust</span>
                <span className="font-label-mono text-label-mono text-text-muted bg-surface-container px-2 py-1 rounded">Solidity</span>
                <span className="font-label-mono text-label-mono text-text-muted bg-surface-container px-2 py-1 rounded">Web3.js</span>
              </div>
            </div>
            <div className="flex items-center gap-stack-md pt-stack-md border-t border-border-subtle">
              <div className="flex items-center gap-1 text-text-muted font-label-mono text-label-mono">
                <span className="material-symbols-outlined text-[16px]">star</span>
                <span>89</span>
              </div>
              <div className="flex items-center gap-1 text-text-muted font-label-mono text-label-mono">
                <span className="material-symbols-outlined text-[16px]">fork_right</span>
                <span>15</span>
              </div>
              <div className="ml-auto font-label-mono text-[10px] text-text-muted uppercase">
                Updated 1d ago
              </div>
            </div>
          </article>
        </div>
      </div>

      {/* Community Leadership Log */}
      <div className="relative z-10">
        <div className="flex items-center gap-4 mb-stack-lg border-b border-border-subtle pb-stack-sm">
          <span className="material-symbols-outlined text-primary text-[24px]">groups</span>
          <h2 className="font-headline-lg text-headline-lg text-primary">Community Impact Runtime</h2>
        </div>
        <div className="relative pl-6 border-l border-border-subtle space-y-12 pb-stack-lg">
          {/* Event 1 */}
          <div className="relative group">
            <div className="absolute left-[-29px] top-1 w-3 h-3 bg-surface border-2 border-border-subtle rounded-full group-hover:border-primary group-hover:bg-primary/20 transition-colors"></div>
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-stack-md md:p-stack-lg rounded-xl ml-4 hover:shadow-[0_0_20px_rgba(255,255,255,0.1)] transition-all duration-300 relative overflow-hidden">
              <div className="absolute left-0 top-0 w-1 h-full bg-primary/20 group-hover:bg-primary transition-colors"></div>
              <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-stack-md">
                <div>
                  <h3 className="font-headline-lg text-[20px] text-primary">Technical Lead, Student Council</h3>
                  <p className="font-label-mono text-label-mono text-text-muted mt-1 uppercase">University Engineering Department</p>
                </div>
                <span className="font-label-mono text-label-mono bg-surface-container px-3 py-1 rounded-full text-text-muted whitespace-nowrap">2022 - Present</span>
              </div>
              <ul className="space-y-3 font-body-md text-body-md text-on-surface-variant">
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-[18px] text-primary mt-0.5">terminal</span>
                  <span>Architected and deployed the central university event management system, processing 5k+ registrations with zero downtime.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-[18px] text-primary mt-0.5">terminal</span>
                  <span>Mentored a technical team of 15+ students in modern web architecture, Git workflows, and CI/CD practices.</span>
                </li>
              </ul>
            </div>
          </div>
          {/* Event 2 */}
          <div className="relative group">
            <div className="absolute left-[-29px] top-1 w-3 h-3 bg-surface border-2 border-border-subtle rounded-full group-hover:border-primary group-hover:bg-primary/20 transition-colors"></div>
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-stack-md md:p-stack-lg rounded-xl ml-4 hover:shadow-[0_0_20px_rgba(255,255,255,0.1)] transition-all duration-300 relative overflow-hidden">
              <div className="absolute left-0 top-0 w-1 h-full bg-primary/20 group-hover:bg-primary transition-colors"></div>
              <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-stack-md">
                <div>
                  <h3 className="font-headline-lg text-[20px] text-primary">Open Source Contributor</h3>
                  <p className="font-label-mono text-label-mono text-text-muted mt-1 uppercase">Global Tech Initiatives</p>
                </div>
                <span className="font-label-mono text-label-mono bg-surface-container px-3 py-1 rounded-full text-text-muted whitespace-nowrap">2021 - Present</span>
              </div>
              <ul className="space-y-3 font-body-md text-body-md text-on-surface-variant">
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-[18px] text-primary mt-0.5">terminal</span>
                  <span>Merged critical bug fixes and documentation updates to widely used React and Node.js utility libraries.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-[18px] text-primary mt-0.5">terminal</span>
                  <span>Organized and facilitated local Hacktoberfest meetups, introducing 50+ students to open-source contributions.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OpenSource;
