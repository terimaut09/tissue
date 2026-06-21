import React from 'react';

/**
 * BackgroundElements
 * Renders high-end ambient textures, floating tissue sheets, and soft gradients.
 * Designed to look elegant, modern, and reinforce the feeling of softness and hygiene.
 */

export const BlurredBlobs: React.FC = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0">
      {/* Pastel sky blue glow */}
      <div className="absolute top-[10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-radial from-sky-200/40 to-transparent blur-3xl opacity-70 animate-pulse duration-[8000ms]" />
      
      {/* Pastel soft cream glow */}
      <div className="absolute top-[40%] right-[-15%] w-[60vw] h-[60vw] rounded-full bg-radial from-brand-cream/60 to-transparent blur-3xl opacity-80" />

      {/* Pastel soft mint/clean teal glow */}
      <div className="absolute bottom-[10%] left-[5%] w-[45vw] h-[45vw] rounded-full bg-radial from-teal-50/50 to-transparent blur-3xl opacity-60" />

      {/* Soft silver sheen */}
      <div className="absolute top-[70%] left-[30%] w-[40vw] h-[40vw] rounded-full bg-radial from-slate-100/40 to-transparent blur-3xl opacity-60" />
    </div>
  );
};

export const FloatingTissues: React.FC = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none z-10">
      {/* Left major drifting sheet */}
      <div className="absolute top-[15%] left-[6%] w-24 h-24 md:w-36 md:h-36 opacity-30 transform -rotate-12 hover:opacity-75 transition-opacity duration-300">
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full filter drop-shadow(4px 10px 12px rgba(0,0,0,0.03))">
          <path d="M10 20 C30 15, 60 25, 90 10 C85 45, 95 70, 75 90 C45 80, 25 95, 10 75 C15 50, 5 35, 10 20 Z" fill="url(#floatGradient1)" />
          <path d="M12 21 C31 16, 59 26, 88 12" stroke="#ffffff" strokeWidth="0.5" />
          <defs>
            <linearGradient id="floatGradient1" x1="0" y1="0" x2="100" y2="100">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#f1f5f9" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Right minor drifting sheet */}
      <div className="absolute top-[28%] right-[8%] w-16 h-16 md:w-28 md:h-28 opacity-25 transform rotate-45 hover:opacity-60 transition-opacity duration-300">
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full filter drop-shadow(0 15px 20px rgba(0,0,0,0.04))">
          <path d="M15 15 C35 5, 75 12, 85 25 C80 50, 90 80, 70 85 C40 88, 25 70, 15 65 C10 45, 20 25, 15 15 Z" fill="url(#floatGradient2)" />
          <path d="M17 17 C35 8, 73 14, 83 26" stroke="#ffffff" strokeWidth="0.5" />
          <defs>
            <linearGradient id="floatGradient2" x1="100" y1="0" x2="0" y2="100">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#e2e8f0" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Bottom drift sheet */}
      <div className="absolute bottom-[20%] left-[8%] w-20 h-20 md:w-32 md:h-32 opacity-20 transform rotate-[65deg]" id="bottom-drift-sheet">
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full filter drop-shadow(4px 4px 10px rgba(0,0,0,0.02))">
          <path d="M5 25 C30 10, 70 20, 95 15 C90 40, 85 75, 70 90 C35 80, 20 85, 5 65 C15 45, -5 35, 5 25 Z" fill="#ffffff" />
        </svg>
      </div>

      {/* Subtle floating tiny paper particles/sparkles */}
      <div className="absolute top-[45%] left-[22%] w-2 h-2 rounded-full bg-sky-200/60 animate-bounce duration-[4000ms]" />
      <div className="absolute top-[65%] right-[25%] w-3 h-3 rounded-full bg-teal-100/50 animate-pulse duration-[3000ms]" />
      <div className="absolute top-[12%] right-[40%] w-1.5 h-1.5 rounded-full bg-slate-200" />
    </div>
  );
};

export const GridFiberPattern: React.FC = () => {
  return (
    <div className="absolute inset-0 pointer-events-none select-none z-0 opacity-40">
      <div className="w-full h-full paper-texture" />
      <div className="absolute inset-0 fiber-lines opacity-10" />
    </div>
  );
};
