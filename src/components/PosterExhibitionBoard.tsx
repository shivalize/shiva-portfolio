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
}

const POSTERS_DATA: PosterItem[] = [
  {
    id: "true-detective",
    title: "TRUE DETECTIVE",
    subtitle: "Double Exposure Visual Exploration",
    src: "/assets/aistudio/DOUBLE_EXPOSURE_EFFECT_40714560.jpg",
    aspect: "portrait",
    aspectRatio: "aspect-[2480/3508]",
    rotation: "-rotate-[2.2deg]",
    shadow: "shadow-[12px_22px_32px_rgba(0,0,0,0.38),4px_8px_12px_rgba(0,0,0,0.20)]",
  },
  {
    id: "the-shining",
    title: "THE SHINING",
    subtitle: "Stanley Kubrick Film Tribute",
    src: "/assets/aistudio/the_shining_43723b65.jpg",
    aspect: "portrait",
    aspectRatio: "aspect-[3508/4388]",
    rotation: "rotate-[0.3deg]",
    shadow: "shadow-[12px_22px_32px_rgba(0,0,0,0.38),4px_8px_12px_rgba(0,0,0,0.20)]",
  },
  {
    id: "worldcup-2026",
    title: "GLOBAL SOCCER 2026",
    subtitle: "Toy Brick Exhibition Edition",
    src: "/assets/aistudio/worldcup_poster_0c0a3e2a.jpg",
    aspect: "landscape",
    aspectRatio: "aspect-[1890/1417]",
    rotation: "-rotate-[1.8deg]",
    shadow: "shadow-[10px_18px_28px_rgba(0,0,0,0.36),3px_6px_10px_rgba(0,0,0,0.18)]",
  },
  {
    id: "mirror",
    title: "MIRROR",
    subtitle: "Andrei Tarkovsky Film Poster",
    src: "/assets/aistudio/MIRROR_6c23ecb5.jpg",
    aspect: "landscape",
    aspectRatio: "aspect-[1389/782]",
    rotation: "rotate-[0.6deg]",
    shadow: "shadow-[10px_18px_28px_rgba(0,0,0,0.36),3px_6px_10px_rgba(0,0,0,0.18)]",
  },
];

