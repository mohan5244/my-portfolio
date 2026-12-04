import React, { useEffect, useState, useRef } from 'react';
import { Layers, Terminal, Database, Settings } from 'lucide-react';

interface Skill {
  name: string;
  level: number; // Percentage
  type: string;
}

export const Skills: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'all' | 'frontend' | 'programming' | 'database' | 'tools'>('all');
  const [shouldAnimate, setShouldAnimate] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  const skillsData: Skill[] = [
    // Frontend
    { name: 'React', level: 90, type: 'frontend' },
    { name: 'TypeScript', level: 85, type: 'frontend' },
    { name: 'JavaScript', level: 90, type: 'frontend' },
    { name: 'Next.js', level: 80, type: 'frontend' },
    { name: 'HTML5 / CSS3', level: 95, type: 'frontend' },
    { name: 'Tailwind CSS', level: 92, type: 'frontend' },
    
    // Programming
    { name: 'C Language', level: 85, type: 'programming' },
    { name: 'Python', level: 80, type: 'programming' },
    
    // Database
    { name: 'MySQL', level: 78, type: 'database' },
    { name: 'Relational Database Design', level: 82, type: 'database' },
    
    // Tools
    { name: 'Git & GitHub', level: 88, type: 'tools' },
    { name: 'VS Code', level: 95, type: 'tools' },
    { name: 'Docker / Linux Command Line', level: 70, type: 'tools' },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldAnimate(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const categories = [
    { id: 'all', name: 'All Skills', icon: null },
    { id: 'frontend', name: 'Frontend', icon: <Layers className="w-4 h-4" /> },
    { id: 'programming', name: 'Programming', icon: <Terminal className="w-4 h-4" /> },
    { id: 'database', name: 'Database', icon: <Database className="w-4 h-4" /> },
    { id: 'tools', name: 'Tools & Workspace', icon: <Settings className="w-4 h-4" /> },
  ] as const;

  const filteredSkills = activeCategory === 'all' 
    ? skillsData 
    : skillsData.filter(skill => skill.type === activeCategory);

  return (
    <section id="skills" ref={sectionRef} className="py-24 px-6 sm:px-8 relative scroll-mt-16">
      {/* Background glow backdrops */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-cyber-blue/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-12 relative z-10">
        {/* Section Heading */}
        <div className="text-center space-y-4 reveal-on-scroll">
          <h2 className="text-xs font-mono text-cyber-blue uppercase tracking-widest">
            02 // Technical_Skillset
          </h2>
          <h3 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Capabilities & <span className="text-gradient">Tools</span>
          </h3>
          <div className="w-16 h-1 bg-gradient-to-r from-cyber-blue to-cyber-purple mx-auto rounded-full" />
        </div>

        {/* Category Selector Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-3 reveal-on-scroll">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-sm font-medium font-mono tracking-wide flex items-center gap-2 transition-all duration-300 border ${
                activeCategory === cat.id
                  ? 'bg-cyber-blue/15 text-cyber-blue border-cyber-blue shadow-[0_0_15px_rgba(0,240,255,0.15)]'
                  : 'bg-cyber-gray/25 text-gray-400 border-glass-border hover:border-gray-500 hover:text-white'
              }`}
            >
              {cat.icon}
              <span>{cat.name}</span>
            </button>
          ))}
        </div>

        {/* Skills Bars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left pt-6 reveal-on-scroll">
          {filteredSkills.map((skill, idx) => (
            <div
              key={skill.name}
              className="glass-panel p-6 rounded-2xl space-y-3 relative overflow-hidden group hover:border-cyber-blue/40"
              style={{
                animationDelay: `${idx * 0.05}s`
              }}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-sm font-semibold text-white tracking-wide">
                  {skill.name}
                </span>
                <span className="font-mono text-xs font-bold text-cyber-blue">
                  {shouldAnimate ? `${skill.level}%` : '0%'}
                </span>
              </div>

              {/* Progress track */}
              <div className="w-full h-2.5 rounded-full bg-cyber-darker/80 border border-glass-border relative overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-cyber-blue to-cyber-purple-light transition-all duration-1000 ease-out shadow-[0_0_8px_rgba(0,240,255,0.5)]"
                  style={{
                    width: shouldAnimate ? `${skill.level}%` : '0%',
                  }}
                />
              </div>

              {/* Glowing core indicator */}
              <div 
                className="absolute top-0 right-0 w-24 h-24 bg-cyber-blue/5 rounded-full blur-xl pointer-events-none group-hover:bg-cyber-blue/10 transition-colors"
                style={{
                  transform: 'translate(30px, -30px)'
                }}
              />
            </div>
          ))}
        </div>

        {/* Additional Stats Overview */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-6 reveal-on-scroll">
          {[
            { label: 'FRONTEND EXPERT', value: 'React / Next' },
            { label: 'ALGORITHMS', value: 'C & Python' },
            { label: 'DATABASE CONTROLLERS', value: 'MySQL Engine' },
            { label: 'VERSION CONTROLS', value: 'Git Pipeline' }
          ].map((item, idx) => (
            <div key={idx} className="glass-panel p-5 rounded-2xl text-center space-y-2 border-glass-border hover:border-cyber-purple/40">
              <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">{item.label}</p>
              <p className="text-sm font-semibold text-white font-mono">{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
