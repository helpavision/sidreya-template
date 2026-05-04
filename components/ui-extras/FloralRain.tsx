import { useEffect, useRef } from "react";

export function FloralRain() {
  const containerRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<any[]>([]);
  const elementsRef = useRef<HTMLElement[]>([]);

  useEffect(() => {
    if (!containerRef.current) return;

    // Generate floral particles
    const particles = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      delay: Math.random() * 8,
      duration: 8 + Math.random() * 6,
      x: Math.random() * 100,
      size: 20 + Math.random() * 40,
      opacity: 0.3 + Math.random() * 0.4,
      offsetX: 0,
      offsetY: 0,
    }));

    particlesRef.current = particles;
    const container = containerRef.current;
    elementsRef.current = [];
    
    particles.forEach((particle) => {
      const element = document.createElement("div");
      element.className = "floral-particle";
      element.style.cssText = `
        position: fixed;
        left: ${particle.x}%;
        top: -50px;
        width: ${particle.size}px;
        height: ${particle.size}px;
        opacity: ${particle.opacity};
        z-index: 1;
        --delay: ${particle.delay}s;
        --duration: ${particle.duration}s;
        animation: floral-fall var(--duration) var(--delay) linear infinite;
        pointer-events: auto;
        cursor: pointer;
      `;
      
      // Create SVG flower
      element.innerHTML = `
        <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%;filter:drop-shadow(0 0 8px rgba(201,169,97,0.3))">
          <!-- Petal 1 -->
          <ellipse cx="50" cy="30" rx="15" ry="25" fill="#c9a961" opacity="0.8"/>
          <!-- Petal 2 -->
          <ellipse cx="70" cy="40" rx="15" ry="25" fill="#d4a574" opacity="0.8" transform="rotate(72 50 50)"/>
          <!-- Petal 3 -->
          <ellipse cx="70" cy="40" rx="15" ry="25" fill="#c9a961" opacity="0.8" transform="rotate(144 50 50)"/>
          <!-- Petal 4 -->
          <ellipse cx="70" cy="40" rx="15" ry="25" fill="#d4a574" opacity="0.8" transform="rotate(216 50 50)"/>
          <!-- Petal 5 -->
          <ellipse cx="70" cy="40" rx="15" ry="25" fill="#c9a961" opacity="0.8" transform="rotate(288 50 50)"/>
          <!-- Center -->
          <circle cx="50" cy="50" r="12" fill="#e8d08d" opacity="0.9"/>
        </svg>
      `;
      
      elementsRef.current.push(element);
      container.appendChild(element);
    });

    // Handle mouse/touch movement
    const handleMouseMove = (e: MouseEvent | TouchEvent) => {
      let mouseX: number, mouseY: number;
      
      if (e instanceof TouchEvent) {
        const touch = e.touches[0];
        mouseX = touch.clientX;
        mouseY = touch.clientY;
      } else {
        mouseX = e.clientX;
        mouseY = e.clientY;
      }

      particlesRef.current.forEach((particle, index) => {
        const element = elementsRef.current[index];
        if (!element) return;

        const rect = element.getBoundingClientRect();
        const flowerCenterX = rect.left + rect.width / 2;
        const flowerCenterY = rect.top + rect.height / 2;

        const dx = flowerCenterX - mouseX;
        const dy = flowerCenterY - mouseY;
        const distance = Math.sqrt(dx * dx + dy * dy);

        const repelDistance = 150;
        const maxOffset = 80;

        if (distance < repelDistance && distance > 0) {
          const angle = Math.atan2(dy, dx);
          const force = (repelDistance - distance) / repelDistance;
          
          particle.offsetX = Math.cos(angle) * force * maxOffset;
          particle.offsetY = Math.sin(angle) * force * maxOffset;
        } else {
          particle.offsetX *= 0.9;
          particle.offsetY *= 0.9;
        }

        element.style.translate = `${particle.offsetX}px ${particle.offsetY}px`;
      });
    };

    window.addEventListener('mousemove', handleMouseMove as EventListener);
    window.addEventListener('touchmove', handleMouseMove as EventListener);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove as EventListener);
      window.removeEventListener('touchmove', handleMouseMove as EventListener);
      if (container) {
        container.innerHTML = "";
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 overflow-hidden"
      style={{ zIndex: 1, pointerEvents: 'auto' }}
    />
  );
}

