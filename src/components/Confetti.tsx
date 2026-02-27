import React, { useEffect } from 'react';
import { colors } from '../config/colors';
import './Confetti.css';

const Confetti: React.FC = () => {
  useEffect(() => {
    // Create confetti pieces
    const container = document.querySelector('.confetti-container') as HTMLElement;
    if (!container) return;

    const confettiCount = 500;

    for (let i = 0; i < confettiCount; i++) {
      const confetti = document.createElement('div');
      confetti.className = 'confetti-piece';

      // Random color from palette
      const randomColor = colors.confettiColors[
        Math.floor(Math.random() * colors.confettiColors.length)
      ];

      // Random position
      const startX = Math.random() * 100;
      const duration = 3 + Math.random() * 3;
      const delay = Math.random() * 3;
      const rotation = Math.random() * 720;
      const xMovement = (Math.random() - 0.5) * 600;

      confetti.style.cssText = `
        left: ${startX}%;
        background-color: ${randomColor};
        animation: confetti-fall ${duration}s linear ${delay}s forwards;
        --x-movement: ${xMovement}px;
        --rotation: ${rotation}deg;
      `;

      container.appendChild(confetti);

      // Remove after animation completes
      setTimeout(() => {
        confetti.remove();
      }, (duration + delay) * 1000);
    }
  }, []);

  return <div className="confetti-container" />;
};

export default Confetti;
