import React, { useState } from 'react';
import { ValentineProposal } from './components/ValentineProposal';
import { SuccessCelebration } from './components/SuccessCelebration';
import { HeartDecoration } from './components/HeartDecoration';

const App: React.FC = () => {
  const [accepted, setAccepted] = useState(false);

  return (
    <div className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[#ffc2d1]">
      {/* Background Decorations */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {Array.from({ length: 50 }).map((_, i) => (
          <HeartDecoration key={i} index={i} />
        ))}
      </div>

      <div className="z-10 w-full">
        {accepted ? (
          <SuccessCelebration />
        ) : (
          <ValentineProposal onAccept={() => setAccepted(true)} />
        )}
      </div>
    </div>
  );
};

export default App;