import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { personalInfo } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

// Custom Counter Component for counting statistics on scroll
const Counter: React.FC<{ value: number; suffix: string; label: string; decimals?: number }> = ({ 
  value, 
  suffix, 
  label, 
  decimals = 0 
}) => {
  const [count, setCount] = useState(0);
  const [decimalCount, setDecimalCount] = useState("0");
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = elementRef.current;
    if (!el) return;

    const countObj = { val: 0 };
    const anim = gsap.to(countObj, {
      val: value,
      duration: 2,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        toggleActions: 'play none none none',
      },
      onUpdate: () => {
        if (decimals > 0) {
          setDecimalCount(countObj.val.toFixed(decimals));
        } else {
          setCount(Math.floor(countObj.val));
        }
      },
    });

    return () => {
      anim.kill();
    };
  }, [value, decimals]);

  return (
    <div
      ref={elementRef}
      className="glass-card hover:border-primary p-6 rounded-2xl flex flex-col items-center justify-center text-center transition-all duration-300"
    >
      <span className="text-4xl md:text-5xl font-extrabold text-primary font-display mb-1">
        {decimals > 0 ? decimalCount : count}
        {suffix}
      </span>
      <span className="text-[10px] md:text-xs font-semibold tracking-wider text-zinc-500 uppercase">
        {label}
      </span>
    </div>
  );
};

export const About: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const rightColRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Fade in headers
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

      // Slide in columns
      gsap.fromTo(
        leftColRef.current,
        { opacity: 0, x: -50 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: leftColRef.current,
            start: 'top 75%',
          },
        }
      );

      gsap.fromTo(
        rightColRef.current,
        { opacity: 0, x: 50 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: rightColRef.current,
            start: 'top 75%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const stats = [
    { value: 8.72, suffix: "/10", label: "B.Tech CGPA", decimals: 2 },
    { value: 96.8, suffix: "%", label: "Senior Secondary", decimals: 1 },
    { value: 2, suffix: "", label: "Completed Internships" },
    { value: 2, suffix: "", label: "Full Stack Projects Deployed" },
    { value: 2, suffix: "", label: "UI/UX Projects" }
  ];

  return (
    <section id="about" ref={sectionRef} className="py-24 relative w-full overflow-hidden z-10 bg-secondary">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div ref={headerRef} className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest font-extrabold text-primary px-3 py-1 bg-orange-100 dark:bg-orange-500/10 rounded-full">
            About Me
          </span>
          <h2 className="text-3xl md:text-5xl font-bold font-display text-text-primary mt-4">
            Professional Overview
          </h2>
          <div className="w-16 h-1 bg-primary mx-auto mt-4 rounded-full" />
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-10">
          {/* Left Intro Text */}
          <div ref={leftColRef} className="lg:col-span-6 flex flex-col space-y-6">
            <h3 className="text-2xl font-bold font-display text-text-primary">
              B.Tech Computer Science Graduate & Frontend Developer
            </h3>
            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-base md:text-lg">
              {personalInfo.summary}
            </p>
            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
              I excel in translating visual mockups into functional frontend pages. With a focus on component modularity, performance checks, and cross-browser responsiveness, I work to guarantee clean user interfaces across device widths.
            </p>
          </div>

          {/* Right Statistics Counter */}
          <div ref={rightColRef} className="lg:col-span-6 grid grid-cols-2 gap-4 md:gap-6">
            {stats.map((stat, idx) => (
              <Counter
                key={idx}
                value={stat.value}
                suffix={stat.suffix}
                label={stat.label}
                decimals={stat.decimals}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
