export function FloralCorner({ className = "", position = "tl" }: { className?: string, position?: "tl" | "tr" | "bl" | "br" }) {
  const rotation = {
    "tl": "rotate-0",
    "tr": "rotate-90",
    "br": "rotate-180",
    "bl": "-rotate-90"
  }[position];

  return (
    <svg 
      viewBox="0 0 100 100" 
      className={`w-16 h-16 opacity-70 ${rotation} ${className}`}
      fill="none" 
      stroke="currentColor" 
      strokeWidth="1.5"
    >
      <path 
        d="M 10 10 Q 50 10 50 50 Q 50 90 90 90 M 10 30 Q 30 30 30 50 M 30 10 Q 30 30 50 30" 
        className="text-accent drop-shadow-[0_0_3px_currentColor]"
        strokeLinecap="round"
      />
      <circle cx="50" cy="50" r="3" fill="currentColor" className="text-primary" />
      <circle cx="70" cy="70" r="2" fill="currentColor" className="text-primary" />
      <circle cx="30" cy="70" r="1.5" fill="currentColor" className="text-primary" />
    </svg>
  );
}
