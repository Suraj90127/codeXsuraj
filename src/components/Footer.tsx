import React from 'react';
import { Github, Linkedin, Mail, ArrowUpCircle, Phone } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

interface FooterProps {
  isDarkMode: boolean;
}

export default function Footer({ isDarkMode }: FooterProps) {
  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer
      id="portfolio-footer"
      className={`py-12 border-t ${
        isDarkMode
          ? 'bg-slate-950 text-slate-400 border-slate-900'
          : 'bg-white text-slate-500 border-slate-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Copyright description */}
          <div className="text-center md:text-left space-y-1">
            <h3 className={`font-display text-base font-bold tracking-tight ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              Suraj Gautam <span className="text-emerald-500">.</span>
            </h3>
            <p className="text-xs">
              © 2026 Suraj Gautam. Deployed & Shipped Globally. All rights reserved.
            </p>
          </div>

          {/* Social icons */}
          <div className="flex items-center gap-4">
            {/* Github */}
            <a
              id="footer-social-github"
              href={PERSONAL_INFO.githubUrl}
              target="_blank"
              rel="noreferrer"
              className={`p-2.5 rounded-full border transition-all duration-200 cursor-pointer ${
                isDarkMode
                  ? 'border-slate-900 hover:border-slate-800 hover:bg-slate-900 hover:text-white'
                  : 'border-slate-150 hover:bg-slate-50 hover:text-slate-900'
              }`}
              aria-label="GitHub Profile Link"
            >
              <Github size={16} />
            </a>

            {/* Linkedin */}
            <a
              id="footer-social-linkedin"
              href={PERSONAL_INFO.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className={`p-2.5 rounded-full border transition-all duration-200 cursor-pointer ${
                isDarkMode
                  ? 'border-slate-900 hover:border-slate-800 hover:bg-slate-900 hover:text-white'
                  : 'border-slate-150 hover:bg-slate-50 hover:text-slate-900'
              }`}
              aria-label="LinkedIn Profile Link"
            >
              <Linkedin size={16} />
            </a>

            {/* Direct mail */}
            <a
              id="footer-social-mail"
              href={`mailto:${PERSONAL_INFO.email}`}
              className={`p-2.5 rounded-full border transition-all duration-200 cursor-pointer ${
                isDarkMode
                  ? 'border-slate-900 hover:border-slate-800 hover:bg-slate-900 hover:text-white'
                  : 'border-slate-150 hover:bg-slate-50 hover:text-slate-900'
              }`}
              aria-label="Direct Email Hook"
            >
              <Mail size={16} />
            </a>

            {/* Dial phone */}
            <a
              id="footer-social-phone"
              href={`tel:${PERSONAL_INFO.phone}`}
              className={`p-2.5 rounded-full border transition-all duration-200 cursor-pointer ${
                isDarkMode
                  ? 'border-slate-900 hover:border-slate-800 hover:bg-slate-900 hover:text-white'
                  : 'border-slate-150 hover:bg-slate-50 hover:text-slate-900'
              }`}
              aria-label="Phone Dialer Option"
            >
              <Phone size={16} />
            </a>
          </div>

          {/* Quick scroll up */}
          <button
            id="btn-scroll-to-top"
            onClick={handleScrollToTop}
            className={`flex items-center gap-1.5 text-xs font-mono font-bold uppercase cursor-pointer py-2 px-3 rounded-xl border transition-all duration-200 ${
              isDarkMode
                ? 'border-slate-900 hover:border-slate-800 text-slate-300 hover:text-white'
                : 'border-slate-100 hover:bg-slate-50 text-slate-700'
            }`}
          >
            <span>Back To Top</span>
            <ArrowUpCircle size={14} className="text-emerald-500" />
          </button>
        </div>
      </div>
    </footer>
  );
}
