import React, { useLayoutEffect, useRef, useState, useEffect, memo } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { X, ZoomIn } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export interface MagazinePageItem {
  id: string;
  pageNumber: string;
  title: string;
  subtitle: string;
  src: string;
  fallbackSrc: string;
}

export const MAGAZINE_PAGES: MagazinePageItem[] = [
  {
    id: "mag-cover",
    pageNumber: "COVER",
    title: "Front Cover — Imagine John Lennon 1940-1980",
    subtitle: "People For Peace / The Man Behind The Icon",
    src: "/assets/magazine/cover.jpg",
    fallbackSrc: "/assets/aistudio/magazine_039affee.jpg",
  },
  {
    id: "mag-page-1",
    pageNumber: "PAGE 01",
    title: "Who Was John? — Contradiction Rather Than Certainty",
    subtitle: "Editorial Feature & Portrait",
    src: "/assets/aistudio/Screenshot_2026-11-08_204215_39e1856e.png",
    fallbackSrc: "/assets/magazine/page_03.jpg",
  },
  {
    id: "mag-page-2",
    pageNumber: "PAGE 02",
    title: "02 / Private Life — Beyond the Icon",
    subtitle: "Family, Privacy and Personal Reflection",
    src: "/assets/aistudio/Screenshot_2026-11-08_204251_6d8fec88.png",
    fallbackSrc: "/assets/magazine/page_04.jpg",
  },
  {
    id: "mag-page-3",
    pageNumber: "PAGE 03",
    title: "03 / Legacy — Imagine Still (1940 - 1980)",
    subtitle: "Music, Peace, Culture & Memory",
    src: "/assets/aistudio/Screenshot_2026-11-08_204328_20501b19.png",
    fallbackSrc: "/assets/magazine/page_05.jpg",
  },
  {
    id: "mag-page-4",
    pageNumber: "PAGE 04",
    title: "04 / The Phenomenon — Four Became One",
    subtitle: "Paul, George, John & Ringo",
    src: "/assets/aistudio/Screenshot_2026-11-08_204348_1d9113b2.png",
    fallbackSrc: "/assets/magazine/page_06.jpg",
  },
  {
    id: "mag-page-5",
    pageNumber: "PAGE 05",
    title: "05 / Breaking Away — From Beatles to Artist",
    subtitle: "Personal Expression & Artistic Identity",
    src: "/assets/aistudio/Screenshot_2026-11-08_204412_2865d80b.png",
    fallbackSrc: "/assets/magazine/page_07.jpg",
  },
  {
    id: "mag-page-6",
    pageNumber: "PAGE 06",
    title: "06 / Activism — War Is Over! If You Want It",
    subtitle: "Campaign Without a Commercial",
    src: "/assets/aistudio/Screenshot_2026-11-08_204445_55d6d09a.png",
    fallbackSrc: "/assets/magazine/page_08.jpg",
  },
  {
    id: "mag-page-7",
    pageNumber: "PAGE 07",
    title: "07 / 1969 Bed-In For Peace — Amsterdam & Montreal",
    subtitle: "Public Protest & Cultural Movement",
    src: "/assets/aistudio/Screenshot_2026-11-08_204510_99fb0e50.png",
    fallbackSrc: "/assets/magazine/page_09.jpg",
  },
  {
    id: "mag-page-8",
    pageNumber: "PAGE 08",
    title: "08 / Imagine John Lennon — The Man Behind The Icon",
    subtitle: "Editorial Article Conclusion",
    src: "/assets/aistudio/Screenshot_2026-11-08_204530_33d1587e.png",
    fallbackSrc: "/assets/magazine/back_cover.jpg",
  },
  {
    id: "mag-page-9",
    pageNumber: "PAGE 09 / BACK COVER",
    title: "Imagine John Lennon — The Man Behind The Icon",
    subtitle: "Publication Back Cover & Colophon",
    src: "/assets/aistudio/Screenshot_2026-11-08_204545_b5ae9895.png",
    fallbackSrc: "/assets/magazine/back_cover.jpg",
  },
];

