import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export const useLenis = () => {
  useEffect(() => {
    // Register ScrollTrigger with GSAP
    gsap.registerPlugin(ScrollTrigger);

    // Initialize Lenis
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Custom cubic-bezier approximation
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
    });

    // Connect ScrollTrigger to Lenis scroll event
    lenis.on('scroll', ScrollTrigger.update);

    // Hook Lenis into GSAP ticker
    const updatePhysics = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(updatePhysics);

    // Disable lag smoothing so ScrollTrigger and Lenis don't drift
    gsap.ticker.lagSmoothing(0);

    // Store in window for global access (e.g. scroll to anchor)
    (window as any).lenis = lenis;

    // Clean up
    return () => {
      lenis.destroy();
      gsap.ticker.remove(updatePhysics);
      delete (window as any).lenis;
    };
  }, []);
};
