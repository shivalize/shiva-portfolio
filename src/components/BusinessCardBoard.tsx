import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MousePointer, Repeat } from "lucide-react";
import { BusinessCard } from "./ui/holographic-business-card";

gsap.registerPlugin(ScrollTrigger);

export const BusinessCardBoard: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const cardContainerRef = useRef<HTMLDivElement>(null);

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
          { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }
        );
      }

      // 2. Business Card container scales up with smooth entrance
      if (cardContainerRef.current) {
        tl.fromTo(
          cardContainerRef.current,
          { opacity: 0, y: 35, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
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
      id="business-card"
      className="relative w-full min-h-[75vh] py-16 sm:py-24 md:py-28 px-4 sm:px-8 md:px-12 flex flex-col items-center justify-center overflow-hidden z-20 select-none"
      aria-label="Handpick'd Floral Studio Business Card Section"
    >
      {/* 
        GRID BACKGROUND
        Continuous studio dark grey square grid lines over warm off-white background (#F5F4EF).
        Seamless with POSTERS, MOBILE UI, MAGAZINE, ALBUM, and BRAND BOARDS.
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

      {/* COMPOSITION CONTAINER */}
      <div className="relative z-10 w-full max-w-5xl flex flex-col items-center">
        {/* ========================================================
            HEADING: "BUSINESS CARD"
            Upper-left, bold red italic condensed typography.
            Matches POSTERS, WD POSTERS, MOBILE UI, MAGAZINE, ALBUM, and BRAND BOARDS.
           ======================================================== */}
        <div
          ref={headingRef}
          className="w-full flex flex-col items-start justify-start mb-6 sm:mb-8 pl-2 sm:pl-4 select-none"
        >
          <h2
            className="font-display font-black tracking-tighter text-[#E52222] uppercase leading-none"
            style={{
              fontSize: "clamp(2.25rem, 6vw, 4.5rem)",
              textShadow: "0 1px 0 rgba(0,0,0,0.05)",
            }}
          >
            BUSINESS CARD
          </h2>
          <p className="font-mono text-xs sm:text-sm text-zinc-700 tracking-wide mt-2">
            Handpick&apos;d — Floral Studio | Brand identity and business card design
          </p>
        </div>

        {/* INTERACTIVE CARD STAGE CONTAINER */}
        <div
          ref={cardContainerRef}
          className="w-full flex flex-col items-center justify-center py-6 sm:py-10 md:py-14 px-4 sm:px-8 bg-white/40 backdrop-blur-sm rounded-[24px] sm:rounded-[36px] border border-[#DDD9CE]/80 shadow-[0_12px_36px_-10px_rgba(0,0,0,0.06)]"
        >
          {/* Subtle Interaction Hint */}
          <div className="flex items-center gap-2 mb-6 sm:mb-8 font-mono text-[11px] sm:text-xs text-zinc-600 bg-white/80 border border-zinc-300/80 px-4 py-1.5 rounded-full shadow-sm select-none">
            <MousePointer className="w-3.5 h-3.5 text-[#E52222] animate-bounce" />
            <span className="font-semibold tracking-wider uppercase text-zinc-800">
              Move to explore · Click to flip
            </span>
            <Repeat className="w-3.5 h-3.5 text-zinc-500 ml-1" />
          </div>

          {/* 3D Holographic Business Card */}
          <div className="w-full flex items-center justify-center my-2">
            <BusinessCard effect="shards" intensity={0.25} />
          </div>

          {/* Subtitle / Details badge */}
          <div className="mt-8 sm:mt-10 flex flex-wrap items-center justify-center gap-4 text-center font-mono text-xs text-zinc-500">
            <span className="px-3 py-1 rounded-md bg-[#EDEAE3] border border-[#DDD9CE] text-zinc-700 font-medium">
              Format: 1654 × 732 px (2.26:1)
            </span>
            <span className="px-3 py-1 rounded-md bg-[#EDEAE3] border border-[#DDD9CE] text-zinc-700 font-medium">
              3D Tilt &amp; Foil Refraction
            </span>
            <span className="px-3 py-1 rounded-md bg-[#EDEAE3] border border-[#DDD9CE] text-zinc-700 font-medium">
              Dual-Sided Print Proof
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BusinessCardBoard;
