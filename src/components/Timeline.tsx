import React, { useState } from 'react';
import { Briefcase, Award, CheckCircle2, ChevronRight } from 'lucide-react';

interface Milestone {
  id: number;
  period: string;
  role: string;
  titleSuffix: string;
  description: string;
  phase: string;
  achievements: string[];
  skills: string[];
  color: 'blue' | 'purple' | 'pink';
}

export const Timeline: React.FC = () => {
  const [selectedMilestone, setSelectedMilestone] = useState<number>(0);

  const milestones: Milestone[] = [
    {
      id: 0,
      period: 'Years 1 - 3',
      role: 'Junior Frontend Developer',
      titleSuffix: ' // Groundwork & Mastery',
      phase: 'Phase 01 // Foundation',
      description: 'Focus on mastering core Javascript, React lifecycles, UI rendering trees, and building reactive layouts with cross-browser fidelity.',
      achievements: [
        'Built 15+ highly responsive single page applications from scratch.',
        'Optimized client bundle sizes by 30% utilizing code-splitting and tree-shaking.',
        'Authored clean, reusable UI modules adopted by junior engineering pools.'
      ],
      skills: ['HTML/CSS', 'JavaScript', 'React', 'Git', 'Webpack'],
      color: 'blue'
    },
    {
      id: 1,
      period: 'Years 4 - 7',
      role: 'Senior Frontend Engineer',
      titleSuffix: ' // Architecture & Scale',
      phase: 'Phase 02 // Scale Expansion',
      description: 'Own module architectures, drive Next.js/SSR migrations, optimize core web vitals, and introduce TypeScript standardizations across development branches.',
      achievements: [
        'Migrated massive monolithic React app to Next.js, elevating Lighthouse scores from 65 to 95+.',
        'Led standard integration of TypeScript, reducing run-time errors by 45%.',
        'Implemented comprehensive design tokens, accelerating styling iteration speeds by 2x.'
      ],
      skills: ['TypeScript', 'Next.js', 'Tailwind CSS', 'Redux Toolkit', 'GraphQL'],
      color: 'purple'
    },
    {
      id: 2,
      period: 'Years 8 - 11',
      role: 'Frontend Tech Lead',
      titleSuffix: ' // Strategy & Leadership',
      phase: 'Phase 03 // Leadership Orbits',
      description: 'Coordinate multiple feature teams, design cross-system micro-frontends, run architectural review boards, and steer system security pipelines.',
      achievements: [
        'Orchestrated micro-frontend architecture allowing 4 separate teams to deploy independently.',
        'Mentored 10+ junior and senior engineers into tech lead positions.',
        'Created custom build/bundling pipelines reducing CI/CD pipeline runtimes by 40%.'
      ],
      skills: ['Micro-frontends', 'CI/CD Pipelines', 'AWS', 'Node.js', 'Docker'],
      color: 'pink'
    },
    {
      id: 3,
      period: 'Years 12 - 15+',
      role: 'Principal Frontend Developer',
      titleSuffix: ' // Vision & Innovation',
      phase: 'Phase 04 // Industry Horizon',
      description: 'Formulate global frontend blueprints, design AI-assisted user interface auto-rendering nodes, and champion advanced visual interactions using shaders and canvas models.',
      achievements: [
        'Pioneered AI auto-layout rendering mechanisms streamlining design-to-code translations.',
        'Established global frontend governance policies across 3 major product domains.',
        'Contributed as keynote speaker on futuristic interface standards at international conferences.'
      ],
      skills: ['AI Integrations', 'Rust (Tooling)', 'WebAssembly', 'WebGL/Three.js', 'Systems Design'],
      color: 'blue'
    }
  ];

  const activeColorClass = (color: Milestone['color']) => {
    switch (color) {
      case 'blue': return 'text-cyber-blue shadow-[0_0_15px_rgba(0,240,255,0.25)] border-cyber-blue/50';
      case 'purple': return 'text-cyber-purple-light shadow-[0_0_15px_rgba(199,125,255,0.25)] border-cyber-purple/50';
      case 'pink': return 'text-cyber-pink shadow-[0_0_15px_rgba(255,0,127,0.25)] border-cyber-pink/50';
    }
  };

  const activeMarkerBg = (color: Milestone['color']) => {
    switch (color) {
      case 'blue': return 'bg-cyber-blue shadow-[0_0_15px_rgba(0,240,255,0.6)]';
      case 'purple': return 'bg-cyber-purple-light shadow-[0_0_15px_rgba(199,125,255,0.6)]';
      case 'pink': return 'bg-cyber-pink shadow-[0_0_15px_rgba(255,0,127,0.6)]';
    }
  };

  return (
    <section id="timeline" className="py-24 px-6 sm:px-8 relative scroll-mt-16 bg-cyber-darker/30">
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] rounded-full bg-cyber-purple/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-16 relative z-10">
        {/* Section Heading */}
        <div className="text-center space-y-4 reveal-on-scroll">
          <h2 className="text-xs font-mono text-cyber-blue uppercase tracking-widest">
            03 // Career_Timeline_Simulation
          </h2>
          <h3 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Futuristic 15-Year <span className="text-gradient">Roadmap</span>
          </h3>
          <p className="text-sm text-gray-500 font-mono">
            *Click on the phases to explore targets, skills, and milestones*
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-cyber-blue to-cyber-purple mx-auto rounded-full" />
        </div>

        {/* Timeline Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Side: Milestones List Selector */}
          <div className="lg:col-span-5 space-y-4 text-left reveal-on-scroll">
            {milestones.map((m, idx) => (
              <button
                key={m.id}
                onClick={() => setSelectedMilestone(idx)}
                className={`w-full p-5 rounded-2xl border text-left transition-all duration-300 flex items-center justify-between group ${
                  selectedMilestone === idx
                    ? `glass-panel ${activeColorClass(m.color)}`
                    : 'bg-cyber-gray/10 border-glass-border hover:border-gray-500 hover:bg-cyber-gray/20'
                }`}
              >
                <div className="space-y-1">
                  <p className="text-xs font-mono text-gray-500">{m.phase}</p>
                  <h4 className={`text-lg font-bold group-hover:text-white transition-colors ${
                    selectedMilestone === idx ? 'text-white' : 'text-gray-300'
                  }`}>
                    {m.role}
                  </h4>
                  <p className="text-xs font-mono text-cyber-blue/80">{m.period}</p>
                </div>
                <div className={`w-8 h-8 rounded-lg border border-glass-border flex items-center justify-center transition-all ${
                  selectedMilestone === idx ? 'bg-cyber-blue/10 border-cyber-blue/30 text-cyber-blue' : 'text-gray-500 group-hover:text-white'
                }`}>
                  <ChevronRight className="w-4 h-4" />
                </div>
              </button>
            ))}
          </div>

          {/* Right Side: Active Milestone Details Showcase */}
          <div className="lg:col-span-7 glass-panel p-8 rounded-2xl text-left min-h-[460px] flex flex-col justify-between reveal-on-scroll">
            {/* Header info */}
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyber-purple/10 border border-cyber-purple/35 text-cyber-purple-light text-xs font-mono">
                  <Briefcase className="w-3.5 h-3.5" />
                  <span>{milestones[selectedMilestone].period}</span>
                </div>
                <span className="text-xs font-mono text-gray-500">
                  {milestones[selectedMilestone].phase}
                </span>
              </div>

              <div className="space-y-2">
                <h4 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  {milestones[selectedMilestone].role}
                  <span className="text-sm font-mono text-gray-500 font-normal">
                    {milestones[selectedMilestone].titleSuffix}
                  </span>
                </h4>
                <div className="w-full h-[1px] bg-glass-border" />
              </div>

              <p className="text-gray-300 text-base leading-relaxed font-light">
                {milestones[selectedMilestone].description}
              </p>

              {/* Fictional Milestones/Achievements list */}
              <div className="space-y-3">
                <h5 className="text-xs font-mono text-cyber-blue uppercase tracking-widest flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5" />
                  <span>Target_Achievements //</span>
                </h5>
                <ul className="space-y-2.5">
                  {milestones[selectedMilestone].achievements.map((ach, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-gray-400 font-light leading-relaxed">
                      <CheckCircle2 className={`w-4 h-4 mt-0.5 shrink-0 ${
                        milestones[selectedMilestone].color === 'blue' ? 'text-cyber-blue' :
                        milestones[selectedMilestone].color === 'purple' ? 'text-cyber-purple-light' :
                        'text-cyber-pink'
                      }`} />
                      <span>{ach}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Fictional master stack */}
            <div className="mt-8 pt-6 border-t border-glass-border space-y-3">
              <h5 className="text-xs font-mono text-gray-500 uppercase tracking-widest">
                Technology_Mastery_Targets:
              </h5>
              <div className="flex flex-wrap gap-2">
                {milestones[selectedMilestone].skills.map((skill, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 rounded-lg bg-cyber-darker border border-glass-border text-xs font-mono text-gray-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Visual Line Bar for Roadmap progress */}
        <div className="hidden md:flex items-center justify-between px-6 pt-12 relative">
          <div className="absolute top-1/2 left-0 w-full h-1 bg-cyber-gray/20 -translate-y-1/2 z-0" />
          <div
            className="absolute top-1/2 left-0 h-1 bg-gradient-to-r from-cyber-blue to-cyber-purple-light -translate-y-1/2 z-0 transition-all duration-500"
            style={{
              width: `${(selectedMilestone / (milestones.length - 1)) * 100}%`,
            }}
          />

          {milestones.map((m, idx) => (
            <button
              key={m.id}
              onClick={() => setSelectedMilestone(idx)}
              className="relative z-10 flex flex-col items-center gap-2"
            >
              <div className={`w-6 h-6 rounded-full border-2 transition-all duration-300 flex items-center justify-center ${
                selectedMilestone === idx
                  ? activeMarkerBg(m.color) + ' border-transparent'
                  : 'bg-cyber-dark border-glass-border hover:border-gray-400'
              }`}>
                <div className={`w-2 h-2 rounded-full ${selectedMilestone === idx ? 'bg-white' : 'bg-gray-600'}`} />
              </div>
              <span className={`text-xs font-mono transition-colors ${
                selectedMilestone === idx ? 'text-white font-bold' : 'text-gray-500'
              }`}>
                {m.period}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
