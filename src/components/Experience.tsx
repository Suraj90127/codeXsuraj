import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Briefcase, Calendar, MapPin, CheckCircle2, ArrowRight } from 'lucide-react';
import { EXPERIENCE } from '../data';

interface ExperienceProps {
  isDarkMode: boolean;
}

export default function Experience({ isDarkMode }: ExperienceProps) {
  const [activeExpId, setActiveExpId] = useState<string>(EXPERIENCE[0].id);

  const activeExp = EXPERIENCE.find(e => e.id === activeExpId) || EXPERIENCE[0];

  return (
    <section
      id="experience"
      className={`py-20 border-t ${
        isDarkMode
          ? 'bg-[#050b1a] text-slate-300 border-slate-900'
          : 'bg-white text-slate-700 border-slate-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="font-mono text-xs font-extrabold uppercase tracking-[0.2em] text-emerald-500">
            Work History
          </span>
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${
            isDarkMode ? 'text-white' : 'text-slate-900'
          }`}>
            Professional Work Experience Timeline
          </h2>
          <p className={`text-sm max-w-xl mx-auto ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            Proven record of driving results, accelerating feature delivery, and ensuring design fidelity.
          </p>
          <div className="w-12 h-1 bg-emerald-500 mx-auto rounded-full mt-4" />
        </div>

        {/* Timeline Grid (Dual Layout: Timeline Selectors on Left, Full Responsibilities on Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Block (5 columns): Timeline node selectors */}
          <div className="lg:col-span-5 space-y-3">
            <h3 className={`text-xs font-mono font-semibold uppercase tracking-widest mb-6 ${
              isDarkMode ? 'text-slate-400' : 'text-slate-500'
            }`}>
              Select a Role to View Highlights
            </h3>

            <div className="relative pl-2 space-y-4">
              {/* Vertical bar on timelines */}
              <div className="absolute left-0 top-2 bottom-2 w-[1.5px] bg-slate-200 dark:bg-slate-850" />

              {EXPERIENCE.map((exp) => {
                const isActive = exp.id === activeExpId;
                return (
                  <button
                    key={exp.id}
                    id={`exp-item-${exp.id}`}
                    onClick={() => setActiveExpId(exp.id)}
                    className={`w-full text-left p-5 rounded-2xl border transition-all duration-300 cursor-pointer relative group flex gap-4 ${
                      isActive
                        ? isDarkMode
                          ? 'bg-slate-900 border-emerald-500/50 shadow-emerald-500/5'
                          : 'bg-emerald-50/20 border-emerald-200 text-slate-800 shadow-xs'
                        : isDarkMode
                        ? 'bg-transparent border-transparent hover:bg-slate-900/30 text-slate-400'
                        : 'bg-transparent border-transparent hover:bg-slate-50 text-slate-600'
                    }`}
                  >
                    {/* Active vertical bar piece */}
                    {isActive && (
                      <div className="absolute left-[-10px] top-4 bottom-4 w-1.5 bg-emerald-500 rounded-full" />
                    )}

                    <div className={`p-3 rounded-xl ${
                      isActive
                        ? 'bg-emerald-500 text-white'
                        : isDarkMode ? 'bg-slate-950 text-slate-400' : 'bg-slate-100 text-slate-600'
                    }`}>
                      <Briefcase size={18} />
                    </div>

                    <div className="flex-1 space-y-1">
                      <div className="text-[10px] sm:text-xs font-mono text-emerald-500 font-bold uppercase tracking-wide">
                        {exp.period}
                      </div>
                      
                      <h4 className={`text-sm sm:text-base font-bold leading-snug ${
                        isActive
                          ? isDarkMode ? 'text-white' : 'text-slate-900'
                          : isDarkMode ? 'text-slate-300 hover:text-white' : 'text-slate-700 hover:text-slate-900'
                      }`}>
                        {exp.role}
                      </h4>

                      <p className={`text-xs font-medium ${
                        isActive ? 'text-emerald-500' : 'text-slate-500'
                      }`}>
                        {exp.company}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Block (7 columns): Detailed view panels */}
          <div className="lg:col-span-7">
            <div className={`p-6 sm:p-8 rounded-2xl border ${
              isDarkMode
                ? 'bg-slate-950 border-slate-900 text-slate-300 shadow-xl'
                : 'bg-slate-50/50 border-slate-100 text-slate-700 shadow-2xs'
            }`}>
              <div className="space-y-6">
                {/* Heading details */}
                <div className="space-y-2 pb-4 border-b border-slate-200/50 dark:border-slate-800/50 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                  <div>
                    <h3 className={`text-xl font-bold tracking-tight ${
                      isDarkMode ? 'text-white' : 'text-slate-900'
                    }`}>
                      {activeExp.role}
                    </h3>
                    <p className="text-emerald-500 text-sm font-semibold">
                      {activeExp.company}
                    </p>
                  </div>

                  <div className="text-xs space-y-1 flex-shrink-0 text-left">
                    <div className="flex items-center gap-1.5 font-medium">
                      <Calendar size={13} className="text-slate-400" />
                      <span>{activeExp.period}</span>
                    </div>
                    <div className="flex items-center gap-1.5 font-medium">
                      <MapPin size={13} className="text-slate-400" />
                      <span>{activeExp.location}</span>
                    </div>
                  </div>
                </div>

                {/* Brief description statement */}
                <p className="text-xs italic leading-relaxed font-medium">
                  "{activeExp.description}"
                </p>

                {/* Bullet point details with custom icons */}
                <div className="space-y-3.5">
                  <h4 className={`text-xs font-mono font-bold uppercase tracking-wider ${
                    isDarkMode ? 'text-slate-400' : 'text-slate-500'
                  }`}>
                    Key Deliverables & Responsibilities:
                  </h4>
                  <ul className="space-y-3 text-xs leading-relaxed text-justify">
                    {activeExp.bullets.map((bullet, idx) => (
                      <li key={idx} className="flex gap-3">
                        <CheckCircle2 size={16} className="text-emerald-500 flex-shrink-0 mt-0.5" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
