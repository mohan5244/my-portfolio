import React, { useEffect, useState, useRef } from 'react';

export const CursorGlow: React.FC = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const glowRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const requestRef = useRef<number>(0);

  useEffect(() => {
    // Check if touch device
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (isTouch) return;

    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'A' || 
        target.tagName === 'BUTTON' || 
        target.closest('a') || 
        target.closest('button') ||
        target.classList.contains('interactive-item')
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      cancelAnimationFrame(requestRef.current);
    };
  }, [isVisible]);

  // Smooth trail animation
  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (isTouch) return;

    const animateTrail = () => {
      // Linear interpolation (lerp) for smooth trailing
      const ease = 0.12; // lower = smoother lag
      const dx = position.x - glowRef.current.x;
      const dy = position.y - glowRef.current.y;
      
      glowRef.current.x += dx * ease;
      glowRef.current.y += dy * ease;

      const glowElement = document.getElementById('custom-cursor-glow');
      const dotElement = document.getElementById('custom-cursor-dot');
      
      if (glowElement) {
        glowElement.style.transform = `translate3d(${glowRef.current.x - 24}px, ${glowRef.current.y - 24}px, 0) scale(${isHovered ? 1.6 : 1})`;
      }
      if (dotElement) {
        dotElement.style.transform = `translate3d(${position.x - 3}px, ${position.y - 3}px, 0) scale(${isHovered ? 0.5 : 1})`;
      }

      requestRef.current = requestAnimationFrame(animateTrail);
    };

    requestRef.current = requestAnimationFrame(animateTrail);
    return () => cancelAnimationFrame(requestRef.current);
  }, [position, isHovered]);

  const isTouch = typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches;
  if (isTouch || !isVisible) return null;

  return (
    <>
      {/* Small laser pointer dot */}
      <div
        id="custom-cursor-dot"
        className="fixed top-0 left-0 w-1.5 h-1.5 bg-cyber-blue rounded-full pointer-events-none z-50 transition-transform duration-100 ease-out mix-blend-screen"
        style={{ willChange: 'transform' }}
      />
      {/* Lagging outer glowing ring */}
      <div
        id="custom-cursor-glow"
        className={`fixed top-0 left-0 w-12 h-12 rounded-full pointer-events-none z-50 border transition-all duration-300 ${
          isHovered 
            ? 'bg-cyber-blue/10 border-cyber-purple border-dashed opacity-80 shadow-[0_0_20px_rgba(157,78,221,0.5)]' 
            : 'border-cyber-blue/35 opacity-40 shadow-[0_0_15px_rgba(0,240,255,0.25)]'
        }`}
        style={{ willChange: 'transform' }}
      />
    </>
  );
};
