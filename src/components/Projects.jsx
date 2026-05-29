import React from 'react';

const Projects = () => {
  return (
    <section id="projects" className="grow pt-[120px] pb-section-gap px-gutter max-w-container-max mx-auto w-full flex flex-col gap-section-gap">
      {/* Header */}
      <header className="flex flex-col gap-stack-lg max-w-3xl">
        <h1 className="font-headline-xl-mobile md:font-headline-xl text-primary">SYSTEM MANIFEST</h1>
        <p className="font-body-lg text-text-muted">Architectural case studies detailing high-performance systems, AI integrations, and scalable data processing pipelines.</p>
      </header>

      {/* System Nodes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Node 1: ScholarSphere */}
        <article className="col-span-1 md:col-span-12 bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-8 flex flex-col md:flex-row gap-8 hover:shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:border-white/30 transition-all duration-300">
          <div className="flex-1 flex flex-col gap-stack-md">
            <div className="flex items-center gap-2 text-primary">
              <span className="material-symbols-outlined text-[20px]" data-icon="memory">memory</span>
              <span className="font-label-mono text-label-mono">NODE 01 // SCHOLARSPHERE</span>
            </div>
            <h2 className="font-headline-lg text-primary">AI Research Analysis Engine</h2>
            <p className="font-body-md text-text-muted">An advanced literature review system leveraging NLP and machine learning to process and summarize academic papers, significantly accelerating research workflows.</p>
            <div className="flex flex-wrap gap-2 mt-4">
              <span className="bg-white/5 border border-white/10 px-3 py-1 rounded font-label-mono text-label-mono text-primary-fixed">Python</span>
              <span className="bg-white/5 border border-white/10 px-3 py-1 rounded font-label-mono text-label-mono text-primary-fixed">TensorFlow</span>
              <span className="bg-white/5 border border-white/10 px-3 py-1 rounded font-label-mono text-label-mono text-primary-fixed">React</span>
              <span className="bg-white/5 border border-white/10 px-3 py-1 rounded font-label-mono text-label-mono text-primary-fixed">PostgreSQL</span>
            </div>
          </div>
          <div className="flex-1 border-l border-white/10 pl-8 flex flex-col justify-center gap-6">
            <div className="flex items-baseline gap-4">
              <span className="font-headline-xl text-primary">60%</span>
              <span className="font-label-mono text-label-mono text-text-muted">LIT REVIEW REDUCTION</span>
            </div>
            <div className="flex items-baseline gap-4">
              <span className="font-headline-xl text-primary">2x</span>
              <span className="font-label-mono text-label-mono text-text-muted">PERFORMANCE GAIN</span>
            </div>
          </div>
        </article>

        {/* Node 2: Fantasy 11 */}
        <article className="col-span-1 md:col-span-6 bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-8 flex flex-col gap-stack-md hover:shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:border-white/30 transition-all duration-300">
          <div className="flex items-center gap-2 text-primary">
            <span className="material-symbols-outlined text-[20px]" data-icon="data_exploration">data_exploration</span>
            <span className="font-label-mono text-label-mono">NODE 02 // FANTASY 11</span>
          </div>
          <h2 className="font-headline-lg text-primary">Predictive Modeling</h2>
          <p className="font-body-md text-text-muted">A machine learning predictor utilizing XGBoost to analyze historical sports data and forecast optimal player combinations with high confidence.</p>
          <div className="mt-auto pt-8 border-t border-white/10 flex justify-between items-end">
            <div className="flex flex-wrap gap-2 max-w-[60%]">
              <span className="bg-white/5 border border-white/10 px-3 py-1 rounded font-label-mono text-label-mono text-primary-fixed">XGBoost</span>
              <span className="bg-white/5 border border-white/10 px-3 py-1 rounded font-label-mono text-label-mono text-primary-fixed">Pandas</span>
            </div>
            <div className="text-right">
              <div className="font-headline-lg text-primary">85%</div>
              <div className="font-label-mono text-label-mono text-text-muted">ACCURACY</div>
            </div>
          </div>
        </article>

        {/* Node 3: Votex */}
        <article className="col-span-1 md:col-span-6 bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-8 flex flex-col gap-stack-md hover:shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:border-white/30 transition-all duration-300">
          <div className="flex items-center gap-2 text-primary">
            <span className="material-symbols-outlined text-[20px]" data-icon="how_to_vote">how_to_vote</span>
            <span className="font-label-mono text-label-mono">NODE 03 // VOTEX</span>
          </div>
          <h2 className="font-headline-lg text-primary">Scalable Voting Platform</h2>
          <p className="font-body-md text-text-muted">A robust MERN stack application designed for secure, high-throughput electoral processes, optimized for rapid vote tallying and real-time updates.</p>
          <div className="mt-auto pt-8 border-t border-white/10 flex justify-between items-end">
            <div className="flex flex-wrap gap-2 max-w-[50%]">
              <span className="bg-white/5 border border-white/10 px-3 py-1 rounded font-label-mono text-label-mono text-primary-fixed">MongoDB</span>
              <span className="bg-white/5 border border-white/10 px-3 py-1 rounded font-label-mono text-label-mono text-primary-fixed">Express</span>
              <span className="bg-white/5 border border-white/10 px-3 py-1 rounded font-label-mono text-label-mono text-primary-fixed">React</span>
              <span className="bg-white/5 border border-white/10 px-3 py-1 rounded font-label-mono text-label-mono text-primary-fixed">Node.js</span>
            </div>
            <div className="text-right flex flex-col gap-2">
              <div>
                <span className="font-headline-lg text-primary">1K+</span>
                <span className="font-label-mono text-label-mono text-text-muted block">ACTIVE USERS</span>
              </div>
              <div>
                <span className="font-headline-lg text-primary">40%</span>
                <span className="font-label-mono text-label-mono text-text-muted block">FASTER PROCESSING</span>
              </div>
            </div>
          </div>
        </article>
      </div>

      {/* Reference Data */}
      <section className="mt-8">
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-8 inline-block">
          <h3 className="font-label-mono text-label-mono text-text-muted mb-4 uppercase">Reference Material</h3>
          <a href="/Yash_Upadhyay_Resume.pdf" target="_blank" rel="noopener noreferrer" download className="block relative group">
            <img alt="System documentation reference" className="max-w-[300px] h-auto border border-white/10 rounded opacity-80 group-hover:opacity-100 transition-opacity" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAfj7sW_PQrxRNoSAK2FD73jJeP1NfsSx6qbdzvBNc0kSeQeVkfLzr6wk7ut4HsLT74dh6ibSdC7rP_BjeHl6mbC3gRnuCQiKnsiKDrj4P_UcURB4wyp7EfoWSVp0EWTygPKtDFU1Ob4FoTB9nhFDP2ggzip6TN9h4ldDvRYtP0EAfjD311OM7w6dy_atBBRw9JXgRgW-iBswvRYDJzHksCBGFDGnNr9EVCZgCQBhv6lMj7lTUKxxsg8v6sKgxLXauLSlOhq7r3JoIs"/>
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-background/50 backdrop-blur-sm rounded">
              <div className="flex items-center gap-2 bg-primary/20 text-primary px-4 py-2 rounded border border-primary/30">
                <span className="material-symbols-outlined text-[20px]">download</span>
                <span className="font-label-mono text-label-mono">DOWNLOAD PDF</span>
              </div>
            </div>
          </a>
        </div>
      </section>
    </section>
  );
};

export default Projects;
