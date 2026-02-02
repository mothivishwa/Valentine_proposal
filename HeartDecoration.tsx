import React from 'react';
import { Heart } from 'lucide-react';

interface HeartDecorationProps {
  index: number;
}

export const HeartDecoration: React.FC<HeartDecorationProps> = ({ index }) => {
  const randomLeft = Math.random() * 100; // 0 to 100%
  // Negative delay ensures hearts are already on screen when page loads
  const randomDelay = -(Math.random() * 15); 
  const randomDuration = 8 + Math.random() * 12; // 8 to 20s
  const randomSize = 15 + Math.random() * 35; // 15 to 50px
  const randomRotation = Math.random() * 360;
  
  const colors = [
    'text-valentine-300',
    'text-valentine-400',
    'text-hot-pink',
    'text-pink-400',
    'text-valentine-200'
  ];
  const randomColor = colors[Math.floor(Math.random() * colors.length)];

  return (
    <div
      className="absolute animate-rise"
      style={{
        left: `${randomLeft}%`,
        bottom: '-10%', // Start below the screen
        animationDelay: `${randomDelay}s`,
        animationDuration: `${randomDuration}s`,
      }}
    >
      <Heart 
        size={randomSize} 
        fill="currentColor" 
        className={`${randomColor} opacity-40`} 
        style={{ transform: `rotate(${randomRotation}deg)` }}
      />
    </div>
  );
};