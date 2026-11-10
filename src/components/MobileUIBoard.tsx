import React, { useLayoutEffect, useRef, useState, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { X, ZoomIn } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export interface MobileUIScreen {
  id: string;
  title: string;
  subtitle: string;
  src: string;
  aspectRatio: string;
  rotation: string;
  shadow: string;
  hasPaperclip?: boolean;
}

const MOBILE_SCREENS_DATA: MobileUIScreen[] = [
  // --- ROW 1 ---
  {
    id: "music-flow-screen-01",
    title: "MUSIC FLOW — SCREEN 01",
    subtitle: "Music Flow Mobile UI Design",
    src: "/assets/mobile-ui/mob1.jpg",
    aspectRatio: "aspect-[750/1333]",
    rotation: "-rotate-[1.6deg]",
    shadow: "shadow-[14px_22px_34px_rgba(0,0,0,0.42),4px_8px_14px_rgba(0,0,0,0.22)]",
  },
  {
    id: "music-flow-screen-02",
    title: "MUSIC FLOW — SCREEN 02",
    subtitle: "Music Flow Mobile UI Design",
    src: "/assets/mobile-ui/mob2.jpg",
    aspectRatio: "aspect-[750/1333]",
    rotation: "rotate-[0.6deg]",
    shadow: "shadow-[14px_22px_34px_rgba(0,0,0,0.40),4px_8px_14px_rgba(0,0,0,0.20)]",
  },
  {
    id: "music-flow-screen-03",
    title: "MUSIC FLOW — SCREEN 03",
    subtitle: "Music Flow Mobile UI Design",
    src: "/assets/mobile-ui/mob3.jpg",
    aspectRatio: "aspect-[750/1333]",
    rotation: "rotate-[1.8deg]",
    shadow: "shadow-[14px_22px_34px_rgba(0,0,0,0.42),4px_8px_14px_rgba(0,0,0,0.22)]",
    hasPaperclip: true,
  },
  // --- ROW 2 ---
  {
    id: "music-flow-screen-04",
    title: "MUSIC FLOW — SCREEN 04",
    subtitle: "Music Flow Mobile UI Design",
    src: "/assets/mobile-ui/mob4.jpg",
    aspectRatio: "aspect-[750/1333]",
    rotation: "rotate-[1.2deg]",
    shadow: "shadow-[14px_22px_34px_rgba(0,0,0,0.42),4px_8px_14px_rgba(0,0,0,0.22)]",
  },
  {
    id: "music-flow-screen-05",
    title: "MUSIC FLOW — SCREEN 05",
    subtitle: "Music Flow Mobile UI Design",
    src: "/assets/mobile-ui/mob5.jpg",
    aspectRatio: "aspect-[750/1333]",
    rotation: "-rotate-[1.0deg]",
    shadow: "shadow-[14px_22px_34px_rgba(0,0,0,0.40),4px_8px_14px_rgba(0,0,0,0.20)]",
  },
  {
    id: "music-flow-screen-06",
    title: "MUSIC FLOW — SCREEN 06",
    subtitle: "Music Flow Mobile UI Design",
    src: "/assets/mobile-ui/mob6.jpg",
    aspectRatio: "aspect-[750/1333]",
    rotation: "rotate-[0.8deg]",
    shadow: "shadow-[14px_22px_34px_rgba(0,0,0,0.42),4px_8px_14px_rgba(0,0,0,0.22)]",
  },
  // --- ROW 3 ---
  {
    id: "music-flow-screen-07",
    title: "MUSIC FLOW — SCREEN 07",
    subtitle: "Music Flow Mobile UI Design",
    src: "/assets/mobile-ui/mob7.jpg",
    aspectRatio: "aspect-[750/1333]",
    rotation: "-rotate-[0.4deg]",
    shadow: "shadow-[14px_22px_34px_rgba(0,0,0,0.40),4px_8px_14px_rgba(0,0,0,0.20)]",
  },
];

export const MobileUIBoard: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const bluePaperRef = useRef<HTMLDivElement>(null);
  const stitchesRef = useRef<HTMLDivElement>(null);
  const screensRef = useRef<(HTMLDivElement | null)[]>([]);

  // Lightbox modal state for inspecting UI screen in high resolution
  const [activeScreen, setActiveScreen] = useState<MobileUIScreen | null>(null);

  // Close lightbox on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveScreen(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // GSAP scroll entrance animation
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

      // 1. Heading slide in
      if (headingRef.current) {
        tl.fromTo(
          headingRef.current,
          { opacity: 0, x: -30 },
          { opacity: 1, x: 0, duration: 0.7, ease: "power2.out" }
        );
      }

      // 2. Blue ripped paper texture reveal
      if (bluePaperRef.current) {
        tl.fromTo(
          bluePaperRef.current,
          { opacity: 0, scaleY: 0.94 },
          { opacity: 1, scaleY: 1, duration: 0.75, ease: "power2.out" },
          "-=0.4"
        );
      }

      // 3. Shoelaces stitch reveal
      if (stitchesRef.current) {
        tl.fromTo(
          stitchesRef.current,
          { opacity: 0, scale: 0.9, y: -10 },
          { opacity: 1, scale: 1, y: 0, duration: 0.55, ease: "power2.out" },
          "-=0.3"
        );
      }

      // 4. Mobile screens reveal with natural stagger
      const validScreenEls = screensRef.current.filter(Boolean);
      if (validScreenEls.length > 0) {
        tl.fromTo(
          validScreenEls,
          { opacity: 0, y: 35, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.7,
            stagger: 0.1,
            ease: "power2.out",
          },
          "-=0.35"
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="mobile-ui"
      className="relative w-full min-h-screen pt-6 pb-28 sm:pb-36 px-4 sm:px-8 md:px-12 flex flex-col items-center justify-start overflow-hidden z-20"
      aria-label="Mobile UI Graphic Design Section"
    >
      {/* 
        GRID BACKGROUND
        Continuous full-page square grid wallpaper matching the entire Graphic Design sequence.
        #F5F4EF with 30px x 30px dark grid lines and fixed attachment for seamless continuity.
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

      {/* COMPOSITION WRAPPER */}
      <div className="relative z-10 w-full max-w-5xl flex flex-col items-center">
        {/* ========================================================
            HEADING: "MOBILE UI"
            Bold, condensed, italic red typography positioned upper-left
           ======================================================== */}
        <div
          ref={headingRef}
          className="w-full flex items-start justify-start mb-6 sm:mb-10 pl-2 sm:pl-4 select-none"
        >
          <h2
            className="font-display font-black tracking-tighter text-[#E52222] uppercase leading-none"
            style={{
              fontSize: "clamp(2.25rem, 6vw, 4.5rem)",
              textShadow: "0 1px 0 rgba(0,0,0,0.05)",
            }}
          >
            MOBILE UI
          </h2>
        </div>

        {/* ========================================================
            MAIN DISPLAY AREA:
            - Blue Ripped Paper strip on the left (behind column 1)
            - Crossed shoelace/twine stitches (X X X \) near top
            - 6 Mobile UI screens in 2 rows x 3 columns
            - Physical drop shadows falling bottom-right
            - Paper clip detail on top-right screen
            - Yellow star burst sticker detail on bottom-right
           ======================================================== */}
        <div className="relative w-full">
          {/* 
            BLUE RIPPED PAPER BACKGROUND STRIP
            Positioned vertically along the left portion of the board,
            beginning below the heading and running behind the left screens.
            Uses the user's authentic textured blue torn-paper asset with transparent ragged edge.
          */}
          <div
            ref={bluePaperRef}
            className="absolute -top-4 sm:-top-8 -left-3 sm:-left-6 md:-left-8 w-[38%] sm:w-[36%] md:w-[35%] lg:w-[34%] h-[104%] pointer-events-none z-0 select-none overflow-visible origin-top"
            aria-hidden="true"
          >
            <img
              src="/assets/aistudio/blue_torn_paper_trimmed.png"
              alt=""
              className="w-full h-full object-cover object-left filter drop-shadow-[4px_10px_16px_rgba(0,0,0,0.22)]"
            />
          </div>

          {/* 
            CROSSED SHOELACE / TWINE STITCHES (X X X \)
            Positioned horizontally across the upper portion,
            overlapping the blue paper and the grid wallpaper, matching reference.
          */}
          <div
            ref={stitchesRef}
            className="relative z-10 w-full flex items-center justify-start pl-4 sm:pl-10 md:pl-16 mb-4 sm:mb-6 pointer-events-none select-none"
            aria-hidden="true"
          >
            <div className="w-[280px] sm:w-[360px] md:w-[440px] filter drop-shadow-[2px_6px_8px_rgba(0,0,0,0.38)]">
              <img
                src="/assets/aistudio/shoelaces_trimmed.png"
                alt=""
                className="w-full h-auto object-contain block"
              />
            </div>
          </div>

          {/* 
            7 UPDATED FINAL MUSIC FLOW MOBILE UI SCREENS
            Responsive grid: 1 col on mobile, 2 cols on small tablet, 3 cols on desktop.
          */}
          <div className="relative z-10 w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 sm:gap-10 md:gap-8 lg:gap-10 items-start justify-items-center">
            {MOBILE_SCREENS_DATA.map((screen, index) => {
              return (
                <div
                  key={screen.id}
                  ref={(el) => {
                    screensRef.current[index] = el;
                  }}
                  className="relative w-full max-w-[260px] sm:max-w-[280px] md:max-w-[300px] flex items-center justify-center"
                >
                  {/* Clickable Mobile Card Container */}
                  <div
                    onClick={() => setActiveScreen(screen)}
                    className={`group relative cursor-pointer transform ${screen.rotation} ${screen.shadow} transition-all duration-300 ease-out hover:scale-[1.025] hover:z-30 rounded-[6px] overflow-hidden`}
                    title={`Click to inspect ${screen.title}`}
                  >
                    {/* User's Original Mobile UI Artwork (Uncropped, aspect-[750/1333]) */}
                    <img
                      src={screen.src}
                      alt={screen.title}
                      loading="lazy"
                      className={`w-full h-auto ${screen.aspectRatio} object-contain block bg-black rounded-[4px]`}
                    />

                    {/* 
                      REALISTIC SILVER WIRE PAPERCLIP
                      Clipped over the top edge of Screen 3 (Curated Albums), matching reference.
                    */}
                    {screen.hasPaperclip && (
                      <div
                        className="absolute -top-3.5 right-4 w-7 sm:w-8 h-14 pointer-events-none z-30 select-none filter drop-shadow-[1px_4px_5px_rgba(0,0,0,0.45)]"
                        aria-hidden="true"
                      >
                        <svg
                          viewBox="0 0 32 64"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                          className="w-full h-full"
                        >
                          {/* Paperclip Outer Loop */}
                          <path
                            d="M9 16 V50 C9 57 23 57 23 50 V8 C23 2 15 2 15 8 V45 C15 48 20 48 20 45 V18"
                            stroke="#D6D9DC"
                            strokeWidth="3.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          {/* Metallic Highlight */}
                          <path
                            d="M10 17 V49 C10 55 22 55 22 49 V9"
                            stroke="#FFFFFF"
                            strokeWidth="1.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            opacity="0.8"
                          />
                        </svg>
                      </div>
                    )}

                    {/* Subtle Inspect Overlay on Hover */}
                    <div className="absolute inset-0 bg-black/15 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center pointer-events-none">
                      <span className="p-2.5 rounded-full bg-white/95 text-[#171717] shadow-xl transform scale-90 group-hover:scale-100 transition-transform duration-200">
                        <ZoomIn className="w-5 h-5 text-neutral-800" />
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* 
            YELLOW STAR BURST STICKER DETAIL
            Positioned at the bottom-right corner below screen 6, exactly matching the reference image.
          */}
          <div
            className="absolute -bottom-8 -right-2 sm:-bottom-10 sm:-right-4 md:-bottom-12 md:-right-6 w-14 h-14 sm:w-18 sm:h-18 md:w-22 md:h-22 pointer-events-none z-20 select-none filter drop-shadow-[2px_5px_8px_rgba(0,0,0,0.28)]"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 80 80"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full transform rotate-12"
            >
              {/* Jagged 16-point yellow star paper burst */}
              <polygon
                points="40,2 47,21 67,13 59,32 78,40 59,48 67,67 47,59 40,78 33,59 13,67 21,48 2,40 21,32 13,13 33,21"
                fill="#FFDD33"
                stroke="#E5C210"
                strokeWidth="1.5"
                strokeLinejoin="miter"
              />
              <polygon
                points="40,6 46,23 64,15 57,33 74,40 57,47 64,65 46,57 40,74 34,57 16,65 23,47 6,40 23,33 16,15 34,23"
                fill="#FFE855"
                opacity="0.6"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* ========================================================
          FULL RESOLUTION LIGHTBOX MODAL
          Allows design leads and recruiters to inspect mobile UI craft in detail
         ======================================================== */}
      {activeScreen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeScreen.title}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-black/85 backdrop-blur-md animate-fadeIn"
          onClick={() => setActiveScreen(null)}
        >
          {/* Close button */}
          <button
            onClick={() => setActiveScreen(null)}
            className="absolute top-5 right-5 sm:top-8 sm:right-8 z-50 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors focus:outline-none focus:ring-2 focus:ring-[#E52222]"
            aria-label="Close screen view"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Modal Content */}
          <div
            className="relative max-w-lg max-h-[92vh] flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activeScreen.src}
              alt={activeScreen.title}
              className="max-h-[82vh] w-auto max-w-full object-contain rounded-lg shadow-2xl"
            />
            <div className="mt-4 text-center">
              <h3 className="font-space font-bold text-lg sm:text-xl text-white tracking-wide">
                {activeScreen.title}
              </h3>
              <p className="text-sm text-neutral-300 mt-1 font-space">
                {activeScreen.subtitle}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
