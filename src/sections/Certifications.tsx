import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiCpu, FiClock, FiCheckCircle } from 'react-icons/fi';
import { certificationsList } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export const Certifications: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header entrance animation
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

      // Certification cards staggered reveal
      const cards = gridRef.current?.querySelectorAll('.certification-card');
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

  return (
    <section id="certifications" ref={sectionRef} className="py-24 relative w-full overflow-hidden z-10 bg-primary-bg">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div ref={headerRef} className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest font-extrabold text-primary px-3 py-1 bg-orange-100 dark:bg-orange-500/10 rounded-full">
            Specialization & Credentials
          </span>
          <h2 className="text-3xl md:text-5xl font-bold font-display text-text-primary mt-4">
            Certifications
          </h2>
          <div className="w-16 h-1 bg-primary mx-auto mt-4 rounded-full" />
        </div>

        {/* Certifications Grid */}
        <div
          ref={gridRef}
          className="max-w-4xl mx-auto grid grid-cols-1 gap-8"
        >
          {certificationsList.map((cert) => (
            <div
              key={cert.id}
              className="certification-card glass-card hover:border-primary group p-8 md:p-10 rounded-3xl border border-zinc-200 dark:border-zinc-800 transition-all duration-300 hover:shadow-xl hover:shadow-orange-500/5 relative overflow-hidden flex flex-col justify-between"
            >
              {/* Glowing Background Hover Effect */}
              <div className="absolute top-0 right-0 w-48 h-48 bg-primary/5 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />

              <div>
                {/* Header Meta: Status & Institution */}
                <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                  <div className="flex items-center space-x-3">
                    <div className="p-3 bg-primary/10 rounded-2xl text-primary">
                      <FiCpu className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-xs font-semibold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider block">
                        Issuing Body
                      </span>
                      <span className="text-sm font-bold text-text-primary font-display">
                        {cert.issuer}
                      </span>
                    </div>
                  </div>

                  {/* Status & Timeline Badge */}
                  <div className="flex items-center space-x-2">
                    <span className="inline-flex items-center px-3 py-1 text-xs font-bold text-amber-600 dark:text-amber-400 bg-amber-100 dark:bg-amber-500/10 rounded-full border border-amber-200 dark:border-amber-500/20">
                      <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse mr-2" />
                      {cert.status}
                    </span>
                    {cert.expectedCompletion && (
                      <span className="inline-flex items-center px-3 py-1 text-xs font-semibold text-zinc-600 dark:text-zinc-400 bg-zinc-100 dark:bg-zinc-800 rounded-full">
                        <FiClock className="w-3.5 h-3.5 mr-1.5 text-primary" />
                        {cert.expectedCompletion}
                      </span>
                    )}
                  </div>
                </div>

                {/* Course Title */}
                <h3 className="text-2xl md:text-3xl font-bold font-display text-text-primary mb-4 group-hover:text-primary transition-colors">
                  {cert.title}
                </h3>

                {/* Detailed Description Points */}
                <ul className="space-y-3 mb-8">
                  {cert.description.map((point, index) => (
                    <li key={index} className="flex items-start text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">
                      <FiCheckCircle className="w-4 h-4 text-primary mt-1 mr-3 shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Acquired / Highlighted Skills */}
              <div className="pt-6 border-t border-zinc-100 dark:border-zinc-800/60">
                <span className="text-[11px] font-bold uppercase tracking-widest text-zinc-400 dark:text-zinc-500 block mb-3">
                  Key Domains & Skills Covered
                </span>
                <div className="flex flex-wrap gap-2">
                  {cert.skills.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 text-xs font-medium text-zinc-700 dark:text-zinc-300 bg-zinc-100 dark:bg-zinc-800/80 rounded-lg border border-zinc-200/60 dark:border-zinc-700/40 group-hover:border-primary/30 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
