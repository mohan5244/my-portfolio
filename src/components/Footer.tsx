import React, { useEffect, useState } from 'react';
import { ChevronUp, Cpu, Terminal } from 'lucide-react';

export const Footer: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.scrollY > 400);
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetEl = document.querySelector(href);
    if (targetEl) {
      const top = (targetEl as HTMLElement).offsetTop - 80;
      window.scrollTo({
        top,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="relative bg-cyber-darker/60 border-t border-glass-border px-6 sm:px-8 py-12 text-center overflow-hidden">
      {/* Background glow design */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-cyber-purple/5 blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
        {/* Logo and Branding */}
        <div className="flex items-center gap-2 group cursor-pointer" onClick={handleScrollToTop}>
          <div className="w-8 h-8 flex items-center justify-center rounded-lg bg-cyber-purple/20 border border-cyber-purple/40 group-hover:border-cyber-blue group-hover:shadow-[0_0_10px_rgba(0,240,255,0.4)] transition-all duration-300">
            <Cpu className="w-4.5 h-4.5 text-cyber-blue group-hover:text-cyber-purple-light transition-colors" />
          </div>
          <span className="font-mono text-base font-bold tracking-tight bg-gradient-to-r from-cyber-blue to-cyber-purple-light bg-clip-text text-transparent group-hover:brightness-125 transition-all">
            MOHAN.DEV
          </span>
        </div>

        {/* Navigation Shortcuts */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-sm font-mono text-gray-500">
          {['about', 'skills', 'timeline', 'projects', 'contact'].map((item) => (
            <a
              key={item}
              href={`#${item}`}
              onClick={(e) => handleLinkClick(e, `#${item}`)}
              className="hover:text-cyber-blue transition-colors capitalize"
            >
              {item}
            </a>
          ))}
        </div>

        {/* Copyright & Info */}
        <div className="text-xs font-mono text-gray-600 space-y-1.5 md:text-right">
          <p>© {new Date().getFullYear()} Mohan Krishna Chilamakuri. All rights reserved.</p>
          <p className="flex items-center justify-center md:justify-end gap-1 text-[10px] text-gray-700">
            <Terminal className="w-3.5 h-3.5" />
            <span>sys.built_with_react_tailwindcss_v4</span>
          </p>
        </div>
      </div>

      {/* Floating Scroll to Top Button */}
      <button
        onClick={handleScrollToTop}
        className={`fixed bottom-6 right-6 z-40 w-11 h-11 rounded-xl bg-cyber-darker border border-glass-border hover:border-cyber-blue text-cyber-blue flex items-center justify-center transition-all duration-500 shadow-2xl hover:shadow-[0_0_20px_rgba(0,240,255,0.3)] hover:-translate-y-1 cursor-pointer ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-16 opacity-0 pointer-events-none'
        }`}
        aria-label="Scroll to top"
      >
        <ChevronUp className="w-5 h-5 animate-pulse" />
      </button>
    </footer>
  );
};
