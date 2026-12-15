import React, { useLayoutEffect, useRef, useState, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ZoomIn, X, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export interface ArchiveItem {
  id: string;
  indexNumber: string;
  category: string;
  title: string;
  discipline: string;
  description: string;
  imageSrc: string;
  fallbackSrc: string;
  aspectRatio: string;
  maxWidthClass: string;
  tagColor: string;
}

export const ARCHIVE_ITEMS: ArchiveItem[] = [
  {
    id: "archive-01",
    indexNumber: "01",
    category: "EDITORIAL / MAGAZINE DESIGN",
    title: "UMAMI — The Bowl Food Issue",
    discipline: "Editorial Layout & Typography",
    description: "Bold publication cover exploration blending vibrant color blocking with traditional culinary imagery and expressive curved typography.",
    imageSrc: "/assets/creative_archive/magazine.jpg",
    fallbackSrc: "/assets/aistudio/magazine_039affee.jpg",
    aspectRatio: "aspect-[612/816]",
    maxWidthClass: "max-w-xl",
    tagColor: "#D93632",
  },
  {
    id: "archive-03",
    indexNumber: "02",
    category: "ADVERTISING / BRAND CAMPAIGN",
    title: "Nike Air Flex — Product Campaign",
    discipline: "Product Photography & Graphic Layout",
    description: "Oversized denim-textured product key visual combining organic cloud frames, subtle Levi's collaborative details, and dynamic diagonal focal placement.",
    imageSrc: "/assets/creative_archive/nike.jpg",
    fallbackSrc: "/assets/aistudio/nike_8e008541.jpg",
    aspectRatio: "aspect-[1440/2036]",
    maxWidthClass: "max-w-2xl",
    tagColor: "#3C4E9C",
  },
];

export const CreativeArchiveBoard: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);

  // Lightbox state
  const [activeItemIndex, setActiveItemIndex] = useState<number | null>(null);

  // Keyboard navigation for lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeItemIndex === null) return;
      if (e.key === "Escape") {
        setActiveItemIndex(null);
      } else if (e.key === "ArrowLeft") {
        setActiveItemIndex((prev) =>
          prev !== null ? (prev > 0 ? prev - 1 : ARCHIVE_ITEMS.length - 1) : null
        );
      } else if (e.key === "ArrowRight") {
        setActiveItemIndex((prev) =>
          prev !== null ? (prev < ARCHIVE_ITEMS.length - 1 ? prev + 1 : 0) : null
        );
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeItemIndex]);

  // Pause Lenis smooth scrolling when lightbox is active
  useEffect(() => {
    if (activeItemIndex !== null) {
      (window as any).lenis?.stop();
    } else {
      (window as any).lenis?.start();
    }
  }, [activeItemIndex]);

  // GSAP scroll entrance animations
  useLayoutEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // 1. Heading slide in
      if (headingRef.current) {
        gsap.fromTo(
          headingRef.current,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: headingRef.current,
              start: "top 82%",
              once: true,
            },
          }
        );
      }

      // 2. Staggered reveal for each artwork container
      itemsRef.current.forEach((el) => {
        if (!el) return;
        gsap.fromTo(
          el,
          { opacity: 0, y: 45 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: "power2.out",
            scrollTrigger: {
              trigger: el,
              start: "top 80%",
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="creative-archive"
      className="relative w-full py-20 sm:py-28 md:py-36 px-4 sm:px-8 md:px-12 flex flex-col items-center justify-center overflow-hidden border-t border-[#D4CFC3]/60 z-20"
      aria-label="The Creative Archive Exhibition Section"
    >
      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col items-center">
        {/* SECTION HEADING & UNDERSTATED INTRO */}
        <div
          ref={headingRef}
          className="w-full flex flex-col items-start justify-start mb-16 sm:mb-24 pb-8 border-b border-[#D4CFC3]/80 select-none"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#121212] text-white font-mono text-xs font-bold tracking-widest uppercase mb-4 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#D93632]" />
            <span>Curated Exhibition Selection</span>
          </div>

          <h2
            className="font-display font-black tracking-tighter text-[#e90000] uppercase leading-[0.95] mb-4"
            style={{ fontSize: "clamp(2.5rem, 6.5vw, 5rem)" }}
          >
            THE CREATIVE ARCHIVE
          </h2>

          <p className="font-mono text-xs sm:text-sm md:text-base text-zinc-600 max-w-2xl leading-relaxed">
            A selection of visual explorations across editorial, advertising, cinema and sports.
          </p>
        </div>

        {/* EDITORIAL SEQUENCE OF 4 LARGE ARTWORK PRESENTATIONS */}
        <div className="w-full flex flex-col gap-24 sm:gap-32 md:gap-40">
          {/* ARTWORK 01: EDITORIAL / MAGAZINE */}
          <div
            ref={(el) => {
              itemsRef.current[0] = el;
            }}
            className="w-full flex flex-col lg:flex-row items-center lg:items-start justify-between gap-8 sm:gap-12 md:gap-16"
          >
            {/* Artwork Display Frame */}
            <div
              onClick={() => setActiveItemIndex(0)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setActiveItemIndex(0)}
              className="group relative w-full lg:w-3/5 flex justify-center cursor-pointer select-none"
              aria-label="Inspect UMAMI Magazine Cover Artwork"
            >
              <div
                className={`relative w-full ${ARCHIVE_ITEMS[0].maxWidthClass} ${ARCHIVE_ITEMS[0].aspectRatio} bg-white rounded-[4px] p-2 sm:p-3 border border-zinc-300/80 shadow-[0_20px_45px_-10px_rgba(0,0,0,0.14)] transition-transform duration-500 hover:scale-[1.015]`}
              >
                <img
                  src={ARCHIVE_ITEMS[0].imageSrc}
                  onError={(e) => {
                    const t = e.currentTarget;
                    if (t.src !== ARCHIVE_ITEMS[0].fallbackSrc) {
                      t.src = ARCHIVE_ITEMS[0].fallbackSrc;
                    }
                  }}
                  alt={ARCHIVE_ITEMS[0].title}
                  loading="lazy"
                  className="w-full h-full object-contain object-center rounded-[2px]"
                />

                {/* Inspect Overlay Badge */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-all duration-300 flex items-center justify-center pointer-events-none rounded-[4px]">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-2 group-hover:translate-y-0 bg-[#171717]/90 backdrop-blur-md text-white font-mono text-xs uppercase tracking-wider px-4 py-2 rounded-full border border-white/20 shadow-xl flex items-center gap-2">
                    <ZoomIn className="w-4 h-4 text-[#D93632]" />
                    <span>Inspect Artwork</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Editorial Metadata Column */}
            <div className="w-full lg:w-2/5 flex flex-col justify-between pt-2 space-y-6">
              <div className="space-y-3">
                <div className="flex items-center gap-3 font-mono text-xs font-bold tracking-widest text-zinc-400">
                  <span className="text-xl font-display font-black text-zinc-900">{ARCHIVE_ITEMS[0].indexNumber}</span>
                  <span className="w-8 h-[1px] bg-zinc-300" />
                  <span className="text-[#D93632]">{ARCHIVE_ITEMS[0].category}</span>
                </div>

                <h3 className="font-display font-black text-2xl sm:text-3xl md:text-4xl text-zinc-900 tracking-tight leading-tight">
                  {ARCHIVE_ITEMS[0].title}
                </h3>

                <div className="font-mono text-xs font-semibold text-zinc-500 uppercase tracking-wider">
                  {ARCHIVE_ITEMS[0].discipline}
                </div>
              </div>

              <p className="font-sans text-xs sm:text-sm text-zinc-600 leading-relaxed border-l-2 border-[#D93632] pl-4">
                {ARCHIVE_ITEMS[0].description}
              </p>

              <div className="pt-4 border-t border-zinc-300/60 font-mono text-[11px] text-zinc-400 flex items-center justify-between">
                <span>FORMAT: PRINT PUBLICATION COVER</span>
                <span>ASPECT: 3 : 4</span>
              </div>
            </div>
          </div>


          {/* ARTWORK 02: ADVERTISING / NIKE CAMPAIGN (Re-indexed from 03) */}
          <div
            ref={(el) => {
              itemsRef.current[1] = el;
            }}
            className="w-full flex flex-col items-center justify-center gap-8"
          >
            <div className="w-full flex flex-col sm:flex-row items-start sm:items-end justify-between border-b border-zinc-300/80 pb-4">
              <div>
                <div className="flex items-center gap-3 font-mono text-xs font-bold tracking-widest text-zinc-400 mb-1">
                  <span className="text-xl font-display font-black text-zinc-900">{ARCHIVE_ITEMS[1].indexNumber}</span>
                  <span className="w-8 h-[1px] bg-zinc-300" />
                  <span className="text-[#3C4E9C]">{ARCHIVE_ITEMS[1].category}</span>
                </div>
                <h3 className="font-display font-black text-2xl sm:text-4xl text-zinc-900 tracking-tight">
                  {ARCHIVE_ITEMS[1].title}
                </h3>
              </div>
              <div className="font-mono text-xs text-zinc-500 mt-2 sm:mt-0">
                {ARCHIVE_ITEMS[1].discipline}
              </div>
            </div>

            {/* Oversized Presentation Frame */}
            <div
              onClick={() => setActiveItemIndex(1)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setActiveItemIndex(1)}
              className="group relative w-full flex justify-center cursor-pointer select-none"
              aria-label="Inspect Nike Air Flex Campaign Artwork"
            >
              <div
                className={`relative w-full ${ARCHIVE_ITEMS[1].maxWidthClass} ${ARCHIVE_ITEMS[1].aspectRatio} bg-white rounded-[4px] p-3 sm:p-4 border border-zinc-300/80 shadow-[0_25px_55px_-12px_rgba(0,0,0,0.16)] transition-transform duration-500 hover:scale-[1.01]`}
              >
                <img
                  src={ARCHIVE_ITEMS[1].imageSrc}
                  onError={(e) => {
                    const t = e.currentTarget;
                    if (t.src !== ARCHIVE_ITEMS[1].fallbackSrc) {
                      t.src = ARCHIVE_ITEMS[1].fallbackSrc;
                    }
                  }}
                  alt={ARCHIVE_ITEMS[1].title}
                  loading="lazy"
                  className="w-full h-full object-contain object-center rounded-[2px]"
                />

                {/* Inspect Overlay Badge */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-all duration-300 flex items-center justify-center pointer-events-none rounded-[4px]">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-2 group-hover:translate-y-0 bg-[#171717]/90 backdrop-blur-md text-white font-mono text-xs uppercase tracking-wider px-4 py-2 rounded-full border border-white/20 shadow-xl flex items-center gap-2">
                    <ZoomIn className="w-4 h-4 text-[#3C4E9C]" />
                    <span>Inspect Oversized Campaign</span>
                  </div>
                </div>
              </div>
            </div>

            <p className="font-sans text-xs sm:text-sm text-zinc-600 max-w-3xl text-center leading-relaxed mt-2">
              {ARCHIVE_ITEMS[1].description}
            </p>
          </div>

        </div>
      </div>

      {/* FULL-SCREEN LIGHTBOX MODAL */}
      {activeItemIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col items-center justify-between p-4 sm:p-6 md:p-8 animate-in fade-in duration-200"
          onClick={() => setActiveItemIndex(null)}
        >
          {/* Top Bar with Info, Counter & Close Button */}
          <div
            className="w-full max-w-6xl flex items-center justify-between pb-4 border-b border-white/10 text-white select-none"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <p
                className="font-mono text-xs uppercase tracking-widest mb-0.5"
                style={{ color: ARCHIVE_ITEMS[activeItemIndex].tagColor }}
              >
                THE CREATIVE ARCHIVE · {ARCHIVE_ITEMS[activeItemIndex].category}
              </p>
              <h3 className="font-display font-bold text-base sm:text-xl text-white tracking-tight">
                {ARCHIVE_ITEMS[activeItemIndex].title}
              </h3>
            </div>

            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-white/50 hidden sm:inline">
                Item {activeItemIndex + 1} of {ARCHIVE_ITEMS.length}
              </span>
              <button
                onClick={() => setActiveItemIndex(null)}
                className="p-2 sm:p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white/80 hover:text-white transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
          </div>

          {/* Modal Main Viewport */}
          <div
            className="relative flex-1 w-full max-w-6xl flex items-center justify-center overflow-auto my-auto py-4"
          >
            <img
              src={ARCHIVE_ITEMS[activeItemIndex].imageSrc}
              onClick={(e) => e.stopPropagation()}
              onError={(e) => {
                const t = e.currentTarget;
                if (t.src !== ARCHIVE_ITEMS[activeItemIndex].fallbackSrc) {
                  t.src = ARCHIVE_ITEMS[activeItemIndex].fallbackSrc;
                }
              }}
              alt={ARCHIVE_ITEMS[activeItemIndex].title}
              className="max-h-[82vh] w-auto max-w-full object-contain rounded-[3px] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8)] border border-white/10"
            />
          </div>

          {/* Modal Footer Controls */}
          <div
            className="w-full max-w-6xl pt-4 flex items-center justify-between font-mono text-xs text-white/50 select-none border-t border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() =>
                setActiveItemIndex((prev) =>
                  prev !== null ? (prev > 0 ? prev - 1 : ARCHIVE_ITEMS.length - 1) : null
                )
              }
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>

            <span className="hidden sm:inline">Use Arrow Keys (← / →) to navigate · ESC to close</span>

            <button
              onClick={() =>
                setActiveItemIndex((prev) =>
                  prev !== null ? (prev < ARCHIVE_ITEMS.length - 1 ? prev + 1 : 0) : null
                )
              }
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            >
              <span>Next</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default CreativeArchiveBoard;