export const PosterExhibitionBoard: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const boardRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const posterRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Lightbox modal state for inspecting poster artwork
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

      // 2. Yellow exhibition board floats in upward
      if (boardRef.current) {
        tl.fromTo(
          boardRef.current,
          { opacity: 0, y: 50, scale: 0.97 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.85,
            ease: "power2.out",
          },
          "-=0.4"
        );
      }

      // 3. Posters reveal with natural stagger
      const validPosterEls = posterRefs.current.filter(Boolean);
      if (validPosterEls.length > 0) {
        tl.fromTo(
          validPosterEls,
          { opacity: 0, y: 20, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.6,
            stagger: 0.12,
            ease: "power2.out",
          },
          "-=0.3"
        );
      }

      // 4. Red pushpin drops in with tactile scale bounce
      if (pinRef.current) {
        tl.fromTo(
          pinRef.current,
          { opacity: 0, scale: 2.2, y: -25 },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.55,
            ease: "back.out(1.8)",
          },
          "-=0.25"
        );
      }


    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="poster-exhibition"
      className="relative w-full min-h-screen py-16 sm:py-24 md:py-28 px-4 sm:px-8 md:px-12 flex flex-col items-center justify-center overflow-hidden z-20"
      aria-label="Poster Exhibition Board"
    >
      {/* 
        GRID BACKGROUND
        Thin, evenly spaced dark grey square grid lines over a clean, warm off-white background (#F5F4EF).
        Visually fixed behind the composition while scrolling, extending edge-to-edge across the entire viewport.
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
            HEADING: "POSTERS"
            Positioned near the upper-left, just above the yellow board.
            Bold red typography in extended editorial uppercase display.
           ======================================================== */}
        <div
          ref={headingRef}
          className="w-full flex items-start justify-start mb-3 sm:mb-5 pl-2 sm:pl-4 select-none"
        >
          <h2
            className="font-display font-black tracking-tighter text-[#E52222] uppercase leading-none"
            style={{
              fontSize: "clamp(2.25rem, 6vw, 4.5rem)",
              textShadow: "0 1px 0 rgba(0,0,0,0.05)",
            }}
          >
            POSTERS
          </h2>
        </div>

        {/* ========================================================
            YELLOW EXHIBITION BOARD
            Centered, rounded rectangular shape, vibrant warm yellow color,
            subtle physical depth effect, with slight rotation (-0.4deg).
           ======================================================== */}
        <div
          ref={boardRef}
          className="relative w-full bg-[#F4BD1A] rounded-[24px] sm:rounded-[36px] md:rounded-[44px] border-[5px] sm:border-[7px] border-[#DEAB0E] p-5 sm:p-8 md:p-11 lg:p-14 shadow-[0_26px_58px_-12px_rgba(0,0,0,0.28),_0_8px_18px_-4px_rgba(0,0,0,0.12)] transform -rotate-[0.4deg]"
          style={{
            boxShadow:
              "0 26px 58px -12px rgba(0,0,0,0.28), 0 8px 18px -4px rgba(0,0,0,0.12), inset 0 2px 5px rgba(255,255,255,0.35), inset 0 -3px 6px rgba(0,0,0,0.1)",
          }}
        >
          {/* ========================================================
              ORIGINAL RED PAPER PUSHPIN
              Supplied red pushpin asset placed at top center of yellow board.
              Features natural drop shadow for physical depth.
             ======================================================== */}
          <div
            ref={pinRef}
            className="absolute -top-6 sm:-top-8 md:-top-10 left-1/2 -translate-x-1/2 z-40 flex items-center justify-center select-none pointer-events-none"
            aria-hidden="true"
          >
            <img
              src="/assets/aistudio/original_red_pushpin.png"
              alt=""
              className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 object-contain filter drop-shadow-[0_8px_14px_rgba(0,0,0,0.38)]"
            />
          </div>

          {/* ========================================================
              FOUR POSTER PLACEMENTS (2 × 2 GRID)
              - Poster 1 (top-left): True Detective (Original asset, portrait)
              - Poster 2 (top-right): The Shining (Original asset, portrait)
              - Poster 3 (bottom-left): Lego World Cup 2026 (Original asset, landscape)
              - Poster 4 (bottom-right): Mirror (Original asset, cinematic landscape)

              NO white frames, NO white border cards, NO captions or metadata beneath them.
              Posters sit directly on the yellow exhibition board with their native aspect ratios,
              subtle individual rotations, and realistic drop shadows.
             ======================================================== */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-7 md:gap-9 lg:gap-11 items-center justify-items-center">
            {POSTERS_DATA.map((poster, index) => {
              return (
                <div
                  key={poster.id}
                  ref={(el) => {
                    posterRefs.current[index] = el;
                  }}
                  className={`relative group w-full flex items-center justify-center transition-all duration-300 transform-gpu ${poster.rotation}`}
                >
                  {/* Clickable poster sitting directly on the yellow board */}
                  <button
                    type="button"
                    onClick={() => setActivePoster(poster)}
                    className="relative w-full max-w-[340px] sm:max-w-none transition-transform duration-300 group-hover:-translate-y-1.5 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600 block text-left"
                    aria-label={`Inspect ${poster.title} poster`}
                  >
                    {/* Poster artwork: sitting directly on yellow board with natural shadow and object-contain */}
                    <div className="relative w-full overflow-hidden">
                      <img
                        src={poster.src}
                        alt={poster.title}
                        className={`w-full h-auto object-contain rounded-[2px] transition-all duration-300 group-hover:scale-[1.015] ${poster.shadow}`}
                        loading="lazy"
                      />

                      {/* Subtle hover overlay with inspect affordance */}
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-200 flex items-center justify-center opacity-0 group-hover:opacity-100 rounded-[2px]">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/95 text-black text-xs font-semibold tracking-wide shadow-md transform translate-y-1 group-hover:translate-y-0 transition-transform duration-200">
                          <ZoomIn className="w-3.5 h-3.5 text-neutral-800" />
                          <span>View Detail</span>
                        </span>
                      </div>
                    </div>
                  </button>
                </div>
              );
            })}
          </div>


        </div>
      </div>

      {/* ========================================================
          FULLSCREEN POSTER INSPECTION LIGHTBOX
          Allows design leads and recruiters to inspect fine typographic craft
         ======================================================== */}
      {activePoster && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Detailed view of ${activePoster.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-black/85 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => setActivePoster(null)}
        >
          <div
            className="relative max-w-4xl w-full max-h-[92vh] flex flex-col items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setActivePoster(null)}
              className="absolute -top-12 right-0 sm:top-2 sm:right-2 z-50 p-2.5 rounded-full bg-white/10 hover:bg-white/25 text-white transition-colors duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-white"
              aria-label="Close poster view"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Expanded poster container */}
            <div className="bg-neutral-900 p-2 sm:p-3 rounded-md shadow-2xl max-h-[86vh] overflow-hidden flex flex-col items-center">
              <img
                src={activePoster.src}
                alt={activePoster.title}
                className="max-h-[76vh] w-auto object-contain rounded-[1px]"
              />
              <div className="w-full mt-2.5 px-1 flex items-center justify-between text-xs sm:text-sm text-neutral-300">
                <span className="font-space font-medium tracking-wide">
                  {activePoster.title} — {activePoster.subtitle}
                </span>
                <span className="font-mono-ibm text-xs text-neutral-400 font-normal tracking-wider">
                  Original Design
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
