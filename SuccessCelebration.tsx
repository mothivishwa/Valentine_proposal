import React, { useState } from 'react';
import { Heart, PartyPopper, Star, Sparkles } from 'lucide-react';
import { ConfettiCannon } from './ConfettiCannon';

// Internal component for falling hearts
const FallingHeart: React.FC = () => {
  const randomLeft = Math.random() * 100;
  const randomDelay = Math.random() * 5;
  const randomDuration = 4 + Math.random() * 4;
  const randomSize = 20 + Math.random() * 20;
  
  return (
    <div 
      className="fixed -top-10 animate-fall pointer-events-none z-10"
      style={{
        left: `${randomLeft}%`,
        animationDelay: `${randomDelay}s`,
        animationDuration: `${randomDuration}s`,
      }}
    >
      <div className="animate-sway" style={{ animationDelay: `${randomDelay}s` }}>
        <Heart 
          size={randomSize} 
          className="text-hot-pink fill-hot-pink opacity-40" 
        />
      </div>
    </div>
  );
};

export const SuccessCelebration: React.FC = () => {
  // We use a timestamp ID to force re-render (blast) the confetti on every click
  const [blastId, setBlastId] = useState<number | null>(null);

  const handleCelebrationClick = () => {
    setBlastId(Date.now());
  };

  return (
    <div className="flex flex-col items-center justify-center text-center animate-fade-in-up z-20 w-full max-w-2xl mx-auto p-4">
      
      {/* Confetti Cannons */}
      {blastId && (
        <>
          <ConfettiCannon key={`left-${blastId}`} anchor="left" />
          <ConfettiCannon key={`right-${blastId}`} anchor="right" />
        </>
      )}

      {/* Background Falling Hearts for Flair */}
      {React.useMemo(() => Array.from({ length: 15 }).map((_, i) => (
        <FallingHeart key={i} />
      )), [])}

      {/* Top Decoration: Stars and Heart */}
      <div className="flex items-center gap-4 mb-4 opacity-80">
        <Star className="w-6 h-6 text-hot-pink fill-hot-pink animate-spin-slow" />
        <Heart className="w-8 h-8 text-plum fill-plum animate-pulse" />
        <Star className="w-6 h-6 text-hot-pink fill-hot-pink animate-spin-slow" />
      </div>

      {/* Main Heading */}
      <div className="flex items-center justify-center gap-3 mb-2">
        <h1 className="text-6xl md:text-7xl font-serif text-plum font-bold tracking-wide">
          Yay!
        </h1>
        <PartyPopper className="w-10 h-10 text-yellow-500 -mt-4 animate-bounce" />
      </div>
      
      <h2 className="text-4xl md:text-5xl font-bold text-hot-pink mb-10 font-serif">
        Good Choice!
      </h2>

      {/* Main Image - Photo Card Style */}
      <div className="relative mb-12 group">
        <div className="absolute inset-0 bg-white rounded-3xl transform rotate-3 scale-105 shadow-xl opacity-50 group-hover:rotate-6 transition-transform"></div>
        <img 
          src="https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExcDdtZ2JiZDR0a3lvMDF4OG1uy3p6YjF3a3J6YjF3a3J6YjF3aSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/MDJ9IbxxvDUQM/giphy.gif" 
          alt="Happy Cat Kiss" 
          className="relative w-72 h-72 md:w-80 md:h-80 object-cover rounded-3xl border-8 border-white shadow-2xl transform transition-transform group-hover:scale-105"
        />

        {/* Celebration Stamp Button - White button with colorful confetti icon */}
        <button 
          onClick={handleCelebrationClick}
          className="absolute -bottom-6 -right-6 md:-bottom-8 md:-right-8 bg-white hover:bg-gray-50 text-hot-pink p-4 rounded-full shadow-lg border-4 border-yellow-300 transform transition-transform hover:scale-110 active:scale-90 cursor-pointer z-30 group-hover:rotate-12"
          title="Click for confetti!"
        >
          <PartyPopper className="w-8 h-8 md:w-10 md:h-10 stroke-hot-pink" />
        </button>
      </div>

      {/* Bottom Message Card */}
      <div className="bg-white/40 backdrop-blur-md rounded-3xl p-8 w-full shadow-xl border border-white/50 max-w-lg z-20">
        <h3 className="text-2xl text-plum font-bold mb-4 flex items-center justify-center gap-2">
          I knew you'd say yes! <Heart className="w-5 h-5 text-hot-pink fill-hot-pink inline" />
        </h3>
        
        <p className="text-gray-800 font-medium leading-relaxed mb-6 text-lg">
          You've made me the happiest person in the world.
          <br />
          Can't wait to celebrate this special day with you! 🌹
        </p>
        
        <div className="flex justify-center gap-3">
          <Heart className="w-6 h-6 text-hot-pink fill-hot-pink animate-bounce" style={{ animationDelay: '0s' }} />
          <Heart className="w-6 h-6 text-hot-pink fill-hot-pink animate-bounce" style={{ animationDelay: '0.1s' }} />
          <Heart className="w-6 h-6 text-hot-pink fill-hot-pink animate-bounce" style={{ animationDelay: '0.2s' }} />
        </div>
      </div>

    </div>
  );
};