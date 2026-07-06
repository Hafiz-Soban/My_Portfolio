import React, { useEffect, useState, useRef } from 'react';
import { gsap } from 'gsap';

export const LoadingScreen = ({ onComplete }) => {
  const [count, setCount] = useState(0);
  const containerRef = useRef(null);
  const progressRef = useRef(null);
  const textRef = useRef(null);
  const counterContainerRef = useRef(null);

  useEffect(() => {
    const obj = { value: 0 };
    const duration = 2.0; // Seconds to reach 100%

    // Block scrolling on document during load
    document.documentElement.classList.add('lenis-stopped');

    const tl = gsap.timeline({
      onComplete: () => {
        // Slide out container upward with scale transition
        gsap.to(containerRef.current, {
          y: '-100%',
          duration: 0.8,
          ease: 'power4.inOut',
          onComplete: () => {
            document.documentElement.classList.remove('lenis-stopped');
            if (onComplete) onComplete();
          }
        });
      }
    });

    // Count up animation
    tl.to(obj, {
      value: 100,
      duration: duration,
      ease: 'power2.out',
      onUpdate: () => {
        setCount(Math.floor(obj.value));
      }
    });

    // Stagger elements fade-up-out just before the screen slides out
    tl.to(progressRef.current, { scaleX: 1, duration: 0.1 }, "-=0.2")
      .to([textRef.current, counterContainerRef.current, progressRef.current], {
        opacity: 0,
        y: -50,
        duration: 0.4,
        stagger: 0.1,
        ease: 'power2.in'
      }, "-=0.1");

    return () => {
      document.documentElement.classList.remove('lenis-stopped');
    };
  }, [onComplete]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 bg-[#050816] z-[999] flex flex-col items-center justify-center text-white"
    >
      <div className="max-w-md w-full px-6 flex flex-col items-center">
        {/* Branding Intro */}
        <div ref={textRef} className="text-center mb-8 select-none">
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-brand-primary via-brand-accent to-brand-primary bg-[length:200%_auto] animate-pulse">
            SOBAN.
          </h1>
          <p className="text-xs tracking-[0.4em] text-zinc-500 uppercase mt-3">
            Creative Portfolio
          </p>
        </div>

        {/* Counter Display */}
        <div ref={counterContainerRef} className="text-7xl md:text-8xl font-black tabular-nums tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-zinc-400 mb-6">
          {count.toString().padStart(3, '0')}
        </div>

        {/* Progress Bar Container */}
        <div className="w-56 md:w-72 h-[3px] bg-white/5 rounded-full overflow-hidden relative">
          <div
            ref={progressRef}
            className="absolute top-0 left-0 h-full bg-gradient-to-r from-brand-primary to-brand-accent"
            style={{ width: `${count}%` }}
          />
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;
