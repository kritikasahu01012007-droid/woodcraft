import React from 'react';
import { Sparkles } from 'lucide-react';

export const Marquee: React.FC = () => {
  const words = ["bespoke", "sustainable", "crafted", "timeless", "modern", "natural"];
  
  return (
    <div className="bg-wood-dark text-white py-6 overflow-hidden relative z-20">
      <div className="flex whitespace-nowrap animate-scroll w-[200%]">
        {[...Array(2)].map((_, i) => (
          <div key={i} className="flex items-center justify-around w-full">
            {words.map((word, idx) => (
              <div key={`${i}-${idx}`} className="flex items-center gap-8 mx-8">
                <span className="text-5xl md:text-7xl font-bold tracking-tight lowercase">{word}</span>
                <Sparkles className="text-white/50 w-8 h-8 md:w-12 md:h-12" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};