import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiGithub, FiExternalLink, FiCheckCircle } from 'react-icons/fi';
import { SiFigma } from 'react-icons/si';
import { projects } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

type FilterType = 'All' | 'Dev' | 'UI/UX';

export const Projects: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const devSectionRef = useRef<HTMLDivElement>(null);
  const figmaSectionRef = useRef<HTMLDivElement>(null);

  const [activeFilter, setActiveFilter] = useState<FilterType>('All');

  const devProjects = projects.filter(p => p.category !== 'UI/UX');
  const figmaProjects = projects.filter(p => p.category === 'UI/UX');

  const showDev = activeFilter === 'All' || activeFilter === 'Dev';
  const showFigma = activeFilter === 'All' || activeFilter === 'UI/UX';

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headerRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0, duration: 0.8,
          scrollTrigger: { trigger: headerRef.current, start: 'top 85%' },
        }
      );

      // Animate featured dev project cards
      gsap.fromTo(
        '.dev-project-card',
        { opacity: 0, y: 60 },
        {
          opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.2,
          scrollTrigger: { trigger: devSectionRef.current, start: 'top 75%' },
        }
      );

      // Animate figma cards
      gsap.fromTo(
        '.figma-project-card',
        { opacity: 0, y: 50, scale: 0.96 },
        {
          opacity: 1, y: 0, scale: 1, duration: 0.8, ease: 'power3.out', stagger: 0.15,
          scrollTrigger: { trigger: figmaSectionRef.current, start: 'top 80%' },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [activeFilter]);

  const filterTabs: { label: string; value: FilterType }[] = [
    { label: 'All Projects', value: 'All' },
    { label: 'Dev Projects', value: 'Dev' },
    { label: 'UI/UX Designs', value: 'UI/UX' },
  ];

  const categoryColor: Record<string, string> = {
    'Full Stack': 'bg-blue-500',
    'Frontend': 'bg-emerald-500',
    'Backend': 'bg-purple-500',
    'Mobile': 'bg-pink-500',
    'UI/UX': 'bg-violet-500',
  };

  return (
    <section id="projects" ref={sectionRef} className="py-24 relative w-full overflow-hidden z-10 bg-secondary">
      <div className="max-w-7xl mx-auto px-6 md:px-12">

        {/* ── Section Header ── */}
        <div ref={headerRef} className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs uppercase tracking-widest font-extrabold text-primary px-3 py-1 bg-orange-100 dark:bg-orange-500/10 rounded-full">
            Portfolio
          </span>
          <h2 className="text-3xl md:text-5xl font-bold font-display text-text-primary mt-4">
            Projects & Designs
          </h2>
          <p className="text-zinc-500 dark:text-zinc-400 text-sm md:text-base mt-3">
            A blend of full-stack engineering and thoughtful UI/UX design.
          </p>
          <div className="w-16 h-1 bg-primary mx-auto mt-4 rounded-full" />
        </div>

        {/* ── Filter Tabs ── */}
        <div className="flex justify-center gap-2 mb-14 flex-wrap">
          {filterTabs.map((tab) => (
            <button
              key={tab.value}
              onClick={() => setActiveFilter(tab.value)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 border ${
                activeFilter === tab.value
                  ? 'bg-primary text-white border-primary shadow-lg shadow-orange-500/25'
                  : 'bg-transparent border-zinc-200 dark:border-zinc-700 text-zinc-500 dark:text-zinc-400 hover:border-primary hover:text-primary'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* ══════════════════════════════════════════
            ── Dev Projects ─ Split Card Layout ──
        ══════════════════════════════════════════ */}
        {showDev && (
          <div ref={devSectionRef} className="space-y-8 mb-20">
            <div className="flex items-center gap-3 mb-8">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <h3 className="text-xs uppercase tracking-widest font-extrabold text-zinc-400 dark:text-zinc-500">
                Development Projects
              </h3>
            </div>
            {devProjects.map((project, idx) => (
              <div
                key={project.id}
                className={`dev-project-card glass-card rounded-3xl overflow-hidden border border-zinc-200 dark:border-zinc-800 shadow-xl shadow-orange-500/5 grid grid-cols-1 lg:grid-cols-12 gap-0 group`}
              >
                {/* Image Side — alternates L/R */}
                <div className={`lg:col-span-5 relative aspect-video lg:aspect-auto overflow-hidden bg-zinc-100 dark:bg-zinc-850 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/70 to-transparent p-6 flex items-end">
                    <span className={`px-3 py-1 text-xs font-bold text-white rounded-full uppercase tracking-wider ${categoryColor[project.category] ?? 'bg-primary'}`}>
                      {project.category}
                    </span>
                  </div>
                </div>

                {/* Info Side */}
                <div className={`lg:col-span-7 p-8 md:p-10 flex flex-col justify-between ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <div>
                    <h3 className="text-xl md:text-2xl font-bold font-display text-text-primary mb-3 group-hover:text-primary transition-colors">
                      {project.title.split('—')[0].trim()}
                      {project.title.includes('—') && (
                        <span className="text-zinc-400 dark:text-zinc-500 font-normal"> — {project.title.split('—')[1]?.trim()}</span>
                      )}
                    </h3>
                    <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed mb-5">
                      {project.description}
                    </p>

                    {/* Features */}
                    <ul className="space-y-2 mb-6">
                      {project.features.map((feat, i) => (
                        <li key={i} className="flex items-start space-x-2.5 text-zinc-600 dark:text-zinc-300 text-xs md:text-sm">
                          <FiCheckCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span key={tag} className="px-2.5 py-1 text-xs font-semibold text-zinc-600 dark:text-zinc-400 bg-zinc-100 dark:bg-zinc-800 rounded-full">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-3 pt-5 mt-5 border-t border-zinc-100 dark:border-zinc-800/50">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-2.5 px-5 bg-primary hover:bg-primary-dark text-white rounded-xl text-xs font-bold transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-orange-500/15"
                    >
                      <FiExternalLink className="w-4 h-4" />
                      Live Demo
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-2.5 px-5 bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-900 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800 rounded-xl text-xs font-bold transition-all duration-300 flex items-center justify-center gap-2"
                    >
                      <FiGithub className="w-4 h-4" />
                      GitHub
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ══════════════════════════════════════════
            ── Figma Design Projects ─ Grid Layout ──
        ══════════════════════════════════════════ */}
        {showFigma && (
          <div ref={figmaSectionRef}>
            <div className="flex items-center gap-3 mb-8">
              <span className="w-2 h-2 rounded-full bg-violet-500 animate-pulse" />
              <h3 className="text-xs uppercase tracking-widest font-extrabold text-zinc-400 dark:text-zinc-500">
                UI/UX Design Projects — Figma
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {figmaProjects.map((project) => (
                <div
                  key={project.id}
                  className="figma-project-card glass-card rounded-3xl overflow-hidden border border-violet-200/60 dark:border-violet-500/20 shadow-xl shadow-violet-500/5 group flex flex-col"
                >
                  {/* Image */}
                  <div className="relative aspect-video overflow-hidden bg-zinc-100 dark:bg-zinc-850">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/75 to-transparent p-5 flex items-end justify-between">
                      <span className="px-3 py-1 text-xs font-bold text-white bg-violet-600 rounded-full uppercase tracking-wider flex items-center gap-1.5">
                        <SiFigma className="w-3 h-3" /> Figma Design
                      </span>
                    </div>
                  </div>

                  {/* Info */}
                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="text-lg font-bold font-display text-text-primary mb-2 group-hover:text-violet-500 transition-colors">
                      {project.title.split('—')[0].trim()}
                      {project.title.includes('—') && (
                        <span className="text-zinc-400 dark:text-zinc-500 font-normal"> — {project.title.split('—')[1]?.trim()}</span>
                      )}
                    </h3>
                    <p className="text-zinc-500 dark:text-zinc-400 text-xs leading-relaxed mb-4 flex-1">
                      {project.description}
                    </p>

                    {/* Features (compact) */}
                    <ul className="space-y-1.5 mb-4">
                      {project.features.map((feat, i) => (
                        <li key={i} className="flex items-start space-x-2 text-zinc-600 dark:text-zinc-300 text-xs">
                          <FiCheckCircle className="w-3.5 h-3.5 text-violet-500 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {project.tags.map((tag) => (
                        <span key={tag} className="px-2.5 py-1 text-xs font-semibold text-violet-700 dark:text-violet-300 bg-violet-100 dark:bg-violet-500/10 rounded-full">
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Figma CTA */}
                    <a
                      href={project.figmaUrl ?? project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2.5 px-5 bg-violet-600 hover:bg-violet-700 text-white rounded-xl text-xs font-bold transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-violet-500/20"
                    >
                      <SiFigma className="w-4 h-4" />
                      View in Figma
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </section>
  );
};

export default Projects;
