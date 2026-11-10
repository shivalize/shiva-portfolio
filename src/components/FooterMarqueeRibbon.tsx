import React, { useEffect, useRef, useState } from "react";
import { useAnimationFrame } from "motion/react";

const SOFTWARE_LOGOS = [
  {
    name: "Adobe Illustrator",
    src: "/assets/logos/illustrator.png",
  },
  {
    name: "Adobe Photoshop",
    src: "/assets/logos/photoshop.png",
  },
  {
    name: "Adobe InDesign",
    src: "/assets/logos/indesign.png",
  },
];

// Repeat logos to ensure completely seamless infinite horizontal looping
const LOGO_SEQUENCE = [
  ...SOFTWARE_LOGOS,
  ...SOFTWARE_LOGOS,
  ...SOFTWARE_LOGOS,
  ...SOFTWARE_LOGOS,
  ...SOFTWARE_LOGOS,
  ...SOFTWARE_LOGOS,
  ...SOFTWARE_LOGOS,
  ...SOFTWARE_LOGOS,
];

export const FooterMarqueeRibbon: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const [isInView, setIsInView] = useState(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  // Physics & animation refs
  const xOffset = useRef(0);
  const baseVelocity = 1.2;
  const isDragging = useRef(false);
  const dragVelocity = useRef(0);
  const lastPointerX = useRef(0);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.01 }
    );
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  // Animation frame loop with drag momentum, friction, and seamless wrapping
  useAnimationFrame(() => {
    if (!isInView || prefersReducedMotion || !trackRef.current) return;

    const trackEl = trackRef.current;
    const halfWidth = trackEl.scrollWidth / 2;

    if (isDragging.current) {
      // Handled in pointer move
    } else if (Math.abs(dragVelocity.current) > 0.05) {
      // Apply momentum & natural friction deceleration
      xOffset.current += dragVelocity.current;
      dragVelocity.current *= 0.94;
    } else {
      // Continuous automatic horizontal scroll
      const speed = isHovered ? baseVelocity * 0.4 : baseVelocity;
      xOffset.current -= speed;
    }

    // Seamless infinite wrapping
    if (halfWidth > 0) {
      if (xOffset.current <= -halfWidth) {
        xOffset.current += halfWidth;
      } else if (xOffset.current > 0) {
        xOffset.current -= halfWidth;
      }
    }

    trackEl.style.transform = `translate3d(${xOffset.current}px, 0, 0)`;
  });

  const handlePointerDown = (e: React.PointerEvent) => {
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    isDragging.current = true;
    lastPointerX.current = e.clientX;
    dragVelocity.current = 0;
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging.current) return;
    const deltaX = e.clientX - lastPointerX.current;
    lastPointerX.current = e.clientX;

    xOffset.current += deltaX;
    dragVelocity.current = deltaX * 0.85;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    try {
      (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {}
    isDragging.current = false;
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full z-20 h-16 sm:h-20 pointer-events-none"
    >
      {/* 
        Positioned immediately above the footer top boundary with a small consistent gap.
        Supports seamless horizontal dragging, momentum, and continuous movement.
      */}
      <div
        className="absolute -top-10 sm:-top-12 left-0 right-0 h-16 sm:h-20 pointer-events-auto flex items-center justify-center overflow-x-clip overflow-y-visible cursor-grab active:cursor-grabbing select-none"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div
          ref={trackRef}
          className="flex items-center gap-6 sm:gap-10 md:gap-14 whitespace-nowrap will-change-transform py-2"
        >
          {/* Render sequence twice for seamless infinite wrapping */}
          {[...LOGO_SEQUENCE, ...LOGO_SEQUENCE].map((logo, idx) => (
            <div
              key={idx}
              className="group relative flex-shrink-0 w-[40px] h-[40px] sm:w-[52px] sm:h-[52px] md:w-[64px] md:h-[64px] rounded-xl sm:rounded-2xl shadow-[0_5px_16px_rgba(0,0,0,0.20)] hover:shadow-[0_10px_24px_rgba(0,0,0,0.35)] transition-transform duration-300 ease-out hover:scale-125 flex items-center justify-center bg-transparent pointer-events-none"
              title={logo.name}
            >
              <img
                src={logo.src}
                alt={logo.name}
                className="w-full h-full object-contain rounded-lg sm:rounded-xl pointer-events-none select-none"
                draggable={false}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FooterMarqueeRibbon;
