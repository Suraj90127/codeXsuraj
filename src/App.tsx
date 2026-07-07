import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true);
  const [isResumeOpen, setIsResumeOpen] = useState<boolean>(false);

  // Sync state with HTML dark class element
  useEffect(() => {
    const root = window.document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
      root.style.colorScheme = 'dark';
    } else {
      root.classList.remove('dark');
      root.style.colorScheme = 'light';
    }
  }, [isDarkMode]);

  const toggleTheme = () => {
    setIsDarkMode(prev => !prev);
  };

  return (
    <div
      id="portfolio-root"
      className={`min-h-screen transition-colors duration-300 font-sans ${
        isDarkMode ? 'bg-[#030712] text-slate-100' : 'bg-white text-slate-800'
      }`}
    >
      {/* Dynamic Header Navbar Section */}
      <Navbar
        isDarkMode={isDarkMode}
        toggleTheme={toggleTheme}
        onOpenResume={() => setIsResumeOpen(true)}
      />

      {/* Hero Header Section */}
      <main id="main-content">
        <Hero
          isDarkMode={isDarkMode}
          onOpenResume={() => setIsResumeOpen(true)}
        />

        {/* Impact Summary Section */}
        <About isDarkMode={isDarkMode} />

        {/* Skills Tag Section */}
        <Skills isDarkMode={isDarkMode} />

        {/* Work Experience Section */}
        <Experience isDarkMode={isDarkMode} />

        {/* Active Projects Case Studies Section */}
        <Projects isDarkMode={isDarkMode} />

        {/* Contact Form Details Section */}
        <Contact isDarkMode={isDarkMode} />
      </main>

      {/* Dynamic Footer section */}
      <Footer isDarkMode={isDarkMode} />

      {/* Interactive Printable/Shareable Resume Copy Modal */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
        isDarkMode={isDarkMode}
      />
    </div>
  );
}

