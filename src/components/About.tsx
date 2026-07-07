import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Zap, Users, Globe, ShieldAlert, FolderHeart, Calendar, GraduationCap, MapPin, Award } from 'lucide-react';
import { PERSONAL_INFO, ACHIEVEMENTS } from '../data';

interface AboutProps {
  isDarkMode: boolean;
}

export default function About({ isDarkMode }: AboutProps) {
  const [selectedAchievement, setSelectedAchievement] = useState<string | null>("speed");

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Zap':
        return <Zap className="text-amber-500" size={24} />;
      case 'Users':
        return <Users className="text-blue-500" size={24} />;
      case 'Globe':
        return <Globe className="text-emerald-500" size={24} />;
      case 'ShieldAlert':
        return <ShieldAlert className="text-rose-500" size={24} />;
      default:
        return <FolderHeart className="text-indigo-500" size={24} />;
    }
  };

  return (
    <section
      id="about"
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
            About Me & Impact
          </span>
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${
            isDarkMode ? 'text-white' : 'text-slate-900'
          }`}>
            Professional Summary & Proven Metrics
          </h2>
          <div className="w-12 h-1 bg-emerald-500 mx-auto rounded-full" />
        </div>

        {/* Detailed stats grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Column 1: Summary Writing + Location Metadata Card */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
            <div className={`p-6 sm:p-8 rounded-2xl border flex-1 flex flex-col justify-between ${
              isDarkMode
                ? 'bg-slate-900/40 border-slate-900 shadow-xl'
                : 'bg-slate-50 border-slate-100 shadow-sm'
            }`}>
              <div className="space-y-4">
                <h3 className={`text-xl font-bold tracking-tight ${
                  isDarkMode ? 'text-white' : 'text-slate-900'
                }`}>
                  Full-Stack Engineering
                </h3>
                <p className="text-sm leading-relaxed text-justify">
                  {PERSONAL_INFO.summary}
                </p>
                <p className="text-sm leading-relaxed text-justify">
                  I believe in designing interfaces that are not only visual masterpieces but also extremely fast 
                  and highly optimized. I translate designs into pixel-perfect pages, collaborate with backend and design experts 
                  under agile sprints, and deploy robust web services.
                </p>
              </div>

              {/* Personal Details Row */}
              <div id="about-details-grid" className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 mt-6 border-t border-slate-200/50 dark:border-slate-800/50 text-xs">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <MapPin className="text-emerald-500 flex-shrink-0" size={14} />
                    <span className={isDarkMode ? 'text-slate-400' : 'text-slate-600'}>Location:</span>
                    <span className="font-semibold">{PERSONAL_INFO.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="text-emerald-500 flex-shrink-0" size={14} />
                    <span className={isDarkMode ? 'text-slate-400' : 'text-slate-600'}>Availability:</span>
                    <span className="font-semibold text-emerald-500">Live for Full-Time / Contract</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <GraduationCap className="text-emerald-500 flex-shrink-0" size={14} />
                    <span className={isDarkMode ? 'text-slate-400' : 'text-slate-600'}>Degree:</span>
                    <span className="font-semibold text-slate-800 dark:text-slate-200">B.Tech (2019-2023)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Award className="text-emerald-500 flex-shrink-0" size={14} />
                    <span className={isDarkMode ? 'text-slate-400' : 'text-slate-600'}>College:</span>
                    <span className="font-semibold truncate max-w-[150px] sm:max-w-none">ITM College Aligarh</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Column 2: Key Achievements interactive blocks */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div className="space-y-4">
              <h3 className={`text-xl font-bold tracking-tight mb-4 ${
                isDarkMode ? 'text-white' : 'text-slate-900'
              }`}>
                Core Proven Accomplishments
              </h3>

              {/* List of achievements */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {ACHIEVEMENTS.map((ach) => {
                  const isCurSelected = selectedAchievement === ach.id;
                  return (
                    <button
                      key={ach.id}
                      id={`ach-btn-${ach.id}`}
                      onClick={() => setSelectedAchievement(ach.id)}
                      className={`text-left p-4 rounded-xl border cursor-pointer transition-all duration-300 flex flex-col gap-2 relative overflow-hidden group ${
                        isCurSelected
                          ? isDarkMode
                            ? 'bg-slate-900 border-emerald-500/50 shadow-emerald-500/5 text-slate-200'
                            : 'bg-white border-emerald-500 shadow-md text-slate-800 shadow-slate-100'
                          : isDarkMode
                          ? 'bg-slate-900/20 border-slate-900 hover:bg-slate-900/60 text-slate-400 hover:text-slate-300'
                          : 'bg-slate-50 hover:bg-slate-100 border-slate-100 hover:border-slate-200 text-slate-600 hover:text-slate-800 shadow-sm'
                      }`}
                    >
                      {/* Glow inside selection */}
                      {isCurSelected && (
                        <div className="absolute -top-6 -right-6 w-12 h-12 bg-emerald-500/10 rounded-full filter blur-md" />
                      )}

                      <div className="flex items-center justify-between">
                        <div className={`p-2 rounded-lg ${
                          isDarkMode ? 'bg-slate-950' : 'bg-white shadow-sm'
                        }`}>
                          {getIcon(ach.iconName)}
                        </div>
                        <span className="text-lg font-black text-emerald-500 font-mono">
                          {ach.metric}
                        </span>
                      </div>

                      <div className="space-y-0.5">
                        <h4 className={`text-xs font-bold ${
                          isCurSelected
                            ? isDarkMode ? 'text-white' : 'text-slate-900'
                            : isDarkMode ? 'text-slate-300' : 'text-slate-700'
                        }`}>
                          {ach.title}
                        </h4>
                        <p className="text-[10px] leading-relaxed line-clamp-2">
                          {ach.description}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Detailed panel revealing technical explanation */}
              {selectedAchievement && (
                <div
                  id="achievement-detail-panel"
                  className={`mt-4 p-5 rounded-xl border animate-pulse-slow ${
                    isDarkMode
                      ? 'bg-slate-950/80 border-slate-900 text-slate-300'
                      : 'bg-emerald-50/30 border-emerald-100 text-slate-700 shadow-inner'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 mt-0.5">
                      {getIcon(ACHIEVEMENTS.find(a => a.id === selectedAchievement)?.iconName || '')}
                    </div>
                    <div className="space-y-1">
                      <h4 className={`text-sm font-bold flex items-center gap-2 ${
                        isDarkMode ? 'text-white' : 'text-slate-900'
                      }`}>
                        <span>Detail Info:</span>
                        <span className="text-emerald-500">
                          {ACHIEVEMENTS.find(a => a.id === selectedAchievement)?.title}
                        </span>
                      </h4>
                      <p className="text-xs leading-relaxed text-slate-400 dark:text-slate-400">
                        {selectedAchievement === 'speed' && "Leveraging optimized coding, component lazy-loading, code-splitting with React.lazy, precise dependency pruning, and custom caching configurations in Next.js to drop initial load times cleanly and boost speed scores."}
                        {selectedAchievement === 'leadership' && "Supervised the developer sprints and tasks of 5 teammates. Established strict Git branching workflows and led the daily sprint-planning boards to successfully deploy ahead of deadlines."}
                        {selectedAchievement === 'deployments' && "Successfully completed cross-browser compatible interface elements, optimized image files, structured layout schemas, and published onto dynamic servers under strict domain mappings."}
                        {selectedAchievement === 'bugs' && "Enforced proper state distribution using Redux slices, built self-contained reusable UI components, and utilized robust debugger workflows to secure seamless code releases."}
                        {selectedAchievement === 'projects-count' && "Completed a large catalog of client sites, static portals, multi-functional user web interfaces, and prototype apps. My total record exceeds 40+ responsive builds from design to deployment."}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
