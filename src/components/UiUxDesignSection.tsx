import React, { useLayoutEffect, useRef, useState, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ExternalLink, X, Smartphone, Layout, CheckCircle2 } from "lucide-react";
import { FoodelaCaseStudy } from "./FoodelaCaseStudy";
import { PcrcCaseStudy } from "./PcrcCaseStudy";
import { VerdeCaseStudy } from "./VerdeCaseStudy";
import { StitchSticker, FigmaSticker } from "./PortfolioStickers";

gsap.registerPlugin(ScrollTrigger);

export interface UiUxProject {
  id: string;
  number: string;
  title: string;
  category: string;
  description: string;
  deliverables: string[];
  placeholderLabel: string;
  aspectRatio: string;
}

const UI_UX_PROJECTS: UiUxProject[] = [
  {
    id: "verde",
    number: "01",
    title: "VERDE — Designing a calmer way to discover indoor plants",
    category: "BOTANICAL DISCOVERY & EDITORIAL UX",
    description:
      "An editorial botanical discovery experience connecting plant selection to natural light, care cadence, and spatial fit through a brand-led homepage, 3-step Plant Finder, curated Collection, and Journal.",
    deliverables: [
      "3-Step Guided Plant Finder",
      "Curated Botanical Archive",
      "Editorial Journal & Care Guides",
      "Live Deployed Product Experience"
    ],
    placeholderLabel: "PROJECT 01 — VERDE BOTANICAL DISCOVERY CASE STUDY (16:9)",
    aspectRatio: "aspect-[16/9]",
  },
  {
    id: "pcrc",
    number: "02",
    title: "Peter Cat Recording Co. — Designing a digital home for an independent band",
    category: "BAND / ARTIST DIGITAL EXPERIENCE",
    description:
      "A single-page promotional website concept bringing the band's visual identity, story, releases, and music destinations together in an expressive digital experience.",
    deliverables: [
      "Single-Page Information Architecture",
      "Hero Motion Component Set",
      "Discography Carousel Refinement",
      "Figma Interactive Prototype"
    ],
    placeholderLabel: "PROJECT 02 — PCRC DIGITAL EXPERIENCE CASE STUDY (16:9)",
    aspectRatio: "aspect-[16/9]",
  },
  {
    id: "foodela",
    number: "03",
    title: "Foodela — Designing a clearer food-ordering journey",
    category: "FOOD DELIVERY & ORDERING JOURNEY",
    description:
      "A mobile food-ordering app concept exploring a connected journey from restaurant discovery and menu selection to checkout and delivery tracking.",
    deliverables: [
      "Discovery & Menu Architecture",
      "Cart & Checkout Flow",
      "Order Tracking Redesign",
      "Figma Interactive Prototype"
    ],
    placeholderLabel: "PROJECT 03 — FOODELA CASE STUDY (MOBILE APP CONCEPT)",
    aspectRatio: "aspect-[16/9]",
  },
];

