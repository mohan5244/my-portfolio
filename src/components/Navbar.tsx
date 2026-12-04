import React, { useState, useEffect } from 'react';
import { Menu, X, Terminal, Cpu } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  const navLinks = [
    { name: 'Home', href: '#hero', id: 'hero' },
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Skills', href: '#skills', id: 'skills' },
    { name: 'Timeline', href: '#timeline', id: 'timeline' },
    { name: 'Projects', href: '#projects', id: 'projects' },
    { name: 'Certifications', href: '#achievements', id: 'achievements' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Simple active link calculation
      const scrollPosition = window.scrollY + 150;
      for (const link of navLinks) {
        const el = document.getElementById(link.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(link.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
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
    <nav
      className={`fixed top-0 left-0 w-full z-40 transition-all duration-500 px-4 sm:px-8 py-4 ${
        isScrolled
          ? 'bg-cyber-dark/70 backdrop-blur-md border-b border-glass-border shadow-[0_4px_30px_rgba(0,0,0,0.5)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <a
          href="#hero"
          onClick={(e) => handleLinkClick(e, '#hero')}
          className="flex items-center gap-2 font-mono text-xl font-bold tracking-tight text-white group"
        >
          <div className="relative w-8 h-8 flex items-center justify-center rounded-lg bg-cyber-purple/20 border border-cyber-purple/40 group-hover:border-cyber-blue group-hover:shadow-[0_0_10px_rgba(0,240,255,0.4)] transition-all duration-300">
            <Cpu className="w-4.5 h-4.5 text-cyber-blue group-hover:text-cyber-purple-light transition-colors duration-300 animate-pulse-slow" />
          </div>
          <span className="hidden sm:inline bg-gradient-to-r from-cyber-blue to-cyber-purple-light bg-clip-text text-transparent group-hover:brightness-125 transition-all">
            MOHAN.DEV
          </span>
          <span className="inline sm:hidden bg-gradient-to-r from-cyber-blue to-cyber-purple-light bg-clip-text text-transparent">
            MK
          </span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-1.5 lg:gap-3 rounded-full bg-glass-bg border border-glass-border p-1.5 px-4 backdrop-blur-sm">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-300 tracking-wide ${
                activeSection === link.id
                  ? 'bg-cyber-purple/25 text-cyber-blue shadow-[0_0_10px_rgba(0,240,255,0.15)] border border-cyber-blue/30'
                  : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
              }`}
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Action Button */}
        <div className="hidden md:block">
          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, '#contact')}
            className="relative inline-flex items-center gap-2 px-5 py-2 font-mono text-sm font-medium text-cyber-blue border border-cyber-blue/40 rounded-lg hover:bg-cyber-blue/10 hover:border-cyber-blue transition-all duration-300 group shadow-[0_0_15px_rgba(0,240,255,0.05)] hover:shadow-[0_0_15px_rgba(0,240,255,0.2)]"
          >
            <Terminal className="w-4 h-4 text-cyber-blue group-hover:rotate-6 transition-transform" />
            <span>Execute_Init</span>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 border border-glass-border focus:outline-none"
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      <div
        className={`md:hidden fixed top-[73px] left-0 w-full h-[calc(100vh-73px)] bg-cyber-darker/95 backdrop-blur-lg border-t border-glass-border z-30 flex flex-col px-6 py-8 gap-6 transition-transform duration-500 ease-in-out ${
          isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col gap-4">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className={`py-3 px-4 rounded-xl text-lg font-medium border transition-all ${
                activeSection === link.id
                  ? 'bg-cyber-purple/20 text-cyber-blue border-cyber-blue/30 shadow-[0_0_15px_rgba(0,240,255,0.1)]'
                  : 'text-gray-400 border-transparent hover:text-white hover:bg-white/5'
              }`}
            >
              {link.name}
            </a>
          ))}
        </div>
        <div className="mt-auto border-t border-glass-border pt-6 flex flex-col gap-4">
          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, '#contact')}
            className="flex items-center justify-center gap-2 py-4 px-6 font-mono font-medium text-cyber-blue border border-cyber-blue/40 rounded-xl hover:bg-cyber-blue/10 hover:border-cyber-blue transition-all"
          >
            <Terminal className="w-5 h-5" />
            <span>Execute_Init</span>
          </a>
        </div>
      </div>
    </nav>
  );
};
