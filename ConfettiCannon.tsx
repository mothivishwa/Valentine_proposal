import React, { useMemo } from 'react';
import { Heart } from 'lucide-react';

interface ConfettiCannonProps {
  anchor: 'left' | 'right';
}

export const ConfettiCannon: React.FC<ConfettiCannonProps> = ({ anchor }) => {
  const particles = useMemo(() => {
    return Array.from({ length: 50 }).map((_, i) => {
      // Random physics for the blast
      
      // Angle: 
      // Left anchor: shoot between -10 deg (mostly right) to -80 deg (mostly up)
      // Right anchor: shoot between -100 deg (mostly up) to -170 deg (mostly left)
      const baseAngle = anchor === 'left' ? -10 : -170;
      const spread = 70; // 70 degree spread
      const angle = baseAngle + (anchor === 'left' ? -1 : 1) * Math.random() * spread;
      
      // Power (Velocity)
      const velocity = 400 + Math.random() * 500; // 400px to 900px distance
      
      const tx = Math.cos((angle * Math.PI) / 180) * velocity;
      const ty = Math.sin((angle * Math.PI) / 180) * velocity;

      // Visuals
      const colors = ['bg-hot-pink', 'bg-red-500', 'bg-yellow-400', 'bg-white', 'bg-purple-500', 'bg-pink-300'];
      const colorClass = colors[Math.floor(Math.random() * colors.length)];
      
      // Shape: 20% chance of being a heart, otherwise a rectangle or circle
      const isHeart = Math.random() > 0.8;
      const isCircle = !isHeart && Math.random() > 0.5;
      
      const size = 6 + Math.random() * 6; // 6px to 12px
      
      // Random rotation speed for CSS animation
      const spinDuration = 1 + Math.random() * 2; // 1s to 3s

      return {
        id: i,
        tx,
        ty,
        colorClass,
        isHeart,
        isCircle,
        size,
        spinDuration
      };
    });
  }, [anchor]);

  return (
    <div 
      className={`fixed bottom-0 ${anchor === 'left' ? 'left-0' : 'right-0'} z-50 pointer-events-none`}
    >
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute left-0 bottom-0 animate-blast"
          style={{
            '--tx': `${p.tx}px`,
            '--ty': `${p.ty}px`,
          } as React.CSSProperties}
        >
          {/* Gravity Wrapper */}
          <div className="animate-strong-gravity">
            {/* Spinning Wrapper */}
            <div 
              className="animate-confetti-spin" 
              style={{ animationDuration: `${p.spinDuration}s` }}
            >
              {p.isHeart ? (
                <Heart 
                  size={p.size * 1.5} 
                  className={p.colorClass.replace('bg-', 'text-')} 
                  fill="currentColor"
                />
              ) : (
                <div 
                  className={`${p.colorClass} ${p.isCircle ? 'rounded-full' : 'rounded-sm'}`}
                  style={{
                    width: `${p.size}px`,
                    height: `${p.isCircle ? p.size : p.size * 0.6}px`
                  }}
                />
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};