import React from 'react';
import { motion } from 'motion/react';
import { Briefcase, ArrowUpRight, CheckCircle, Terminal, HelpCircle, FileText } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

interface HeroProps {
  isDarkMode: boolean;
  onOpenResume: () => void;
}

export default function Hero({ isDarkMode, onOpenResume }: HeroProps) {
  const handleScrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.getElementById('contact');
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section
      id="hero"
      className={`relative min-h-[92vh] flex items-center pt-24 pb-16 overflow-hidden ${
        isDarkMode
          ? 'bg-[#030712] text-white'
          : 'bg-slate-50/60 text-slate-900'
      }`}
    >
      {/* Decorative background grid and ambient lighting bubbles */}
      <div className="absolute inset-0 z-0">
        <div className={`absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:40px_40px] opacity-70`} />
        
        {/* Lights */}
        <div className={`absolute top-20 left-[15%] w-72 h-72 rounded-full filter blur-[120px] opacity-20 animate-pulse-slow ${
          isDarkMode ? 'bg-emerald-500' : 'bg-emerald-300'
        }`} />
        <div className={`absolute bottom-12 right-[15%] w-80 h-80 rounded-full filter blur-[120px] opacity-15 animate-pulse-slow delay-1000 ${
          isDarkMode ? 'bg-indigo-500' : 'bg-blue-300'
        }`} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Main info column */}
          <div className="lg:col-span-6 space-y-6 text-left">
            {/* Badges Container */}
            <div className="flex flex-wrap gap-2.5 items-center">
              {/* Job Seeker Badge */}
              <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-sm border ${
                isDarkMode 
                  ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' 
                  : 'bg-emerald-50 border-emerald-100 text-emerald-700'
              }`}>
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>Open For Work</span>
              </div>

              {/* Freelancer Available Badge */}
              <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-sm border ${
                isDarkMode 
                  ? 'bg-indigo-500/10 border-indigo-500/20 text-indigo-400' 
                  : 'bg-blue-50 border-blue-100 text-blue-700'
              }`}>
                <Briefcase size={12} />
                <span>Available for Freelance</span>
              </div>
            </div>

            {/* Hook heading statement */}
            <div className="space-y-2">
              <h2 className={`font-mono text-xs sm:text-sm font-semibold uppercase tracking-[0.25em] ${
                isDarkMode ? 'text-emerald-400' : 'text-emerald-600'
              }`}>
                &lt; Hello, World! I am /&gt;
              </h2>
              <h1 className={`text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight ${
                isDarkMode ? 'text-white' : 'text-slate-900'
              }`}>
                {PERSONAL_INFO.name}
              </h1>
              <p className={`text-xl sm:text-2xl font-bold tracking-tight ${
                isDarkMode ? 'text-slate-200' : 'text-slate-700'
              }`}>
              Specialized{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-500 dark:from-emerald-300 dark:to-teal-400">
              Full Stack Web & Mobile App Developer (MERN | React Native | Next.js)
            </span>
              </p>
            </div>

            {/* Quick Summary Statement with emphasis */}
          <p
            className={`text-sm sm:text-base leading-relaxed max-w-2xl text-justify ${
              isDarkMode ? 'text-slate-400' : 'text-slate-600'
            }`}
          >
            Hi there! I build scalable, high-performance web and mobile applications with a strong focus on clean architecture, secure backend systems, and exceptional user experiences. I specialize in developing end-to-end solutions using{' '}
            <strong className="text-emerald-500">MERN Stack</strong>,{' '}
            <strong className="text-emerald-500">Next.js</strong>,{' '}
            <strong className="text-emerald-500">React Native</strong>, and modern AI-powered development tools to deliver fast, reliable, and production-ready products.
          </p>

            {/* Metrics pills quick display */}
            <div className="grid grid-cols-3 gap-3 pt-2 max-w-xl">
              <div className={`p-3.5 rounded-xl border ${isDarkMode ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-100 shadow-sm'}`}>
                <div className="text-xl sm:text-2xl font-black text-emerald-500">40+</div>
                <div className={`text-[10px] sm:text-xs font-semibold uppercase tracking-wider ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                  Completed Projects
                </div>
              </div>
              <div className={`p-3.5 rounded-xl border ${isDarkMode ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-100 shadow-sm'}`}>
                <div className="text-xl sm:text-2xl font-black text-teal-500">10+</div>
                <div className={`text-[10px] sm:text-xs font-semibold uppercase tracking-wider ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                  Responsive Deployed
                </div>
              </div>
              <div className={`p-3.5 rounded-xl border ${isDarkMode ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-100 shadow-sm'}`}>
                <div className="text-xl sm:text-2xl font-black text-indigo-500">40%</div>
                <div className={`text-[10px] sm:text-xs font-semibold uppercase tracking-wider ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                  System Speedup
                </div>
              </div>
            </div>

            {/* CTA panel buttons with beautiful responsive state animations */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
              <a
                id="cta-hire-me"
                href="#contact"
                onClick={handleScrollToContact}
                className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-sm uppercase tracking-wider text-slate-950 bg-emerald-400 hover:bg-emerald-300 active:scale-95 shadow-lg shadow-emerald-500/10 cursor-pointer transition-all duration-200"
              >
                <span>Hire Me</span>
                <ArrowUpRight size={16} />
              </a>

              <button
                id="cta-view-resume"
                onClick={onOpenResume}
                className={`flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-sm uppercase tracking-wider border cursor-pointer active:scale-95 transition-all duration-200 ${
                  isDarkMode
                    ? 'border-slate-800 bg-slate-900/40 hover:bg-slate-800 text-slate-100'
                    : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-800 shadow-sm'
                }`}
              >
                <FileText size={16} className="text-emerald-500" />
                <span>Interactive Resume</span>
              </button>
            </div>
          </div>

          {/* Graphical/Illustrative portfolio avatar container on the right column */}
          <div className="lg:col-span-6 flex justify-center items-center">
            <motion.div
              id="hero-illustration"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative w-full max-w-[340px] sm:max-w-[400px] aspect-square rounded-3xl"
            >
              {/* Outer glowing orbital rings */}
              <div className={`absolute inset-0 rounded-3xl border border-dashed animate-spin-slow ${
                isDarkMode ? 'border-slate-800' : 'border-slate-200'
              }`} />
              <div className={`absolute -inset-4 rounded-[40px] border border-dashed animate-spin-slow duration-[20s] ${
                isDarkMode ? 'border-emerald-500/10' : 'border-emerald-200/50'
              }`} />

              {/* Developer Screen Console Mockup */}
              <div className={`absolute inset-4 rounded-2xl overflow-hidden shadow-2xl flex flex-col border ${
                isDarkMode
                  ? 'bg-slate-950/80 border-slate-800'
                  : 'bg-white/90 border-slate-100 shadow-slate-100'
              }`}>
                {/* Console header */}
                <div className={`px-4 py-3 border-b flex items-center justify-between ${
                  isDarkMode ? 'bg-slate-900/50 border-slate-800' : 'bg-slate-50 border-slate-100'
                }`}>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                  </div>
                  <div className={`text-[10px] font-mono tracking-wider font-semibold ${
                    isDarkMode ? 'text-slate-500' : 'text-slate-400'
                  }`}>
                    suraj-gautam.js
                  </div>
                </div>

                {/* Simulated live visual interface/editor content */}
                <div className="flex-1 p-5 font-mono text-xs overflow-hidden leading-relaxed text-left flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="text-indigo-400 font-semibold flex items-center gap-1">
                      <span className="text-slate-600">1</span>
                      <span>const</span>
                      <span className="text-white dark:text-emerald-300">developer</span>
                      <span className="text-slate-400">=</span>
                      <span className="text-slate-400">&#123;</span>
                    </div>

                    <div className="pl-4 text-emerald-400 flex items-center gap-1">
                      <span className="text-slate-600">2</span>
                      <span className="text-orange-400">fullname</span>
                      <span className="text-slate-400">:</span>
                      <span className={isDarkMode ? 'text-amber-200' : 'text-slate-700'}>'Suraj Gautam'</span>
                      <span className="text-slate-400">,</span>
                    </div>

                    <div className="pl-4 text-emerald-400 flex items-center gap-1">
                      <span className="text-slate-600">3</span>
                      <span className="text-orange-400">role</span>
                      <span className="text-slate-400">:</span>
                      <span className={isDarkMode ? 'text-amber-200' : 'text-slate-700'}>'Full Stack Web & App AI Developer'</span>
                      <span className="text-slate-400">,</span>
                    </div>

                    <div className="pl-4 text-emerald-400 flex items-center gap-1">
                      <span className="text-slate-600">4</span>
                      <span className="text-orange-400">speedOptimization</span>
                      <span className="text-slate-400">:</span>
                      <span className="text-emerald-500 font-bold">40</span>
                      <span className="text-amber-200">%</span>
                      <span className="text-slate-400">,</span>
                    </div>

                    <div className="pl-4 text-emerald-400 flex items-center gap-1">
                      <span className="text-slate-600">5</span>
                      <span className="text-orange-400">completedProjects</span>
                      <span className="text-slate-400">:</span>
                      <span className="text-indigo-400 font-bold">40+</span>
                      <span className="text-slate-400">,</span>
                    </div>

                    <div className="pl-4 text-emerald-400 flex items-center gap-1">
                      <span className="text-slate-600">6</span>
                      <span className="text-orange-400">status</span>
                      <span className="text-slate-400">:</span>
                      <span className="text-cyan-400">'Ready for freelance'</span>
                    </div>

                    <div className="text-slate-400 flex items-center gap-1">
                      <span className="text-slate-600">7</span>
                      <span>&#125;;</span>
                    </div>
                  </div>

                  {/* High Quality Design Status Bar at bottom of graphic */}
                  <div className={`p-2.5 rounded-lg border flex items-center justify-between text-[10px] ${
                    isDarkMode ? 'bg-slate-900/50 border-slate-800 text-slate-400' : 'bg-slate-50 border-slate-100 text-slate-500'
                  }`}>
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      <span>Production Status: Live</span>
                    </div>
                    <div className="font-semibold text-emerald-500">
                      Stable
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
