import React from 'react';
import { GraduationCap, Award, Users, BookOpen, Brain, Terminal } from 'lucide-react';

export const About: React.FC = () => {
  const qualities = [
    {
      icon: <GraduationCap className="w-6 h-6 text-cyber-blue" />,
      title: 'B.Tech CSE Student',
      description: 'Currently pursuing Computer Science Engineering at Madanapalle Institute of Technology & Science (MITS).',
    },
    {
      icon: <Award className="w-6 h-6 text-cyber-pink" />,
      title: 'Academic Excellence',
      description: 'Maintaining a strong academic record with an aggregate CGPA of 8.7 / 10.',
    },
    {
      icon: <Users className="w-6 h-6 text-cyber-purple-light" />,
      title: 'Leadership Qualities',
      description: 'Collaborative team player with experience coordinating projects and organizing tech events.',
    },
    {
      icon: <Brain className="w-6 h-6 text-cyber-blue" />,
      title: 'Analytical Thinker',
      description: 'Passionate about algorithm development and solving complex, multi-threaded problems.',
    },
  ];

  return (
    <section id="about" className="py-24 px-6 sm:px-8 relative scroll-mt-16">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Section Heading */}
        <div className="text-center space-y-4 reveal-on-scroll">
          <h2 className="text-xs font-mono text-cyber-blue uppercase tracking-widest">
            01 // Profile_Summary
          </h2>
          <h3 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            About <span className="text-gradient">Mohan Krishna</span>
          </h3>
          <div className="w-16 h-1 bg-gradient-to-r from-cyber-blue to-cyber-purple mx-auto rounded-full" />
        </div>

        {/* Asymmetric Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Panel: Narrative Bio */}
          <div className="lg:col-span-5 glass-panel p-8 rounded-2xl flex flex-col justify-between space-y-8 reveal-on-scroll">
            <div className="space-y-6">
              <div className="flex items-center gap-2 text-cyber-blue">
                <Terminal className="w-5 h-5" />
                <span className="font-mono text-sm font-semibold">sys.init()</span>
              </div>
              <h4 className="text-2xl font-bold text-white">Engineering the Future of Web</h4>
              <p className="text-gray-400 leading-relaxed font-light">
                Hello! I am Mohan Krishna Chilamakuri, an enthusiastic Computer Science Engineering
                student driven by a dedication to crafting pristine, highly-optimized web applications. 
                My focus centers on combining clean backend systems with highly aesthetic, interactive
                user interfaces.
              </p>
              <p className="text-gray-400 leading-relaxed font-light">
                My academic journey at Madanapalle Institute of Technology & Science has grounded me
                deeply in critical computational disciplines like operating systems, database management, 
                and artificial intelligence.
              </p>
            </div>

            <div className="pt-6 border-t border-glass-border flex justify-between items-center text-left">
              <div>
                <p className="text-2xl font-bold text-cyber-blue">8.7</p>
                <p className="text-xs font-mono text-gray-500 uppercase">Current CGPA</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-cyber-purple-light">B.Tech</p>
                <p className="text-xs font-mono text-gray-500 uppercase">CSE Specialization</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-cyber-pink">MITS</p>
                <p className="text-xs font-mono text-gray-500 uppercase">Institution</p>
              </div>
            </div>
          </div>

          {/* Right Panel: Qualities Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 reveal-on-scroll">
            {qualities.map((quality, idx) => (
              <div
                key={idx}
                className="glass-panel p-6 rounded-2xl space-y-4 hover:translate-y-[-4px] transition-all duration-300 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-cyber-darker/60 border border-glass-border flex items-center justify-center shadow-inner">
                    {quality.icon}
                  </div>
                  <h5 className="text-lg font-semibold text-white tracking-wide">{quality.title}</h5>
                  <p className="text-sm text-gray-400 leading-relaxed font-light">
                    {quality.description}
                  </p>
                </div>
                <div className="pt-4 flex items-center gap-1.5 text-xs font-mono text-cyber-blue/80">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Module_{idx + 1}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Technical Domain Scope */}
        <div className="glass-panel p-8 rounded-2xl reveal-on-scroll text-left">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div className="space-y-2">
              <h5 className="text-lg font-bold text-white tracking-wide">Primary Academic focus & Interests</h5>
              <p className="text-sm text-gray-400 max-w-2xl font-light">
                Leveraging core Computer Science theories in operating systems, multi-threading, database integrity, 
                and neural networks to architecture scalable, highly interactive client-side web infrastructures.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {['Frontend Design', 'Software Engineering', 'AI Pipelines', 'Operating Systems', 'Data Structures'].map((tag, idx) => (
                <span
                  key={idx}
                  className="px-3.5 py-1.5 rounded-lg bg-cyber-darker border border-glass-border text-xs font-mono text-gray-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
