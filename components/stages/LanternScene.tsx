import { useEffect, useRef } from "react";
import gsap from "gsap";
import lanternBg from "../../assets/images/lantern-scene-bg-v2.png";

const LanternSVG = ({ className, style }: { className?: string, style?: React.CSSProperties }) => (
  <svg viewBox="0 0 100 140" className={className} style={style}>
    <defs>
      <linearGradient id="lantern-glow" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#fff0d4" />
        <stop offset="50%" stopColor="#ffa94d" />
        <stop offset="100%" stopColor="#cc6600" />
      </linearGradient>
    </defs>
    <path d="M 30 10 L 70 10 L 80 20 L 20 20 Z" fill="#332" />
    <path d="M 20 20 Q 5 70 20 120 L 80 120 Q 95 70 80 20 Z" fill="url(#lantern-glow)" fillOpacity="0.85" />
    <path d="M 20 120 L 80 120 L 70 130 L 30 130 Z" fill="#332" />
    <path d="M 35 20 Q 25 70 35 120" fill="none" stroke="#221" strokeWidth="1.5" strokeOpacity="0.4" />
    <path d="M 50 20 L 50 120" fill="none" stroke="#221" strokeWidth="1.5" strokeOpacity="0.4" />
    <path d="M 65 20 Q 75 70 65 120" fill="none" stroke="#221" strokeWidth="1.5" strokeOpacity="0.4" />
  </svg>
);

export function LanternScene({ onComplete }: { onComplete: () => void }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const lanternsRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Very slow zoom in on background
      gsap.to(bgRef.current, {
        scale: 1.15,
        duration: 8,
        ease: "power1.inOut"
      });

      // Parallax float for lanterns
      if (lanternsRef.current) {
        const lanterns = lanternsRef.current.children;
        Array.from(lanterns).forEach((lantern, i) => {
          // Stagger drift up
          gsap.to(lantern, {
            y: "-=120vh",
            x: `+=${Math.random() * 60 - 30}`,
            duration: 6 + Math.random() * 4,
            ease: "none",
            repeat: -1,
            delay: Math.random() * 2
          });
          
          // Sway
          gsap.to(lantern, {
            rotation: Math.random() * 15 - 7.5,
            duration: 2 + Math.random() * 2,
            yoyo: true,
            repeat: -1,
            ease: "sine.inOut"
          });

          // Flicker
          const innerGlow = lantern.querySelector('.glow-core');
          if (innerGlow) {
            gsap.to(innerGlow, {
              opacity: 0.5 + Math.random() * 0.5,
              duration: 0.1 + Math.random() * 0.2,
              repeat: -1,
              yoyo: true,
              ease: "rough({ template: none.out, strength: 1, points: 20, taper: none, randomize: true, clamp: false })"
            });
          }
        });
      }

      // Hold then finish
      const tl = gsap.timeline();
      tl.to(containerRef.current, {
        opacity: 0,
        duration: 1.5,
        delay: 3.5,
        ease: "power2.inOut",
        onComplete
      });

    }, containerRef);

    return () => ctx.revert();
  }, [onComplete]);

  // More lanterns, varying sizes and start positions
  const lanternConfigs = Array.from({ length: 12 }).map((_, i) => ({
    size: 40 + Math.random() * 80,
    left: `${Math.random() * 100}%`,
    top: `${100 + Math.random() * 40}%`,
    opacity: 0.6 + Math.random() * 0.4,
    blur: Math.random() > 0.7 ? 'blur-[2px]' : ''
  }));

  return (
    <div ref={containerRef} className="fixed inset-0 z-0 overflow-hidden bg-[#0a0e2a]">
      <div 
        ref={bgRef}
        className="absolute inset-0 bg-cover bg-center origin-bottom"
        style={{ backgroundImage: `url(${lanternBg})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0e2a] via-transparent to-transparent opacity-80" />
      
      <div ref={lanternsRef} className="absolute inset-0 pointer-events-none">
        {lanternConfigs.map((config, i) => (
          <div 
            key={i} 
            className={`absolute ${config.blur}`}
            style={{ 
              left: config.left, 
              top: config.top, 
              width: `${config.size}px`,
              opacity: config.opacity,
            }}
          >
            <LanternSVG className="w-full h-auto drop-shadow-[0_0_15px_rgba(255,180,100,0.6)]" />
            <div className="glow-core absolute inset-0 flex items-center justify-center mix-blend-screen">
              <div className="w-1/2 h-1/2 rounded-full bg-[#ffeedd] blur-md opacity-80" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