export const UiUxDesignSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const leftHeadingRef = useRef<HTMLDivElement>(null);
  const rightHeadingRef = useRef<HTMLDivElement>(null);
  const timelineLineRef = useRef<HTMLDivElement>(null);
  const projectsContainerRef = useRef<HTMLDivElement>(null);
  const projectRowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const markerRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Selected project modal state
  const [activeModalProject, setActiveModalProject] = useState<UiUxProject | null>(null);

  // Close modal on Escape key & pause Lenis scrolling while modal is open
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveModalProject(null);
      }
    };

    if (activeModalProject) {
      const lenis = (window as any).lenis;
      if (lenis) lenis.stop();
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      const lenis = (window as any).lenis;
      if (lenis) lenis.start();
      document.body.style.overflow = "";
    }

    return () => {
      const lenis = (window as any).lenis;
      if (lenis) lenis.start();
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeModalProject]);

  useLayoutEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Dynamic travel calculation for top heading separation
      const getTravelDistances = () => {
        const leftEl = leftHeadingRef.current;
        const rightEl = rightHeadingRef.current;
        if (!leftEl || !rightEl) return { targetX_left: -200, targetX_right: 200 };

        const prevTransformLeft = leftEl.style.transform;
        const prevTransformRight = rightEl.style.transform;
        leftEl.style.transform = "none";
        rightEl.style.transform = "none";

        const leftRect = leftEl.getBoundingClientRect();
        const rightRect = rightEl.getBoundingClientRect();
        const vw = window.innerWidth;

        leftEl.style.transform = prevTransformLeft;
        rightEl.style.transform = prevTransformRight;

        const margin = Math.max(16, Math.min(48, vw * 0.035));
        const targetX_left = Math.min(0, margin - leftRect.left);
        const targetX_right = Math.max(0, vw - margin - rightRect.right);

        return { targetX_left, targetX_right };
      };

      const getCardOffsets = () => {
        const isMobile = window.innerWidth < 640;
        return {
          top0: 0,
          top1: isMobile ? 22 : 36,
          top2: isMobile ? 44 : 72,
        };
      };

      const isMobile = window.innerWidth < 640;
      const scaleStep1 = isMobile ? 0.96 : 0.94;
      const scaleStep2 = isMobile ? 0.92 : 0.88;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => `+=${Math.max(2600, window.innerHeight * 2.8)}`,
          pin: true,
          pinSpacing: true,
          scrub: 0.8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // Transform origins for smooth outer edge scaling
      gsap.set(leftHeadingRef.current, { transformOrigin: "left center" });
      gsap.set(rightHeadingRef.current, { transformOrigin: "right center" });

      const card0 = projectRowRefs.current[0];
      const card1 = projectRowRefs.current[1];
      const card2 = projectRowRefs.current[2];

      // Initial state: Card 0 in viewing position, Cards 1 & 2 below viewport
      if (card0) {
        gsap.set(card0, {
          top: () => getCardOffsets().top0,
          y: 0,
          scale: 1,
          filter: "brightness(1)",
          transformOrigin: "center top",
          zIndex: 10,
          opacity: 1,
        });
      }

      if (card1) {
        gsap.set(card1, {
          top: () => getCardOffsets().top1,
          y: () => window.innerHeight * 1.05,
          scale: 1,
          filter: "brightness(1)",
          transformOrigin: "center top",
          zIndex: 20,
          opacity: 1,
        });
      }

      if (card2) {
        gsap.set(card2, {
          top: () => getCardOffsets().top2,
          y: () => window.innerHeight * 1.15,
          scale: 1,
          filter: "brightness(1)",
          transformOrigin: "center top",
          zIndex: 30,
          opacity: 1,
        });
      }

      // ========================================================
      // STAGE 1: HEADING SEPARATION & CARD 0 SETTLE (0.00 -> 0.16)
      // Heading moves from center outward towards corners
      // ========================================================
      tl.to(
        leftHeadingRef.current,
        {
          y: "-2vh",
          x: () => getTravelDistances().targetX_left,
          scale: () => (window.innerWidth < 640 ? 0.65 : 0.58),
          duration: 0.16,
          ease: "power2.out",
        },
        0
      );

      tl.to(
        rightHeadingRef.current,
        {
          y: "-2vh",
          x: () => getTravelDistances().targetX_right,
          scale: () => (window.innerWidth < 640 ? 0.65 : 0.58),
          duration: 0.16,
          ease: "power2.out",
        },
        0
      );

      // Card 0 settles into central viewing position
      if (card0) {
        tl.fromTo(
          card0,
          { opacity: 0.8, y: 25 },
          { opacity: 1, y: 0, duration: 0.14, ease: "power2.out" },
          0
        );
      }

      // Brief reading pause on Card 0
      tl.to({}, { duration: 0.05 }, 0.16);

      // ========================================================
      // STAGE 2: CARD 1 RISES OVER CARD 0 (0.21 -> 0.49)
      // Card 1 rises smoothly from below; Card 0 scales down to 0.94
      // ========================================================
      if (card1) {
        tl.fromTo(
          card1,
          {
            y: () => window.innerHeight * 1.05,
          },
          {
            y: 0,
            duration: 0.28,
            ease: "none",
            immediateRender: false,
          },
          0.21
        );
      }

      if (card0) {
        tl.to(
          card0,
          {
            scale: scaleStep1,
            filter: "brightness(0.92)",
            duration: 0.28,
            ease: "none",
          },
          0.21
        );
      }

      // Brief reading pause on Card 1
      tl.to({}, { duration: 0.05 }, 0.49);

      // ========================================================
      // STAGE 3: CARD 2 RISES OVER CARD 1 & 0 (0.54 -> 0.82)
      // Card 2 rises to foreground; Card 1 scales to 0.94, Card 0 to 0.88
      // ========================================================
      if (card2) {
        tl.fromTo(
          card2,
          {
            y: () => window.innerHeight * 1.15,
          },
          {
            y: 0,
            duration: 0.28,
            ease: "none",
            immediateRender: false,
          },
          0.54
        );
      }

      if (card1) {
        tl.to(
          card1,
          {
            scale: scaleStep1,
            filter: "brightness(0.92)",
            duration: 0.28,
            ease: "none",
          },
          0.54
        );
      }

      if (card0) {
        tl.to(
          card0,
          {
            scale: scaleStep2,
            filter: "brightness(0.85)",
            duration: 0.28,
            ease: "none",
          },
          0.54
        );
      }

      // ========================================================
      // STAGE 4: BALANCED STACK HOLD (0.82 -> 1.00)
      // Complete stacked deck view before natural release
      // ========================================================
      tl.to({}, { duration: 0.18 });

      let isMounted = true;
      if (document.fonts) {
        document.fonts.ready.then(() => {
          if (isMounted) {
            try { ScrollTrigger.refresh(); } catch {}
          }
        });
      }

      return () => {
        isMounted = false;
      };
    }, sectionRef);

    let isMounted = true;
    const handleResize = () => {
      if (isMounted) {
        try { ScrollTrigger.refresh(); } catch {}
      }
    };
    window.addEventListener("resize", handleResize);

    return () => {
      isMounted = false;
      window.removeEventListener("resize", handleResize);
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="ui-ux"
      className="relative w-full h-screen overflow-hidden bg-[#F6F4EE] text-zinc-900 z-30"
      aria-label="UI/UX Design Projects Showcase"
    >
      {/* 
        Subtle, crisp, warm off-white square grid background 
        matching Selected Work section for seamless visual continuity
      */}
      <div
        className="absolute inset-0 pointer-events-none z-0 opacity-80"
        style={{
          backgroundColor: "#F6F4EE",
          backgroundImage: `
            linear-gradient(to right, rgba(0, 0, 0, 0.06) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(0, 0, 0, 0.06) 1px, transparent 1px)
          `,
          backgroundSize: "36px 36px",
        }}
      />

      {/* 
        BOLD RED FLOWING RIBBON DECORATION (Exclusively scoped to UX/UI Design section)
        Landscape-format transparent PNG spanning the section width from lower-left towards right.
        Opacity: 75% | Layer: z-[1] (Above grid background, strictly behind all content)
      */}
      <div 
        className="absolute inset-0 w-full h-full pointer-events-none z-[1] select-none overflow-hidden bg-transparent"
        aria-hidden="true"
      >
        <img 
          src="/assets/aistudio/Smooth_Red_Wavy_Ribbon_4f07715a.png" 
          alt="" 
          className="w-full h-full object-fill opacity-75"
        />
      </div>

      {/* FULL VIEWPORT CONTAINER */}
      <div className="relative w-full h-full flex flex-col justify-start p-2.5 sm:p-6 md:p-8 z-10 overflow-hidden">
        {/* ========================================================
            RESPONSIVE RED HEADING & SEPARATING CORNERS (Protected Header Zone)
            "UI / UX" on left, "DESIGN" on right in portfolio RED (#D93632).
           ======================================================== */}
        <div className="relative z-40 w-full pt-3 sm:pt-6 pb-1 sm:pb-2 flex items-center justify-center gap-2.5 sm:gap-4 md:gap-6 px-3 sm:px-8 md:px-12 shrink-0">
          {/* STICKERS FRAMING THE HEADING (Desktop only) */}
          <div className="absolute left-2 sm:left-4 md:left-8 lg:left-12 xl:left-20 top-1/2 -translate-y-1/2 hidden sm:block pointer-events-auto" title="Figma 3D Holographic Sticker">
            <FigmaSticker 
              className="w-44 h-44 md:w-56 md:h-56 lg:w-64 lg:h-64 xl:w-72 xl:h-72" 
              style={{ height: '501px', width: '200px', marginTop: '915px', marginLeft: '-252px' }}
            />
          </div>
          
          <div className="absolute right-2 sm:right-4 md:right-8 lg:right-12 xl:right-20 top-1/2 -translate-y-1/2 hidden sm:block pointer-events-auto" title="Stitch 2.0 3D Holographic Sticker">
            <StitchSticker 
              className="w-44 h-44 md:w-56 md:h-56 lg:w-64 lg:h-64 xl:w-72 xl:h-72" 
              style={{ height: '501px', width: '200px', paddingBottom: '0px', marginTop: '361px', marginRight: '-250px' }}
            />
          </div>

          {/* "UI / UX" Word */}
          <div ref={leftHeadingRef} className="origin-left select-none inline-block shrink-0">
            <h2
              className="font-display font-black tracking-tighter text-[#D93632] uppercase leading-none whitespace-nowrap"
              style={{
                fontSize: "clamp(1.6rem, 3.8vw, 3.2rem)",
              }}
            >
              UI / UX
            </h2>
          </div>

          {/* "DESIGN" Word */}
          <div ref={rightHeadingRef} className="origin-right select-none inline-block shrink-0">
            <h2
              className="font-display font-black tracking-tighter text-[#D93632] uppercase leading-none whitespace-nowrap"
              style={{
                fontSize: "clamp(1.6rem, 3.8vw, 3.2rem)",
              }}
            >
              DESIGN
            </h2>
          </div>
        </div>

        {/* Mobile Stickers (Repositioned for vertical flow) */}
        <div className="flex sm:hidden w-full items-center justify-between px-5 mt-0.5 mb-1.5 z-40 shrink-0">
          <FigmaSticker className="w-10 h-10 xs:w-12 xs:h-12" />
          <StitchSticker className="w-10 h-10 xs:w-12 xs:h-12" />
        </div>

        {/* ========================================================
            CARD STACK SHOWCASE
            Layered stacking animation linked to scroll progress
           ======================================================== */}
        <div className="relative w-full max-w-3xl lg:max-w-4xl mx-auto flex-1 z-20 flex items-center justify-center overflow-visible px-1 sm:px-0">
          <div
            ref={projectsContainerRef}
            className="relative w-full max-w-3xl lg:max-w-4xl h-[330px] sm:h-[320px] md:h-[330px] lg:h-[340px]"
          >
            {UI_UX_PROJECTS.map((project, idx) => (
              <div
                key={project.id}
                ref={(el) => {
                  projectRowRefs.current[idx] = el;
                }}
                onClick={() => setActiveModalProject(project)}
                className="group absolute top-0 left-0 w-full will-change-transform flex flex-col md:flex-row items-stretch gap-2.5 sm:gap-5 md:gap-6 p-2.5 sm:p-5 md:pl-24 bg-[#F9F8F3] hover:bg-[#FFFFFF] border border-[#D4CFC3]/80 hover:border-[#D93632]/50 rounded-lg shadow-[0_12px_36px_rgba(0,0,0,0.10),0_2px_6px_rgba(0,0,0,0.06)] hover:shadow-[0_18px_44px_rgba(0,0,0,0.15)] transition-colors duration-300 cursor-pointer"
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === "Enter" && setActiveModalProject(project)}
                  aria-label={`View ${project.title} details`}
                >
                  {/* 
                    NUMBERED RED/ORANGE MARKER (Anchored clearly to the LEFT of the line)
                    Positioned with clear whitespace gap prevents overlap or touching.
                  */}
                  <div
                    ref={(el) => {
                      markerRefs.current[idx] = el;
                    }}
                    className="absolute left-2.5 sm:left-4 md:left-5 top-2 sm:top-3 md:top-3.5 z-20 flex items-center justify-center w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 rounded-sm bg-[#D93632] text-white font-mono font-bold text-[10px] sm:text-xs tracking-wider shadow-md select-none border border-white/40"
                  >
                    {project.number}
                  </div>

                  {/* PROJECT VISUAL PLACEHOLDER CONTAINER (Left column on desktop) */}
                  <div className="w-full md:w-[46%] lg:w-[48%] shrink-0">
                    <div
                      className={`relative w-full ${project.aspectRatio} max-h-[110px] xs:max-h-[125px] sm:max-h-[180px] md:max-h-[200px] bg-[#EFECE4] border border-[#D4CFC3] rounded-sm overflow-hidden flex flex-col items-center justify-center p-2 sm:p-3 text-center group-hover:border-[#D93632]/40 transition-colors duration-300`}
                    >
                      {project.id === "verde" ? (
                        <div className="absolute inset-0 w-full h-full bg-[#EFECE4] overflow-hidden flex items-center justify-center">
                          <img
                            src="/assets/aistudio/hero_home_36dde101.png"
                            alt="VERDE Hero Home"
                            className="w-full h-full object-cover object-center"
                          />
                        </div>
                      ) : project.id === "pcrc" ? (
                        <div className="absolute inset-0 w-full h-full bg-[#EFECE4] overflow-hidden flex items-center justify-center">
                          <video
                            src="/assets/aistudio/Recording_2026-11-06_215112_5b1f5ec8.mp4"
                            autoPlay
                            muted
                            playsInline
                            onTimeUpdate={(e) => {
                              const vid = e.currentTarget;
                              if (vid.currentTime >= 6) {
                                vid.currentTime = 0;
                              }
                            }}
                            className="w-full h-full object-contain object-center pointer-events-none"
                          />
                        </div>
                      ) : project.id === "foodela" ? (
                        <div className="absolute inset-0 w-full h-full bg-[#EFECE4] overflow-hidden flex items-center justify-center">
                          <img
                            src="/assets/aistudio/d5ab3011-f9c0-45d9-9092-68729c0857d5_b7377a80.jpg"
                            alt="Foodela Preview"
                            className="w-full h-full object-cover object-center"
                          />
                        </div>
                      ) : (
                        <>
                          {/* Subtle grid background inside placeholder */}
                          <div
                            className="absolute inset-0 pointer-events-none opacity-40"
                            style={{
                              backgroundImage: `
                                linear-gradient(to right, rgba(0, 0, 0, 0.05) 1px, transparent 1px),
                                linear-gradient(to bottom, rgba(0, 0, 0, 0.05) 1px, transparent 1px)
                              `,
                              backgroundSize: "18px 18px",
                            }}
                          />

                          {/* Corner registration marks */}
                          <div className="absolute top-2 left-2 w-2 h-2 border-t border-l border-zinc-400/60" />
                          <div className="absolute top-2 right-2 w-2 h-2 border-t border-r border-zinc-400/60" />
                          <div className="absolute bottom-2 left-2 w-2 h-2 border-b border-l border-zinc-400/60" />
                          <div className="absolute bottom-2 right-2 w-2 h-2 border-b border-r border-zinc-400/60" />

                          {/* Placeholder Icon & Typography */}
                          <div className="relative z-10 flex flex-col items-center gap-1.5 text-zinc-500 group-hover:text-[#D93632] transition-colors duration-300">
                            <Layout className="w-5 h-5 sm:w-6 sm:h-6 stroke-[1.5]" />
                            <span className="font-mono text-[9px] sm:text-[10px] font-semibold tracking-widest uppercase">
                              {project.placeholderLabel}
                            </span>
                          </div>
                        </>
                      )}
                    </div>
                  </div>

                  {/* PROJECT METADATA & CONTENT (Right column on desktop) */}
                  <div className={`w-full md:w-[54%] lg:w-[52%] flex flex-col justify-between py-0.5 ${project.id === 'foodela' ? 'items-center text-center' : ''}`}>
                    <div className={`${project.id === 'foodela' ? 'items-center' : ''}`}>
                      {/* Category Label */}
                      <div className={`flex items-center gap-1.5 sm:gap-2 mb-0.5 sm:mb-1 text-[9px] sm:text-[11px] font-mono font-semibold tracking-wider text-[#D93632] uppercase ${project.id === 'foodela' ? 'justify-center' : ''}`}>
                        <span>{project.category}</span>
                      </div>

                      {/* Project Title */}
                      <h3 className="font-display font-bold text-[13px] xs:text-sm sm:text-lg md:text-xl text-[#121212] group-hover:text-[#D93632] transition-colors duration-300 leading-tight sm:leading-snug mb-0.5 sm:mb-1 line-clamp-1 sm:line-clamp-2">
                        {project.title}
                      </h3>

                      {/* Short Description */}
                      <p className="text-[10px] xs:text-[11px] sm:text-xs text-zinc-600 leading-snug sm:leading-relaxed line-clamp-2 sm:line-clamp-3 mb-1 sm:mb-2.5">
                        {project.description}
                      </p>
                    </div>

                    {/* Key Deliverables Metadata */}
                    <div className={`pt-1 sm:pt-2 border-t border-[#D4CFC3]/50 flex items-center justify-between gap-1.5 sm:gap-2 ${project.id === 'foodela' ? 'justify-center' : ''}`}>
                      <div className={`flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[9px] xs:text-[9.5px] sm:text-[11px] font-mono text-zinc-500 ${project.id === 'foodela' ? 'justify-center' : ''}`}>
                        {project.deliverables.slice(0, 2).map((deliv, i) => (
                          <React.Fragment key={deliv}>
                            {i > 0 && <span aria-hidden="true" className="text-zinc-400">·</span>}
                            <span>{deliv}</span>
                          </React.Fragment>
                        ))}
                      </div>

                      {/* Explore CTA */}
                      <span className="inline-flex items-center gap-0.5 sm:gap-1 text-[10.5px] sm:text-xs font-mono font-bold tracking-wider text-[#D93632] group-hover:translate-x-1 transition-transform duration-300 uppercase shrink-0">
                        <span>View</span>
                        <ArrowRight className="w-3 sm:w-3.5 h-3 sm:h-3.5" />
                      </span>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>

      {/* ========================================================
          CASE STUDY PREVIEW MODAL / FULL CASE STUDY OVERLAY
          Opens when user clicks any project row
         ======================================================== */}
      {activeModalProject?.id === "foodela" ? (
        <FoodelaCaseStudy onClose={() => setActiveModalProject(null)} />
      ) : activeModalProject?.id === "pcrc" ? (
        <PcrcCaseStudy onClose={() => setActiveModalProject(null)} />
      ) : activeModalProject?.id === "verde" ? (
        <VerdeCaseStudy onClose={() => setActiveModalProject(null)} />
      ) : activeModalProject ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => setActiveModalProject(null)}
          onWheel={(e) => e.stopPropagation()}
          onTouchMove={(e) => e.stopPropagation()}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          <div
            data-lenis-prevent
            className="relative w-full max-w-3xl max-h-[88vh] overflow-y-auto overscroll-y-contain bg-[#F6F4EE] border border-[#D4CFC3] rounded-sm p-6 sm:p-8 md:p-10 shadow-2xl text-zinc-900"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setActiveModalProject(null)}
              className="absolute top-4 right-4 p-2 text-zinc-500 hover:text-zinc-900 bg-[#EFECE4] hover:bg-[#D4CFC3]/50 rounded-sm transition-colors cursor-pointer"
              title="Close Modal"
              aria-label="Close Case Study Preview"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Header */}
            <div className="mb-6">
              <span className="inline-block font-mono text-xs font-bold tracking-widest text-[#D93632] uppercase mb-1">
                PROJECT {activeModalProject.number} · {activeModalProject.category}
              </span>
              <h2 id="modal-title" className="font-display font-black text-2xl sm:text-3xl text-[#121212]">
                {activeModalProject.title}
              </h2>
            </div>

            {/* Visual Frame Placeholder */}
            <div className="relative w-full aspect-[16/9] bg-[#EFECE4] border border-[#D4CFC3] rounded-sm mb-6 flex flex-col items-center justify-center p-6 text-center">
              <div
                className="absolute inset-0 pointer-events-none opacity-40"
                style={{
                  backgroundImage: `
                    linear-gradient(to right, rgba(0, 0, 0, 0.05) 1px, transparent 1px),
                    linear-gradient(to bottom, rgba(0, 0, 0, 0.05) 1px, transparent 1px)
                  `,
                  backgroundSize: "24px 24px",
                }}
              />
              <Smartphone className="w-10 h-10 text-[#D93632] mb-2 stroke-[1.5]" />
              <span className="font-mono text-xs font-bold text-zinc-600 uppercase tracking-wider">
                {activeModalProject.placeholderLabel}
              </span>
              <span className="text-xs text-zinc-500 mt-1 max-w-md">
                High-resolution interactive prototype frames and user workflow screenshots will be rendered here.
              </span>
            </div>

            {/* Case Study Overview & Scope */}
            <div className="space-y-4 mb-6">
              <h3 className="font-display font-bold text-lg text-[#121212]">Project Overview</h3>
              <p className="text-sm text-zinc-700 leading-relaxed">
                {activeModalProject.description}
              </p>
            </div>

            {/* Deliverables Checklist */}
            <div className="mb-8">
              <h3 className="font-display font-bold text-sm text-[#121212] uppercase tracking-wider mb-3">
                Key Scope & Deliverables
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {activeModalProject.deliverables.map((item) => (
                  <div key={item} className="flex items-center gap-2.5 text-xs font-mono text-zinc-700 bg-[#EFECE4] p-2.5 rounded-sm border border-[#D4CFC3]/60">
                    <CheckCircle2 className="w-4 h-4 text-[#D93632] shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer Action */}
            <div className="pt-4 border-t border-[#D4CFC3] flex items-center justify-between">
              <span className="text-xs font-mono text-zinc-500">Editable case-study placeholder</span>
              <button
                type="button"
                onClick={() => setActiveModalProject(null)}
                className="px-5 py-2.5 bg-[#121212] hover:bg-[#D93632] text-white font-mono text-xs font-bold uppercase tracking-wider rounded-sm transition-colors cursor-pointer"
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
};
