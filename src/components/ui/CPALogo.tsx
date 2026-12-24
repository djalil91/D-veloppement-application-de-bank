import React from 'react';

interface CPALogoProps {
  className?: string;
  showText?: boolean;
}

export function CPALogo({ className = "h-12", showText = true }: CPALogoProps) {
  return (
    <div className={`flex items-center space-x-3 ${className}`}>
      {/* Logo Mark */}
      <svg viewBox="0 0 100 100" className="h-full w-auto flex-shrink-0">
        <rect width="100" height="100" rx="14" fill="#005A9C" />
        <rect x="5" y="5" width="90" height="90" rx="10" fill="none" stroke="#FFCC00" strokeWidth="3" />
        
        {/* Center circle */}
        <circle cx="50" cy="50" r="14" fill="#FFCC00" />
        
        {/* Outer arcs */}
        <path d="M 18 20 Q 38 50 18 80" fill="none" stroke="#FFCC00" strokeWidth="15" strokeLinecap="round" />
        <path d="M 82 20 Q 62 50 82 80" fill="none" stroke="#FFCC00" strokeWidth="15" strokeLinecap="round" />
        <path d="M 20 18 Q 50 38 80 18" fill="none" stroke="#FFCC00" strokeWidth="15" strokeLinecap="round" />
        <path d="M 20 82 Q 50 62 80 82" fill="none" stroke="#FFCC00" strokeWidth="15" strokeLinecap="round" />
      </svg>
      
      {/* Typography */}
      {showText && (
        <div className="flex flex-col justify-center h-full">
          <span className="text-[#005A9C] font-bold text-[16px] sm:text-[18px] leading-tight" style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}>
            القرض الشعبي الجزائري
          </span>
          <span className="text-[#005A9C] font-medium text-[8px] sm:text-[10px] leading-none my-0.5 tracking-[0.1em]" style={{ fontFamily: 'sans-serif' }}>
            ⴰⵇⵔⴰⴹ ⴰⵖⵔⴼⴰⵏ ⴰⴷⵣⴰⵢⵔⵉ
          </span>
          <span className="text-[#005A9C] font-bold text-[11px] sm:text-[12px] uppercase leading-tight font-serif mt-0.5" style={{ fontFamily: '"Times New Roman", Times, serif' }}>
            Crédit Populaire d'Algérie
          </span>
        </div>
      )}
    </div>
  );
}
