import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { FiGithub, FiLinkedin, FiArrowDown } from 'react-icons/fi';
import { personalInfo } from '../data/portfolioData';
import MagneticButton from '../components/MagneticButton';
import { useMousePosition } from '../hooks/useMousePosition';

export const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const title1Ref = useRef<HTMLHeadingElement>(null);
  const title2Ref = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const btnsRef = useRef<HTMLDivElement>(null);
  const socialsRef = useRef<HTMLDivElement>(null);
  const imageContainerRef = useRef<HTMLDivElement>(null);
  
  const mousePos = useMousePosition();

  // Mouse Parallax factor calculation for decorative shapes
  const getParallaxStyle = (factor: number) => {
    // Normalise mouse position relative to window center
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    const offsetX = (mousePos.x - centerX) * factor;
    const offsetY = (mousePos.y - centerY) * factor;
    return {
      transform: `translate3d(${offsetX}px, ${offsetY}px, 0)`,
      transition: 'transform 0.1s ease-out'
    };
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // Initial state hidden/shifted
      gsap.set([title1Ref.current, title2Ref.current, descRef.current, btnsRef.current, socialsRef.current], {
        opacity: 0,
        y: 50
      });
      gsap.set(imageContainerRef.current, {
        opacity: 0,
        x: 100,
        scale: 0.95
      });

      // Animate line-by-line
      timeline
        .to(title1Ref.current, { opacity: 1, y: 0, duration: 0.8, delay: 0.2 })
        .to(title2Ref.current, { opacity: 1, y: 0, duration: 0.8 }, '-=0.5')
        .to(descRef.current, { opacity: 1, y: 0, duration: 0.8 }, '-=0.5')
        .to(btnsRef.current, { opacity: 1, y: 0, duration: 0.8 }, '-=0.5')
        .to(socialsRef.current, { opacity: 1, y: 0, duration: 0.8 }, '-=0.6')
        .to(imageContainerRef.current, { opacity: 1, x: 0, scale: 1, duration: 1.2, ease: 'elastic.out(1, 0.75)' }, '-=1.2');
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleScrollToContact = () => {
    const target = document.getElementById('contact');
    if (target && (window as any).lenis) {
      (window as any).lenis.scrollTo(target);
    } else if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-screen w-full flex items-center justify-center pt-24 pb-12 overflow-hidden z-10"
    >
     
      <div 
        style={getParallaxStyle(0.04)} 
        className="absolute top-1/4 left-10 w-12 h-12 rounded-lg border-2 border-primary/20 dark:border-primary/30 rotate-12 hidden md:block" 
      />
      <div 
        style={getParallaxStyle(-0.03)} 
        className="absolute bottom-1/4 left-1/3 w-8 h-8 rounded-full bg-zinc-200/50 dark:bg-zinc-800/50 hidden md:block" 
      />
      <div 
        style={getParallaxStyle(0.05)} 
        className="absolute top-1/3 right-1/4 w-16 h-16 rounded-xl border-4 border-dashed border-orange-500/10 dark:border-orange-500/20 rotate-45 hidden lg:block" 
      />
      <div 
        style={getParallaxStyle(-0.06)} 
        className="absolute top-2/3 right-12 w-14 h-14 bg-orange-100/30 dark:bg-orange-500/5 rounded-2xl rotate-12 hidden md:block" 
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
       
        <div ref={textRef} className="lg:col-span-7 flex flex-col justify-center space-y-6 text-left order-2 lg:order-1">
          <h2 
            ref={title1Ref} 
            className="text-zinc-500 dark:text-zinc-400 font-display text-xl md:text-2xl font-semibold tracking-wide"
          >
            Hi, I'm <span className="text-primary font-bold">{personalInfo.name}</span>
          </h2>
          
          <h1 
            ref={title2Ref}
            className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-text-primary leading-tight font-display"
          >
            {personalInfo.title.split('&').map((part, idx) => (
              <span key={idx} className="block">
                {idx === 1 ? (
                  <span className="text-primary">& {part.trim()}</span>
                ) : (
                  part.trim()
                )}
              </span>
            ))}
          </h1>

          <p 
            ref={descRef}
            className="text-zinc-600 dark:text-zinc-400 text-base md:text-lg max-w-xl leading-relaxed animate-fade-in"
          >
            {personalInfo.summary}
          </p>

          <div ref={btnsRef} className="flex flex-wrap items-center gap-4 pt-4">
            <MagneticButton>
              <div 
                onClick={handleScrollToContact}
                className="px-8 py-3.5 bg-primary text-white rounded-full font-bold shadow-lg shadow-orange-500/20 hover:shadow-xl hover:shadow-orange-500/35 transition-all duration-300 transform active:scale-95"
              >
                Contact Me
              </div>
            </MagneticButton>

            <MagneticButton>
              <a 
                href={personalInfo.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3.5 bg-transparent border border-zinc-300 dark:border-zinc-700 text-text-primary hover:border-primary dark:hover:border-primary-light rounded-full font-bold transition-all duration-300 flex items-center justify-center"
              >
                Download Resume
              </a>
            </MagneticButton>
          </div>

         
          <div ref={socialsRef} className="flex items-center space-x-6 pt-6">
            {[
              { icon: <FiGithub className="w-5 h-5" />, href: personalInfo.socials.github, label: 'GitHub' },
              { icon: <FiLinkedin className="w-5 h-5" />, href: personalInfo.socials.linkedin, label: 'LinkedIn' }
            ].map((soc, idx) => (
              <a
                key={idx}
                href={soc.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-500 dark:text-zinc-400 hover:text-primary dark:hover:text-primary-light transition-all transform hover:scale-110 duration-200"
                aria-label={soc.label}
              >
                {soc.icon}
              </a>
            ))}
          </div>
        </div>

      
        <div ref={imageContainerRef} className="lg:col-span-5 flex justify-center items-center order-1 lg:order-2">
          <div className="relative w-72 h-72 md:w-96 md:h-96">
          
            <div className="absolute inset-0 rounded-full border border-dashed border-orange-500/30 dark:border-orange-500/40 animate-[spin_40s_linear_infinite]" />
            <div className="absolute inset-3 rounded-full border border-orange-500/10 dark:border-orange-500/20" />
            
           
            <div className="absolute -top-4 -right-4 w-12 h-12 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-full shadow-lg flex items-center justify-center animate-[bounce_5s_infinite_ease-in-out] z-20">
              <span className="text-2xl">⚡</span>
            </div>
            <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-lg flex flex-col items-center justify-center animate-[bounce_6s_infinite_ease-in-out] z-20">
              <span className="text-sm font-extrabold text-primary">&lt;/&gt;</span>
              <span className="text-[9px] text-zinc-500 uppercase tracking-tighter">Code</span>
            </div>

            <div className="absolute inset-8 rounded-full overflow-hidden border-2 border-white dark:border-zinc-900 shadow-2xl bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center">
                <img 
                src="/Photo_manshi.png" 
                alt="Manshi - Frontend Developer"
                className="w-full h-full object-cover object-center transition-all duration-700"
              />
            </div>
            
            <div className="absolute inset-8 rounded-full bg-primary/10 blur-xl -z-10 animate-pulse" />
          </div>
        </div>
      </div>

      <button
        onClick={() => {
          const target = document.getElementById('about');
          if (target && (window as any).lenis) {
            (window as any).lenis.scrollTo(target);
          }
        }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center text-zinc-400 hover:text-primary transition-colors duration-200 cursor-pointer hidden md:flex"
      >
        <span className="text-[10px] uppercase tracking-widest mb-1.5">Scroll Down</span>
        <FiArrowDown className="w-4 h-4 animate-bounce" />
      </button>
    </section>
  );
};

export default Hero;