export const MagazineBoardComponent: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const boardRef = useRef<HTMLDivElement>(null);
  const clipRef = useRef<HTMLDivElement>(null);
  const rowsRef = useRef<(HTMLDivElement | null)[]>([]);

  // Lightbox modal state
  const [activeItem, setActiveItem] = useState<MagazinePageItem | null>(null);

  // Background Async Pre-decoding
  useEffect(() => {
    MAGAZINE_PAGES.forEach((item) => {
      const img = new Image();
      img.src = item.src;
      if ("decode" in img) {
        img.decode().catch(() => {});
      }
    });
  }, []);

  // Close lightbox on Escape key, navigate with arrows
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!activeItem) return;
      const currentIndex = MAGAZINE_PAGES.findIndex((p) => p.id === activeItem.id);
      if (e.key === "Escape") {
        setActiveItem(null);
      } else if (e.key === "ArrowLeft" && currentIndex > 0) {
        setActiveItem(MAGAZINE_PAGES[currentIndex - 1]);
      } else if (e.key === "ArrowRight" && currentIndex < MAGAZINE_PAGES.length - 1) {
        setActiveItem(MAGAZINE_PAGES[currentIndex + 1]);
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

      // 4. Rows reveal with stagger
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

  // Structure:
  // Row 1: Front Cover (standalone, prominent)
  // Row 2: Page 1 & Page 2
  // Row 3: Page 3 & Page 4
  // Row 4: Page 5 & Page 6
  // Row 5: Page 7 & Page 8
  // Row 6: Page 9 (Final blue IMAGINE page standalone)
  const rows: MagazinePageItem[][] = [
    [MAGAZINE_PAGES[0]], // Cover
    [MAGAZINE_PAGES[1], MAGAZINE_PAGES[2]], // Pages 1 & 2
    [MAGAZINE_PAGES[3], MAGAZINE_PAGES[4]], // Pages 3 & 4
    [MAGAZINE_PAGES[5], MAGAZINE_PAGES[6]], // Pages 5 & 6
    [MAGAZINE_PAGES[7], MAGAZINE_PAGES[8]], // Pages 7 & 8
    [MAGAZINE_PAGES[9]], // Final Page 9 (Blue IMAGINE page)
  ];

  return (
    <section
      ref={sectionRef}
      id="magazine"
      className="relative w-full min-h-screen py-16 sm:py-24 md:py-28 px-4 sm:px-8 md:px-12 flex flex-col items-center justify-center overflow-hidden z-20 select-none [contain:paint]"
      aria-label="Magazine Exhibition Board"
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
        {/* HEADING: MAGAZINE */}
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
            MAGAZINE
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

          {/* ROWS OF WHITE MOUNTING CARDS */}
          <div className="flex flex-col gap-4 sm:gap-6 md:gap-7 lg:gap-8 w-full mt-2 sm:mt-4">
            {rows.map((rowItems, rowIndex) => (
              <div
                key={`mag-row-${rowIndex}`}
                ref={(el) => {
                  rowsRef.current[rowIndex] = el;
                }}
                className="relative w-full bg-white rounded-[2px] sm:rounded-[3px] p-2.5 sm:p-4 md:p-5 lg:p-6 shadow-[0_6px_16px_rgba(0,0,0,0.18),0_2px_4px_rgba(0,0,0,0.08)] border border-neutral-100 transition-all duration-300 [transform:translateZ(0)]"
                style={{
                  ...(rowIndex === 0 ? { width: '500px', height: '648.925px' } : {}),
                  ...(rowIndex === 5 ? { width: '495px', paddingRight: '20px', marginRight: '0px', height: '648.925px' } : {})
                }}
              >
                <div
                  className={`grid gap-2.5 sm:gap-4 md:gap-5 lg:gap-6 w-full ${
                    rowItems.length === 1 ? "grid-cols-1 max-w-md mx-auto" : "grid-cols-1 sm:grid-cols-2"
                  }`}
                >
                  {rowItems.map((item, itemIndex) => (
                    <div
                      key={item.id}
                      onClick={() => setActiveItem(item)}
                      className="group relative w-full aspect-[3/4] bg-[#EDEAE3] border border-[#DDD9CE]/70 rounded-[1px] overflow-hidden cursor-pointer transition-all duration-300 hover:border-[#171717] hover:shadow-md [transform:translateZ(0)] [contain:paint]"
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setActiveItem(item);
                        }
                      }}
                      aria-label={`Inspect ${item.title}`}
                    >
                      <img
                        src={item.src}
                        decoding="async"
                        loading="eager"
                        onError={(e) => {
                          (e.currentTarget as HTMLImageElement).src = item.fallbackSrc;
                        }}
                        alt={item.title}
                        className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.015]"
                        style={{
                          ...(rowIndex === 5 ? { paddingRight: '0px', paddingLeft: '0px', marginRight: '0px', backgroundColor: '#ffffff' } : {}),
                          ...(rowIndex === 0 ? { backgroundColor: '#ffffff' } : {}),
                          ...(rowIndex === 1 && itemIndex === 0 ? { backgroundColor: '#fffefe' } : {}),
                          ...(rowIndex === 1 && itemIndex === 1 ? { backgroundColor: '#ffffff' } : {}),
                          ...(rowIndex === 2 && itemIndex === 0 ? { backgroundColor: '#ffffff' } : {}),
                          ...(rowIndex === 2 && itemIndex === 1 ? { backgroundColor: '#ffffff' } : {}),
                          ...(rowIndex === 3 && itemIndex === 0 ? { backgroundColor: '#ffffff' } : {}),
                          ...(rowIndex === 3 && itemIndex === 1 ? { backgroundColor: '#ffffff' } : {}),
                          ...(rowIndex === 4 && itemIndex === 0 ? { backgroundColor: '#ffffff' } : {}),
                          ...(rowIndex === 4 && itemIndex === 1 ? { backgroundColor: '#ffffff' } : {})
                        }}
                      />
                      {/* Hover Inspect Indicator */}
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-all duration-300 flex items-center justify-center pointer-events-none">
                        <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[#171717]/95 text-white font-mono text-[10px] sm:text-xs uppercase px-3 py-1.5 rounded-full border border-white/20 shadow-lg flex items-center gap-1.5">
                          <ZoomIn className="w-3 h-3 text-[#E52222]" />
                          <span>Inspect Page</span>
                        </div>
                      </div>
                    </div>
                  ))}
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
                {activeItem.pageNumber} · JOHN LENNON MAGAZINE EDITORIAL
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
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activeItem.src}
              decoding="async"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).src = activeItem.fallbackSrc;
              }}
              alt={activeItem.title}
              className="max-h-[82vh] w-auto max-w-full object-contain rounded-[2px] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8)] border border-white/10"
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

export const MagazineBoard = memo(MagazineBoardComponent);
export default MagazineBoard;
