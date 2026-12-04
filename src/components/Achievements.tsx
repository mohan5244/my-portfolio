import React from 'react';
import { Award, ShieldCheck, Star, Sparkles, ExternalLink, Cpu } from 'lucide-react';

interface Achievement {
  title: string;
  issuer: string;
  credentialId?: string;
  details: string;
  stars?: number;
  tags: string[];
  icon: React.ReactNode;
}

export const Achievements: React.FC = () => {
  const achievementsData: Achievement[] = [
    {
      title: 'HackerRank 3-Star in C Language',
      issuer: 'HackerRank Platform',
      details: 'Demonstrated proficiency in intermediate C structures, memory allocations, pointer operations, array manipulation, and analytical sorting processes.',
      stars: 3,
      tags: ['C Programming', 'Pointers & Memory', 'Data Algorithms'],
      icon: <Award className="w-6 h-6 text-cyber-blue" />
    },
    {
      title: 'HackerRank 3-Star in Python',
      issuer: 'HackerRank Platform',
      details: 'Proven comprehension of core python scripting, object-oriented concepts, nested data mapping, generators, decorators, and basic automation pipelines.',
      stars: 3,
      tags: ['Python 3', 'OOP Concepts', 'Data Structures'],
      icon: <Award className="w-6 h-6 text-cyber-purple-light" />
    },
    {
      title: 'AI Industry Program Certification',
      issuer: 'Advanced Tech & AI Academy',
      credentialId: 'CRED-AI-2026-X8',
      details: 'Acquired deep fundamentals in neural network constructions, ML deployment pipelines, natural language models, and AI alignment mechanisms.',
      tags: ['Machine Learning', 'LLMs', 'Neural Networks', 'AI Ethics'],
      icon: <Cpu className="w-6 h-6 text-cyber-pink animate-pulse-slow" />
    },
    {
      title: 'Academic Excellence Honors',
      issuer: 'Madanapalle Institute of Technology & Science',
      details: 'Recognized for consistent outstanding performance and academic integrity in core B.Tech Computer Science modules, keeping an 8.7 CGPA average.',
      tags: ['B.Tech CSE', 'Dean List Candidate', 'High Academic Score'],
      icon: <ShieldCheck className="w-6 h-6 text-cyber-blue" />
    }
  ];

  return (
    <section id="achievements" className="py-24 px-6 sm:px-8 relative scroll-mt-16 bg-cyber-darker/20">
      {/* Glow backgrounds */}
      <div className="absolute top-1/2 right-1/4 w-[350px] h-[350px] rounded-full bg-cyber-purple/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-16 relative z-10">
        {/* Section Heading */}
        <div className="text-center space-y-4 reveal-on-scroll">
          <h2 className="text-xs font-mono text-cyber-blue uppercase tracking-widest">
            05 // Validations_And_Awards
          </h2>
          <h3 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Achievements & <span className="text-gradient">Certifications</span>
          </h3>
          <div className="w-16 h-1 bg-gradient-to-r from-cyber-blue to-cyber-purple mx-auto rounded-full" />
        </div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch text-left">
          {achievementsData.map((item, idx) => (
            <div
              key={idx}
              className="glass-panel p-8 rounded-2xl flex flex-col justify-between space-y-6 hover:translate-y-[-4px] transition-all duration-300 relative group hover:border-cyber-purple/40"
            >
              <div className="space-y-4">
                {/* Header Icon + Title */}
                <div className="flex items-center justify-between gap-4">
                  <div className="w-12 h-12 rounded-xl bg-cyber-darker/60 border border-glass-border flex items-center justify-center">
                    {item.icon}
                  </div>
                  {item.stars && (
                    <div className="flex gap-1.5 px-3 py-1 rounded-lg bg-cyber-blue/10 border border-cyber-blue/35">
                      {[...Array(item.stars)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-cyber-blue text-cyber-blue" />
                      ))}
                    </div>
                  )}
                  {item.credentialId && (
                    <span className="font-mono text-[9px] text-cyber-pink border border-cyber-pink/35 px-2 py-0.5 rounded bg-cyber-pink/5 uppercase tracking-wider">
                      Verify Code: {item.credentialId}
                    </span>
                  )}
                </div>

                <div className="space-y-1">
                  <h4 className="text-lg font-bold text-white tracking-wide group-hover:text-cyber-blue transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-xs font-mono text-gray-500">{item.issuer}</p>
                </div>

                <p className="text-sm text-gray-400 leading-relaxed font-light">
                  {item.details}
                </p>
              </div>

              {/* Bottom Info Tags */}
              <div className="space-y-4 pt-4 border-t border-glass-border/30">
                <div className="flex flex-wrap gap-1.5">
                  {item.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 rounded bg-cyber-gray/25 border border-glass-border text-[9px] font-mono text-gray-400 group-hover:text-gray-200 transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Simulated Verification Command */}
                <div className="flex items-center justify-between text-[10px] font-mono text-gray-500 pt-1">
                  <span className="flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-cyber-blue" />
                    <span>hackerRank.verify(user_id)</span>
                  </span>
                  <a
                    href="https://hackerrank.com"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1 hover:text-cyber-blue transition-colors"
                  >
                    <span>View Node</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              {/* Top background corner neon design */}
              <div
                className="absolute top-0 right-0 w-16 h-16 pointer-events-none opacity-5 transition-opacity group-hover:opacity-10"
                style={{
                  background: 'radial-gradient(circle, var(--color-cyber-purple) 0%, transparent 70%)',
                  transform: 'translate(10px, -10px)'
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
