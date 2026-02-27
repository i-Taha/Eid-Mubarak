import React, { useState, useRef, useEffect } from 'react';
import './App.css';
import { colors } from './config/colors';
import { messages } from './config/messages';
import GiftBox from './components/GiftBox';
import EidButton from './components/EidButton';
import Confetti from './components/Confetti';
import CursorTrail from './components/CursorTrail';

function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [showText, setShowText] = useState(false);
  const [showTrail, setShowTrail] = useState(false);

  const handleBoxOpened = () => {
    setIsOpened(true);
    setShowConfetti(true);
    setShowTrail(true);
    
    // Show "Eid Mubarak" text after confetti starts
    setTimeout(() => {
      setShowText(true);
    }, 800);
  };

  return (
    <div className="app-container" style={{ backgroundColor: colors.background }}>
      <div className="content-wrapper">
        <div className="gift-section">
          {!isOpened && <GiftBox />}
        </div>

        {showConfetti && <Confetti />}

        {showText && (
          <div className="eid-text-container">
            <h1 className="eid-text">{messages.mainMessage}</h1>
            <p className="eid-subtext">{messages.subMessage}</p>
          </div>
        )}

        {showTrail && <CursorTrail />}

        {!isOpened && (
          <div className="button-section">
            <EidButton onComplete={handleBoxOpened} />
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
