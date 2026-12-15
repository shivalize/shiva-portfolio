import React, { useLayoutEffect, useRef, useState, useEffect, memo } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { X, ZoomIn } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export interface AlbumItem {
  id: string;
  artboardName: string;
  title: string;
  subtitle: string;
  src: string;
  fallbackSrc: string;
}

export const ALBUM_ITEMS: AlbumItem[] = [
  {
    id: "album-artboard-1",
    artboardName: "ALBUM Artboard 1",
    title: "Tarkovsky: Sculpting in Time / The Man Who Filmed Time",
    subtitle: "Gatefold Double-Spread Album Packaging",
    src: "/assets/aistudio/Artboard_1_7a98b74a.jpg",
    fallbackSrc: "/assets/aistudio/Artboard_1_e8da06ee.jpg",
  },
  {
    id: "album-artboard-2",
    artboardName: "ALBUM Artboard 2",
    title: "Stalker (1979) & Mirror (1975) Artboard Spread",
    subtitle: "Gatefold Double-Spread Filmography Archive",
    src: "/assets/aistudio/Artboard_2_711fa638.jpg",
    fallbackSrc: "/assets/aistudio/Artboard_2_25f68435.jpg",
  },
  {
    id: "album-artboard-3",
    artboardName: "ALBUM Artboard 3",
    title: "The Sacrifice (1986) & Production Cinematography",
    subtitle: "Gatefold Double-Spread Final Chapter & On-Set Archive",
    src: "/assets/aistudio/Artboard_3_77b8416c.jpg",
    fallbackSrc: "/assets/aistudio/Artboard_3_c73b254f.jpg",
  },
];

