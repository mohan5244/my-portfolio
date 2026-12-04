import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, Quote, MessageSquareCode } from 'lucide-react';

interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
  avatarSeed: string; // Fictional initials or style seed
}

export const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const timeoutRef = useRef<number | null>(null);

  const testimonialsData: Testimonial[] = [
    {
      quote: 'Mohan Krishna stands out as an exceptional problem solver. His baseline understanding of relational databases and system multithreading is far ahead of his peer group. He has natural analytical leadership.',
      author: 'Dr. Aarav Sharma',
      role: 'Professor, Dept. of Computer Science',
      company: 'MITS Engineering',
      avatarSeed: 'AS'
    },
    {
      quote: 'During our hackathon integration, Mohan drove the entire frontend architecture. His passion for UI/UX led to a glassmorphic dashboard built in half the target time, which impressed all the senior tech judges.',
      author: 'Kavya Nair',
      role: 'Senior Hackathon Lead Mentor',
      company: 'TechNovation Hub',
      avatarSeed: 'KN'
    },
    {
      quote: 'Mohan’s capability in leveraging AI tools and model pipelines for web applications was impressive. He understands React component states deeply and builds clean, modular structures that integrate APIs seamlessly.',
      author: 'Ryan Sterling',
      role: 'AI Systems Architect & Director',
      company: 'Neural Labs Global',
      avatarSeed: 'RS'
    }
  ];

  const resetTimeout = () => {
    if (timeoutRef.current) {
      window.clearTimeout(timeoutRef.current);
    }
  };

  useEffect(() => {
    resetTimeout();
    timeoutRef.current = window.setTimeout(
      () =>
        setCurrentIndex((prevIndex) =>
          prevIndex === testimonialsData.length - 1 ? 0 : prevIndex + 1
        ),
      6000
    );

    return () => {
      resetTimeout();
    };
  }, [currentIndex]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonialsData.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === testimonialsData.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="testimonials" className="py-24 px-6 sm:px-8 relative scroll-mt-16 overflow-hidden">
      {/* Glow backgrounds */}
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] rounded-full bg-cyber-blue/5 blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto space-y-16 relative z-10">
        {/* Section Heading */}
        <div className="text-center space-y-4 reveal-on-scroll">
          <h2 className="text-xs font-mono text-cyber-blue uppercase tracking-widest">
            06 // Peer_Reviews_And_Feedback
          </h2>
          <h3 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Mentors & <span className="text-gradient">Colleagues</span>
          </h3>
          <div className="w-16 h-1 bg-gradient-to-r from-cyber-blue to-cyber-purple mx-auto rounded-full" />
        </div>

        {/* Carousel Container */}
        <div className="relative reveal-on-scroll">
          {/* Main Card Viewport */}
          <div className="overflow-hidden rounded-3xl glass-panel relative p-8 sm:p-12 md:p-16 border-glass-border">
            {/* Background Quotes Design */}
            <Quote className="absolute top-8 left-8 w-24 h-24 text-cyber-blue/5 pointer-events-none transform -rotate-12" />
            <Quote className="absolute bottom-8 right-8 w-24 h-24 text-cyber-purple/5 pointer-events-none transform rotate-180" />

            <div className="relative z-10 flex flex-col items-center text-center space-y-8">
              {/* Message Square icon decoration */}
              <div className="w-12 h-12 rounded-xl bg-cyber-darker/60 border border-glass-border flex items-center justify-center">
                <MessageSquareCode className="w-6 h-6 text-cyber-blue" />
              </div>

              {/* Text content with transitions */}
              <div className="min-h-[140px] flex items-center justify-center">
                <p className="text-base sm:text-lg md:text-xl text-gray-300 italic font-light leading-relaxed max-w-2xl">
                  "{testimonialsData[currentIndex].quote}"
                </p>
              </div>

              {/* Author Info */}
              <div className="flex flex-col sm:flex-row items-center gap-4 pt-4 border-t border-glass-border/30 w-full justify-center">
                {/* Avatar Badge */}
                <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-cyber-blue to-cyber-purple flex items-center justify-center font-mono font-bold text-cyber-darker shadow-[0_0_15px_rgba(0,240,255,0.3)]">
                  {testimonialsData[currentIndex].avatarSeed}
                </div>

                <div className="text-center sm:text-left">
                  <h4 className="font-bold text-white text-base tracking-wide">
                    {testimonialsData[currentIndex].author}
                  </h4>
                  <p className="text-xs font-mono text-cyber-blue/80">
                    {testimonialsData[currentIndex].role}
                  </p>
                  <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">
                    {testimonialsData[currentIndex].company}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={handlePrev}
            className="absolute top-1/2 -left-4 sm:-left-12 -translate-y-1/2 w-10 h-10 rounded-xl bg-cyber-darker border border-glass-border hover:border-cyber-blue text-gray-400 hover:text-cyber-blue flex items-center justify-center transition-all z-20 cursor-pointer shadow-lg active:scale-95"
            aria-label="Previous Testimonial"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={handleNext}
            className="absolute top-1/2 -right-4 sm:-right-12 -translate-y-1/2 w-10 h-10 rounded-xl bg-cyber-darker border border-glass-border hover:border-cyber-blue text-gray-400 hover:text-cyber-blue flex items-center justify-center transition-all z-20 cursor-pointer shadow-lg active:scale-95"
            aria-label="Next Testimonial"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Dots Navigation */}
        <div className="flex justify-center gap-2 pt-2 reveal-on-scroll">
          {testimonialsData.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 cursor-pointer ${
                currentIndex === index
                  ? 'bg-cyber-blue w-8 shadow-[0_0_10px_rgba(0,240,255,0.6)]'
                  : 'bg-cyber-gray/60 border border-glass-border hover:bg-gray-400'
              }`}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
