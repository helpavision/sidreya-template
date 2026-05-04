import { useEffect, useRef } from "react";
import { CardFrame } from "../ui-extras/CardFrame";
import { useCountdown } from "../../hooks/useCountdown";
import gsap from "gsap";

export function InvitationCard({ 
  couple, 
  date 
}: { 
  couple: { bride?: string; groom?: string; initials?: string };
  date: { iso?: string; display?: string; day?: string };
}) {
  const safeCouple = couple || {};
  const safeDate = date || {};
  const timeLeft = useCountdown(safeDate.iso || new Date().toISOString());
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".name-anim", 
        { y: 20, opacity: 0, scale: 0.95 },
        { y: 0, opacity: 1, scale: 1, duration: 1.5, stagger: 0.2, ease: "power3.out", delay: 0.5 }
      );

      gsap.fromTo(".chip-anim",
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, stagger: 0.1, ease: "power2.out", delay: 1.2 }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef}>
      <CardFrame>
        <div className="flex flex-col items-center text-center px-4 w-full pt-14 pb-14">
          <p className="text-[9px] tracking-[0.3em] text-[#c9a961] uppercase font-medium mb-6 opacity-80">
            You are invited to the wedding of
          </p>

          <div className="flex flex-col items-center">
            <h2 className="name-anim font-display text-3xl md:text-3xl text-[#c9a961] font-medium tracking-wide leading-tight">
              {safeCouple.groom || 'Groom'}
            </h2>
            <span className="name-anim font-display text-2xl italic text-[#d4a574] my-1 font-light">
              &
            </span>
            <h2 className="name-anim font-display text-3xl md:text-3xl text-[#c9a961] font-medium tracking-wide leading-tight">
              {safeCouple.bride || 'Bride'}
            </h2>
          </div>

          <div className="h-px w-16 bg-gradient-to-r from-transparent via-[#c9a961]/50 to-transparent my-6" />

          <div className="flex flex-col items-center space-y-2">
            <p className="font-serif text-base md:text-lg tracking-[0.15em] text-[#c9a961]">{safeDate.display || 'TBD'}</p>
            <p className="text-[9px] tracking-[0.4em] text-[#d4a574]/80">{safeDate.day || ''}</p>
          </div>

          <div className="grid grid-cols-4 gap-2 md:gap-3 mt-8">
            {[
              { label: 'DAYS', value: timeLeft.days },
              { label: 'HRS', value: timeLeft.hours },
              { label: 'MINS', value: timeLeft.minutes },
              { label: 'SECS', value: timeLeft.seconds },
            ].map((item, i) => (
              <div key={i} className="chip-anim flex flex-col items-center">
                <div className="w-10 h-10 md:w-11 md:h-11 rounded-full border border-[#c9a961] flex items-center justify-center bg-[#0a0e2a] mb-2 shadow-[0_0_15px_rgba(201,169,97,0.15)]">
                  <span className="font-display text-base md:text-lg text-[#c9a961]">{item.value.toString().padStart(2, '0')}</span>
                </div>
                <span className="text-[8px] tracking-[0.2em] text-[#c9a961]/70">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </CardFrame>
    </div>
  );
}

