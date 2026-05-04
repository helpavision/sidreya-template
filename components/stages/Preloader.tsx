import { useEffect, useRef } from "react";
import gsap from "gsap";
import floralBl from "../../assets/images/floral-corner-bl.png";
import floralBr from "../../assets/images/floral-corner-br.png";

export function Preloader({ initials, onComplete }: { initials: string, onComplete: () => void }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const moonRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Pulse animation for moon ring
    if (ringRef.current) {
      gsap.to(ringRef.current, {
        scale: 1.1,
        opacity: 0.2,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut"
      });
    }

    const timer = setTimeout(() => {
      if (containerRef.current) {
        gsap.to(containerRef.current, {
          opacity: 0,
          duration: 1,
          ease: "power2.inOut",
          onComplete
        });
      } else {
        onComplete();
      }
    }, 2500);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div ref={containerRef} className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0a0e2a] overflow-hidden">
      {/* Soft cinematic glow */}
      <div className="absolute inset-0 opacity-40 mix-blend-screen bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.14)_0%,rgba(0,0,0,0)_78%)]"></div>

      {/* Premium non-grid star layer */}
      <div
        className="absolute inset-0 opacity-65"
        style={{
          backgroundImage:
            'url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 1200 800%27%3E%3Crect width=%271200%27 height=%27800%27 fill=%27none%27/%3E%3Ccircle cx=%2726%27 cy=%2746%27 r=%271.1%27 fill=%27%23ffffff%27 fill-opacity=%270.55%27/%3E%3Ccircle cx=%27112%27 cy=%2798%27 r=%271.8%27 fill=%27%23ffffff%27 fill-opacity=%270.35%27/%3E%3Ccircle cx=%27208%27 cy=%2756%27 r=%271.2%27 fill=%27%23ffffff%27 fill-opacity=%270.48%27/%3E%3Ccircle cx=%27354%27 cy=%27128%27 r=%271.6%27 fill=%27%23ffffff%27 fill-opacity=%270.38%27/%3E%3Ccircle cx=%27468%27 cy=%2772%27 r=%271.0%27 fill=%27%23ffffff%27 fill-opacity=%270.52%27/%3E%3Ccircle cx=%27540%27 cy=%27198%27 r=%271.4%27 fill=%27%23ffffff%27 fill-opacity=%270.42%27/%3E%3Ccircle cx=%27696%27 cy=%2796%27 r=%271.8%27 fill=%27%23ffffff%27 fill-opacity=%270.33%27/%3E%3Ccircle cx=%27808%27 cy=%27144%27 r=%271.2%27 fill=%27%23ffffff%27 fill-opacity=%270.46%27/%3E%3Ccircle cx=%27940%27 cy=%2778%27 r=%271.5%27 fill=%27%23ffffff%27 fill-opacity=%270.38%27/%3E%3Ccircle cx=%271056%27 cy=%27120%27 r=%271.1%27 fill=%27%23ffffff%27 fill-opacity=%270.52%27/%3E%3Ccircle cx=%271160%27 cy=%2744%27 r=%271.4%27 fill=%27%23ffffff%27 fill-opacity=%270.40%27/%3E%3Ccircle cx=%2788%27 cy=%27236%27 r=%271.2%27 fill=%27%23ffffff%27 fill-opacity=%270.48%27/%3E%3Ccircle cx=%27192%27 cy=%27288%27 r=%271.7%27 fill=%27%23ffffff%27 fill-opacity=%270.34%27/%3E%3Ccircle cx=%27326%27 cy=%27218%27 r=%271.0%27 fill=%27%23ffffff%27 fill-opacity=%270.56%27/%3E%3Ccircle cx=%27424%27 cy=%27310%27 r=%271.3%27 fill=%27%23ffffff%27 fill-opacity=%270.44%27/%3E%3Ccircle cx=%27566%27 cy=%27254%27 r=%271.6%27 fill=%27%23ffffff%27 fill-opacity=%270.36%27/%3E%3Ccircle cx=%27682%27 cy=%27328%27 r=%271.1%27 fill=%27%23ffffff%27 fill-opacity=%270.50%27/%3E%3Ccircle cx=%27812%27 cy=%27246%27 r=%271.7%27 fill=%27%23ffffff%27 fill-opacity=%270.35%27/%3E%3Ccircle cx=%27938%27 cy=%27306%27 r=%271.2%27 fill=%27%23ffffff%27 fill-opacity=%270.48%27/%3E%3Ccircle cx=%271072%27 cy=%27232%27 r=%271.0%27 fill=%27%23ffffff%27 fill-opacity=%270.55%27/%3E%3Ccircle cx=%271146%27 cy=%27310%27 r=%271.5%27 fill=%27%23ffffff%27 fill-opacity=%270.38%27/%3E%3Ccircle cx=%2754%27 cy=%27440%27 r=%271.6%27 fill=%27%23ffffff%27 fill-opacity=%270.34%27/%3E%3Ccircle cx=%27180%27 cy=%27516%27 r=%271.1%27 fill=%27%23ffffff%27 fill-opacity=%270.52%27/%3E%3Ccircle cx=%27320%27 cy=%27468%27 r=%271.4%27 fill=%27%23ffffff%27 fill-opacity=%270.42%27/%3E%3Ccircle cx=%27448%27 cy=%27564%27 r=%271.2%27 fill=%27%23ffffff%27 fill-opacity=%270.47%27/%3E%3Ccircle cx=%27576%27 cy=%27442%27 r=%271.7%27 fill=%27%23ffffff%27 fill-opacity=%270.34%27/%3E%3Ccircle cx=%27722%27 cy=%27518%27 r=%271.0%27 fill=%27%23ffffff%27 fill-opacity=%270.54%27/%3E%3Ccircle cx=%27856%27 cy=%27454%27 r=%271.4%27 fill=%27%23ffffff%27 fill-opacity=%270.42%27/%3E%3Ccircle cx=%27996%27 cy=%27540%27 r=%271.1%27 fill=%27%23ffffff%27 fill-opacity=%270.50%27/%3E%3Ccircle cx=%271122%27 cy=%27472%27 r=%271.6%27 fill=%27%23ffffff%27 fill-opacity=%270.36%27/%3E%3Ccircle cx=%27172%27 cy=%27684%27 r=%271.2%27 fill=%27%23ffffff%27 fill-opacity=%270.48%27/%3E%3Ccircle cx=%27336%27 cy=%27622%27 r=%271.8%27 fill=%27%23ffffff%27 fill-opacity=%270.33%27/%3E%3Ccircle cx=%27484%27 cy=%27710%27 r=%271.0%27 fill=%27%23ffffff%27 fill-opacity=%270.56%27/%3E%3Ccircle cx=%27638%27 cy=%27630%27 r=%271.3%27 fill=%27%23ffffff%27 fill-opacity=%270.44%27/%3E%3Ccircle cx=%27784%27 cy=%27716%27 r=%271.1%27 fill=%27%23ffffff%27 fill-opacity=%270.51%27/%3E%3Ccircle cx=%27946%27 cy=%27640%27 r=%271.6%27 fill=%27%23ffffff%27 fill-opacity=%270.35%27/%3E%3Ccircle cx=%271090%27 cy=%27708%27 r=%271.2%27 fill=%27%23ffffff%27 fill-opacity=%270.47%27/%3E%3C/svg%3E")',
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      ></div>
      
      <div className="relative z-10 flex flex-col items-center">
        {/* Large Crescent Moon Emblem */}
        <div className="relative flex items-center justify-center mb-8" ref={moonRef}>
          
          <div className="w-[250px] h-[250px] rounded-full border border-transparent relative flex items-center justify-center">
            {/* SVG Crescent */}
            <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full drop-shadow-[0_0_15px_rgba(201,169,97,0.4)]">
              <path 
                d="M 50 10 A 40 40 0 1 0 90 50 A 30 30 0 1 1 50 10 Z" 
                fill="none" 
                stroke="#c9a961"
                strokeWidth="4"
              />
            </svg>
            <span className="font-display text-[#c9a961] text-[1rem] md:text-[1.2rem] font-light tracking-[0.04em] z-10 glow-text">{initials}</span>
          </div>
        </div>
        
        <p className="mt-8 text-xs tracking-[0.4em] text-[#c9a961] uppercase font-medium">Loading...</p>
        
        {/* Small glowing dot */}
        <div className="w-1.5 h-1.5 rounded-full bg-[#c9a961] mt-6 shadow-[0_0_8px_2px_rgba(201,169,97,0.6)]"></div>
      </div>

      <img src={floralBl} alt="" className="absolute bottom-0 left-0 w-[200px] z-20 pointer-events-none drop-shadow-2xl opacity-80" />
      <img src={floralBr} alt="" className="absolute bottom-0 right-0 w-[200px] z-20 pointer-events-none drop-shadow-2xl opacity-80" />
    </div>
  );
}