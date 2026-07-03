import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiAward } from 'react-icons/fi';
import { achievementsList } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export const Achievements: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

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

      // Cards staggered reveal
      const cards = gridRef.current?.querySelectorAll('.achievement-card');
      if (cards && cards.length > 0) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.15,
            scrollTrigger: {
              trigger: gridRef.current,
              start: 'top 80%',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Filter competitions
  const competitions = achievementsList.filter(
    (item) => item.category === 'Competition'
  );

  return (
    <section id="achievements" ref={sectionRef} className="py-24 relative w-full overflow-hidden z-10 bg-primary-bg">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div ref={headerRef} className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest font-extrabold text-primary px-3 py-1 bg-orange-100 dark:bg-orange-500/10 rounded-full">
            Honors
          </span>
          <h2 className="text-3xl md:text-5xl font-bold font-display text-text-primary mt-4">
            Key Achievements
          </h2>
          <div className="w-16 h-1 bg-primary mx-auto mt-4 rounded-full" />
        </div>

        {/* Achievements Grid */}
        <div 
          ref={gridRef} 
          className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto"
        >
          {competitions.map((ach) => (
            <div
              key={ach.id}
              className="achievement-card glass-card hover:border-primary group p-8 rounded-3xl border border-zinc-200 dark:border-zinc-800 transition-all duration-300 hover:shadow-xl hover:shadow-orange-500/5 relative overflow-hidden flex flex-col justify-between"
            >
              {/* Radial gradient background hover glow */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />

              <div>
                {/* Dynamic Icon */}
                <div className="p-4 bg-zinc-100 dark:bg-zinc-800 rounded-2xl inline-block mb-6 group-hover:bg-primary/10 group-hover:text-primary transition-all duration-300 text-zinc-500">
                  <FiAward className="w-6 h-6" />
                </div>

                <h3 className="text-xl font-bold font-display text-text-primary mb-3 group-hover:text-primary transition-colors">
                  {ach.title}
                </h3>

                <p className="text-zinc-550 dark:text-zinc-400 text-sm leading-relaxed">
                  {ach.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