export const AlbumBoardComponent: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const boardRef = useRef<HTMLDivElement>(null);
  const clipRef = useRef<HTMLDivElement>(null);
  const rowsRef = useRef<(HTMLDivElement | null)[]>([]);

  // Lightbox modal state
  const [activeItem, setActiveItem] = useState<AlbumItem | null>(null);

  // Background Async Pre-decoding
  useEffect(() => {
    ALBUM_ITEMS.forEach((item) => {
      const img = new Image();
      img.src = item.src;
      if ("decode" in img) {
        img.decode().catch(() => {});
      }
    });
  }, []);

  // Close lightbox on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!activeItem) return;
      const currentIndex = ALBUM_ITEMS.findIndex((p) => p.id === activeItem.id);
      if (e.key === "Escape") {
        setActiveItem(null);
      } else if (e.key === "ArrowLeft" && currentIndex > 0) {
        setActiveItem(ALBUM_ITEMS[currentIndex - 1]);
      } else if (e.key === "ArrowRight" && currentIndex < ALBUM_ITEMS.length - 1) {
        setActiveItem(ALBUM_ITEMS[currentIndex + 1]);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeItem]);

  // Pause Lenis smooth scrolling when lightbox is open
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
          start: "top 72%",
          once: true,
          fastScrollEnd: true,
        },
      });

      // 1. Heading slides in
      if (headingRef.current) {
        tl.fromTo(
          headingRef.current,
          { opacity: 0, x: -35 },
          { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }
        );
      }

      // 2. Yellow presentation board scales up
      if (boardRef.current) {
        tl.fromTo(
          boardRef.current,
          { opacity: 0, y: 40, scale: 0.97 },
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

      // 3. Clip drops down
      if (clipRef.current) {
        tl.fromTo(
          clipRef.current,
          { opacity: 0, scale: 1.8, y: -30 },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.6,
            ease: "back.out(1.8)",
          },
          "-=0.3"
        );
      }

      // 4. Artboard rows reveal with stagger
      const validRows = rowsRef.current.filter(Boolean);
      if (validRows.length > 0) {
        tl.fromTo(
          validRows,
          { opacity: 0, y: 22, scale: 0.98 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.65,
            stagger: 0.14,
            ease: "power2.out",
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
      id="album"
      className="relative w-full min-h-screen py-16 sm:py-24 md:py-28 px-4 sm:px-8 md:px-12 flex flex-col items-center justify-center overflow-hidden z-20 select-none [contain:paint]"
      aria-label="Album Exhibition Board"
    >
      {/* GRID BACKGROUND */}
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
        {/* HEADING: ALBUM */}
        <div
          ref={headingRef}
          className="w-full flex items-start justify-start mb-4 sm:mb-6 pl-2 sm:pl-4 select-none"
        >
          <h2
            className="font-display font-black tracking-tighter text-[#E52222] uppercase leading-none"
            style={{
              fontSize: "clamp(2.25rem, 6vw, 4.5rem)",
              textShadow: "0 1px 0 rgba(0,0,0,0.05)",
            }}
          >
            ALBUM
          </h2>
        </div>

        {/* YELLOW PRESENTATION BOARD */}
        <div
          ref={boardRef}
          className="relative w-full bg-[#F4BD1A] rounded-[24px] sm:rounded-[36px] md:rounded-[44px] border-[5px] sm:border-[7px] border-[#DEAB0E] p-4 sm:p-7 md:p-9 lg:p-11 shadow-[0_26px_58px_-12px_rgba(0,0,0,0.28),_0_8px_18px_-4px_rgba(0,0,0,0.12)] [transform:translateZ(0)]"
          style={{
            boxShadow:
              "0 26px 58px -12px rgba(0,0,0,0.28), 0 8px 18px -4px rgba(0,0,0,0.12), inset 0 2px 5px rgba(255,255,255,0.35), inset 0 -3px 6px rgba(0,0,0,0.1)",
          }}
        >
          {/* CLIPBOARD CLAMP */}
          <div
            ref={clipRef}
            className="absolute -top-7 sm:-top-10 md:-top-14 left-1/2 -translate-x-1/2 z-40 flex items-center justify-center select-none pointer-events-none [transform:translateZ(0)]"
            aria-hidden="true"
          >
            <img
              src="/assets/album/silver_clip.png"
              decoding="async"
              loading="eager"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).src =
                  "/assets/aistudio/23154ae3b74b24135399b79c1ac34ed1_caedd0a9.jpg";
              }}
              alt="Presentation Clamp"
              className="w-28 sm:w-36 md:w-44 lg:w-48 h-auto object-contain filter drop-shadow-[0_12px_22px_rgba(0,0,0,0.45)]"
            />
          </div>

          {/* 3 ROWS OF WHITE MOUNTING CARDS (No empty space / grey background, natural fitting) */}
          <div className="flex flex-col gap-4 sm:gap-6 md:gap-7 lg:gap-8 w-full mt-2 sm:mt-4">
            {ALBUM_ITEMS.map((item, index) => (
              <div
                key={item.id}
                ref={(el) => {
                  rowsRef.current[index] = el;
                }}
                onClick={() => setActiveItem(item)}
                className="group relative w-full bg-white rounded-[2px] sm:rounded-[3px] p-2 sm:p-3 md:p-4 shadow-[0_6px_16px_rgba(0,0,0,0.18),0_2px_4px_rgba(0,0,0,0.08)] border border-neutral-100 cursor-pointer transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl [transform:translateZ(0)]"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveItem(item);
                  }
                }}
                aria-label={`Inspect ${item.artboardName}`}
              >
                {/* Artwork Image Container - Naturally fitted without grey padding or fixed aspect ratio */}
                <div className="relative w-full overflow-hidden flex items-center justify-center">
                  <img
                    src={item.src}
                    decoding="async"
                    loading="eager"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src = item.fallbackSrc;
                    }}
                    alt={item.title}
                    className="w-full h-auto object-contain transition-transform duration-500 group-hover:scale-[1.01]"
                  />
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center pointer-events-none">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[#171717]/95 text-white font-mono text-[10px] sm:text-xs uppercase px-3.5 py-2 rounded-full border border-white/20 shadow-lg flex items-center gap-1.5">
                      <ZoomIn className="w-3.5 h-3.5 text-[#E52222]" />
                      <span>Inspect Spread</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* FULL-SCREEN LIGHTBOX MODAL */}
      {activeItem && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col items-center justify-center p-3 sm:p-6 md:p-8 animate-in fade-in duration-200"
          onClick={() => setActiveItem(null)}
        >
          {/* Top Bar */}
          <div
            className="w-full max-w-5xl flex items-center justify-between pb-3 sm:pb-4 border-b border-white/10 text-white select-none"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <p className="font-mono text-[10px] sm:text-xs text-[#E52222] uppercase tracking-widest">
                {activeItem.artboardName} · FULL GATEFOLD SPREAD
              </p>
              <h3 className="font-display font-bold text-base sm:text-lg text-white tracking-tight">
                {activeItem.title}
              </h3>
            </div>
            <button
              onClick={() => setActiveItem(null)}
              className="p-2 sm:p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white/80 hover:text-white transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          </div>

          {/* Modal Image Viewport */}
          <div
            className="relative flex-1 w-full max-w-5xl flex items-center justify-center overflow-auto my-auto py-4"
          >
            <img
              src={activeItem.src}
              onClick={(e) => e.stopPropagation()}
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).src = activeItem.fallbackSrc;
              }}
              alt={activeItem.title}
              className="w-full sm:w-auto h-auto max-h-[75vh] sm:max-h-[82vh] max-w-full object-contain rounded-[2px] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8)] border border-white/10"
            />
          </div>

          {/* Modal Footer */}
          <div
            className="w-full max-w-5xl pt-3 flex items-center justify-between font-mono text-[11px] text-white/50 select-none"
            onClick={(e) => e.stopPropagation()}
          >
            <span>{activeItem.subtitle}</span>
            <span className="hidden sm:inline">Use Left/Right arrows or press ESC to exit</span>
          </div>
        </div>
      )}
    </section>
  );
};

export const AlbumBoard = memo(AlbumBoardComponent);
export default AlbumBoard;
