import React from 'react';
import { FiGithub, FiLinkedin, FiArrowUp } from 'react-icons/fi';
import { personalInfo } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const handleScrollToTop = () => {
    if ((window as any).lenis) {
      (window as any).lenis.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'Skills', id: 'skills' },
    { name: 'Experience', id: 'experience' },
    { name: 'Projects', id: 'projects' },
    { name: 'Certifications', id: 'certifications' },
    { name: 'Education', id: 'education' },
    { name: 'Achievements', id: 'achievements' },
    { name: 'Leadership', id: 'leadership' },
    { name: 'Contact', id: 'contact' },
  ];

  const handleNavClick = (id: string) => {
    const target = document.getElementById(id);
    if (target && (window as any).lenis) {
      (window as any).lenis.scrollTo(target, { offset: -80 });
    } else if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-primary-bg border-t border-zinc-100 dark:border-zinc-900 py-12 relative z-10">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8">
        
        {/* Logo and Brand details */}
        <div className="flex flex-col items-center md:items-start space-y-2">
          <button 
            onClick={() => handleNavClick('home')}
            className="font-display text-xl font-bold tracking-tight text-text-primary cursor-pointer outline-none"
          >
            <span className="text-primary font-extrabold">&lt;</span>
            <span className="text-primary-dark">Manshi</span>
            <span className="text-primary font-extrabold">/&gt;</span>
          </button>
          <p className="text-xs text-zinc-400 dark:text-zinc-500 text-center md:text-left">
            Minimal. High Performance. Seamless solutions.
          </p>
        </div>

        {/* Footer Quick Links */}
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 hover:text-primary transition-colors cursor-pointer outline-none"
            >
              {link.name}
            </button>
          ))}
        </div>

        {/* Social Icons & Scroll-To-Top button */}
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-4">
            <a
              href={personalInfo.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-500 hover:text-primary transition-colors cursor-pointer"
              aria-label="GitHub"
            >
              <FiGithub className="w-4 h-4" />
            </a>
            <a
              href={personalInfo.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-500 hover:text-primary transition-colors cursor-pointer"
              aria-label="LinkedIn"
            >
              <FiLinkedin className="w-4 h-4" />
            </a>

          </div>

          {/* Up arrow ScrollToTop */}
          <button
            onClick={handleScrollToTop}
            className="p-3 bg-zinc-100 hover:bg-primary text-zinc-600 hover:text-white dark:bg-zinc-900 dark:hover:bg-primary dark:text-zinc-400 border border-zinc-200 dark:border-zinc-800 rounded-full transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer shadow-sm"
            aria-label="Scroll back to top"
          >
            <FiArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Copyright footer bar */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 mt-8 pt-8 border-t border-zinc-100 dark:border-zinc-900/50 flex flex-col sm:flex-row items-center justify-between text-zinc-400 dark:text-zinc-600 text-[10px] uppercase tracking-widest gap-4">
        <span>&copy; {new Date().getFullYear()} Manshi. All rights reserved.</span>
        <span>Built with React, GSAP, and Tailwind v4.</span>
      </div>
    </footer>
  );
};

export default Footer;
