import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { educationList } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export const Education: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header Animation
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

      // Timeline items staggered zoom
      const cards = timelineRef.current?.querySelectorAll('.education-card');
      if (cards && cards.length > 0) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.2,
            scrollTrigger: {
              trigger: timelineRef.current,
              start: 'top 80%',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="education" ref={sectionRef} className="py-24 relative w-full overflow-hidden z-10 bg-secondary">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div ref={headerRef} className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest font-extrabold text-primary px-3 py-1 bg-orange-100 dark:bg-orange-500/10 rounded-full">
            Academics
          </span>
          <h2 className="text-3xl md:text-5xl font-bold font-display text-text-primary mt-4">
            Education
          </h2>
          <div className="w-16 h-1 bg-primary mx-auto mt-4 rounded-full" />
        </div>

        {/* Timeline List */}
        <div ref={timelineRef} className="max-w-3xl mx-auto relative border-l border-zinc-200 dark:border-zinc-800 ml-4 md:ml-8 py-2">
          {educationList.map((edu) => (
            <div key={edu.id} className="education-card mb-12 ml-8 relative">
              {/* Timeline Bullet indicator */}
              <span className="absolute -left-[39px] top-1.5 w-5 h-5 rounded-full bg-white dark:bg-zinc-900 border-2 border-primary shadow-sm flex items-center justify-center">
                <span className="w-2.5 h-2.5 bg-primary rounded-full" />
              </span>

              {/* Card Container */}
              <div className="glass-card hover:border-primary p-6 md:p-8 rounded-3xl transition-all duration-300 shadow-sm shadow-orange-500/5">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 gap-2">
                  <span className="inline-block px-3 py-0.5 text-xs font-bold text-primary bg-orange-100 dark:bg-orange-500/10 rounded-full">
                    {edu.duration}
                  </span>
                  <span className="text-sm font-extrabold text-primary font-display">
                    {edu.grade}
                  </span>
                </div>

                <h3 className="text-xl font-bold font-display text-text-primary mb-1">
                  {edu.degree}
                </h3>
                
                <p className="text-zinc-500 dark:text-zinc-400 text-sm">
                  {edu.institution}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
