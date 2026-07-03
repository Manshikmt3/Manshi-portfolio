import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import * as SiIcons from 'react-icons/si';
import * as FiIcons from 'react-icons/fi';
import { skillCategories, type Skill } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

// Helper to resolve icon from react-icons dynamically
const getIcon = (iconName: string) => {
  const IconComponent = 
    (SiIcons as any)[iconName] || 
    (FiIcons as any)[iconName] || 
    FiIcons.FiLayers;
  return <IconComponent className="w-6 h-6 transition-transform duration-300 group-hover:scale-110" />;
};

// Custom Skill Card with animated progress bar
const SkillCard: React.FC<{ skill: Skill }> = ({ skill }) => {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;

    const anim = gsap.fromTo(
      bar,
      { width: '0%' },
      {
        width: `${skill.level}%`,
        duration: 1.5,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: bar,
          start: 'top 90%',
          toggleActions: 'play none none none',
        },
      }
    );

    return () => {
      anim.kill();
    };
  }, [skill.level]);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
      className="glass-card hover:border-primary group p-6 rounded-2xl relative overflow-hidden flex flex-col justify-between h-36 hover:shadow-lg hover:shadow-orange-500/5"
    >
      {/* Glow Layer */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />

      <div className="flex items-center justify-between mb-4">
        <div className="p-3 bg-zinc-100 dark:bg-zinc-800 rounded-xl group-hover:bg-primary/10 group-hover:text-primary transition-all duration-300 text-zinc-600 dark:text-zinc-300">
          {getIcon(skill.iconName)}
        </div>
        <span className="text-sm font-extrabold text-zinc-400 dark:text-zinc-500">
          {skill.level}%
        </span>
      </div>

      <div>
        <h4 className="text-base font-bold font-display text-text-primary mb-2">
          {skill.name}
        </h4>
        {/* Progress Bar container */}
        <div className="w-full h-1.5 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
          <div
            ref={barRef}
            className="h-full bg-primary rounded-full"
            style={{ width: '0%' }} // Animated by GSAP
          />
        </div>
      </div>
    </motion.div>
  );
};

export const Skills: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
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
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Filter skills list
  const allSkills = skillCategories.flatMap((cat) => cat.skills);
  const filteredSkills =
    activeCategory === 'All'
      ? allSkills
      : skillCategories.find((cat) => cat.category === activeCategory)?.skills || [];

  const categories = ['All', ...skillCategories.map((cat) => cat.category)];

  return (
    <section id="skills" ref={sectionRef} className="py-24 relative w-full overflow-hidden z-10 bg-primary-bg">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div ref={headerRef} className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs uppercase tracking-widest font-extrabold text-primary px-3 py-1 bg-orange-100 dark:bg-orange-500/10 rounded-full">
            Expertise
          </span>
          <h2 className="text-3xl md:text-5xl font-bold font-display text-text-primary mt-4">
            Technical Skillset
          </h2>
          <div className="w-16 h-1 bg-primary mx-auto mt-4 rounded-full" />
        </div>

        {/* Tab Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer outline-none ${
                activeCategory === cat
                  ? 'bg-primary text-white shadow-md shadow-orange-500/15'
                  : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skill Card Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => (
              <SkillCard key={skill.name} skill={skill} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
