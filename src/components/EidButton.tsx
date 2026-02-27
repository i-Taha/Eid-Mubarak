import React, { useState, useRef, useEffect } from 'react';
import { colors } from '../config/colors';
import './EidButton.css';

interface EidButtonProps {
  onComplete: () => void;
}

const EidButton: React.FC<EidButtonProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isPressed, setIsPressed] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const pressTimeRef = useRef<number>(0);
  const animationIdRef = useRef<number | null>(null);
  const holdTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const HOLD_DURATION = 3000; // 3 seconds
  const RESET_DURATION = 700; // 0.7 seconds for reset animation

  useEffect(() => {
    return () => {
      if (animationIdRef.current) {
        cancelAnimationFrame(animationIdRef.current);
      }
      if (holdTimeoutRef.current) {
        clearTimeout(holdTimeoutRef.current);
      }
    };
  }, []);

  const startHold = () => {
    if (isCompleted) return;

    setIsPressed(true);
    pressTimeRef.current = Date.now();

    const updateProgress = () => {
      const elapsed = Date.now() - pressTimeRef.current;
      const newProgress = Math.min(elapsed / HOLD_DURATION, 1);

      setProgress(newProgress);

      if (newProgress < 1) {
        animationIdRef.current = requestAnimationFrame(updateProgress);
      } else {
        // Hold completed
        setIsCompleted(true);
        setIsPressed(false);
        onComplete();
      }
    };

    animationIdRef.current = requestAnimationFrame(updateProgress);
  };

  const endHold = () => {
    if (!isPressed || isCompleted) return;

    setIsPressed(false);

    if (animationIdRef.current) {
      cancelAnimationFrame(animationIdRef.current);
      animationIdRef.current = null;
    }

    // Reset animation
    if (progress < 1) {
      const startProgress = progress;
      const resetStartTime = Date.now();

      const animateReset = () => {
        const elapsed = Date.now() - resetStartTime;
        const resetProgress = Math.max(1 - elapsed / RESET_DURATION, 0);
        const newProgress = startProgress * resetProgress;

        setProgress(newProgress);

        if (newProgress > 0) {
          animationIdRef.current = requestAnimationFrame(animateReset);
        } else {
          setProgress(0);
        }
      };

      animationIdRef.current = requestAnimationFrame(animateReset);
    }
  };

  return (
    <div className="button-container">
      <button
        className={`eid-button ${isPressed ? 'pressed' : ''} ${isCompleted ? 'completed' : ''}`}
        onMouseDown={startHold}
        onMouseUp={endHold}
        onMouseLeave={endHold}
        onTouchStart={startHold}
        onTouchEnd={endHold}
        style={{
          backgroundColor: isPressed ? colors.buttonActive : colors.buttonDefault,
        }}
      >
        <div className="button-content">
          <span className="button-text">Eid Mubarak</span>
          <div
            className="progress-wave"
            style={{
              width: `${progress * 100}%`,
              background: `linear-gradient(90deg, ${colors.progressBarGradientStart}, ${colors.progressBarGradientEnd})`,
            }}
          />
        </div>
      </button>
      <p className="button-hint">Hold for 3 seconds</p>
    </div>
  );
};

export default EidButton;
