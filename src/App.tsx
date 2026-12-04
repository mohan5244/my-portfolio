import { useEffect, useState } from 'react';
import { BackgroundParticles } from './components/BackgroundParticles';
import { CursorGlow } from './components/CursorGlow';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Timeline } from './components/Timeline';
import { Projects } from './components/Projects';
import { Achievements } from './components/Achievements';
import { Testimonials } from './components/Testimonials';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

function App() {
  const [loading, setLoading] = useState(true);

  // Loading animation simulation
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  // IntersectionObserver for scroll reveal animations
  useEffect(() => {
    if (loading) return;

    const revealElements = document.querySelectorAll('.reveal-on-scroll');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target); // Unobserve once animated to save resources
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    revealElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [loading]);

  if (loading) {
    return (
      <div className="fixed inset-0 z-50 bg-[#020207] flex flex-col items-center justify-center font-mono gap-4">
        {/* Glow spinner */}
        <div className="relative w-16 h-16">
          <div className="absolute inset-0 rounded-full border-4 border-cyber-purple/20" />
          <div className="absolute inset-0 rounded-full border-4 border-t-cyber-blue border-r-cyber-blue animate-spin" />
        </div>
        
        <div className="space-y-1">
          <p className="text-sm text-cyber-blue tracking-widest animate-pulse">
            LOADING_SYSTEM_RESOURCES...
          </p>
          <p className="text-[10px] text-gray-600 text-center">
            Establishing secure shell connections
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative text-gray-300 antialiased selection:bg-cyber-blue/30 selection:text-white">
      {/* Background Particles & Glow Aura */}
      <BackgroundParticles />
      <CursorGlow />

      {/* Floating Header */}
      <Navbar />

      {/* Main Sections */}
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Timeline />
        <Projects />
        <Achievements />
        <Testimonials />
        <Contact />
      </main>

      {/* Global Footer */}
      <Footer />
    </div>
  );
}

export default App;
