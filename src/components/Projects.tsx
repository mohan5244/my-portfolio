import React from 'react';
import { Github, ExternalLink, Sparkles, BarChart3, ShoppingCart, Laptop, Code2 } from 'lucide-react';

interface Project {
  title: string;
  category: string;
  description: string;
  tech: string[];
  github: string;
  live: string;
  icon: React.ReactNode;
  bgGradient: string;
}

export const Projects: React.FC = () => {
  const projectsData: Project[] = [
    {
      title: 'NexusAI Orchestrator',
      category: 'AI-Powered Application',
      description: 'An orchestration system managing autonomous multi-agent LLM systems with real-time token tracking, visual node builders, and pipeline diagnostics.',
      tech: ['React', 'TypeScript', 'Tailwind v4', 'Node.js', 'OpenAI API'],
      github: 'https://github.com',
      live: 'https://example.com',
      icon: <Sparkles className="w-6 h-6 text-cyber-blue animate-pulse-slow" />,
      bgGradient: 'from-cyber-blue/20 to-cyber-purple/5'
    },
    {
      title: 'Nova Analytics Console',
      category: 'Modern Dashboard',
      description: 'A premium SaaS monitoring hub compiling operating system process telemetry, custom CPU loads, network metrics, and logs with real-time charts.',
      tech: ['React', 'Vite', 'Recharts', 'Tailwind CSS', 'WebSockets'],
      github: 'https://github.com',
      live: 'https://example.com',
      icon: <BarChart3 className="w-6 h-6 text-cyber-purple-light" />,
      bgGradient: 'from-cyber-purple/20 to-cyber-pink/5'
    },
    {
      title: 'Equinox E-Marketplace',
      category: 'E-commerce Platform',
      description: 'A futuristic digital marketplace selling 3D assets, utilizing atomic state controls, high performance checkouts, and fully responsive item sliders.',
      tech: ['React', 'TypeScript', 'MySQL', 'Express', 'Stripe API'],
      github: 'https://github.com',
      live: 'https://example.com',
      icon: <ShoppingCart className="w-6 h-6 text-cyber-pink" />,
      bgGradient: 'from-cyber-pink/20 to-cyber-blue/5'
    },
    {
      title: 'Spectral Portfolio Engine',
      category: 'Portfolio Project',
      description: 'A modular, light-weight portfolio engine optimized with canvas-particle grids, cursor glows, and fluid scroll responses for aspiring developers.',
      tech: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Vercel'],
      github: 'https://github.com',
      live: 'https://example.com',
      icon: <Laptop className="w-6 h-6 text-cyber-blue" />,
      bgGradient: 'from-cyber-blue/15 to-cyber-purple/15'
    }
  ];

  return (
    <section id="projects" className="py-24 px-6 sm:px-8 relative scroll-mt-16">
      {/* Background radial glow */}
      <div className="absolute bottom-1/4 left-1/4 -translate-x-1/2 w-[450px] h-[450px] rounded-full bg-cyber-pink/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-16 relative z-10">
        {/* Section Heading */}
        <div className="text-center space-y-4 reveal-on-scroll">
          <h2 className="text-xs font-mono text-cyber-blue uppercase tracking-widest">
            04 // Selected_Works
          </h2>
          <h3 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Featured <span className="text-gradient">Projects</span>
          </h3>
          <div className="w-16 h-1 bg-gradient-to-r from-cyber-blue to-cyber-purple mx-auto rounded-full" />
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch text-left">
          {projectsData.map((project, idx) => (
            <div
              key={idx}
              className="glass-panel rounded-2xl overflow-hidden hover:translate-y-[-6px] transition-all duration-500 flex flex-col justify-between group hover:border-cyber-blue/30"
            >
              {/* Card visual showcase top header */}
              <div className={`p-8 bg-gradient-to-br ${project.bgGradient} border-b border-glass-border relative overflow-hidden flex items-center justify-between`}>
                <div className="relative z-10 w-12 h-12 rounded-xl bg-cyber-darker/70 border border-glass-border flex items-center justify-center">
                  {project.icon}
                </div>
                
                {/* Simulated Web Address bar mock */}
                <div className="absolute left-1/2 -translate-x-1/2 hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-md bg-cyber-darker/60 border border-glass-border text-[9px] font-mono text-gray-500 select-none">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyber-blue/40" />
                  <span>localhost:3000/{project.title.toLowerCase().replace(' ', '-')}</span>
                </div>

                <div className="flex gap-2">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="w-8 h-8 rounded-lg bg-cyber-darker/60 border border-glass-border hover:border-cyber-blue flex items-center justify-center text-gray-400 hover:text-cyber-blue transition-colors"
                    title="Source Code"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="w-8 h-8 rounded-lg bg-cyber-darker/60 border border-glass-border hover:border-cyber-blue flex items-center justify-center text-gray-400 hover:text-cyber-blue transition-colors"
                    title="Live Demo"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>

                {/* Cyber tech design background line grid */}
                <div className="absolute inset-0 opacity-10 pointer-events-none">
                  <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                      <pattern id={`grid-${idx}`} width="20" height="20" patternUnits="userSpaceOnUse">
                        <path d="M 20 0 L 0 0 0 20" fill="none" stroke="white" strokeWidth="0.5"/>
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill={`url(#grid-${idx})`} />
                  </svg>
                </div>
              </div>

              {/* Card body detail */}
              <div className="p-8 space-y-6 flex-grow flex flex-col justify-between">
                <div className="space-y-3">
                  <p className="text-xs font-mono text-cyber-blue uppercase tracking-widest">
                    {project.category}
                  </p>
                  <h4 className="text-xl font-bold text-white group-hover:text-cyber-blue transition-colors tracking-wide">
                    {project.title}
                  </h4>
                  <p className="text-sm text-gray-400 leading-relaxed font-light">
                    {project.description}
                  </p>
                </div>

                <div className="space-y-4">
                  {/* Technology Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {project.tech.map((t, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded bg-cyber-gray/20 border border-glass-border text-[10px] font-mono text-gray-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Fictional console tag */}
                  <div className="flex items-center gap-1.5 text-[10px] font-mono text-gray-500 pt-2 border-t border-glass-border/30">
                    <Code2 className="w-3.5 h-3.5" />
                    <span>status // code_reviewed_and_compiled</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
