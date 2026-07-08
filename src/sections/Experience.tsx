import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { experiences } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export const Experience: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo(
        headerRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: headerRef.current,
            start: 'top 80%',
          },
        }
      );

      // Central line vertical growth animation
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: timelineRef.current,
              start: 'top 70%',
              end: 'bottom 85%',
              scrub: true,
            },
          }
        );
      }

      // Timeline entry slide-ins
      const entries = timelineRef.current?.querySelectorAll('.timeline-entry');
      if (entries) {
        entries.forEach((entry) => {
          const side = entry.getAttribute('data-side');
          const slideInX = side === 'left' ? -60 : 60;

          gsap.fromTo(
            entry.querySelectorAll('.timeline-content-card'),
            { opacity: 0, x: slideInX },
            {
              opacity: 1,
              x: 0,
              duration: 0.8,
              scrollTrigger: {
                trigger: entry,
                start: 'top 75%',
              },
            }
          );

          // Animate the icon/bullet zoom-in
          gsap.fromTo(
            entry.querySelectorAll('.timeline-bullet'),
            { opacity: 0, scale: 0 },
            {
              opacity: 1,
              scale: 1,
              duration: 0.5,
              ease: 'back.out(2)',
              scrollTrigger: {
                trigger: entry,
                start: 'top 75%',
              },
            }
          );
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" ref={sectionRef} className="py-24 relative w-full overflow-hidden z-10 bg-primary-bg">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div ref={headerRef} className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest font-extrabold text-primary px-3 py-1 bg-orange-100 dark:bg-orange-500/10 rounded-full">
            History
          </span>
          <h2 className="text-3xl md:text-5xl font-bold font-display text-text-primary mt-4">
            Work Experience
          </h2>
          <div className="w-16 h-1 bg-primary mx-auto mt-4 rounded-full" />
        </div>

        {/* Timeline Container */}
        <div ref={timelineRef} className="relative max-w-5xl mx-auto">
          {/* Vertical Central Line (visible on desktop) */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-zinc-200 dark:bg-zinc-800 -translate-x-1/2 hidden md:block">
            <div
              ref={lineRef}
              className="w-full h-full bg-primary origin-top scale-y-0"
              style={{ transformOrigin: 'top' }}
            />
          </div>

          {/* Experience list */}
          <div className="space-y-12">
            {experiences.map((exp, idx) => {
              const isEven = idx % 2 === 0;
              const side = isEven ? 'left' : 'right';

              return (
                <div
                  key={exp.id}
                  className="timeline-entry relative flex flex-col md:flex-row md:justify-between items-start md:items-center w-full animate-fade-in"
                  data-side={side}
                >
                  {/* Left Side (Desktop) */}
                  <div className={`w-full md:w-[45%] order-2 md:order-1 ${isEven ? 'hidden md:block md:text-right' : 'md:opacity-0 pointer-events-none hidden md:block'}`}>
                    {!isEven && <div className="h-4" />}
                    {isEven && (
                      <div className="timeline-content-card glass-card p-6 md:p-8 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm hover:border-primary transition-all duration-300">
                        <span className="inline-block px-3 py-0.5 text-xs font-bold text-primary bg-orange-100 dark:bg-orange-500/10 rounded-full mb-3">
                          {exp.duration}
                        </span>
                        <h3 className="text-xl font-bold font-display text-text-primary">{exp.role}</h3>
                        <h4 className="text-sm font-semibold text-zinc-500 mb-4">{exp.company}</h4>
                        
                        {/* Responsibilities list */}
                        <ul className="space-y-2 text-zinc-655 dark:text-zinc-400 text-xs md:text-sm md:text-right text-left list-none pl-0 mb-6">
                          {exp.description.map((desc, dIdx) => (
                            <li key={dIdx} className="relative md:pr-4 pr-0 pl-4 md:pl-0">
                              <span className="absolute left-0 md:left-auto md:right-0 top-2 w-1.5 h-1.5 rounded-full bg-primary" />
                              {desc}
                            </li>
                          ))}
                        </ul>

                        {/* Tech Used Badges */}
                        <div className="flex flex-wrap md:justify-end gap-1.5 pt-2">
                          {exp.techUsed.map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-0.5 text-[10px] font-bold text-zinc-500 dark:text-zinc-450 bg-zinc-100 dark:bg-zinc-800 rounded-full"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Bullet Node (Center on desktop, left on mobile) */}
                  <div className="absolute left-8 md:left-1/2 top-4 md:top-auto w-12 h-12 rounded-full bg-white dark:bg-zinc-900 border-2 border-zinc-200 dark:border-zinc-800 flex items-center justify-center -translate-x-1/2 z-10 shadow-md timeline-bullet order-1">
                    <span className="font-display font-extrabold text-xs text-primary">
                      {exp.logoText}
                    </span>
                  </div>

                  {/* Right Side (Desktop) */}
                  <div className={`w-full md:w-[45%] pl-16 md:pl-0 order-3 md:order-3 ${!isEven ? 'text-left' : 'md:opacity-0 pointer-events-none hidden md:block'}`}>
                    {isEven && <div className="h-4" />}
                    {!isEven && (
                      <div className="timeline-content-card glass-card p-6 md:p-8 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm hover:border-primary transition-all duration-300">
                        <span className="inline-block px-3 py-0.5 text-xs font-bold text-primary bg-orange-100 dark:bg-orange-500/10 rounded-full mb-3">
                          {exp.duration}
                        </span>
                        <h3 className="text-xl font-bold font-display text-text-primary">{exp.role}</h3>
                        <h4 className="text-sm font-semibold text-zinc-500 mb-4">{exp.company}</h4>
                        
                        {/* Responsibilities list */}
                        <ul className="space-y-2 text-zinc-655 dark:text-zinc-400 text-xs md:text-sm list-none pl-0 mb-6">
                          {exp.description.map((desc, dIdx) => (
                            <li key={dIdx} className="relative pl-4">
                              <span className="absolute left-0 top-2 w-1.5 h-1.5 rounded-full bg-primary" />
                              {desc}
                            </li>
                          ))}
                        </ul>

                        {/* Tech Used Badges */}
                        <div className="flex flex-wrap gap-1.5 pt-2">
                          {exp.techUsed.map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-0.5 text-[10px] font-bold text-zinc-500 dark:text-zinc-450 bg-zinc-100 dark:bg-zinc-800 rounded-full"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Mobile-only view for Even elements (since the alternating divs are hidden by class hidden md:block above) */}
                  <div className="w-full pl-16 md:hidden order-3 mt-4 mb-4">
                    {isEven && (
                      <div className="timeline-content-card glass-card p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
                        <span className="inline-block px-3 py-0.5 text-xs font-bold text-primary bg-orange-100 dark:bg-orange-500/10 rounded-full mb-3">
                          {exp.duration}
                        </span>
                        <h3 className="text-lg font-bold font-display text-text-primary">{exp.role}</h3>
                        <h4 className="text-sm font-semibold text-zinc-500 mb-4">{exp.company}</h4>
                        
                        {/* Responsibilities list */}
                        <ul className="space-y-2 text-zinc-655 dark:text-zinc-400 text-xs md:text-sm list-none pl-0 mb-6">
                          {exp.description.map((desc, dIdx) => (
                            <li key={dIdx} className="relative pl-4">
                              <span className="absolute left-0 top-2 w-1.5 h-1.5 rounded-full bg-primary" />
                              {desc}
                            </li>
                          ))}
                        </ul>

                        {/* Tech Used Badges */}
                        <div className="flex flex-wrap gap-1.5 pt-2">
                          {exp.techUsed.map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-0.5 text-[10px] font-bold text-zinc-500 dark:text-zinc-450 bg-zinc-100 dark:bg-zinc-800 rounded-full"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
