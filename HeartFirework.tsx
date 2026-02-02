import React, { useState, useEffect, useMemo } from 'react';
import { Heart } from 'lucide-react';

interface HeartFireworkProps {
  x: number;
  y: number;
}

export const HeartFirework: React.FC<HeartFireworkProps> = ({ x, y }) => {
  const [hasExploded, setHasExploded] = useState(false);
  const [dropHeight, setDropHeight] = useState(0);
  const [startX, setStartX] = useState(0);
  
  // Generate a unique ID for the gradient/filter to prevent conflicts
  const uniqueId = useMemo(() => Math.random().toString(36).substr(2, 9), []);

  useEffect(() => {
    // Calculate distance from target y to bottom of screen (plus buffer)
    setDropHeight(window.innerHeight - y + 150);
    // Random start X offset (-150px to 150px) for a nice arc
    setStartX((Math.random() - 0.5) * 300);
  }, [y]);

  // Construct a Quadratic Bezier Curve:
  // Start: (startX, dropHeight) -> Launch point (Bottom)
  // Control: (startX, dropHeight * 0.5) -> Control point vertically aligned with start, at half height.
  // End: (0, 0) -> Explosion point (Top)
  const pathData = `M ${startX} ${dropHeight} Q ${startX} ${dropHeight * 0.5} 0 0`;

  // Generate random particles for the burst
  const particles = useMemo(() => {
    const particleCount = 50;
    return Array.from({ length: particleCount }).map((_, i) => {
      const angle = (i / particleCount) * 360;
      const distance = 60 + Math.random() * 200; 
      
      const tx = Math.cos((angle * Math.PI) / 180) * distance;
      const ty = Math.sin((angle * Math.PI) / 180) * distance;
      
      // Exclusively Red colors
      const colors = ['text-red-500', 'text-red-600', 'text-rose-500', 'text-rose-600', 'text-red-400'];
      const color = colors[Math.floor(Math.random() * colors.length)];
      
      const size = Math.random() > 0.6 ? 'w-6 h-6' : Math.random() > 0.3 ? 'w-4 h-4' : 'w-3 h-3';
      const rotation = angle + 90;

      return { id: i, tx, ty, color, size, rotation };
    });
  }, []);

  return (
    <div 
        className="fixed pointer-events-none z-50" 
        style={{ left: x, top: y }}
    >
      {!hasExploded ? (
        <>
          {/* SVG Container for the Curved Trail */}
          <svg 
            className="absolute overflow-visible"
            style={{ 
              top: 0, 
              left: 0,
              width: '1px', 
              height: '1px' 
            }}
          >
            <defs>
              {/* Shooting Star Gradient: White (Head) -> Yellow -> Orange -> Transparent (Tail) */}
              {/* Note: y1=0 is Top (Explosion), y2=100% is Bottom (Launch) */}
              <linearGradient id={`trail-${uniqueId}`} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
                <stop offset="10%" stopColor="#fff700" stopOpacity="0.8" />
                <stop offset="30%" stopColor="#ffaa00" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#ff0000" stopOpacity="0" />
              </linearGradient>
              
              {/* Glow Filter for the trail */}
              <filter id={`glow-${uniqueId}`} x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                <feMerge>
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
            </defs>
            <path
              d={pathData}
              fill="none"
              stroke={`url(#trail-${uniqueId})`}
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray="3000"
              strokeDashoffset="3000"
              filter={`url(#glow-${uniqueId})`}
              className="animate-draw-trail"
            />
          </svg>

          {/* The Projectile Head moving along the same path */}
          <div 
            className="absolute animate-travel"
            style={{ 
              offsetPath: `path('${pathData}')`,
              offsetRotate: 'auto',
            } as React.CSSProperties}
            onAnimationEnd={() => setHasExploded(true)}
          >
             {/* Glowing Head (Star) */}
            <div className="w-2 h-2 bg-white rounded-full shadow-[0_0_20px_6px_rgba(255,255,200,1)] relative z-10">
              <div className="absolute inset-0 bg-yellow-200 blur-sm rounded-full animate-pulse"></div>
            </div>
          </div>
        </>
      ) : (
        /* Bursting Hearts - Only Hollow Red Hearts */
        particles.map((p) => (
          <div
            key={p.id}
            className={`absolute ${p.color} animate-firework`}
            style={{
              '--tx': `${p.tx}px`,
              '--ty': `${p.ty}px`,
            } as React.CSSProperties}
          >
            <div className="animate-gravity">
               <div style={{ transform: `rotate(${p.rotation}deg)` }} className="relative flex justify-center">
                  <Heart
                    strokeWidth={2.5}
                    className={`${p.size} relative z-10`}
                    fill="none" 
                  />
               </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
};