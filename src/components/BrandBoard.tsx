import React, { useLayoutEffect, useRef, useState, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { X, ZoomIn } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export const BrandBoard: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);

  // Lightbox modal state
  const [lightboxOpen, setLightboxOpen] = useState(false);

  // Close lightbox on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Pause Lenis smooth scrolling when lightbox is active
  useEffect(() => {
    if (lightboxOpen) {
      (window as any).lenis?.stop();
    } else {
      (window as any).lenis?.start();
    }
  }, [lightboxOpen]);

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

      // 1. Two-line Heading reveals from left
      if (headingRef.current) {
        tl.fromTo(
          headingRef.current,
          { opacity: 0, x: -35 },
          { opacity: 1, x: 0, duration: 0.65, ease: "power2.out" }
        );
      }

      // 2. Paper sheet lifts softly into position
      if (sheetRef.current) {
        tl.fromTo(
          sheetRef.current,
          { opacity: 0, y: 45, scale: 0.98 },
          { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: "power2.out" },
          "-=0.35"
        );
      }

      // 3. Red Pushpin pins down with subtle tactile spring
      if (pinRef.current) {
        tl.fromTo(
          pinRef.current,
          { opacity: 0, y: -24, scale: 0.6 },
          { opacity: 1, y: 0, scale: 1, duration: 0.55, ease: "back.out(2)" },
          "-=0.4"
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="brand-boards"
      ref={sectionRef}
      className="relative w-full py-16 sm:py-24 md:py-28 px-4 sm:px-8 md:px-12 flex flex-col items-center justify-start overflow-hidden select-none"
      style={{
        backgroundColor: "#F5F4EF",
      }}
    >
      {/* ========================================================
          BACKGROUND: STUDIO DARK SQUARE GRID
          Consistent warm off-white (#F5F4EF) with dark 30px grid pattern,
          identical to Posters, WD Posters, Mobile UI, Magazine, and Album.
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
      <div className="relative z-10 w-full max-w-5xl flex flex-col items-center">
        {/* ========================================================
            HEADING: "BRAND BOARDS" (ON TWO LINES)
            Upper-left, bold red italic condensed typography.
            Matches visual identity of POSTERS, WD POSTERS, MOBILE UI,
            MAGAZINE, and ALBUM.
           ======================================================== */}
        <div
          ref={headingRef}
          className="w-full flex items-start justify-start mb-6 sm:mb-10 pl-2 sm:pl-4 select-none"
        >
          <h2
            className="font-display font-black tracking-tighter text-[#E52222] uppercase leading-[0.88]"
            style={{
              fontSize: "clamp(2.25rem, 6vw, 4.5rem)",
              textShadow: "0 1px 0 rgba(0,0,0,0.05)",
            }}
          >
            BRAND
            <br />
            BOARDS
          </h2>
        </div>

        {/* ========================================================
            CENTRAL BRAND-BOARD ARTWORK SHEET (PORTRAIT FORMAT)
            Single large portrait-format sheet with realistic paper depth,
            soft studio drop shadows, pinned directly to the grid wall.
            Generous breathing room on both left and right sides.
           ======================================================== */}
        <div className="relative w-full flex justify-center items-center">
          <div
            ref={sheetRef}
            className="group relative w-full max-w-[680px] sm:max-w-[720px] md:max-w-[760px] aspect-[1/1.48] bg-[#FAF9F5] rounded-none sm:rounded-[2px] transition-all duration-300 hover:shadow-[0_30px_70px_-12px_rgba(0,0,0,0.3)] cursor-pointer"
            style={{
              boxShadow:
                "0 22px 52px -10px rgba(0, 0, 0, 0.22), 0 8px 22px -4px rgba(0, 0, 0, 0.09), 0 1px 4px rgba(0, 0, 0, 0.06)",
            }}
            onClick={() => setLightboxOpen(true)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setLightboxOpen(true);
              }
            }}
            aria-label="Inspect Noble Bean Brand Board"
          >
            {/* ========================================================
                RED PAPER PUSHPIN
                Positioned top-center overlapping the paper's top edge.
                Preserves physical appearance, tactile proportions & shadow.
               ======================================================== */}
            <div
              ref={pinRef}
              className="absolute -top-6 sm:-top-8 md:-top-10 left-1/2 -translate-x-1/2 z-30 flex items-center justify-center select-none pointer-events-none"
              aria-hidden="true"
            >
              <img
                src="/assets/aistudio/original_red_pushpin.png"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src =
                    "/assets/aistudio/red_pushpin.png";
                }}
                alt="Red Pushpin"
                className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 object-contain filter drop-shadow-[0_8px_14px_rgba(0,0,0,0.4)]"
              />
            </div>

            {/* ========================================================
                BRAND BOARD ARTWORK (brand_board_01)
                Populated with high-resolution Noble Bean brandboard.
               ======================================================== */}
            <div
              id="brand_board_01"
              data-slot="brand_board_01"
              className="w-full h-full relative overflow-hidden bg-[#FAF9F5] rounded-none sm:rounded-[2px]"
            >
              <img
                src="/assets/aistudio/BRANBOARD_7ef50a75.png"
                onError={(e) => {
                  const target = e.currentTarget as HTMLImageElement;
                  if (!target.dataset.triedBackup) {
                    target.dataset.triedBackup = "1";
                    target.src = "/assets/brandboard.png";
                  } else {
                    target.src = "/assets/BRANBOARD.png";
                  }
                }}
                alt="Noble Bean Artisan Chocolate — Brand Board & Style Guide"
                className="w-full h-full object-contain object-top transition-transform duration-500 group-hover:scale-[1.01]"
                loading="lazy"
              />

              {/* Hover Zoom Prompt Badge */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-all duration-300 flex items-center justify-center pointer-events-none">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-2 group-hover:translate-y-0 bg-[#171717]/90 backdrop-blur-md text-white font-mono text-[11px] sm:text-xs uppercase tracking-wider px-4 py-2 rounded-full border border-white/20 shadow-xl flex items-center gap-2">
                  <ZoomIn className="w-3.5 h-3.5 text-[#E52222]" />
                  <span>Click to Inspect Brand Board</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================
          FULL-SCREEN LIGHTBOX MODAL
         ======================================================== */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col items-center justify-center p-3 sm:p-6 md:p-8 animate-in fade-in duration-200"
          onClick={() => setLightboxOpen(false)}
        >
          {/* Top Bar with Info & Close Button */}
          <div
            className="w-full max-w-5xl flex items-center justify-between pb-3 sm:pb-4 border-b border-white/10 text-white select-none"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <p className="font-mono text-[10px] sm:text-xs text-[#E52222] uppercase tracking-widest">
                BRAND GUIDELINES & IDENTITY
              </p>
              <h3 className="font-display font-bold text-base sm:text-lg text-white tracking-tight">
                Noble Bean Artisan Chocolate — Brand Board
              </h3>
            </div>
            <button
              onClick={() => setLightboxOpen(false)}
              className="p-2 sm:p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white/80 hover:text-white transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          </div>

          {/* Modal Image Viewport */}
          <div
            className="relative flex-1 w-full max-w-5xl flex items-center justify-center overflow-auto my-auto py-2"
          >
            <img
              src="/assets/aistudio/BRANBOARD_7ef50a75.png"
              onClick={(e) => e.stopPropagation()}
              onError={(e) => {
                const target = e.currentTarget as HTMLImageElement;
                if (!target.dataset.triedBackup) {
                  target.dataset.triedBackup = "1";
                  target.src = "/assets/brandboard.png";
                } else {
                  target.src = "/assets/BRANBOARD.png";
                }
              }}
              alt="Noble Bean Artisan Chocolate — High Resolution Brand Board"
              className="max-h-[84vh] w-auto max-w-full object-contain rounded-[3px] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.7)] border border-white/10"
            />
          </div>

          {/* Modal Footer Note */}
          <div
            className="w-full max-w-5xl pt-3 flex items-center justify-between font-mono text-[11px] text-white/50 select-none"
            onClick={(e) => e.stopPropagation()}
          >
            <span>Logo Hierarchy · Typography (Juice ITC & Garamond) · Packaging Systems</span>
            <span className="hidden sm:inline">Press ESC or click anywhere to exit</span>
          </div>
        </div>
      )}
    </section>
  );
};

