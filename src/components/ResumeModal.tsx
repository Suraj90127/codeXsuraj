import React, { useState, useRef } from 'react';
import { X, Printer, Copy, Check, Mail, Phone, MapPin, Globe, Briefcase, GraduationCap, Award, BrainCircuit } from 'lucide-react';
import { PERSONAL_INFO, EXPERIENCE, SKILL_GROUPS, ACHIEVEMENTS, PROJECTS } from '../data';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  isDarkMode: boolean;
}

export default function ResumeModal({ isOpen, onClose, isDarkMode }: ResumeModalProps) {
  const [copied, setCopied] = useState(false);
  const printAreaRef = useRef<HTMLDivElement>(null);

  if (!isOpen) return null;

  const handleCopyText = () => {
    const markdownResume = `
# ${PERSONAL_INFO.name.toUpperCase()}
${PERSONAL_INFO.role}

Contact Info:
- Email: ${PERSONAL_INFO.email}
- Phone: ${PERSONAL_INFO.phone}
- Location: ${PERSONAL_INFO.location}
- Portfolio: ${PERSONAL_INFO.portfolioUrl}

## SUMMARY
${PERSONAL_INFO.summary}

## WORK EXPERIENCE
${EXPERIENCE.map(exp => `
### ${exp.role} - ${exp.company}
${exp.period} | ${exp.location}
${exp.description}
${exp.bullets.map(b => `- ${b}`).join('\n')}
`).join('\n')}

## KEY ACHIEVEMENTS
${ACHIEVEMENTS.map(ach => `- ${ach.title}: ${ach.metric} - ${ach.description}`).join('\n')}

## SKILLS
${SKILL_GROUPS.map(g => `${g.category}: ${g.skills.map(s => s.name).join(', ')}`).join('\n')}

## EDUCATION
- B.Tech (2019-2023) | ITM College Aligarh (AKTU)
- Senior Secondary School (2017-2019) | BRS Inter College Babrala
    `;

    navigator.clipboard.writeText(markdownResume.trim());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    const printContent = printAreaRef.current?.innerHTML;
    const originalContent = document.body.innerHTML;

    // We can launch native window print
    window.print();
  };

  return (
    <div
      id="resume-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm overflow-y-auto"
    >
      {/* Print styles */}
      <style>{`
        @media print {
          body * {
            visibility: hidden;
          }
          #print-area, #print-area * {
            visibility: visible;
          }
          #print-area {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            background: white !important;
            color: black !important;
          }
          .no-print {
            display: none !important;
          }
        }
      `}</style>

      <div
        id="resume-modal-container"
        className={`relative w-full max-w-4xl rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col ${
          isDarkMode ? 'bg-slate-900 border border-slate-800' : 'bg-white border border-slate-200'
        }`}
      >
        {/* Modal Toolbar */}
        <div
          id="resume-modal-toolbar"
          className={`px-6 py-4 flex items-center justify-between border-b no-print ${
            isDarkMode ? 'border-slate-800 bg-slate-950/50' : 'border-slate-100 bg-slate-50'
          }`}
        >
          <div className="flex items-center gap-2">
            <span className={`text-sm font-semibold tracking-wide uppercase ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
              Interactive Resume View
            </span>
          </div>

          <div className="flex items-center gap-3">
            {/* Copy Button */}
            <button
              id="btn-copy-resume"
              onClick={handleCopyText}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
                copied
                  ? 'bg-emerald-500/20 text-emerald-400'
                  : isDarkMode
                  ? 'bg-slate-800 hover:bg-slate-700 text-slate-300'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
              <span>{copied ? 'Copied MD Format!' : 'Copy Markdown'}</span>
            </button>

            {/* Print Button */}
            <button
              id="btn-print-resume"
              onClick={handlePrint}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
                isDarkMode
                  ? 'bg-slate-800 hover:bg-slate-700 text-slate-300'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
            >
              <Printer size={14} />
              <span>Print Resume</span>
            </button>

            {/* Close Button */}
            <button
              id="btn-close-resume"
              onClick={onClose}
              className={`p-1.5 rounded-lg cursor-pointer transition-colors ${
                isDarkMode ? 'hover:bg-slate-800 text-slate-400 hover:text-white' : 'hover:bg-slate-100 text-slate-500 hover:text-slate-900'
              }`}
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Resume Sheet */}
        <div id="resume-sheet-container" className="flex-1 overflow-y-auto p-6 md:p-8 custom-scrollbar">
          <div
            id="print-area"
            ref={printAreaRef}
            className={`p-6 sm:p-10 rounded-xl mx-auto shadow-sm tracking-wide ${
              isDarkMode ? 'bg-slate-950 text-slate-300' : 'bg-white text-slate-800'
            }`}
            style={{ maxWidth: '850px' }}
          >
            {/* Resume Header Column */}
            <div className="border-b-2 border-emerald-500 pb-6 mb-6">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
                <div>
                  <h1 className={`text-3xl md:text-4xl font-extrabold tracking-tight ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    {PERSONAL_INFO.name.toUpperCase()}
                  </h1>
                  <p className="text-emerald-500 text-lg font-bold mt-1 tracking-wider uppercase">
                    {PERSONAL_INFO.role}
                  </p>
                </div>
                {/* Contact grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2 text-xs">
                  <div className="flex items-center gap-2">
                    <Mail id="resume-icon-mail" size={14} className="text-emerald-500 flex-shrink-0" />
                    <span>{PERSONAL_INFO.email}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone id="resume-icon-phone" size={14} className="text-emerald-500 flex-shrink-0" />
                    <span>{PERSONAL_INFO.phone}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin id="resume-icon-pin" size={14} className="text-emerald-500 flex-shrink-0" />
                    <span>{PERSONAL_INFO.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Globe id="resume-icon-globe" size={14} className="text-emerald-500 flex-shrink-0" />
                    <span>{PERSONAL_INFO.portfolioUrl}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Two-Column Grid matching Resume Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Left Column (8 cols): Experience & Education */}
              <div className="lg:col-span-7 space-y-6">
                {/* Summary */}
                <div>
                  <h2 className={`text-sm font-bold tracking-widest uppercase border-b border-slate-200 dark:border-slate-800 pb-1.5 mb-3 flex items-center gap-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    <Award size={16} className="text-emerald-500" />
                    <span>Summary</span>
                  </h2>
                  <p className="text-xs leading-relaxed text-justify">
                    {PERSONAL_INFO.summary}
                  </p>
                </div>

                {/* Experience */}
                <div>
                  <h2 className={`text-sm font-bold tracking-widest uppercase border-b border-slate-200 dark:border-slate-800 pb-1.5 mb-4 flex items-center gap-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    <Briefcase size={16} className="text-emerald-500" />
                    <span>Experience</span>
                  </h2>

                  <div className="space-y-5">
                    {EXPERIENCE.map((exp) => (
                      <div key={exp.id} className="relative pl-4 border-l-2 border-emerald-500/20">
                        {/* Dot */}
                        <div className="absolute top-1.5 -left-1.5 w-3.5 h-3.5 rounded-full bg-slate-950 border-2 border-emerald-500" />
                        
                        <h3 className={`text-xs font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                          {exp.role}
                        </h3>
                        <p className="text-[11px] text-emerald-500 font-semibold">
                          {exp.company}
                        </p>
                        <div className={`flex justify-between text-[10px] mt-0.5 mb-1.5 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                          <span>📅 {exp.period}</span>
                          <span>📍 {exp.location}</span>
                        </div>
                        <ul className="list-disc pl-4 space-y-1 text-[11px] text-slate-400 leading-relaxed">
                          {exp.bullets.map((bullet, idx) => (
                            <li key={idx}>
                              {bullet}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Education */}
                <div>
                  <h2 className={`text-sm font-bold tracking-widest uppercase border-b border-slate-200 dark:border-slate-800 pb-1.5 mb-3 flex items-center gap-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    <GraduationCap size={16} className="text-emerald-500" />
                    <span>Education</span>
                  </h2>

                  <div className="space-y-3">
                    <div>
                      <h3 className={`text-xs font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                        Bachelor of Technology
                      </h3>
                      <p className="text-[11px] text-emerald-500 font-semibold">
                        ITM College Aligarh (AKTU)
                      </p>
                      <div className={`flex justify-between text-[10px] ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                        <span>📅 08/2019 - 05/2023</span>
                        <span>📍 Uttar Pradesh, India</span>
                      </div>
                    </div>

                    <div>
                      <h3 className={`text-xs font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                        Senior Secondary School
                      </h3>
                      <p className="text-[11px] text-emerald-500 font-semibold">
                        BRS Inter College Babrala
                      </p>
                      <div className={`flex justify-between text-[10px] ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                        <span>📅 08/2017 - 05/2019</span>
                        <span>📍 Uttar Pradesh, India</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column (4 cols): Key Achievements, Skills */}
              <div className="lg:col-span-5 space-y-6">
                {/* Key Achievements */}
                <div>
                  <h2 className={`text-sm font-bold tracking-widest uppercase border-b border-slate-200 dark:border-slate-800 pb-1.5 mb-3 flex items-center gap-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    <Award size={16} className="text-emerald-500" />
                    <span>Achievements</span>
                  </h2>

                  <ul className="space-y-3.5">
                    {ACHIEVEMENTS.map((ach) => (
                      <li key={ach.id} className="text-xs">
                        <div className="flex items-center gap-1.5">
                          <span className="font-bold text-emerald-500 tracking-wider">
                            [{ach.metric}]
                          </span>
                          <span className={`font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                            {ach.title}
                          </span>
                        </div>
                        <p className={`text-[10px] mt-0.5 leading-relaxed ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                          {ach.description}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Skills */}
                <div>
                  <h2 className={`text-sm font-bold tracking-widest uppercase border-b border-slate-200 dark:border-slate-800 pb-1.5 mb-3 flex items-center gap-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    <BrainCircuit size={16} className="text-emerald-500" />
                    <span>Skills</span>
                  </h2>

                  <div className="space-y-3">
                    {SKILL_GROUPS.map((group, idx) => (
                      <div key={idx}>
                        <h4 className={`text-[10px] font-bold uppercase tracking-wider mb-1 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                          {group.category}
                        </h4>
                        <div className="flex flex-wrap gap-1">
                          {group.skills.map((s, sIdx) => (
                            <span
                              key={sIdx}
                              className={`text-[10px] px-2 py-0.5 rounded border ${
                                isDarkMode
                                  ? 'bg-slate-900 border-slate-800 text-slate-300'
                                  : 'bg-slate-50 border-slate-100 text-slate-700'
                              }`}
                            >
                              {s.name}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Projects overview snippet */}
                <div>
                  <h2 className={`text-sm font-bold tracking-widest uppercase border-b border-slate-200 dark:border-slate-800 pb-1.5 mb-3 flex items-center gap-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    <Globe size={16} className="text-emerald-500" />
                    <span>Key Projects</span>
                  </h2>

                  <div className="space-y-3.5">
                    {PROJECTS.map((proj) => (
                      <div key={proj.id} className="text-xs">
                        <h4 className={`font-bold ${isDarkMode ? 'text-slate-200' : 'text-slate-800'}`}>
                          {proj.title}
                        </h4>
                        <p className={`text-[10px] leading-relaxed mt-0.5 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                          {proj.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Small Footer in Print */}
            <div className={`mt-8 pt-4 border-t text-center text-[9px] ${isDarkMode ? 'border-slate-900 text-slate-500' : 'border-slate-100 text-slate-400'}`}>
              Generated directly from Suraj Gautam's live responsive developer portfolio (portfolio.bonehormart.com)
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
