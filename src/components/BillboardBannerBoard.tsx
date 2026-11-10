import React, { useLayoutEffect, useRef, useState, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { X, ZoomIn } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface BillboardItem {
  id: string;
  title: string;
  subtitle: string;
  src: string;
}

const BANNER_ARTWORK: BillboardItem = {
  id: "banner-artwork",
  title: "MARSHALL — STAY UNBOTHERED",
  subtitle: "Wide-Format 3:2 Campaign Banner Artwork",
  src: "/assets/aistudio/banner_billboard_ae0f29df.jpg",
};

const BILLBOARD_MOCKUP: BillboardItem = {
  id: "billboard-mockup",
  title: "MARSHALL — STAY UNBOTHERED",
  subtitle: "Outdoor City Highway Billboard Mockup (1:1)",
  src: "/assets/aistudio/billboard_8889944a.jpg",
};

export const BillboardBannerBoard: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const bannerSheetRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const mockupSheetRef = useRef<HTMLDivElement>(null);

  // Lightbox modal state
  const [activeItem, setActiveItem] = useState<BillboardItem | null>(null);

  // Close lightbox on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveItem(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Control Lenis scroll when lightbox is open
  useEffect(() => {
    if (activeItem) {
      (window as any).lenis?.stop();
    } else {
      (window as any).lenis?.start();
    }
  }, [activeItem]);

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

      // 2. Original banner artwork sheet reveals into position
      if (bannerSheetRef.current) {
        tl.fromTo(
          bannerSheetRef.current,
          { opacity: 0, y: 40, scale: 0.98 },
          { opacity: 1, y: 0, scale: 1, duration: 0.75, ease: "power2.out" },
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

      // 4. Outdoor mockup sheet reveals beneath
      if (mockupSheetRef.current) {
        tl.fromTo(
          mockupSheetRef.current,
          { opacity: 0, y: 45, scale: 0.98 },
          { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: "power2.out" },
          "-=0.4"
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="billboard-banner"
      ref={sectionRef}
      className="relative w-full py-16 sm:py-24 md:py-28 px-4 sm:px-8 md:px-12 flex flex-col items-center justify-start overflow-hidden select-none"
      style={{
        backgroundColor: "#F5F4EF",
      }}
    >
      {/* ========================================================
          BACKGROUND: STUDIO DARK SQUARE GRID
          Consistent warm off-white (#F5F4EF) with dark 30px grid pattern,
          identical to Posters, WD Posters, Mobile UI, Magazine, Album, and Brand Boards.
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
            HEADING: "BILLBOARD BANNER" (ON TWO LINES)
            Upper-left, bold red italic condensed typography.
            Matches visual identity of previous portfolio sections.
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
            BILLBOARD
            <br />
            BANNER
          </h2>
        </div>

        {/* ========================================================
            FIRST PLACEMENT: ORIGINAL BANNER ARTWORK (3:2 LANDSCAPE)
            Positioned in upper half, pinned directly to the grid wall
            at the top centre with the red pushpin.
            Realistic paper depth, subtle tactile drop shadows.
           ======================================================== */}
        <div className="relative w-full flex justify-center items-center mb-12 sm:mb-16 md:mb-20">
          <div
            ref={bannerSheetRef}
            className="relative w-full max-w-[720px] sm:max-w-[780px] md:max-w-[820px] aspect-[3/2] bg-[#FAF9F5] rounded-none sm:rounded-[2px] transition-transform duration-300"
            style={{
              boxShadow:
                "0 22px 52px -10px rgba(0, 0, 0, 0.22), 0 8px 22px -4px rgba(0, 0, 0, 0.09), 0 1px 4px rgba(0, 0, 0, 0.06)",
            }}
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
                ORIGINAL BANNER ARTWORK: Marshall "Stay Unbothered"
                Wide 3:2 landscape format, pinned directly to the grid wall.
               ======================================================== */}
            <div
              id="billboard_banner_artwork"
              data-slot="billboard_banner_artwork"
              className="w-full h-full relative overflow-hidden bg-transparent group cursor-pointer"
              aria-label="Marshall Stay Unbothered — Billboard Banner Artwork"
              onClick={() => setActiveItem(BANNER_ARTWORK)}
            >
              <img
                src={BANNER_ARTWORK.src}
                alt={BANNER_ARTWORK.title}
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.015]"
                loading="lazy"
              />
              {/* Subtle hover overlay with inspect affordance */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-200 flex items-center justify-center opacity-0 group-hover:opacity-100">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/95 text-black text-xs font-semibold tracking-wide shadow-md transform translate-y-1 group-hover:translate-y-0 transition-transform duration-200">
                  <ZoomIn className="w-3.5 h-3.5 text-neutral-800" />
                  <span>View Artwork</span>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================
            SECOND PLACEMENT: OUTDOOR BILLBOARD MOCKUP (1:1 SQUARE)
            Positioned underneath the original banner artwork.
            Preserves original square photo mockup aspect ratio.
            Realistic outdoor perspective on highway billboard tower.
           ======================================================== */}
        <div className="relative w-full flex justify-center items-center">
          <div
            ref={mockupSheetRef}
            className="relative w-full max-w-[620px] sm:max-w-[700px] md:max-w-[760px] aspect-square bg-[#FAF9F5] rounded-none sm:rounded-[2px] transition-transform duration-300"
            style={{
              boxShadow:
                "0 24px 54px -10px rgba(0, 0, 0, 0.24), 0 8px 22px -4px rgba(0, 0, 0, 0.1), 0 1px 4px rgba(0, 0, 0, 0.06)",
            }}
          >
            {/* ========================================================
                OUTDOOR BILLBOARD MOCKUP: Marshall "Stay Unbothered"
                Clean presentation slot with natural physical shadow.
               ======================================================== */}
            <div
              id="billboard_banner_mockup"
              data-slot="billboard_banner_mockup"
              className="w-full h-full relative overflow-hidden bg-transparent group cursor-pointer"
              aria-label="Marshall Stay Unbothered — Outdoor Billboard Mockup"
              onClick={() => setActiveItem(BILLBOARD_MOCKUP)}
            >
              <img
                src={BILLBOARD_MOCKUP.src}
                alt={BILLBOARD_MOCKUP.title}
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.015]"
                loading="lazy"
              />
              {/* Subtle hover overlay with inspect affordance */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-200 flex items-center justify-center opacity-0 group-hover:opacity-100">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/95 text-black text-xs font-semibold tracking-wide shadow-md transform translate-y-1 group-hover:translate-y-0 transition-transform duration-200">
                  <ZoomIn className="w-3.5 h-3.5 text-neutral-800" />
                  <span>View Mockup</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================
          FULLSCREEN INSPECTION LIGHTBOX MODAL
         ======================================================== */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Detailed view of ${activeItem.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-black/85 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => setActiveItem(null)}
        >
          <div
            className="relative max-w-5xl w-full max-h-[92vh] flex flex-col items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setActiveItem(null)}
              className="absolute -top-12 right-0 sm:top-2 sm:right-2 z-50 p-2.5 rounded-full bg-white/10 hover:bg-white/25 text-white transition-colors duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-white"
              aria-label="Close view"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Expanded artwork container */}
            <div className="bg-neutral-900 p-2 sm:p-3 rounded-md shadow-2xl max-h-[86vh] overflow-hidden flex flex-col items-center">
              <img
                src={activeItem.src}
                alt={activeItem.title}
                className="max-h-[76vh] w-auto object-contain rounded-[1px]"
              />
              <div className="w-full mt-2.5 px-1 flex items-center justify-between text-xs sm:text-sm text-neutral-300">
                <span className="font-space font-medium tracking-wide text-white">
                  {activeItem.title}
                </span>
                <span className="font-mono-ibm text-xs text-neutral-400 font-normal tracking-wider uppercase">
                  {activeItem.subtitle}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
