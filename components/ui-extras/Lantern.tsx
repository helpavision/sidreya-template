export function Lantern({ className = "", style = {} }: { className?: string, style?: React.CSSProperties }) {
  return (
    <div className={`relative ${className}`} style={style}>
      <svg viewBox="0 0 100 140" className="w-full h-full drop-shadow-[0_0_15px_rgba(255,180,100,0.8)]">
        <defs>
          <linearGradient id="lantern-glow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fff0d4" />
            <stop offset="50%" stopColor="#ffa94d" />
            <stop offset="100%" stopColor="#cc6600" />
          </linearGradient>
        </defs>
        {/* Top cap */}
        <path d="M 30 10 L 70 10 L 80 20 L 20 20 Z" fill="#222" />
        {/* Body */}
        <path d="M 20 20 Q 5 70 20 120 L 80 120 Q 95 70 80 20 Z" fill="url(#lantern-glow)" fillOpacity="0.9" />
        {/* Bottom cap */}
        <path d="M 20 120 L 80 120 L 70 130 L 30 130 Z" fill="#222" />
        {/* Ribs */}
        <path d="M 35 20 Q 25 70 35 120" fill="none" stroke="#222" strokeWidth="1" strokeOpacity="0.5" />
        <path d="M 50 20 L 50 120" fill="none" stroke="#222" strokeWidth="1" strokeOpacity="0.5" />
        <path d="M 65 20 Q 75 70 65 120" fill="none" stroke="#222" strokeWidth="1" strokeOpacity="0.5" />
      </svg>
      {/* Intense center glow */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-1/3 h-1/3 rounded-full bg-[#ffeedd] blur-md opacity-80 mix-blend-screen animate-pulse" />
      </div>
    </div>
  );
}
