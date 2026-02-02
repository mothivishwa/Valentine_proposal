import React, { useState, useRef } from 'react';
import { Heart } from 'lucide-react';
import { Position } from '../types';

interface ValentineProposalProps {
  onAccept: () => void;
}

export const ValentineProposal: React.FC<ValentineProposalProps> = ({ onAccept }) => {
  const [noBtnPosition, setNoBtnPosition] = useState<Position>({ top: 'auto', left: 'auto' });
  const [isMoved, setIsMoved] = useState(false);
  
  // Use ref to calculate dimensions correctly
  const btnRef = useRef<HTMLButtonElement>(null);

  // Phrases that show up when you try to click no
  const rejectPhrases = [
    "No 😢",
    "Are you sure?",
    "Really sure?",
    "Think again!",
    "Last chance!",
    "Surely not?",
    "You might regret this!",
    "Give it another thought!",
    "Are you absolutely certain?",
    "This could be a mistake!",
    "Have a heart!",
    "Don't be so cold!",
    "Change of heart?",
    "Wouldn't you reconsider?",
    "Is that your final answer?",
    "You're breaking my heart ;(",
  ];
  const [phraseIndex, setPhraseIndex] = useState(0);

  const moveButton = () => {
    // Get viewport dimensions
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    
    // Get button dimensions from ref or fallback
    const btnWidth = btnRef.current?.offsetWidth || 150; 
    const btnHeight = btnRef.current?.offsetHeight || 60;
    const padding = 20; // Safety buffer
    
    // Calculate Safe Area
    const maxLeft = viewportWidth - btnWidth - padding;
    const maxTop = viewportHeight - btnHeight - padding;
    
    // Generate random position within safe bounds
    // Math.max(padding, ...) ensures it doesn't go off the top/left edge
    const randomLeft = Math.max(padding, Math.floor(Math.random() * maxLeft));
    const randomTop = Math.max(padding, Math.floor(Math.random() * maxTop));

    setNoBtnPosition({
      top: randomTop,
      left: randomLeft
    });
    
    setIsMoved(true);
    setPhraseIndex(prev => (prev + 1) % rejectPhrases.length);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen w-full px-4 text-center z-20 relative">
      
      {/* Main Big Heart Icon */}
      <div className="mb-8 animate-pulse-fast">
        <Heart className="w-24 h-24 text-hot-pink fill-hot-pink filter drop-shadow-md" />
      </div>

      {/* Typography matches the image */}
      <h1 className="text-5xl md:text-6xl font-serif text-plum font-bold mb-2 tracking-tight">
        Will you be my
      </h1>
      <h1 className="text-6xl md:text-7xl font-sans text-hot-pink font-extrabold mb-12 drop-shadow-sm">
        Valentine?
      </h1>
      
      <p className="text-gray-800 text-lg mb-8 font-medium">
        Choose wisely... 💕
      </p>

      {/* Button Container */}
      <div className="flex flex-row items-center justify-center gap-8 mb-16 relative w-full max-w-lg h-20">
        
        {/* YES BUTTON */}
        <button
          onClick={onAccept}
          className="bg-hot-pink hover:bg-pink-600 text-white text-xl font-bold py-3 px-10 rounded-full shadow-lg transform transition-transform duration-200 hover:scale-110 active:scale-95 border-2 border-white/20"
        >
          Yes! 💖
        </button>

        {/* NO BUTTON */}
        <button
          ref={btnRef}
          onMouseEnter={moveButton}
          onTouchStart={moveButton} // Handle touch for mobile
          onClick={moveButton} // Last resort if clicked fast
          style={{
            position: isMoved ? 'fixed' : 'static',
            top: isMoved ? noBtnPosition.top : 'auto',
            left: isMoved ? noBtnPosition.left : 'auto',
            transition: 'top 0.1s ease-out, left 0.1s ease-out' // Fast transition for snappy movement
          }}
          className={`bg-beige hover:bg-[#eaddc5] text-gray-800 text-xl font-bold py-3 px-10 rounded-full shadow-lg whitespace-nowrap border-2 border-white/50 
            ${isMoved ? 'z-50' : ''}
          `}
        >
          {rejectPhrases[phraseIndex]}
        </button>
      </div>

      <div className="absolute bottom-10 text-gray-600 text-sm italic opacity-80">
         Hint: The "No" button is very shy... 😉
      </div>
    </div>
  );
};