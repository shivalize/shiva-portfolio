import React, { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface WorkCategory {
  id: string;
  label: string;
  targetId: string;
}

const CATEGORIES: WorkCategory[] = [
  { id: "ui-ux", label: "UI / UX DESIGN", targetId: "ui-ux" },
  { id: "graphic", label: "GRAPHIC DESIGN", targetId: "graphic-design" },
  { id: "html-css", label: "HTML / CSS DESIGN", targetId: "html-css" },
];

export const SelectedWorkSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const selectedRef = useRef<HTMLDivElement>(null);
  const workRef = useRef<HTMLDivElement>(null);
  const categoriesContainerRef = useRef<HTMLDivElement>(null);
  const graphicRef = useRef<HTMLDivElement>(null);

  // Category Selection & Hover state
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);

  // GSAP ScrollTrigger timeline for heading animation and section entrance
  useLayoutEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Dynamic travel calculation based on actual viewport dimensions and font size
      // Guarantees zero clipping at 100% zoom, 75% zoom, or any screen resolution
      const getTravelDistances = () => {
        const selectedEl = selectedRef.current;
        const workEl = workRef.current;
        if (!selectedEl || !workEl) return { targetX_selected: -200, targetX_work: 200 };

        const prevTransformSelected = selectedEl.style.transform;
        const prevTransformWork = workEl.style.transform;
        selectedEl.style.transform = "none";
        workEl.style.transform = "none";

        const selectedRect = selectedEl.getBoundingClientRect();
        const workRect = workEl.getBoundingClientRect();
        const vw = window.innerWidth;

        selectedEl.style.transform = prevTransformSelected;
        workEl.style.transform = prevTransformWork;

        // Comfortable safety margin from viewport edges (responsive: 20px on mobile to 56px on desktop)
        const margin = Math.max(20, Math.min(56, vw * 0.04));

        // When selectedRef moves left, its left edge stops at margin
        // Since transformOrigin is 'left center', the scaled left edge stays at selectedRect.left + targetX_selected
        const targetX_selected = Math.min(0, margin - selectedRect.left);

        // When workRef moves right, its right edge stops at (vw - margin)
        // Since transformOrigin is 'right center', the scaled right edge stays at workRect.right + targetX_work
        const targetX_work = Math.max(0, (vw - margin) - workRect.right);

        return { targetX_selected, targetX_work };
      };

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=2200",
          pin: true,
          scrub: 0.8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // Transform origins so uniform scaling shrinks inward from outer screen edges
      gsap.set(selectedRef.current, { transformOrigin: "left center" });
      gsap.set(workRef.current, { transformOrigin: "right center" });

      // Step 1: Initial dip down (U-curve) with synchronized slight scale reduction
      tl.to(
        selectedRef.current,
        {
          y: 10,
          x: () => getTravelDistances().targetX_selected * 0.1,
          scale: 0.92,
          duration: 0.4,
          ease: "power1.in",
        },
        "dip"
      );
      tl.to(
        workRef.current,
        {
          y: 10,
          x: () => getTravelDistances().targetX_work * 0.1,
          scale: 0.92,
          duration: 0.4,
          ease: "power1.in",
        },
        "dip"
      );

      // Step 2: Curve up and settle slightly higher into outer positions safely inside viewport
      // Synchronized continuous scale reduction ensures complete words remain fully visible with generous safety margin
      tl.to(
        selectedRef.current,
        {
          y: "-5.5vh",
          x: () => getTravelDistances().targetX_selected,
          scale: () => (window.innerWidth < 640 ? 0.72 : 0.65),
          duration: 1.0,
          ease: "power2.out",
        },
        "corners"
      );
      tl.to(
        workRef.current,
        {
          y: "-5.5vh",
          x: () => getTravelDistances().targetX_work,
          scale: () => (window.innerWidth < 640 ? 0.72 : 0.65),
          duration: 1.0,
          ease: "power2.out",
        },
        "corners"
      );

      // ========================================================
      // CONCENTRIC CONTOUR GRAPHIC & CATEGORIES REVEAL
      // ========================================================
      // Concentric contour graphic fades in and subtly scales up
      tl.fromTo(
        graphicRef.current,
        { opacity: 0, scale: 0.92 },
        {
          opacity: 0.68,
          scale: 1,
          duration: 1.0,
          ease: "power2.out",
        },
        "reveal"
      );

      // Categories smoothly reveal in the center
      tl.fromTo(
        categoriesContainerRef.current,
        { opacity: 0, y: 25, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1.0,
          ease: "power2.out",
        },
        "reveal+=0.1"
      );

      // Hold visible while user interacts with the categories
      tl.to({}, { duration: 1.8 });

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

  const handleCategoryClick = (id: string, targetId: string) => {
    setSelectedCategory(id);
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      if ((window as any).lenis) {
        (window as any).lenis.scrollTo(targetElement, { offset: 0, duration: 1.2 });
      } else {
        targetElement.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  return (
    <section
      ref={sectionRef}
      id="work"
      className="relative w-full h-screen overflow-hidden bg-[#F6F4EE] text-zinc-900 z-30"
      aria-label="Selected Work Projects Section"
    >
      {/* 
        Subtle, crisp, warm off-white square grid background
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

      {/* FULL VIEWPORT CONTAINER */}
      <div className="relative w-full h-full flex flex-col justify-between p-6 sm:p-12 md:p-16 lg:p-24 z-10 overflow-hidden">
        {/* ========================================================
            RESPONSIVE HEADING & PINNED CORNERS
            Starts naturally centered as "SELECTED WORK" with zero initial overlap.
            "SELECTED" moves left, "WORK" moves right into sticky corners.
           ======================================================== */}
        <div className="relative z-30 w-full pt-1 sm:pt-2 md:pt-3 flex items-center justify-center gap-3 sm:gap-4 md:gap-6 px-6 sm:px-12 md:px-16">
          {/* "SELECTED" Word */}
          <div
            ref={selectedRef}
            className="origin-left select-none inline-block shrink-0"
          >
            <h2
              className="font-display font-black tracking-tighter text-[#121212] uppercase leading-none whitespace-nowrap"
              style={{
                fontSize: "clamp(1.75rem, 4.5vw, 3.85rem)",
              }}
            >
              SELECTED
            </h2>
          </div>

          {/* "WORK" Word */}
          <div
            ref={workRef}
            className="origin-right select-none inline-block shrink-0"
          >
            <h2
              className="font-display font-black tracking-tighter text-[#121212] uppercase leading-none whitespace-nowrap"
              style={{
                fontSize: "clamp(1.75rem, 4.5vw, 3.85rem)",
              }}
            >
              WORK
            </h2>
          </div>
        </div>

        {/* ========================================================
            EXACT MATHEMATICAL CENTER CONTAINER (Graphic + Category Group)
            The circular graphic and category group share the exact same positioning coordinate center.
            The concentric graphic is positioned strictly behind the text.
           ======================================================== */}
        <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
          <div className="relative flex flex-col items-center justify-center pointer-events-auto">
            {/* CONCENTRIC CONTOUR GRAPHIC LAYER (z-10, behind text) */}
            <div
              ref={graphicRef}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center pointer-events-none z-10 opacity-0 select-none"
              aria-hidden="true"
            >
              <img
                src="/assets/aistudio/Dotted_Wavy_Concentric_Rings_872ddf9c.png"
                alt=""
                className="w-[450px] h-[450px] sm:w-[580px] sm:h-[580px] md:w-[680px] md:h-[680px] lg:w-[740px] lg:h-[740px] max-w-none object-contain mix-blend-multiply"
              />
            </div>

            {/* THREE CATEGORIES (z-20, stacked vertically and centered on top of graphic) */}
            <nav
              ref={categoriesContainerRef}
              aria-label="Work Categories"
              className="relative z-20 flex flex-col items-center justify-center gap-5 sm:gap-6 md:gap-7 lg:gap-8 px-4 py-2"
            >
              {CATEGORIES.map((cat) => {
                const isHovered = hoveredCategory === cat.id;
                const isAnyHovered = hoveredCategory !== null;
                const isSelected = selectedCategory === cat.id;

                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => handleCategoryClick(cat.id, cat.targetId)}
                    onMouseEnter={() => setHoveredCategory(cat.id)}
                    onMouseLeave={() => setHoveredCategory(null)}
                    onFocus={() => setHoveredCategory(cat.id)}
                    onBlur={() => setHoveredCategory(null)}
                    className="group cursor-pointer focus:outline-none transition-all duration-300 transform-gpu select-none"
                    aria-label={`View ${cat.label}`}
                  >
                    <span
                      className={`block font-display font-black uppercase text-center transition-all duration-300 ${
                        isSelected
                          ? "text-[#D93632] scale-105"
                          : isHovered
                            ? "text-[#D93632] scale-105"
                            : isAnyHovered
                              ? "text-[#171717] opacity-25 scale-[0.98]"
                              : "text-[#171717] opacity-80 hover:opacity-100"
                      }`}
                      style={{
                        fontSize: "clamp(1.2rem, 2.7vw, 2.35rem)",
                        letterSpacing:
                          isHovered || isSelected ? "0.06em" : "0.02em",
                        lineHeight: 1.15,
                      }}
                    >
                      {cat.label}
                    </span>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
      </div>
    </section>
  );
};

