import { useEffect, useRef } from "react";
import gsap from "gsap";
import curtainBg from "../../assets/images/curtain-sea-bg.png";

export function WaveReveal({ onComplete }: { onComplete: () => void }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const curtainLeftRef = useRef<HTMLDivElement>(null);
  const curtainRightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          gsap.to(containerRef.current, { opacity: 0, duration: 0.8, delay: 0.5, onComplete });
        }
      });

      tl.to([curtainLeftRef.current, curtainRightRef.current], {
        x: (i) => i === 0 ? "-100%" : "100%",
        duration: 1.8,
        ease: "power3.inOut",
        delay: 0.2
      });

    }, containerRef);

    return () => ctx.revert();
  }, [onComplete]);

  return (
    <div ref={containerRef} className="fixed inset-0 z-30 pointer-events-none overflow-hidden bg-black">
      {/* Background to reveal */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${curtainBg})` }}
      />
      
      {/* SVG Curtains */}
      <div className="absolute inset-0 flex">
        <div ref={curtainLeftRef} className="w-1/2 h-full bg-[#0a0e2a] border-r border-[#c9a961]/30 shadow-[10px_0_30px_rgba(0,0,0,0.8)] relative origin-left">
          {/* Detail lines to look like draped fabric */}
          <div className="absolute inset-0 opacity-20 bg-[linear-gradient(90deg,transparent_0%,rgba(201,169,97,0.4)_50%,transparent_100%)] bg-[length:40px_100%]"></div>
        </div>
        <div ref={curtainRightRef} className="w-1/2 h-full bg-[#0a0e2a] border-l border-[#c9a961]/30 shadow-[-10px_0_30px_rgba(0,0,0,0.8)] relative origin-right">
          <div className="absolute inset-0 opacity-20 bg-[linear-gradient(90deg,transparent_0%,rgba(201,169,97,0.4)_50%,transparent_100%)] bg-[length:40px_100%]"></div>
        </div>
      </div>
    </div>
  );
}
