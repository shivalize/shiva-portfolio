import React, { useLayoutEffect, useRef, useState, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { X, ZoomIn } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface PosterItem {
  id: string;
  title: string;
  subtitle: string;
  src: string;
  aspect: "portrait" | "landscape";
  aspectRatio: string;
  rotation: string;
  shadow: string;
  hasTape?: "top-right" | "bottom-left";
  hasGinghamBacking?: boolean;
}

const AD_POSTERS_DATA: PosterItem[] = [
  {
    id: "soda-ad",
    title: "FIZZ UP STRAWBERRY SODA",
    subtitle: "Lush Tropical Soda Advertising Concept",
    src: "/assets/aistudio/SODA_AD_901c5d54.png",
    aspect: "portrait",
    aspectRatio: "aspect-[597/842]",
    rotation: "-rotate-[2.5deg]",
    shadow: "shadow-[14px_24px_36px_rgba(0,0,0,0.40),4px_8px_14px_rgba(0,0,0,0.22)]",
    hasGinghamBacking: true,
  },
  {
    id: "yakult",
    title: "YAKULT — SIP HEALTH, DRINK YAKULT",
    subtitle: "Probiotic Lifestyle Editorial Print Ad",
    src: "/assets/aistudio/yakult_poster_e48511d5.jpg",
    aspect: "landscape",
    aspectRatio: "aspect-[1890/1417]",
    rotation: "rotate-[0.5deg]",
    shadow: "shadow-[12px_22px_32px_rgba(0,0,0,0.38),3px_7px_12px_rgba(0,0,0,0.20)]",
    hasTape: "top-right",
  },
  {
    id: "angry-birds",
    title: "ANGRY BIRDS COMIC BOOK COVER",
    subtitle: "Commemorative Edition Comic Cover Art",
    src: "/assets/aistudio/COMIC_BOOK_COVWER_9d3066a4.png",
    aspect: "portrait",
    aspectRatio: "aspect-[596/842]",
    rotation: "-rotate-[1.5deg]",
    shadow: "shadow-[14px_24px_36px_rgba(0,0,0,0.40),4px_8px_14px_rgba(0,0,0,0.22)]",
    hasTape: "bottom-left",
  },
  {
    id: "icory-jewels",
    title: "ICORY JEWELS — FOREVER BEGINS HERE",
    subtitle: "Luxury Engagement Ring Editorial Campaign",
    src: "/assets/aistudio/JEWKS_cada5ad7.jpg",
    aspect: "portrait",
    aspectRatio: "aspect-[1080/1280]",
    rotation: "rotate-[1.8deg]",
    shadow: "shadow-[14px_24px_36px_rgba(0,0,0,0.40),4px_8px_14px_rgba(0,0,0,0.22)]",
  },
];

export const AdPostersBoard: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const postersRef = useRef<(HTMLDivElement | null)[]>([]);

  // Lightbox modal state for inspecting poster artwork in high resolution
  const [activePoster, setActivePoster] = useState<PosterItem | null>(null);

  // Close lightbox on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActivePoster(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // GSAP entrance animation on scroll
  useLayoutEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
        },
      });

      // 1. Heading fades and slides in
      if (headingRef.current) {
        tl.fromTo(
          headingRef.current,
          { opacity: 0, x: -30 },
          { opacity: 1, x: 0, duration: 0.7, ease: "power2.out" }
        );
      }

      // 2. Posters reveal with natural stagger and slight upward float
      const validPosterEls = postersRef.current.filter(Boolean);
      if (validPosterEls.length > 0) {
        tl.fromTo(
          validPosterEls,
          { opacity: 0, y: 30, scale: 0.97 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.7,
            stagger: 0.14,
            ease: "power2.out",
          },
          "-=0.3"
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="wd-posters"
      className="relative w-full min-h-screen pt-4 pb-24 sm:pb-32 px-4 sm:px-8 md:px-12 flex flex-col items-center justify-start overflow-hidden z-20"
      aria-label="WD Posters Exhibition Board"
    >
      {/* 
        GRID BACKGROUND
        Continuous full-page square grid background matching the previous section (#F5F4EF with 30px x 30px grid lines).
        Fixed background attachment guarantees seamless alignment across sections.
      */}
      <div
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          backgroundColor: "#F5F4EF",
          backgroundImage: `
            linear-gradient(to right, rgba(20, 20, 20, 0.08) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(20, 20, 20, 0.08) 1px, transparent 1px)
          `,
          backgroundSize: "30px 30px",
          backgroundPosition: "0 0",
          backgroundAttachment: "fixed",
        }}
        aria-hidden="true"
      />

      {/* COMPOSITION CONTAINER */}
      <div className="relative z-10 w-full max-w-5xl flex flex-col items-center">
        {/* ========================================================
            HEADING: "WD POSTERS" (matching reference layout style)
            Bold, italic, condensed red typography positioned top-left
            with generous breathing room before the posters begin.
           ======================================================== */}
        <div
          ref={headingRef}
          className="w-full flex items-start justify-start mb-8 sm:mb-12 pl-2 sm:pl-4 select-none"
        >
          <h2
            className="font-display font-black tracking-tighter text-[#E52222] uppercase leading-none"
            style={{
              fontSize: "clamp(2.25rem, 6vw, 4.5rem)",
              textShadow: "0 1px 0 rgba(0,0,0,0.05)",
            }}
          >
            AD POSTERS
          </h2>
        </div>

        {/* ========================================================
            2x2 CASUAL WORKING-WALL COMPOSITION
            Reproduces exact reference composition:
            - Top-left: Soda Ad (-2.5° tilt, gingham backing, drop shadow)
            - Top-right: Yakult (almost horizontal, beige masking tape on upper-right)
            - Bottom-left: Angry Birds comic (-1.5° tilt, beige masking tape on lower-left)
            - Bottom-right: Icory Jewels (+1.8° tilt, natural drop shadow)
           ======================================================== */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 md:gap-14 lg:gap-16 items-start">
          {/* COLUMN 1: Top-Left (Soda Ad) & Bottom-Left (Angry Birds) */}
          <div className="flex flex-col gap-10 sm:gap-14 items-center md:items-start">
            {/* Top-Left: SODA AD with Gingham Backing */}
            <div
              ref={(el) => {
                postersRef.current[0] = el;
              }}
              className="relative w-full max-w-[360px] sm:max-w-[400px] md:max-w-[420px]"
            >
              {/* Optional Red & White Gingham Paper Backing */}
              <div
                className="absolute -inset-1 sm:-inset-1.5 rounded-sm pointer-events-none opacity-90 -rotate-[2.5deg]"
                style={{
                  backgroundColor: "#ffffff",
                  backgroundImage: `
                    linear-gradient(45deg, rgba(217, 54, 50, 0.45) 25%, transparent 25%),
                    linear-gradient(-45deg, rgba(217, 54, 50, 0.45) 25%, transparent 25%),
                    linear-gradient(45deg, transparent 75%, rgba(217, 54, 50, 0.45) 75%),
                    linear-gradient(-45deg, transparent 75%, rgba(217, 54, 50, 0.45) 75%)
                  `,
                  backgroundSize: "14px 14px",
                  boxShadow: "0 12px 26px rgba(0,0,0,0.18)",
                }}
                aria-hidden="true"
              />

              {/* Main Poster Container */}
              <div
                onClick={() => setActivePoster(AD_POSTERS_DATA[0])}
                className={`group relative cursor-pointer transform ${AD_POSTERS_DATA[0].rotation} ${AD_POSTERS_DATA[0].shadow} transition-all duration-300 ease-out hover:scale-[1.02] hover:z-30`}
                title="Click to inspect poster"
              >
                <img
                  src={AD_POSTERS_DATA[0].src}
                  alt={AD_POSTERS_DATA[0].title}
                  loading="lazy"
                  className={`w-full h-auto ${AD_POSTERS_DATA[0].aspectRatio} object-contain block`}
                />

                {/* Subtle inspection hint on hover */}
                <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center pointer-events-none">
                  <span className="p-2.5 rounded-full bg-white/90 text-[#171717] shadow-lg transform scale-90 group-hover:scale-100 transition-transform duration-200">
                    <ZoomIn className="w-5 h-5" />
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom-Left: ANGRY BIRDS COMIC COVER with Masking Tape */}
            <div
              ref={(el) => {
                postersRef.current[2] = el;
              }}
              className="relative w-full max-w-[360px] sm:max-w-[400px] md:max-w-[420px]"
            >
              <div
                onClick={() => setActivePoster(AD_POSTERS_DATA[2])}
                className={`group relative cursor-pointer transform ${AD_POSTERS_DATA[2].rotation} ${AD_POSTERS_DATA[2].shadow} transition-all duration-300 ease-out hover:scale-[1.02] hover:z-30`}
                title="Click to inspect poster"
              >
                <img
                  src={AD_POSTERS_DATA[2].src}
                  alt={AD_POSTERS_DATA[2].title}
                  loading="lazy"
                  className={`w-full h-auto ${AD_POSTERS_DATA[2].aspectRatio} object-contain block`}
                />

                {/* Realistic Beige Masking Tape diagonally across Lower-Left Corner */}
                <div
                  className="absolute -bottom-6 -left-6 sm:-bottom-8 sm:-left-8 w-28 sm:w-36 md:w-40 pointer-events-none z-30 select-none filter drop-shadow-[2px_4px_6px_rgba(0,0,0,0.35)]"
                  style={{
                    transform: "rotate(-38deg)",
                    opacity: 0.95,
                  }}
                  aria-hidden="true"
                >
                  <img
                    src="/assets/aistudio/masking_tape.png"
                    alt="Masking tape"
                    className="w-full h-auto object-contain block"
                  />
                </div>

                {/* Subtle inspection hint on hover */}
                <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center pointer-events-none">
                  <span className="p-2.5 rounded-full bg-white/90 text-[#171717] shadow-lg transform scale-90 group-hover:scale-100 transition-transform duration-200">
                    <ZoomIn className="w-5 h-5" />
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* COLUMN 2: Top-Right (Yakult) & Bottom-Right (Icory Jewels) */}
          <div className="flex flex-col gap-10 sm:gap-14 items-center md:items-end">
            {/* Top-Right: YAKULT with Masking Tape */}
            <div
              ref={(el) => {
                postersRef.current[1] = el;
              }}
              className="relative w-full max-w-[400px] sm:max-w-[440px] md:max-w-[480px]"
            >
              <div
                onClick={() => setActivePoster(AD_POSTERS_DATA[1])}
                className={`group relative cursor-pointer transform ${AD_POSTERS_DATA[1].rotation} ${AD_POSTERS_DATA[1].shadow} transition-all duration-300 ease-out hover:scale-[1.02] hover:z-30`}
                title="Click to inspect poster"
              >
                <img
                  src={AD_POSTERS_DATA[1].src}
                  alt={AD_POSTERS_DATA[1].title}
                  loading="lazy"
                  className={`w-full h-auto ${AD_POSTERS_DATA[1].aspectRatio} object-contain block`}
                />

                {/* Realistic Beige Masking Tape diagonally across Upper-Right Corner */}
                <div
                  className="absolute -top-6 -right-6 sm:-top-8 sm:-right-8 w-28 sm:w-36 md:w-40 pointer-events-none z-30 select-none filter drop-shadow-[2px_4px_6px_rgba(0,0,0,0.35)]"
                  style={{
                    transform: "rotate(-32deg)",
                    opacity: 0.95,
                  }}
                  aria-hidden="true"
                >
                  <img
                    src="/assets/aistudio/masking_tape.png"
                    alt="Masking tape"
                    className="w-full h-auto object-contain block"
                  />
                </div>

                {/* Subtle inspection hint on hover */}
                <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center pointer-events-none">
                  <span className="p-2.5 rounded-full bg-white/90 text-[#171717] shadow-lg transform scale-90 group-hover:scale-100 transition-transform duration-200">
                    <ZoomIn className="w-5 h-5" />
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom-Right: ICORY JEWELS */}
            <div
              ref={(el) => {
                postersRef.current[3] = el;
              }}
              className="relative w-full max-w-[360px] sm:max-w-[400px] md:max-w-[440px]"
            >
              <div
                onClick={() => setActivePoster(AD_POSTERS_DATA[3])}
                className={`group relative cursor-pointer transform ${AD_POSTERS_DATA[3].rotation} ${AD_POSTERS_DATA[3].shadow} transition-all duration-300 ease-out hover:scale-[1.02] hover:z-30`}
                title="Click to inspect poster"
              >
                <img
                  src={AD_POSTERS_DATA[3].src}
                  alt={AD_POSTERS_DATA[3].title}
                  loading="lazy"
                  className={`w-full h-auto ${AD_POSTERS_DATA[3].aspectRatio} object-contain block`}
                />

                {/* Subtle inspection hint on hover */}
                <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center pointer-events-none">
                  <span className="p-2.5 rounded-full bg-white/90 text-[#171717] shadow-lg transform scale-90 group-hover:scale-100 transition-transform duration-200">
                    <ZoomIn className="w-5 h-5" />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================
          FULL RESOLUTION LIGHTBOX MODAL
          Preserves original high-res poster artwork for close inspection.
         ======================================================== */}
      {activePoster && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePoster.title}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-black/85 backdrop-blur-md animate-fadeIn"
          onClick={() => setActivePoster(null)}
        >
          {/* Close button */}
          <button
            onClick={() => setActivePoster(null)}
            className="absolute top-5 right-5 sm:top-8 sm:right-8 z-50 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors focus:outline-none focus:ring-2 focus:ring-[#E52222]"
            aria-label="Close poster view"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Modal Content */}
          <div
            className="relative max-w-4xl max-h-[90vh] flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activePoster.src}
              alt={activePoster.title}
              className="max-h-[80vh] w-auto max-w-full object-contain rounded shadow-2xl"
            />
            <div className="mt-4 text-center">
              <h3 className="font-space font-bold text-lg sm:text-xl text-white tracking-wide">
                {activePoster.title}
              </h3>
              <p className="text-sm text-neutral-300 mt-1 font-space">
                {activePoster.subtitle}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
