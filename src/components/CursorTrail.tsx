import React, { useEffect, useRef } from 'react';
import { colors } from '../config/colors';
import './CursorTrail.css';

const CursorTrail: React.FC = () => {
  const trailContainerRef = useRef<HTMLDivElement>(null);
  const lastPosRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const container = trailContainerRef.current;
    if (!container) return;

    const trailShapes = ['star', 'flower'];
    const trailColors = colors.confettiColors;

    const createTrailElement = (x: number, y: number) => {
      const element = document.createElement('div');
      const shape = trailShapes[Math.floor(Math.random() * trailShapes.length)];
      const color = trailColors[Math.floor(Math.random() * trailColors.length)];

      element.className = `trail-${shape}`;
      element.style.left = `${x}px`;
      element.style.top = `${y}px`;
      element.style.color = color;

      container.appendChild(element);

      // Remove element after animation
      setTimeout(() => {
        element.remove();
      }, 1500);
    };

    const handleMouseMove = (e: MouseEvent) => {
      const x = e.clientX;
      const y = e.clientY;

      // Only create trail if mouse moved a certain distance
      const dx = x - lastPosRef.current.x;
      const dy = y - lastPosRef.current.y;
      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance > 10) {
        createTrailElement(x, y);
        lastPosRef.current = { x, y };
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const touch = e.touches[0];
        const x = touch.clientX;
        const y = touch.clientY;

        // Only create trail if touch moved a certain distance
        const dx = x - lastPosRef.current.x;
        const dy = y - lastPosRef.current.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance > 10) {
          createTrailElement(x, y);
          lastPosRef.current = { x, y };
        }
      }
    };

    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const touch = e.touches[0];
        lastPosRef.current = { x: touch.clientX, y: touch.clientY };
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchstart', handleTouchStart);
    };
  }, []);

  return <div ref={trailContainerRef} className="cursor-trail-container" />;
};

export default CursorTrail;
