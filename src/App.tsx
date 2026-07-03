import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { useLenis } from './hooks/useLenis';
import Navbar from './components/Navbar';
import CursorGlow from './components/CursorGlow';
import AnimatedBackground from './components/AnimatedBackground';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Experience from './sections/Experience';
import Education from './sections/Education';
import Achievements from './sections/Achievements';
import Leadership from './sections/Leadership';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

export const App: React.FC = () => {
  // Initialize Lenis Scroll + GSAP ScrollTrigger Integration
  useLenis();

  // Dark/Light Theme state management
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      return savedTheme === 'dark';
    }
    // Fallback to system preference
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  // Loading Screen state
  const [isLoading, setIsLoading] = useState(true);
  const [loadPercent, setLoadPercent] = useState(0);

  // Synchronize CSS class for theme changes
  useEffect(() => {
    const root = document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  // Loading Screen counter ticks
  useEffect(() => {
    if (!isLoading) return;
    
    const interval = setInterval(() => {
      setLoadPercent((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          // Wait slightly for visual confirmation before fade out
          setTimeout(() => setIsLoading(false), 300);
          return 100;
        }
        // Random incremental hops
        const increment = Math.floor(Math.random() * 8) + 4;
        return Math.min(100, prev + increment);
      });
    }, 60);

    return () => clearInterval(interval);
  }, [isLoading]);

  // Scroll Progress indicator logic
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const toggleDarkMode = () => {
    setIsDarkMode((prev) => !prev);
  };

  return (
    <>
      {/* Loading Overlay */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-zinc-950 text-white"
          >
            <div className="flex flex-col items-center max-w-sm w-full px-8">
              {/* Logo / Initials */}
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.4 }}
                className="font-display text-4xl font-extrabold tracking-widest text-primary mb-8"
              >
                &lt;MANSHI /&gt;
              </motion.div>

              {/* Progress Bar */}
              <div className="w-full h-1 bg-zinc-800 rounded-full overflow-hidden mb-3">
                <motion.div
                  className="h-full bg-primary"
                  style={{ width: `${loadPercent}%` }}
                />
              </div>

              {/* Percentage label */}
              <div className="flex justify-between w-full text-[10px] uppercase font-bold tracking-widest text-zinc-500">
                <span>Loading Assets</span>
                <span className="text-primary">{loadPercent}%</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Portfolio Layout */}
      {!isLoading && (
        <div className="min-h-screen relative">
          {/* Scroll Progress Bar at very top */}
          <motion.div
            style={{ scaleX }}
            className="fixed top-0 left-0 right-0 h-[3px] bg-primary origin-left z-50"
          />

          {/* Interactive Mouse Glow Follower */}
          <CursorGlow />

          {/* Dotted grid + blurry gradient bubbles */}
          <AnimatedBackground />

          {/* Header navigation bar */}
          <Navbar isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode} />

          {/* Content sections stack */}
          <main>
            <Hero />
            <About />
            <Skills />
            <Experience />
            <Projects />
            <Education />
            <Achievements />
            <Leadership />
            <Contact />
          </main>

          {/* Minimal copyright + back-to-top layout footer */}
          <Footer />
        </div>
      )}
    </>
  );
};

export default App;
