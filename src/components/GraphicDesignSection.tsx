import React, { useLayoutEffect, useRef, useState, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, X, ZoomIn } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface GraphicProject {
  id: string;
  title: string;
  subtitle?: string;
  src: string;
  aspect: "portrait" | "landscape";
}

// 1. Original 4 Introduction Projects (Preserved Exactly)
const INTRO_PROJECTS: GraphicProject[] = [
  {
    id: "lennon",
    title: "John Lennon Magazine Cover",
    src: "/assets/aistudio/jojhn_lennon_magazine_82ec3eb5.jpg",
    aspect: "portrait",
  },
  {
    id: "shining",
    title: "The Shining Film Poster",
    src: "/assets/aistudio/the_shining_43723b65.jpg",
    aspect: "portrait",
  },
  {
    id: "double-exposure",
    title: "True Detective Double Exposure",
    src: "/assets/aistudio/DOUBLE_EXPOSURE_EFFECT_40714560.jpg",
    aspect: "portrait",
  },
  {
    id: "mirror",
    title: "Mirror Film Poster",
    src: "/assets/aistudio/MIRROR_6c23ecb5.jpg",
    aspect: "landscape",
  },
];

// 2. Comprehensive Portfolio Poster Artworks for the 3D Perspective Tunnel
const TUNNEL_POSTERS: GraphicProject[] = [
  {
    id: "lennon-tunnel",
    title: "John Lennon Cover",
    subtitle: "Magazine Design",
    src: "/assets/aistudio/jojhn_lennon_magazine_82ec3eb5.jpg",
    aspect: "portrait",
  },
  {
    id: "shining-tunnel",
    title: "The Shining",
    subtitle: "Film Poster",
    src: "/assets/aistudio/the_shining_43723b65.jpg",
    aspect: "portrait",
  },
  {
    id: "double-exp-tunnel",
    title: "True Detective",
    subtitle: "Visual Exploration",
    src: "/assets/aistudio/DOUBLE_EXPOSURE_EFFECT_40714560.jpg",
    aspect: "portrait",
  },
  {
    id: "mirror-tunnel",
    title: "Mirror",
    subtitle: "Cinema Poster",
    src: "/assets/aistudio/MIRROR_6c23ecb5.jpg",
    aspect: "landscape",
  },
  {
    id: "worldcup-tunnel",
    title: "Global Soccer 2026",
    subtitle: "Toy Brick Exhibition",
    src: "/assets/aistudio/worldcup_poster_0c0a3e2a.jpg",
    aspect: "landscape",
  },
  {
    id: "soda-tunnel",
    title: "Fizz Up Soda",
    subtitle: "Advertising Concept",
    src: "/assets/aistudio/SODA_AD_901c5d54.png",
    aspect: "portrait",
  },
  {
    id: "yakult-tunnel",
    title: "Yakult Probiotic",
    subtitle: "Print Campaign",
    src: "/assets/aistudio/yakult_poster_e48511d5.jpg",
    aspect: "landscape",
  },
  {
    id: "angry-birds-tunnel",
    title: "Angry Birds Comic",
    subtitle: "Commemorative Cover",
    src: "/assets/aistudio/COMIC_BOOK_COVWER_9d3066a4.png",
    aspect: "portrait",
  },
  {
    id: "icory-jewels-tunnel",
    title: "Icory Jewels",
    subtitle: "Luxury Editorial",
    src: "/assets/aistudio/JEWKS_cada5ad7.jpg",
    aspect: "portrait",
  },
];

// Defined orbital positions matching Screenshot 1's visual composition & balance around central title
const ORBITAL_LAYOUT = [
  { angleDeg: -15, radiusXFactor: 0.28, radiusYFactor: 0.16, rot: 5 },
  { angleDeg: 125, radiusXFactor: 0.22, radiusYFactor: 0.26, rot: -6 },
  { angleDeg: -80, radiusXFactor: 0.08, radiusYFactor: 0.24, rot: 4 },
  { angleDeg: 35, radiusXFactor: 0.24, radiusYFactor: 0.26, rot: -5 },
  { angleDeg: 175, radiusXFactor: 0.32, radiusYFactor: 0.06, rot: -7 },
  { angleDeg: 10, radiusXFactor: 0.18, radiusYFactor: 0.10, rot: 6 },
  { angleDeg: 95, radiusXFactor: 0.06, radiusYFactor: 0.22, rot: 2 },
  { angleDeg: -130, radiusXFactor: 0.16, radiusYFactor: 0.20, rot: -4 },
  { angleDeg: -45, radiusXFactor: 0.26, radiusYFactor: 0.22, rot: 3 },
  { angleDeg: -160, radiusXFactor: 0.18, radiusYFactor: 0.08, rot: 5 },
  { angleDeg: 55, radiusXFactor: 0.15, radiusYFactor: 0.18, rot: -3 },
  { angleDeg: -30, radiusXFactor: 0.14, radiusYFactor: 0.16, rot: 4 },
  { angleDeg: 80, radiusXFactor: 0.12, radiusYFactor: 0.30, rot: -5 },
  { angleDeg: -110, radiusXFactor: 0.24, radiusYFactor: 0.24, rot: 3 },
];

