import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Code2, Atom, Cpu, Workflow, Layers, Wind, Palette, Server, Network, GitBranch, Github, Expand } from 'lucide-react';
import { SKILL_GROUPS } from '../data';

interface SkillsProps {
  isDarkMode: boolean;
}

export default function Skills({ isDarkMode }: SkillsProps) {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  const categories = ['All', ...SKILL_GROUPS.map(g => g.category)];

  const getSkillIcon = (iconName?: string) => {
    switch (iconName) {
      case 'Code2':
        return <Code2 size={16} />;
      case 'Atom':
        return <Atom size={16} />;
      case 'Cpu':
        return <Cpu size={16} />;
      case 'Workflow':
        return <Workflow size={16} />;
      case 'Layers':
        return <Layers size={16} />;
      case 'Wind':
        return <Wind size={16} />;
      case 'Palette':
        return <Palette size={16} />;
      case 'Server':
        return <Server size={16} />;
      case 'Network':
        return <Network size={16} />;
      case 'GitBranch':
        return <GitBranch size={16} />;
      case 'Github':
        return <Github size={16} />;
      case 'Expand':
        return <Expand size={16} />;
      default:
        return <Code2 size={16} />;
    }
  };

  const filteredSkills = activeCategory === 'All'
    ? SKILL_GROUPS.flatMap(g => g.skills.map(s => ({ ...s, category: g.category })))
    : SKILL_GROUPS.find(g => g.category === activeCategory)?.skills.map(s => ({ ...s, category: activeCategory })) || [];

  return (
    <section
      id="skills"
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
            Professional Stack
          </span>
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${
            isDarkMode ? 'text-white' : 'text-slate-900'
          }`}>
            Technologies, Frameworks & Core Specialties
          </h2>
          <p className={`text-sm max-w-xl mx-auto ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            Extensive knowledge and active experience in delivering highly interactive, semantic, and fast interfaces.
          </p>
          <div className="w-12 h-1 bg-emerald-500 mx-auto rounded-full mt-4" />
        </div>

        {/* Categories Tab Controllers */}
        <div id="skills-tabs" className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              id={`skills-tab-${cat.replace(/\s+/g, '-').toLowerCase()}`}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider border cursor-pointer transition-all duration-200 ${
                activeCategory === cat
                  ? 'bg-emerald-500 text-white border-emerald-500 shadow-md shadow-emerald-500/10'
                  : isDarkMode
                  ? 'bg-slate-950 border-slate-900 hover:bg-slate-900 hover:border-slate-800 text-slate-400'
                  : 'bg-white border-slate-100/80 hover:bg-slate-50 hover:border-slate-200 text-slate-600 shadow-xs'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skill Cards Grid with levels and indicator progress tracks */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 items-stretch">
          {filteredSkills.map((skill) => {
            const isHovered = hoveredSkill === skill.name;
            return (
              <div
                key={skill.name}
                id={`skill-card-${skill.name.replace(/[^a-zA-Z0-9]/g, '-')}`}
                onMouseEnter={() => setHoveredSkill(skill.name)}
                onMouseLeave={() => setHoveredSkill(null)}
                className={`p-5 rounded-2xl border transition-all duration-300 flex flex-col justify-between relative group ${
                  isDarkMode
                    ? 'bg-slate-950/70 border-slate-900 hover:border-slate-800 hover:bg-slate-900/40 shadow-xl'
                    : 'bg-white border-slate-100 shadow-sm hover:shadow-md hover:border-slate-200'
                }`}
              >
                <div className="space-y-4">
                  {/* Top line: Icon indicator and level badge */}
                  <div className="flex items-center justify-between">
                    <div className={`p-2.5 rounded-xl flex items-center justify-center ${
                      isDarkMode 
                        ? 'bg-slate-900 text-emerald-400 border border-slate-800' 
                        : 'bg-slate-50 text-emerald-600 border border-slate-100 shadow-2xs'
                    }`}>
                      {getSkillIcon(skill.icon)}
                    </div>
                    
                    <span className="text-[10px] sm:text-xs font-mono font-bold text-slate-400 group-hover:text-emerald-500 transition-colors">
                      {skill.level}% Proficient
                    </span>
                  </div>

                  {/* Description / metadata */}
                  <div className="space-y-1">
                    <h4 className={`text-sm sm:text-base font-bold tracking-tight transition-all ${
                      isDarkMode ? 'text-white' : 'text-slate-900'
                    }`}>
                      {skill.name}
                    </h4>
                    
                    {/* Tiny subgroup label */}
                    <span className="text-[9px] font-semibold text-slate-500 uppercase tracking-widest block">
                      {('category' in skill) ? skill.category : ''}
                    </span>
                  </div>
                </div>

                {/* Animated rating bar */}
                <div className="pt-4 mt-4 border-t border-slate-200/50 dark:border-slate-800/20">
                  <div className={`h-1.5 w-full rounded-full overflow-hidden ${
                    isDarkMode ? 'bg-slate-900' : 'bg-slate-100'
                  }`}>
                    <div
                      className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full transition-all duration-500"
                      style={{ width: isHovered ? `${skill.level}%` : '40%' }}
                    />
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
