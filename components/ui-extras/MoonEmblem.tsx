export function MoonEmblem({ initials, className = "" }: { initials: string, className?: string }) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_0_10px_rgba(230,170,120,0.6)]">
        {/* Glow */}
        <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="1" strokeOpacity="0.2" className="text-accent" />
        
        {/* Crescent */}
        <path 
          d="M 50 10 A 40 40 0 1 0 90 50 A 30 30 0 1 1 50 10 Z" 
          fill="currentColor" 
          className="text-accent"
        />
        
        {/* Inner ring */}
        <circle cx="50" cy="50" r="35" fill="none" stroke="currentColor" strokeWidth="0.5" strokeOpacity="0.4" className="text-accent" />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center text-accent font-serif tracking-[0.2em] font-light mt-1 text-sm glow-text">
        {initials}
      </div>
    </div>
  );
}
