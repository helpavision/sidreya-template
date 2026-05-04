import { useEffect, useState } from "react";

const STAGE_LABELS = [
  "Invitation",
  "Our Story",
  "Events",
  "Gallery",
  "RSVP",
  "Location",
  "Messages",
  "Thank You",
];

export function PageNav() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>(".scroll-section")
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = sections.indexOf(entry.target as HTMLElement);
            if (idx >= 0) setActive(idx);
          }
        });
      },
      { threshold: [0.5], rootMargin: "-10% 0px -10% 0px" }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const handleClick = (idx: number) => {
    const sections = document.querySelectorAll<HTMLElement>(".scroll-section");
    sections[idx]?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 pointer-events-none">
      <div className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#0a0e2a]/75 backdrop-blur-md border border-[#c9a961]/40 shadow-[0_0_24px_rgba(201,169,97,0.18)] pointer-events-auto">
        {STAGE_LABELS.map((label, i) => {
          const isActive = active === i;
          return (
            <button
              key={label}
              type="button"
              aria-label={`Go to ${label}`}
              aria-current={isActive ? "true" : undefined}
              onClick={() => handleClick(i)}
              className={`rounded-full transition-all duration-500 ease-out cursor-pointer ${
                isActive
                  ? "w-7 h-2 bg-[#c9a961] shadow-[0_0_10px_rgba(201,169,97,0.7)]"
                  : "w-2 h-2 bg-[#c9a961]/30 hover:bg-[#c9a961]/70"
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}

