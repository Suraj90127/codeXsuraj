import React, { useState, useEffect } from 'react';
import { Sun, Moon, Menu, X, Terminal, FileText } from 'lucide-react';

interface NavbarProps {
  isDarkMode: boolean;
  toggleTheme: () => void;
  onOpenResume: () => void;
}

export default function Navbar({ isDarkMode, toggleTheme, onOpenResume }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  const navLinks = [
    { name: 'Home', href: '#home', id: 'hero' },
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Skills', href: '#skills', id: 'skills' },
    { name: 'Experience', href: '#experience', id: 'experience' },
    { name: 'Projects', href: '#projects', id: 'projects' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Simple scroll spy logic
      const sections = navLinks.map(link => document.getElementById(link.id));
      const scrollPosition = window.scrollY + 100;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(navLinks[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      const offset = 80; // height of dynamic header
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setIsOpen(false);
    }
  };

  return (
    <header
      id="navbar-header"
      className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
        scrolled
          ? isDarkMode
            ? 'bg-slate-950/80 backdrop-blur-md border-b border-slate-900 shadow-lg'
            : 'bg-white/80 backdrop-blur-md border-b border-slate-100 shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a
            id="nav-logo"
            href="#home"
            onClick={(e) => handleLinkClick(e, '#home')}
            className={`flex items-center gap-2.5 font-display text-xl font-bold tracking-tight ${
              isDarkMode ? 'text-white' : 'text-slate-900'
            }`}
          >
            <div className={`p-1.5 rounded-lg flex items-center justify-center ${
              isDarkMode ? 'bg-emerald-500/10 text-emerald-400' : 'bg-emerald-100 text-emerald-600'
            }`}>
              <Terminal size={20} />
            </div>
            <span>
              Suraj <span className="text-emerald-500">Gautam</span>
            </span>
          </a>

          {/* Desktop Nav Links */}
          <nav id="desktop-nav" className="hidden md:flex items-center gap-8">
            <ul className="flex items-center gap-6">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    id={`nav-link-${link.id}`}
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className={`relative py-2 text-sm font-medium tracking-wide transition-colors ${
                      activeSection === link.id
                        ? 'text-emerald-500'
                        : isDarkMode
                        ? 'text-slate-400 hover:text-white'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {link.name}
                    {activeSection === link.id && (
                      <span className="absolute bottom-0 left-0 w-full h-0.5 bg-emerald-500 rounded-full" />
                    )}
                  </a>
                </li>
              ))}
            </ul>

            <div className="h-6 w-[1px] bg-slate-200 dark:bg-slate-800" />

            {/* Actions */}
            <div className="flex items-center gap-4">
              {/* Theme Toggle */}
              <button
                id="theme-toggle-desktop"
                onClick={toggleTheme}
                className={`p-2 rounded-lg transition-colors cursor-pointer ${
                  isDarkMode
                    ? 'text-slate-400 hover:bg-slate-900 hover:text-white'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
                aria-label="Toggle theme"
              >
                {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
              </button>

              {/* View Resume Button */}
              <button
                id="btn-nav-resume"
                onClick={onOpenResume}
                className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider px-4 py-2 rounded-lg border cursor-pointer border-emerald-500/30 text-emerald-500 hover:bg-emerald-500/10 transition-all duration-200"
              >
                <FileText size={14} />
                <span>Resume</span>
              </button>
            </div>
          </nav>

          {/* Mobile controllers */}
          <div className="flex items-center gap-2 md:hidden">
            {/* Theme Toggle Mobile */}
            <button
              id="theme-toggle-mobile"
              onClick={toggleTheme}
              className={`p-2 rounded-lg transition-colors cursor-pointer ${
                isDarkMode
                  ? 'text-slate-400 hover:bg-slate-900 hover:text-white'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
              aria-label="Toggle theme"
            >
              {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* Menu Open/Close trigger */}
            <button
              id="mobile-menu-trigger"
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-lg transition-colors cursor-pointer ${
                isDarkMode
                  ? 'text-slate-400 hover:bg-slate-900 hover:text-white'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
              aria-label="Main menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isOpen && (
        <div
          id="mobile-menu"
          className={`md:hidden absolute top-20 left-0 w-full border-b transition-all duration-300 ${
            isDarkMode
              ? 'bg-slate-950 border-slate-900 text-slate-300 shadow-xl'
              : 'bg-white border-slate-100 text-slate-700 shadow-lg'
          }`}
        >
          <div className="px-4 pt-3 pb-6 space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.id}
                id={`mobile-nav-link-${link.id}`}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`block px-4 py-3 rounded-lg text-base font-semibold transition-all ${
                  activeSection === link.id
                    ? 'bg-emerald-500/10 text-emerald-500'
                    : isDarkMode
                    ? 'hover:bg-slate-900 hover:text-white'
                    : 'hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                {link.name}
              </a>
            ))}
            <div className="pt-2 border-t border-slate-100 dark:border-slate-900">
              <button
                id="mobile-btn-nav-resume"
                onClick={() => {
                  onOpenResume();
                  setIsOpen(false);
                }}
                className="w-full flex items-center justify-center gap-2 text-sm font-semibold uppercase tracking-wider py-3.5 px-4 rounded-lg bg-emerald-500 text-white hover:bg-emerald-600 transition-all cursor-pointer shadow-md"
              >
                <FileText size={16} />
                <span>Interact Resume</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
