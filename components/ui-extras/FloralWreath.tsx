export function FloralWreath({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={`w-full h-full opacity-80 ${className}`} fill="none" stroke="currentColor" strokeWidth="1.5">
      {/* Left branch */}
      <path 
        d="M 100 180 Q 20 150 20 100 Q 20 40 100 20" 
        className="text-accent drop-shadow-[0_0_5px_currentColor]"
        strokeLinecap="round"
      />
      {/* Right branch */}
      <path 
        d="M 100 180 Q 180 150 180 100 Q 180 40 100 20" 
        className="text-accent drop-shadow-[0_0_5px_currentColor]"
        strokeLinecap="round"
      />
      
      {/* Leaves left */}
      <path d="M 35 125 Q 25 115 30 105 Q 40 115 35 125" fill="currentColor" className="text-primary" />
      <path d="M 22 85 Q 15 75 25 65 Q 35 75 22 85" fill="currentColor" className="text-primary" />
      <path d="M 45 45 Q 40 35 55 30 Q 60 45 45 45" fill="currentColor" className="text-primary" />
      
      {/* Leaves right */}
      <path d="M 165 125 Q 175 115 170 105 Q 160 115 165 125" fill="currentColor" className="text-primary" />
      <path d="M 178 85 Q 185 75 175 65 Q 165 75 178 85" fill="currentColor" className="text-primary" />
      <path d="M 155 45 Q 160 35 145 30 Q 140 45 155 45" fill="currentColor" className="text-primary" />

      {/* Center bottom tie */}
      <path d="M 90 175 L 100 180 L 110 175 L 100 190 Z" fill="currentColor" className="text-primary" />
    </svg>
  );
}
