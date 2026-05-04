import { useRef, useEffect } from "react";
import gsap from "gsap";
import tapBg from "../../assets/images/tap-to-open-bg.png";

export function TapToOpen({ onOpen }: { onOpen: () => void }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const haloRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.to(haloRef.current, {
      scale: 1.3,
      opacity: 0,
      duration: 2,
      repeat: -1,
      ease: "power2.out"
    });
  }, []);

  const handleTap = () => {
    gsap.to(containerRef.current, {
      scale: 1.1,
      opacity: 0,
      duration: 0.8,
      ease: "power2.inOut",
      onComplete: onOpen
    });
  };

  return (
    <div 
      ref={containerRef} 
      className="fixed inset-0 z-40 flex flex-col items-center justify-center overflow-hidden cursor-pointer" 
      onClick={handleTap}
    >
      <div
        className="absolute inset-0 bg-cover bg-center opacity-15"
        style={{ backgroundImage: `url(${tapBg})` }}
      ></div>
      <div className="absolute inset-0 bg-[#0a0e2a]/40 mix-blend-multiply"></div>
      
      <div className="relative z-10 flex items-center justify-center">
        <div ref={haloRef} className="absolute inset-0 rounded-full border border-[#c9a961]"></div>
        
        <button className="relative w-[180px] h-[180px] rounded-full border border-[#c9a961] bg-[#0a0e2a]/80 backdrop-blur-md flex flex-col items-center justify-center transition-transform hover:scale-105 active:scale-95 shadow-[0_0_30px_rgba(201,169,97,0.2)]">
          <span className="text-sm tracking-[0.3em] text-[#c9a961] uppercase font-medium leading-loose text-center px-4">
            Tap<br/>To Open
          </span>
        </button>
      </div>
    </div>
  );
}
