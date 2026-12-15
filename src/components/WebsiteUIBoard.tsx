import React, { useLayoutEffect, useRef, useState, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export interface WebsiteUIScreen {
  id: string;
  artboardName: string;
  title: string;
  category: string;
  description: string;
  src: string;
  fallbackSrc: string;
  aspectRatio: string;
  dimensions: string;
}

export const TISSOT_SCREENS: WebsiteUIScreen[] = [
  {
    id: "website_ui_01",
    artboardName: "WATCH Artboard 1",
    title: "Tissot Swiss Watches — Editorial Flagship Hero",
    category: "HERO & BRAND STATEMENT",
    description: "Horological craftsmanship statement with interactive timepiece explorer and brand navigation.",
    src: "/assets/tissot/watch_artboard_1.png",
    fallbackSrc: "/assets/aistudio/WATCH_Artboard_1_397ad5dd.png",
    aspectRatio: "aspect-[1440/1024]",
    dimensions: "1440 × 1024 px",
  },
  {
    id: "website_ui_02",
    artboardName: "WATCH Artboard 2",
    title: "Tissot Swiss Watches — Homepage Highlights & Heritage Campaign",
    category: "HOMEPAGE CONTINUATION",
    description: "Curated Men's and Women's collections, PR516 Chronograph feature, and Classy Collection editorial storytelling.",
    src: "/assets/tissot/watch_artboard_2.png",
    fallbackSrc: "/assets/aistudio/WATCH_Artboard_2_2dc9cae7.png",
    aspectRatio: "aspect-[1440/3064]",
    dimensions: "1440 × 3064 px",
  },
  {
    id: "website_ui_03",
    artboardName: "WATCH Artboard 3",
    title: "Tissot Swiss Watches — New Styles & Catalogue Collection",
    category: "COLLECTION CATALOGUE",
    description: "Comprehensive 40-item timepiece grid showcasing chronograph, automatic, and quartz variants with filter taxonomy.",
    src: "/assets/tissot/watch_artboard_3.png",
    fallbackSrc: "/assets/aistudio/WATCH_Artboard_3_158c78b3.png",
    aspectRatio: "aspect-[1440/4081]",
    dimensions: "1440 × 4081 px",
  },
  {
    id: "website_ui_04",
    artboardName: "WATCH Artboard 5",
    title: "Tissot Swiss Watches — Straps Personalization Studio",
    category: "STRAP CONFIGURATOR",
    description: "Bespoke watch band customizer with quick-release system across Italian leather, Milanese mesh, and rubber finishes.",
    src: "/assets/tissot/watch_artboard_5.png",
    fallbackSrc: "/assets/aistudio/WATCH_Artboard_5_6215e003.png",
    aspectRatio: "aspect-[1440/3785]",
    dimensions: "1440 × 3785 px",
  },
  {
    id: "website_ui_05",
    artboardName: "WATCH Artboard 4",
    title: "Tissot Swiss Watches — Product Detail & Order Checkout",
    category: "COMMERCE & CHECKOUT",
    description: "Tissot PR 100 40mm quartz chronograph purchase flow with accessory cross-sells, order summary, and Swiss warranty.",
    src: "/assets/tissot/watch_artboard_4.png",
    fallbackSrc: "/assets/aistudio/WATCH_Artboard_4_22004089.png",
    aspectRatio: "aspect-[1440/1996]",
    dimensions: "1440 × 1996 px",
  },
];

export const WebsiteUIBoard: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const rightColRef = useRef<HTMLDivElement>(null);

  // Lightbox modal state (active screen index)
  const [activeScreenIndex, setActiveScreenIndex] = useState<number | null>(null);

  // Close lightbox on Escape key, navigate with Left/Right arrows
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeScreenIndex === null) return;
      if (e.key === "Escape") {
        setActiveScreenIndex(null);
      } else if (e.key === "ArrowLeft") {
        setActiveScreenIndex((prev) =>
          prev !== null ? (prev > 0 ? prev - 1 : TISSOT_SCREENS.length - 1) : null
        );
      } else if (e.key === "ArrowRight") {
        setActiveScreenIndex((prev) =>
          prev !== null ? (prev < TISSOT_SCREENS.length - 1 ? prev + 1 : 0) : null
        );
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeScreenIndex]);

  // Pause Lenis smooth scrolling when lightbox is active
  useEffect(() => {
    if (activeScreenIndex !== null) {
      (window as any).lenis?.stop();
    } else {
      (window as any).lenis?.start();
    }
  }, [activeScreenIndex]);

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

      // 1. Heading reveals from left
      if (headingRef.current) {
        tl.fromTo(
          headingRef.current,
          { opacity: 0, x: -35 },
          { opacity: 1, x: 0, duration: 0.65, ease: "power2.out" }
        );
      }

      // 2. Editorial collage columns lift softly into place
      if (leftColRef.current && rightColRef.current) {
        tl.fromTo(
          [leftColRef.current, rightColRef.current],
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 0.85, stagger: 0.15, ease: "power2.out" },
          "-=0.35"
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const openLightboxByScreenId = (id: string) => {
    const idx = TISSOT_SCREENS.findIndex((s) => s.id === id);
    if (idx !== -1) {
      setActiveScreenIndex(idx);
    }
  };

  const currentModalScreen =
    activeScreenIndex !== null ? TISSOT_SCREENS[activeScreenIndex] : null;

  return (
    <section
      id="website-ui"
      ref={sectionRef}
      className="relative w-full py-16 sm:py-24 md:py-32 px-4 sm:px-6 md:px-10 lg:px-14 flex flex-col items-center justify-start overflow-hidden select-none"
      style={{
        backgroundColor: "#F5F4EF",
      }}
    >
      {/* ========================================================
          BACKGROUND: STUDIO DARK SQUARE GRID
          Consistent warm off-white (#F5F4EF) with dark 30px grid pattern,
          identical to Posters, WD Posters, Mobile UI, Magazine, Album,
          Brand Boards, and Billboard Banner.
         ======================================================== */}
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
      <div className="relative z-10 w-full max-w-6xl flex flex-col items-center">
        {/* ========================================================
            HEADER ROW: "WEBSITE UI" & REFERENCE DECORATIVE ARROWS
            Upper-left, bold red italic condensed typography matching reference.
           ======================================================== */}
        <div
          ref={headingRef}
          className="w-full flex items-start justify-between mb-8 sm:mb-12 pl-2 sm:pl-4 pr-2 sm:pr-4 select-none"
        >
          <div>
            <h2
              className="font-display font-black tracking-tighter text-[#E52222] uppercase leading-none"
              style={{
                fontSize: "clamp(2.25rem, 6vw, 4.5rem)",
                textShadow: "0 1px 0 rgba(0,0,0,0.05)",
              }}
            >
              WEBSITE UI
            </h2>
            <p className="font-mono text-xs sm:text-sm text-zinc-600 tracking-wider uppercase mt-2">
              Tissot Swiss Watches · E-Commerce & Digital Flagship Experience
            </p>
          </div>


        </div>

        {/* ========================================================
            EDITORIAL ASYMMETRIC COLLAGE
            Two-column vertically extended layout exactly matching the reference:
            - Left Column:
                1. WATCH Artboard 1: Watch Hero Page (1440 × 1024)
                2. WATCH Artboard 2: Watch Homepage Body (1440 × 3064) seamlessly attached
                3. WATCH Artboard 5: Strap Catalogue Page (1440 × 3785)
                4. Brand Banner Showcase Card
            - Right Column:
                1. WATCH Artboard 3: Watch Catalogue Collection (1440 × 4081)
                2. WATCH Artboard 4: Product Detail & Checkout (1440 × 1996)
            All source screenshots are completely preserved with zero distortion.
           ======================================================== */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 md:gap-10 lg:gap-12 items-start">
          {/* ==================== LEFT COLUMN ==================== */}
          <div ref={leftColRef} className="w-full flex flex-col gap-6 sm:gap-8 md:gap-10">
            {/* 1. SEAMLESS HOMEPAGE PRESENTATION (Artboard 1 + Artboard 2 Stacked) */}
            <div className="w-full flex flex-col rounded-none sm:rounded-[2px] overflow-hidden shadow-[0_22px_52px_-10px_rgba(0,0,0,0.22),_0_8px_20px_-4px_rgba(0,0,0,0.09),_0_1px_4px_rgba(0,0,0,0.06)] border border-black/5 bg-black">
              {/* Part 1: WATCH HERO PAGE (Artboard 1) */}
              <div
                id="website_ui_01"
                data-slot="website_ui_01"
                onClick={() => openLightboxByScreenId("website_ui_01")}
                className="group relative w-full aspect-[1440/1024] bg-black overflow-hidden cursor-pointer"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    openLightboxByScreenId("website_ui_01");
                  }
                }}
                aria-label="Inspect Tissot Hero Page (Artboard 1)"
              >
                <img
                  src="/assets/tissot/watch_artboard_1.png"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src =
                      "/assets/aistudio/WATCH_Artboard_1_397ad5dd.png";
                  }}
                  alt="Tissot Swiss Watches — Flagship Hero Experience"
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.01]"
                  loading="lazy"
                />

                {/* Hover Inspect Indicator */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center pointer-events-none">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[#171717]/90 backdrop-blur-md text-white font-mono text-[10px] sm:text-xs uppercase px-3.5 py-1.5 rounded-full border border-white/20 shadow-lg flex items-center gap-1.5">
                    <ZoomIn className="w-3.5 h-3.5 text-[#E52222]" />
                    <span>Inspect Hero Page</span>
                  </div>
                </div>
              </div>

              {/* Part 2: WATCH HOMEPAGE BODY (Artboard 2 seamlessly joined below Artboard 1) */}
              <div
                id="website_ui_02"
                data-slot="website_ui_02"
                onClick={() => openLightboxByScreenId("website_ui_02")}
                className="group relative w-full aspect-[1440/3064] bg-white overflow-hidden cursor-pointer"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    openLightboxByScreenId("website_ui_02");
                  }
                }}
                aria-label="Inspect Tissot Homepage Highlights (Artboard 2)"
              >
                <img
                  src="/assets/tissot/watch_artboard_2.png"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src =
                      "/assets/aistudio/WATCH_Artboard_2_2dc9cae7.png";
                  }}
                  alt="Tissot Swiss Watches — Collections, PR516 Chronograph & Heritage Campaign"
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.01]"
                  loading="lazy"
                />

                {/* Hover Inspect Indicator */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center pointer-events-none">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[#171717]/90 backdrop-blur-md text-white font-mono text-[10px] sm:text-xs uppercase px-3.5 py-1.5 rounded-full border border-white/20 shadow-lg flex items-center gap-1.5">
                    <ZoomIn className="w-3.5 h-3.5 text-[#E52222]" />
                    <span>Inspect Homepage Story</span>
                  </div>
                </div>
              </div>
            </div>

            {/* 3. STRAP CATALOGUE PAGE (Artboard 5) */}
            <div
              id="website_ui_04"
              data-slot="website_ui_04"
              onClick={() => openLightboxByScreenId("website_ui_04")}
              className="group relative w-full aspect-[1440/3785] bg-white rounded-none sm:rounded-[2px] overflow-hidden cursor-pointer shadow-[0_22px_52px_-10px_rgba(0,0,0,0.22),_0_8px_20px_-4px_rgba(0,0,0,0.09),_0_1px_4px_rgba(0,0,0,0.06)] border border-black/5 transition-all duration-300 mt-4 sm:mt-6"
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  openLightboxByScreenId("website_ui_04");
                }
              }}
              aria-label="Inspect Tissot Straps Customizer (Artboard 5)"
            >
              <img
                src="/assets/tissot/watch_artboard_5.png"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src =
                    "/assets/aistudio/WATCH_Artboard_5_6215e003.png";
                }}
                alt="Tissot Swiss Watches — Personalise Your Watch Straps Catalogue"
                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.01]"
                loading="lazy"
              />

              {/* Hover Inspect Indicator */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center pointer-events-none">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[#171717]/90 backdrop-blur-md text-white font-mono text-[10px] sm:text-xs uppercase px-3.5 py-1.5 rounded-full border border-white/20 shadow-lg flex items-center gap-1.5">
                  <ZoomIn className="w-3.5 h-3.5 text-[#E52222]" />
                  <span>Inspect Straps Studio</span>
                </div>
              </div>
            </div>

          </div>

          {/* ==================== RIGHT COLUMN ==================== */}
          <div ref={rightColRef} className="w-full flex flex-col gap-6 sm:gap-8 md:gap-10">
            {/* 1. WATCH CATALOGUE COLLECTION (Artboard 3 - 'New Styles' Collection Page) */}
            <div
              id="website_ui_03"
              data-slot="website_ui_03"
              onClick={() => openLightboxByScreenId("website_ui_03")}
              className="group relative w-full aspect-[1440/4081] bg-white rounded-none sm:rounded-[2px] overflow-hidden cursor-pointer shadow-[0_22px_52px_-10px_rgba(0,0,0,0.22),_0_8px_20px_-4px_rgba(0,0,0,0.09),_0_1px_4px_rgba(0,0,0,0.06)] border border-black/5 transition-all duration-300"
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  openLightboxByScreenId("website_ui_03");
                }
              }}
              aria-label="Inspect Tissot Watch Catalogue (Artboard 3)"
            >
              <img
                src="/assets/tissot/watch_artboard_3.png"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src =
                    "/assets/aistudio/WATCH_Artboard_3_158c78b3.png";
                }}
                alt="Tissot Swiss Watches — New Styles Timepiece Catalogue"
                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.01]"
                loading="lazy"
              />

              {/* Hover Inspect Indicator */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center pointer-events-none">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[#171717]/90 backdrop-blur-md text-white font-mono text-[10px] sm:text-xs uppercase px-3.5 py-1.5 rounded-full border border-white/20 shadow-lg flex items-center gap-1.5">
                  <ZoomIn className="w-3.5 h-3.5 text-[#E52222]" />
                  <span>Inspect Watch Catalogue</span>
                </div>
              </div>
            </div>

            {/* 2. PRODUCT DETAIL & CHECKOUT (Artboard 4) */}
            <div
              id="website_ui_05"
              data-slot="website_ui_05"
              onClick={() => openLightboxByScreenId("website_ui_05")}
              className="group relative w-full aspect-[1440/1996] bg-white rounded-none sm:rounded-[2px] overflow-hidden cursor-pointer shadow-[0_22px_52px_-10px_rgba(0,0,0,0.22),_0_8px_20px_-4px_rgba(0,0,0,0.09),_0_1px_4px_rgba(0,0,0,0.06)] border border-black/5 transition-all duration-300 mt-4 sm:mt-6"
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  openLightboxByScreenId("website_ui_05");
                }
              }}
              aria-label="Inspect Tissot Product & Checkout (Artboard 4)"
            >
              <img
                src="/assets/tissot/watch_artboard_4.png"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src =
                    "/assets/aistudio/WATCH_Artboard_4_22004089.png";
                }}
                alt="Tissot Swiss Watches — Product Detail & Order Checkout Experience"
                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.01]"
                loading="lazy"
              />

              {/* Hover Inspect Indicator */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center pointer-events-none">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[#171717]/90 backdrop-blur-md text-white font-mono text-[10px] sm:text-xs uppercase px-3.5 py-1.5 rounded-full border border-white/20 shadow-lg flex items-center gap-1.5">
                  <ZoomIn className="w-3.5 h-3.5 text-[#E52222]" />
                  <span>Inspect Checkout Flow</span>
                </div>
              </div>
            </div>
          </div>
        </div>


      </div>

      {/* ========================================================
          FULL-SCREEN TISSOT WEBSITE SCREEN LIGHTBOX MODAL
         ======================================================== */}
      {currentModalScreen && activeScreenIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col items-center justify-between p-3 sm:p-5 md:p-6 animate-in fade-in duration-200 select-none"
          onClick={() => setActiveScreenIndex(null)}
        >
          {/* Modal Header */}
          <div
            className="w-full max-w-6xl flex items-center justify-between pb-3 sm:pb-4 border-b border-white/10 text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <p className="font-mono text-[10px] sm:text-xs text-[#E52222] uppercase tracking-widest">
                TISSOT DIGITAL FLAGSHIP · {currentModalScreen.category}
              </p>
              <h3 className="font-display font-bold text-base sm:text-xl text-white tracking-tight">
                {currentModalScreen.title}
              </h3>
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              <span className="font-mono text-xs text-white/50 hidden sm:inline">
                {activeScreenIndex + 1} / {TISSOT_SCREENS.length}
              </span>
              <button
                onClick={() => setActiveScreenIndex(null)}
                className="p-2 sm:p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white/80 hover:text-white transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>
            </div>
          </div>

          {/* Modal Viewport with Navigation Arrows */}
          <div
            className="relative flex-1 w-full max-w-6xl flex items-center justify-center overflow-auto my-auto py-2"
          >
            {/* Previous Screen Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setActiveScreenIndex(
                  activeScreenIndex > 0 ? activeScreenIndex - 1 : TISSOT_SCREENS.length - 1
                );
              }}
              className="absolute left-1 sm:left-4 z-20 p-2 sm:p-3 rounded-full bg-black/60 hover:bg-black/90 text-white border border-white/20 transition-all cursor-pointer backdrop-blur-sm"
              aria-label="Previous screen"
            >
              <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>

            {/* High-Resolution Screenshot */}
            <div
              className="max-h-[82vh] overflow-y-auto max-w-full rounded-[2px] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.85)] border border-white/10 scrollbar-thin"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={currentModalScreen.src}
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src =
                    currentModalScreen.fallbackSrc;
                }}
                alt={currentModalScreen.title}
                className="w-auto max-w-full h-auto object-contain"
              />
            </div>

            {/* Next Screen Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setActiveScreenIndex(
                  activeScreenIndex < TISSOT_SCREENS.length - 1 ? activeScreenIndex + 1 : 0
                );
              }}
              className="absolute right-1 sm:right-4 z-20 p-2 sm:p-3 rounded-full bg-black/60 hover:bg-black/90 text-white border border-white/20 transition-all cursor-pointer backdrop-blur-sm"
              aria-label="Next screen"
            >
              <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          </div>

          {/* Modal Footer Note */}
          <div
            className="w-full max-w-6xl pt-3 flex flex-col sm:flex-row items-center justify-between font-mono text-[11px] text-white/50 border-t border-white/10 gap-1"
            onClick={(e) => e.stopPropagation()}
          >
            <span>
              {currentModalScreen.artboardName} ({currentModalScreen.dimensions}) —{" "}
              {currentModalScreen.description}
            </span>
            <span className="hidden sm:inline">Use ← / → arrows or ESC to navigate</span>
          </div>
        </div>
      )}
    </section>
  );
};