const TUNNEL_CARDS = TUNNEL_POSTERS.map((item, i) => {
  const pose = ORBITAL_LAYOUT[i % ORBITAL_LAYOUT.length];
  return {
    item,
    angleDeg: pose.angleDeg,
    radiusXFactor: pose.radiusXFactor,
    radiusYFactor: pose.radiusYFactor,
    rotationZ: pose.rot,
    index: i,
  };
});

interface StageDimensions {
  width: number;
  height: number;
  isMobile: boolean;
}

export interface GraphicDesignSectionProps {
  onExploreExhibition?: () => void;
}

export const GraphicDesignSection: React.FC<GraphicDesignSectionProps> = ({
  onExploreExhibition,
}) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const instructionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const thumbRef = useRef<HTMLDivElement>(null);
  const introWrapperRef = useRef<HTMLDivElement>(null);

  // 3D Tunnel Stage references
  const tunnelStageRef = useRef<HTMLDivElement>(null);
  const tunnelCtaRef = useRef<HTMLDivElement>(null);

  // Arrays of refs for intro per-artwork animation controls
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const clipRefs = useRef<(HTMLDivElement | null)[]>([]);
  const scaleRefs = useRef<(HTMLDivElement | null)[]>([]);
  const imgRefs = useRef<(HTMLDivElement | null)[]>([]);
  const grainRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Controlled progress state for the 3D spatial tunnel (0 to 1)
  const [tunnelProgress, setTunnelProgress] = useState<number>(0);

  // Lightbox modal state for inspecting poster artwork
  const [activePoster, setActivePoster] = useState<GraphicProject | null>(null);

  // Responsive stage dimensions
  const [stage, setStage] = useState<StageDimensions>({
    width: typeof window !== "undefined" ? window.innerWidth : 1440,
    height: typeof window !== "undefined" ? window.innerHeight : 900,
    isMobile: typeof window !== "undefined" ? window.innerWidth < 768 : false,
  });

  // Pointer position for desktop camera parallax
  const [pointer, setPointer] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  // Update responsive stage dimensions on window resize
  useEffect(() => {
    const updateDimensions = () => {
      setStage({
        width: window.innerWidth,
        height: window.innerHeight,
        isMobile: window.innerWidth < 768,
      });
    };
    updateDimensions();
    window.addEventListener("resize", updateDimensions);
    ScrollTrigger.refresh();
    return () => window.removeEventListener("resize", updateDimensions);
  }, []);

  // Desktop smooth spring camera parallax
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || stage.isMobile) return;

    let rafId: number;
    let currX = 0;
    let currY = 0;
    let targetX = 0;
    let targetY = 0;

    const handlePointerMove = (e: PointerEvent) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const animatePointer = () => {
      currX += (targetX - currX) * 0.07;
      currY += (targetY - currY) * 0.07;
      setPointer({ x: currX, y: currY });
      rafId = requestAnimationFrame(animatePointer);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    rafId = requestAnimationFrame(animatePointer);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      cancelAnimationFrame(rafId);
    };
  }, [stage.isMobile]);

  // Handle Lenis scrolling lock when inspecting poster modal
  useEffect(() => {
    if (activePoster) {
      (window as any).lenis?.stop();
    } else {
      (window as any).lenis?.start();
    }
  }, [activePoster]);

  // Close lightbox modal on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActivePoster(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // GSAP Master ScrollTrigger timeline: Intro -> 3D Tunnel -> Unpin
  useLayoutEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // 1. Establish initial intro artwork states (Preserved Exactly)
      INTRO_PROJECTS.forEach((_, idx) => {
        const item = itemRefs.current[idx];
        const clip = clipRefs.current[idx];
        const scale = scaleRefs.current[idx];
        const img = imgRefs.current[idx];
        const grain = grainRefs.current[idx];

        if (item) gsap.set(item, { opacity: 1 });
        if (clip) {
          gsap.set(clip, {
            clipPath: "inset(100% 0% 0% 0%)",
            WebkitClipPath: "inset(100% 0% 0% 0%)",
          });
        }
        if (scale) gsap.set(scale, { scale: 1.07 });
        if (img) gsap.set(img, { filter: "contrast(175%) brightness(135%)" });
        if (grain) gsap.set(grain, { opacity: 0.85 });
      });

      if (instructionRef.current) {
        gsap.set(instructionRef.current, { opacity: 1, y: 0 });
      }

      if (tunnelStageRef.current) {
        gsap.set(tunnelStageRef.current, { opacity: 0, pointerEvents: "none" });
      }

      if (tunnelCtaRef.current) {
        gsap.set(tunnelCtaRef.current, { opacity: 0, y: 20 });
      }

      const trackEl = trackRef.current;
      const thumbEl = thumbRef.current;
      const maxTravel =
        trackEl && thumbEl ? trackEl.offsetHeight - thumbEl.offsetHeight : 120;

      // 2. Master Pinned Timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=7800",
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
        },
      });

      const stepDuration = 1.0;
      const holdDuration = 0.5;

      // Opening instruction fade out
      tl.to(
        instructionRef.current,
        { opacity: 0, y: -16, duration: 0.45, ease: "power1.in" },
        0
      );

      // Sequential intro artwork transitions (Preserved Exactly)
      INTRO_PROJECTS.forEach((_, idx) => {
        const startTime = 0.15 + idx * (stepDuration + holdDuration);
        const clip = clipRefs.current[idx];
        const scale = scaleRefs.current[idx];
        const img = imgRefs.current[idx];
        const grain = grainRefs.current[idx];

        if (idx > 0) {
          const prevItem = itemRefs.current[idx - 1];
          if (prevItem) {
            tl.to(
              prevItem,
              {
                opacity: 0,
                duration: stepDuration * 0.8,
                ease: "power1.out",
              },
              startTime
            );
          }
        }

        if (clip) {
          tl.to(
            clip,
            {
              clipPath: "inset(0% 0% 0% 0%)",
              WebkitClipPath: "inset(0% 0% 0% 0%)",
              duration: stepDuration,
              ease: "none",
            },
            startTime
          );
        }

        if (scale) {
          tl.to(
            scale,
            {
              scale: 1.0,
              duration: stepDuration,
              ease: "power1.out",
            },
            startTime
          );
        }

        if (img) {
          tl.to(
            img,
            {
              filter: "contrast(100%) brightness(100%)",
              duration: stepDuration,
              ease: "power1.out",
            },
            startTime
          );
        }

        if (grain) {
          tl.to(
            grain,
            {
              opacity: 0,
              duration: stepDuration,
              ease: "power1.out",
            },
            startTime
          );
        }
      });

      const introCompleteTime = 0.15 + INTRO_PROJECTS.length * (stepDuration + holdDuration);

      // 3. TRANSITION FROM INTRO REVEAL TO 3D POSTER TUNNEL
      if (introWrapperRef.current) {
        tl.to(
          introWrapperRef.current,
          {
            opacity: 0,
            scale: 0.94,
            duration: 0.8,
            ease: "power2.inOut",
          },
          introCompleteTime + 0.1
        );
      }

      // Fade in the 3D Poster Tunnel Stage
      const tunnelStartTime = introCompleteTime + 0.6;
      if (tunnelStageRef.current) {
        tl.to(
          tunnelStageRef.current,
          {
            opacity: 1,
            pointerEvents: "auto",
            duration: 0.9,
            ease: "power2.out",
          },
          tunnelStartTime
        );
      }

      // 4. SCROLL-DRIVEN 3D SPATIAL TUNNEL PROGRESSION
      const tunnelDuration = 7.5;
      const dummyObj = { val: 0 };
      tl.to(
        dummyObj,
        {
          val: 1,
          duration: tunnelDuration,
          ease: "none",
          onUpdate: () => {
            setTunnelProgress(dummyObj.val);
          },
        },
        tunnelStartTime + 0.3
      );

      // Reveal final CTA button as tunnel reaches end
      const ctaTime = tunnelStartTime + tunnelDuration - 0.8;
      if (tunnelCtaRef.current) {
        tl.to(
          tunnelCtaRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: "power2.out",
          },
          ctaTime
        );
      }

      // Buffer hold before unpinning to exhibition boards
      const totalTime = tunnelStartTime + tunnelDuration + 0.8;
      tl.to({}, { duration: 0.6 }, totalTime);

      // Smoothly update the right-side progress indicator thumb
      if (thumbRef.current) {
        tl.fromTo(
          thumbRef.current,
          { y: 0 },
          { y: maxTravel, ease: "none", duration: totalTime + 0.6 },
          0
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="graphic-design"
      className="relative w-full h-screen overflow-hidden bg-[#111111] text-[#F1EEE5] z-30 select-none"
      aria-label="Graphic Design Portfolio & 3D Spatial Gallery"
    >
      {/* 1. Opening Screen Minimal Instructions (Preserved Exactly) */}
      <div
        ref={instructionRef}
        className="absolute top-[13vh] sm:top-[15vh] left-1/2 -translate-x-1/2 flex flex-col items-center pointer-events-none z-50 text-center select-none"
      >
        <p className="text-[10px] sm:text-[11px] font-mono tracking-[0.25em] text-[#888888] uppercase leading-[1.8]">
          SCROLL DOWN
          <br />
          TO REVEAL
          <br />
          THE IMAGES
        </p>
        <div className="w-[1px] h-8 sm:h-10 bg-[#555555]/50 mt-3" />
      </div>

      {/* 2. Right-Side Scroll Progress Track & Moving Active Thumb */}
      <div
        className="absolute right-5 sm:right-8 top-1/2 -translate-y-1/2 h-36 sm:h-44 w-[2px] pointer-events-none z-50 select-none"
        aria-hidden="true"
      >
        <div ref={trackRef} className="relative w-full h-full bg-white/10 rounded-full">
          <div
            ref={thumbRef}
            className="absolute top-0 left-0 w-full h-8 sm:h-10 bg-white/90 rounded-full shadow-[0_0_8px_rgba(255,255,255,0.4)] will-change-transform"
          />
        </div>
      </div>

      {/* 3. EXISTING INTRODUCTION VIEWPORT (Preserved Exactly) */}
      <div
        ref={introWrapperRef}
        className="relative w-full h-full flex items-center justify-center p-4 sm:p-8 md:p-12 z-20 overflow-hidden"
      >
        {INTRO_PROJECTS.map((project, idx) => {
          return (
            <div
              key={project.id}
              ref={(el) => {
                itemRefs.current[idx] = el;
              }}
              className="absolute inset-0 flex flex-col items-center justify-center p-4 sm:p-8 pointer-events-none will-change-[opacity]"
              style={{ zIndex: 10 + idx * 10 }}
            >
              {/* Centered Relative Anchor */}
              <div className="relative flex flex-col items-center justify-center">
                {/* Genuine Vertical Bottom-to-Top Clipping Container */}
                <div
                  ref={(el) => {
                    clipRefs.current[idx] = el;
                  }}
                  className="relative flex flex-col items-center justify-center will-change-[clip-path]"
                >
                  {/* Subtle Zoom-Out Wrapper (1.07 -> 1.0) */}
                  <div
                    ref={(el) => {
                      scaleRefs.current[idx] = el;
                    }}
                    className="relative will-change-transform flex items-center justify-center overflow-hidden"
                  >
                    {/* Artwork with Dynamic Contrast / Brightness Normalization */}
                    <img
                      ref={(el) => {
                        if (el) imgRefs.current[idx] = el as unknown as HTMLDivElement;
                      }}
                      src={project.src}
                      alt={project.title}
                      className={`w-auto max-w-full object-contain shadow-[0_20px_50px_rgba(0,0,0,0.65)] ${
                        project.aspect === "landscape"
                          ? "max-h-[52vh] sm:max-h-[58vh] md:max-h-[62vh] max-w-[85vw] sm:max-w-[760px] md:max-w-[840px]"
                          : "max-h-[64vh] sm:max-h-[68vh] md:max-h-[72vh] max-w-[85vw]"
                      }`}
                      loading={idx === 0 ? "eager" : "lazy"}
                    />

                    {/* Fine-Grain Film Texture Overlay */}
                    <div
                      ref={(el) => {
                        grainRefs.current[idx] = el;
                      }}
                      className="absolute inset-0 pointer-events-none opacity-85 mix-blend-overlay"
                      style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
                        backgroundSize: "180px 180px",
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* 4. SCROLL-DRIVEN 3D SPATIAL POSTER TUNNEL STAGE */}
      <div
        ref={tunnelStageRef}
        className="absolute inset-0 w-full h-full overflow-hidden flex items-center justify-center z-25 bg-[#111111]"
        style={{
          perspective: stage.isMobile ? "900px" : "1200px",
          transformStyle: "preserve-3d",
        }}
      >
        {/* PLANE 1: Subtle Depth Ring Guides in Neutral Tones (Background z-1) */}
        <div
          className="pointer-events-none absolute h-[46vmin] w-[46vmin] rounded-full border border-white/10 z-1"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute h-[72vmin] w-[72vmin] rounded-full border border-dashed border-white/10 z-1"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute h-[96vmin] w-[96vmin] rounded-full border border-white/5 z-1"
          aria-hidden="true"
        />

        {/* PLANE 2: Anchored Red Title in Middle Depth Layer (z-10) */}
        <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 text-center px-4 max-w-3xl select-none">
          <h2
            className="font-display font-black tracking-tighter text-[#E52222] uppercase leading-[0.95] drop-shadow-[0_4px_30px_rgba(229,34,34,0.45)]"
            style={{
              fontSize: "clamp(2.25rem, 5vw, 4.5rem)",
            }}
          >
            GRAPHIC
            <br />
            DESIGN
            <br />
            ARCHIVE
          </h2>
        </div>

        {/* PLANE 3: Moving Artwork in Foreground (z-20, orbiting around title) */}
        <div
          className="absolute inset-0 pointer-events-none z-20"
          style={{ transformStyle: "preserve-3d" }}
        >
          {TUNNEL_CARDS.map((card) => {
            const total = TUNNEL_CARDS.length;
            const staggerSpan = 0.55;
            const start = (card.index / total) * (1 - staggerSpan);
            const end = start + staggerSpan;

            // Local card progress from 0 to 1
            const rawLp = (tunnelProgress - start) / (end - start);
            const lp = Math.min(1, Math.max(0, rawLp));

            // Z-axis movement from distance towards viewer
            const farZ = stage.isMobile ? -950 : -1400;
            const nearZ = stage.isMobile ? 180 : 320;
            const currZ = farZ + (nearZ - farZ) * lp;

            // Opacity curve: fade in smoothly, hold solid, fade out gracefully near camera
            let opacity = 0;
            if (lp > 0 && lp <= 0.15) {
              opacity = lp / 0.15;
            } else if (lp > 0.15 && lp <= 0.82) {
              opacity = 1;
            } else if (lp > 0.82 && lp < 1) {
              opacity = (1 - lp) / 0.18;
            }

            // Card dimensions: substantially reduced (35-45% of previous 384px size)
            const cardWidth = stage.isMobile
              ? Math.max(80, Math.min(110, stage.width * 0.22))
              : Math.max(110, Math.min(160, stage.width * 0.095));

            const cardHeight = card.item.aspect === "landscape" ? cardWidth * 0.75 : cardWidth * 1.33;

            const rad = (card.angleDeg * Math.PI) / 180;
            let baseX = Math.cos(rad) * (stage.width * card.radiusXFactor);
            let baseY = Math.sin(rad) * (stage.height * card.radiusYFactor);

            // Protected inner radius around central title
            const minRadiusX = stage.isMobile ? 120 : 210;
            const minRadiusY = stage.isMobile ? 90 : 135;

            if (Math.abs(baseX) < minRadiusX && Math.abs(baseY) < minRadiusY) {
              const scale = Math.max(
                minRadiusX / (Math.abs(baseX) || 1),
                minRadiusY / (Math.abs(baseY) || 1)
              );
              baseX *= scale;
              baseY *= scale;
            }

            // Safety buffer to prevent top navbar collision
            const maxOffsetYUp = -(stage.height * 0.5 - 75 - cardHeight * 0.5);
            if (baseY < maxOffsetYUp) {
              baseY = maxOffsetYUp;
            }

            const panStrength = stage.isMobile ? 12 : 28;
            const offsetX = baseX - pointer.x * panStrength;
            const offsetY = baseY - pointer.y * panStrength;

            const transform = `translate3d(calc(-50% + ${offsetX}px), calc(-50% + ${offsetY}px), ${currZ}px) rotateZ(${card.rotationZ}deg)`;

            return (
              <div
                key={card.item.id}
                style={{
                  width: cardWidth,
                  transform,
                  opacity,
                  zIndex: Math.round(100 + lp * 100),
                }}
                className="pointer-events-auto absolute left-1/2 top-1/2 will-change-transform select-none transition-opacity duration-150"
              >
                <div
                  onClick={() => setActivePoster(card.item)}
                  className="group relative w-full overflow-hidden rounded-lg bg-[#141416] border border-white/15 shadow-[0_12px_32px_rgba(0,0,0,0.85)] transition-all duration-300 hover:border-white/50 hover:shadow-[0_18px_45px_rgba(255,255,255,0.12)] cursor-pointer flex flex-col justify-between"
                  title={`Inspect ${card.item.title}`}
                >
                  <div className="relative w-full aspect-[3/4] overflow-hidden bg-[#0a0a0c] flex items-center justify-center p-1.5 sm:p-2">
                    <img
                      src={card.item.src}
                      alt={card.item.title}
                      draggable={false}
                      className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-105"
                      loading="lazy"
                    />
                    {/* Inspect hint icon */}
                    <div className="absolute inset-0 bg-black/35 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                      <span className="p-1.5 rounded-full bg-white/95 text-black shadow-md transform scale-90 group-hover:scale-100 transition-transform duration-200">
                        <ZoomIn className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>

                  {/* Caption Overlay */}
                  <div className="w-full bg-[#141416] px-2 py-1.5 border-t border-white/10 flex flex-col justify-center">
                    <span className="text-[9.5px] sm:text-[10.5px] font-mono-ibm font-bold tracking-wider uppercase text-white/95 truncate">
                      {card.item.title}
                    </span>
                    {card.item.subtitle && (
                      <span className="text-[8px] sm:text-[9px] font-mono-ibm text-white/60 tracking-wider uppercase truncate">
                        {card.item.subtitle}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Floating CTA Button to view Exhibition Boards */}
        <div
          ref={tunnelCtaRef}
          className="absolute bottom-8 sm:bottom-10 left-1/2 -translate-x-1/2 z-40 pointer-events-auto whitespace-nowrap"
        >
          <a
            href="/graphic-design"
            onClick={(e) => {
              e.preventDefault();
              if (onExploreExhibition) {
                onExploreExhibition();
              }
            }}
            className="group inline-flex items-center gap-2.5 sm:gap-3 rounded-full bg-[#E1E0CC] py-2 pl-6 sm:pl-7 pr-2 text-xs sm:text-sm font-medium text-black transition-all duration-300 hover:bg-white hover:gap-3.5 sm:hover:gap-4 cursor-pointer shadow-2xl active:scale-95 select-none"
            aria-label="Explore Graphic Design Exhibition Page"
          >
            <span className="font-space font-bold text-black tracking-wide uppercase text-[12px] sm:text-sm">
              EXPLORE EXHIBITION BOARDS
            </span>
            <span className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-black transition-transform duration-300 group-hover:scale-105 shadow-sm">
              <ArrowRight
                className="h-3.5 w-3.5 sm:h-4 sm:w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                style={{ color: "#E1E0CC" }}
              />
            </span>
          </a>
        </div>
      </div>

      {/* 5. FULL RESOLUTION POSTER LIGHTBOX MODAL */}
      {activePoster && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Detailed view of ${activePoster.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-black/90 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setActivePoster(null)}
        >
          <div
            className="relative max-w-4xl w-full max-h-[92vh] flex flex-col items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActivePoster(null)}
              className="absolute -top-12 right-0 sm:top-2 sm:right-2 z-50 p-2.5 rounded-full bg-white/10 hover:bg-white/25 text-white transition-colors duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-white"
              aria-label="Close poster view"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="bg-[#141416] p-3 sm:p-4 rounded-xl border border-white/10 shadow-2xl max-h-[88vh] overflow-hidden flex flex-col items-center">
              <img
                src={activePoster.src}
                alt={activePoster.title}
                className="max-h-[76vh] w-auto object-contain rounded-[2px]"
              />
              <div className="w-full mt-3 px-1 flex items-center justify-between text-xs sm:text-sm text-neutral-300">
                <span className="font-space font-medium tracking-wide text-white">
                  {activePoster.title}
                </span>
                <span className="font-mono-ibm text-xs text-neutral-400 font-normal tracking-wider uppercase">
                  {activePoster.subtitle || "Graphic Design"}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
