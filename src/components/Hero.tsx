import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, ArrowRight, Sparkles } from 'lucide-react';

export const Hero: React.FC = () => {
  const [typedText, setTypedText] = useState('');
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const phrases = [
    'B.Tech Computer Science Student',
    'Aspiring Principal Frontend Developer',
    'AI Industry Program Certified',
    'HackerRank 3-Star Problem Solver'
  ];

  const typingSpeed = 100;
  const deletingSpeed = 50;
  const delayBetweenPhrases = 2000;

  useEffect(() => {
    let timer: number;
    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
      timer = window.setTimeout(() => {
        setTypedText(currentPhrase.substring(0, typedText.length - 1));
      }, deletingSpeed);
    } else {
      timer = window.setTimeout(() => {
        setTypedText(currentPhrase.substring(0, typedText.length + 1));
      }, typingSpeed);
    }

    // Handle full phrase typed
    if (!isDeleting && typedText === currentPhrase) {
      timer = window.setTimeout(() => setIsDeleting(true), delayBetweenPhrases);
    }

    // Handle full phrase deleted
    if (isDeleting && typedText === '') {
      setIsDeleting(false);
      setPhraseIndex((prev) => (prev + 1) % phrases.length);
    }

    return () => clearTimeout(timer);
  }, [typedText, isDeleting, phraseIndex]);

  const handleScrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) {
      const top = (el as HTMLElement).offsetTop - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center pt-24 pb-16 px-6 sm:px-8 relative overflow-hidden"
    >
      {/* Background glow backdrops */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-80 sm:w-96 h-80 sm:h-96 rounded-full bg-cyber-blue/10 blur-[100px] pointer-events-none animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-80 sm:w-96 h-80 sm:h-96 rounded-full bg-cyber-purple/10 blur-[100px] pointer-events-none animate-pulse-slow" style={{ animationDelay: '2s' }} />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 w-full">
        {/* Hero Text Content */}
        <div className="lg:col-span-7 text-left space-y-6 sm:space-y-8 order-2 lg:order-1">
          {/* Futuristic Tag */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyber-purple/10 border border-cyber-purple/35 text-cyber-purple-light text-xs font-mono tracking-widest uppercase animate-pulse-slow">
            <Sparkles className="w-3.5 h-3.5 text-cyber-blue animate-spin-slow" />
            <span>Console.log("Welcome World")</span>
          </div>

          {/* Heading */}
          <div className="space-y-2 sm:space-y-4">
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold tracking-tight text-white leading-tight">
              Hey, I'm <br />
              <span className="text-gradient">Mohan Krishna</span>
            </h1>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-gray-300">
              Principal Frontend Developer
            </h2>
          </div>

          {/* Scrolling typing content */}
          <div className="h-8 flex items-center">
            <p className="font-mono text-base sm:text-lg text-cyber-blue">
              <span className="text-white opacity-40">&gt; </span>
              {typedText}
              <span className="animate-pulse text-cyber-blue font-bold">|</span>
            </p>
          </div>

          <p className="text-gray-400 max-w-xl text-base sm:text-lg leading-relaxed font-light">
            I am a Computer Science Engineering student specialized in building premium,
            interactive user interfaces. Driven by a vision of achieving 15+ years of software
            innovation, I engineer high-performance web applications using modern architectures.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 pt-2">
            <button
              onClick={() => handleScrollTo('#projects')}
              className="px-6 py-3 rounded-lg bg-gradient-to-r from-cyber-blue to-cyber-blue-dark text-cyber-darker font-medium flex items-center gap-2 hover:shadow-[0_0_20px_rgba(0,240,255,0.4)] hover:brightness-110 transition-all duration-300 transform active:scale-95 group"
            >
              <span>View Projects</span>
              <ArrowRight className="w-4 h-4 text-cyber-darker group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => handleScrollTo('#contact')}
              className="px-6 py-3 rounded-lg glass-panel border-glass-border hover:border-cyber-purple text-white font-medium hover:shadow-[0_0_20px_rgba(157,78,221,0.15)] transition-all duration-300 transform active:scale-95"
            >
              Hire Me
            </button>
          </div>

          {/* Social icons */}
          <div className="flex items-center gap-5 pt-4">
            <span className="text-xs font-mono text-gray-500 uppercase tracking-widest">Connect:</span>
            <div className="flex gap-4">
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-lg bg-cyber-gray/30 border border-glass-border hover:border-cyber-blue flex items-center justify-center text-gray-400 hover:text-cyber-blue transition-all duration-300"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-lg bg-cyber-gray/30 border border-glass-border hover:border-cyber-purple flex items-center justify-center text-gray-400 hover:text-cyber-purple-light transition-all duration-300"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="mailto:mohan@example.com"
                className="w-10 h-10 rounded-lg bg-cyber-gray/30 border border-glass-border hover:border-cyber-pink flex items-center justify-center text-gray-400 hover:text-cyber-pink transition-all duration-300"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Hero Visual Hologram (Stunning interactive SVG) */}
        <div className="lg:col-span-5 order-1 lg:order-2 flex justify-center items-center">
          <div className="relative w-full max-w-[450px] aspect-square flex items-center justify-center">
            {/* Ambient Background blur */}
            <div className="absolute inset-0 bg-gradient-to-tr from-cyber-blue/5 to-cyber-purple/5 rounded-full blur-xl animate-pulse-slow" />

            {/* Futuristic SVG Dashboard Illustration */}
            <svg
              viewBox="0 0 500 500"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full drop-shadow-[0_0_30px_rgba(157,78,221,0.2)]"
            >
              {/* Outer Rotating Cyber Ring */}
              <circle
                cx="250"
                cy="250"
                r="200"
                stroke="url(#cyber-grad-blue)"
                strokeWidth="1.5"
                strokeDasharray="20 40 80 40"
                className="animate-spin-slow origin-center"
              />

              {/* Inner Reverse Rotating Ring */}
              <circle
                cx="250"
                cy="250"
                r="170"
                stroke="url(#cyber-grad-purple)"
                strokeWidth="1"
                strokeDasharray="10 10 30 20"
                className="origin-center"
                style={{
                  animation: 'spin 12s linear infinite reverse',
                }}
              />

              {/* Center Hologram Sphere Glow */}
              <circle
                cx="250"
                cy="250"
                r="100"
                fill="url(#sphere-glow)"
                className="animate-pulse-slow"
              />

              {/* Virtual Code Grid Backdrop */}
              <path
                d="M190 250 H310 M250 190 V310 M207.5 207.5 L292.5 292.5 M207.5 292.5 L292.5 207.5"
                stroke="rgba(0, 240, 255, 0.1)"
                strokeWidth="1"
              />

              {/* Tech Node Dots */}
              <circle cx="190" cy="250" r="4" fill="#00f0ff" className="animate-pulse" />
              <circle cx="310" cy="250" r="4" fill="#ff007f" className="animate-pulse" style={{ animationDelay: '1s' }} />
              <circle cx="250" cy="190" r="4" fill="#9d4edd" className="animate-pulse" style={{ animationDelay: '0.5s' }} />
              <circle cx="250" cy="310" r="4" fill="#00f0ff" className="animate-pulse" style={{ animationDelay: '1.5s' }} />

              {/* Holographic Windows / Code Panels */}
              <g transform="translate(60, 90)" className="animate-float">
                {/* Backdrop Blur panel replica */}
                <rect
                  width="180"
                  height="110"
                  rx="12"
                  fill="rgba(10, 10, 25, 0.75)"
                  stroke="rgba(0, 240, 255, 0.3)"
                  strokeWidth="1.5"
                />
                {/* Header bar */}
                <path d="M0 25 H180" stroke="rgba(0, 240, 255, 0.2)" strokeWidth="1" />
                <circle cx="15" cy="12" r="3" fill="#ff5f56" />
                <circle cx="27" cy="12" r="3" fill="#ffbd2e" />
                <circle cx="39" cy="12" r="3" fill="#27c93f" />
                <text x="60" y="15" fill="rgba(0, 240, 255, 0.6)" fontSize="9" fontFamily="monospace">
                  App.tsx
                </text>

                {/* Simulated Code Lines */}
                <text x="15" y="45" fill="#c77dff" fontSize="9" fontFamily="monospace">
                  import
                </text>
                <text x="55" y="45" fill="#e2e8f0" fontSize="9" fontFamily="monospace">
                  &#123; UI &#125;
                </text>
                <text x="90" y="45" fill="#c77dff" fontSize="9" fontFamily="monospace">
                  from
                </text>
                <text x="120" y="45" fill="#00f0ff" fontSize="9" fontFamily="monospace">
                  'react'
                </text>

                <text x="15" y="65" fill="#00f0ff" fontSize="9" fontFamily="monospace">
                  const
                </text>
                <text x="50" y="65" fill="#9d4edd" fontSize="9" fontFamily="monospace">
                  Portfolio
                </text>
                <text x="105" y="65" fill="#e2e8f0" fontSize="9" fontFamily="monospace">
                  = () =&gt; &#123;
                </text>

                <text x="30" y="85" fill="#c77dff" fontSize="9" fontFamily="monospace">
                  return
                </text>
                <text x="75" y="85" fill="#00f0ff" fontSize="9" fontFamily="monospace">
                  &lt;Future /&gt;
                </text>
                <text x="15" y="98" fill="#e2e8f0" fontSize="9" fontFamily="monospace">
                  &#125;;
                </text>
              </g>

              {/* Fictional Dashboard Stat Grid */}
              <g transform="translate(260, 280)" style={{ animation: 'float 7s ease-in-out infinite alternate' }}>
                <rect
                  width="170"
                  height="100"
                  rx="12"
                  fill="rgba(10, 10, 25, 0.75)"
                  stroke="rgba(157, 78, 221, 0.3)"
                  strokeWidth="1.5"
                />
                <path d="M0 25 H170" stroke="rgba(157, 78, 221, 0.2)" strokeWidth="1" />
                <text x="15" y="16" fill="rgba(157, 78, 221, 0.8)" fontSize="9" fontFamily="monospace">
                  SYSTEM_STATUS: ACTIVE
                </text>

                <text x="15" y="45" fill="rgba(255,255,255,0.7)" fontSize="10" fontWeight="bold">
                  EXPERIENCE_ROADMAP
                </text>
                <text x="15" y="62" fill="rgba(255,255,255,0.4)" fontSize="9" fontFamily="monospace">
                  TARGET:
                </text>
                <text x="60" y="62" fill="#00f0ff" fontSize="9" fontFamily="monospace">
                  15+ Years Mastery
                </text>

                {/* Progress bar */}
                <rect x="15" y="75" width="140" height="6" rx="3" fill="rgba(255,255,255,0.05)" />
                <rect x="15" y="75" width="90" height="6" rx="3" fill="url(#cyber-grad-blue)" className="animate-pulse" />
              </g>

              {/* Definitions for Gradients */}
              <defs>
                <linearGradient id="cyber-grad-blue" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#00f0ff" />
                  <stop offset="100%" stopColor="#0077b6" />
                </linearGradient>
                <linearGradient id="cyber-grad-purple" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#9d4edd" />
                  <stop offset="100%" stopColor="#ff007f" />
                </linearGradient>
                <radialGradient id="sphere-glow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="rgba(0, 240, 255, 0.2)" />
                  <stop offset="60%" stopColor="rgba(157, 78, 221, 0.05)" />
                  <stop offset="100%" stopColor="rgba(10, 10, 25, 0)" />
                </radialGradient>
              </defs>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
};
