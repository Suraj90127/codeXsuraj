import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ExternalLink, Sparkles, Code2, ArrowUpRight, FolderGit2, Check, Layout, Database, ShieldCheck } from 'lucide-react';
import { PROJECTS } from '../data';

interface ProjectsProps {
  isDarkMode: boolean;
}

export default function Projects({ isDarkMode }: ProjectsProps) {
  const [activeProject, setActiveProject] = useState<string | null>(null);

  const getProjIcon = (id: string) => {
    switch (id) {
      case 'proj-1':
        return <Layout className="text-emerald-500" size={24} />;
      case 'proj-2':
        return <Database className="text-teal-500" size={24} />;
      default:
        return <ShieldCheck className="text-indigo-500" size={24} />;
    }
  };

  return (
    <section
      id="projects"
      className={`py-20 border-t ${
        isDarkMode
          ? 'bg-[#030611] text-slate-300 border-slate-900'
          : 'bg-slate-50 text-slate-700 border-slate-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="font-mono text-xs font-extrabold uppercase tracking-[0.2em] text-emerald-500">
            Case Studies
          </span>
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${
            isDarkMode ? 'text-white' : 'text-slate-900'
          }`}>
            Completed Capital Projects & Deployed Systems
          </h2>
          <div className="w-12 h-1 bg-emerald-500 mx-auto rounded-full mt-3" />
        </div>

        {/* Milestone Callout Box (40+ Projects) */}
        <div
          id="milestone-projects-box"
          className={`mb-12 p-6 sm:p-8 rounded-2xl border relative overflow-hidden transition-all duration-350 ${
            isDarkMode
              ? 'bg-slate-950/80 border-slate-900 shadow-xl'
              : 'bg-white border-slate-100 shadow-xs'
          }`}
        >
          {/* Decorative blur bub */}
          <div className="absolute top-0 right-0 w-36 h-36 bg-emerald-500/10 filter blur-[40px] rounded-full" />
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10 text-left">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Sparkles className="text-emerald-500" size={18} />
                <span className="text-xs font-mono font-bold uppercase tracking-widest text-emerald-500">
                  Total Milestone Achievements
                </span>
              </div>
              <h3 className={`text-xl sm:text-2xl font-bold tracking-tight ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                Completed 40+ Technical Web Projects!
              </h3>
              <p className={`text-xs max-w-2xl leading-relaxed ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                Beyond the core featured case studies, Suraj Gautam has managed, engineered, and successfully shipped more than 40 web assets. 
                These include responsive portfolios, dynamic e-stores, investor databases, and state-of-the-art landing pages.
              </p>
            </div>
            
            <div className={`p-4 rounded-2xl flex-shrink-0 text-center border ${
              isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-emerald-50/50 border-emerald-100 shadow-inner'
            }`}>
              <div className="text-2xl sm:text-3xl font-black text-emerald-500 font-mono">40+</div>
              <div className={`text-[10px] font-bold uppercase tracking-wider ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                Completed Buildout
              </div>
            </div>
          </div>
        </div>

        {/* Main interactive cards grid */}
        <div id="projects-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {PROJECTS.map((proj) => {
            const isToggled = activeProject === proj.id;
            return (
              <div
                key={proj.id}
                id={`project-card-${proj.id}`}
                className={`p-6 rounded-2xl border transition-all duration-300 flex flex-col justify-between relative group ${
                  isDarkMode
                    ? 'bg-slate-950 border-slate-900 hover:border-slate-800 hover:bg-slate-900/40'
                    : 'bg-white border-slate-100 shadow-xs hover:shadow-md'
                }`}
              >
                <div className="space-y-4">
                  {/* Decorative Icon + Code indicator */}
                  <div className="flex items-center justify-between">
                    <div className={`p-3 rounded-xl ${isDarkMode ? 'bg-slate-900' : 'bg-slate-50 border border-slate-100'}`}>
                      {getProjIcon(proj.id)}
                    </div>

                    <a
                      id={`project-link-${proj.id}`}
                      href={proj.demoUrl}
                      onClick={(e) => {
                        e.preventDefault();
                        alert('This project is part of Suraj Gautam\'s local private deployment artifacts. For full production code/live demos, you can contact Suraj Gautam via his email surajgautam@example.com.');
                      }}
                      className={`p-2 rounded-lg border transition-colors cursor-pointer flex items-center justify-center ${
                        isDarkMode
                          ? 'border-slate-900 hover:bg-slate-900 hover:text-white text-slate-400'
                          : 'border-slate-100 hover:bg-slate-50 hover:text-slate-900 text-slate-600'
                      }`}
                      aria-label={`View live demo for ${proj.title}`}
                    >
                      <ExternalLink size={14} />
                    </a>
                  </div>

                  <div className="space-y-2 text-left">
                    <h3 className={`text-base sm:text-lg font-bold tracking-tight ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      {proj.title}
                    </h3>

                    <p className={`text-xs leading-relaxed ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                      {proj.description}
                    </p>
                  </div>
                </div>

                <div className="space-y-4 pt-4 mt-6 border-t border-slate-200/50 dark:border-slate-800/50">
                  {/* Expand-Collapse Details Block */}
                  <div>
                    <button
                      id={`btn-toggle-bullets-${proj.id}`}
                      onClick={() => setActiveProject(isToggled ? null : proj.id)}
                      className="text-[11px] font-mono font-bold uppercase tracking-wider text-emerald-500 hover:underline cursor-pointer focus:outline-none flex items-center gap-1"
                    >
                      <span>{isToggled ? '[-]' : '[+]'}</span>
                      <span>{isToggled ? 'Hide Deliverables' : 'Show Deliverables'}</span>
                    </button>

                    {isToggled && (
                      <ul className="list-inside list-none space-y-1.5 pt-3 text-[11px] leading-relaxed text-slate-400 dark:text-slate-400 text-left transition-all duration-300">
                        {proj.bullets.map((b, idx) => (
                          <li key={idx} className="flex gap-2">
                            <Check className="text-emerald-500 flex-shrink-0 mt-0.5" size={12} />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {/* Skills tags pills */}
                  <div className="flex flex-wrap gap-1">
                    {proj.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`text-[9px] font-mono px-2 py-0.5 rounded border leading-none ${
                          isDarkMode
                            ? 'bg-slate-900/60 border-slate-900 text-slate-400'
                            : 'bg-slate-50 border-slate-100 text-slate-600'
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
