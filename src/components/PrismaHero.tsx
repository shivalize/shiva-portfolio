import React, { useState, useRef } from "react";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { WordsPullUp } from "./WordsPullUp";

export const PrismaHero: React.FC = () => {
  const [videoError, setVideoError] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const videoUrl =
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260405_170732_8a9ccda6-5cff-4628-b164-059c500a2b41.mp4";

  return (
    <section id="hero" className="h-screen w-full relative overflow-hidden bg-[#0a0a0c]">
      <div
        ref={containerRef}
        className="relative h-full w-full overflow-hidden bg-zinc-950"
      >
        {/* Background video extending full bleed to viewport edges */}
        {!videoError ? (
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            onError={() => setVideoError(true)}
            className="absolute inset-0 h-full w-full object-cover transition-opacity duration-1000"
            src={videoUrl}
          />
        ) : (
          <div className="absolute inset-0 h-full w-full bg-gradient-to-br from-amber-950 via-zinc-900 to-black animate-pulse" />
        )}

        {/* Noise overlay */}
        <div className="noise-overlay pointer-events-none absolute inset-0 opacity-[0.7] mix-blend-overlay" />

        {/* Dark gradient overlay */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/40 via-black/10 to-black/75" />

        {/* Top-left Identity Lockup: SHIVA M. in the upper-left sky area */}
        <div className="absolute top-5 sm:top-7 md:top-9 left-5 sm:left-8 md:left-12 lg:left-14 z-20 flex flex-col items-start select-none">
          <span
            className="font-display font-bold tracking-normal text-sm sm:text-base md:text-[18px] lg:text-[20px] uppercase leading-tight text-[#E1E0CC] drop-shadow-[0_2px_8px_rgba(0,0,0,0.65)]"
          >
            SHIVA M.
          </span>
        </div>

        {/* Hero Bottom Content Grid */}
        <div className="absolute bottom-0 left-0 right-0 px-4 pb-6 sm:px-6 md:px-10 md:pb-8 z-10">
          <div className="grid grid-cols-12 items-end gap-4 md:gap-6">
            
            {/* Left oversized heading column: PORTFOLIO */}
            <div className="col-span-12 lg:col-span-8 overflow-hidden">
              <h1
                className="font-space font-bold leading-[0.85] tracking-[-0.035em] select-none whitespace-nowrap uppercase"
                style={{
                  fontFamily: '"Space Grotesk", sans-serif',
                  fontWeight: 700,
                  color: "#E1E0CC",
                  fontSize: "clamp(2.75rem, 10.5vw, 11rem)",
                }}
              >
                <WordsPullUp text="PORTFOLIO" showAsterisk keyPrefix="hero-title" />
              </h1>
            </div>

            {/* Right side introduction & CTA column */}
            <div className="col-span-12 flex flex-col gap-5 pb-4 lg:col-span-4 lg:pb-8">
              
              {/* Introduction paragraph */}
              <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="text-xs sm:text-sm md:text-base tracking-normal font-normal max-w-lg"
                style={{ lineHeight: 1.25, color: "rgba(225, 224, 204, 0.85)" }}
              >
                I'm a multidisciplinary designer exploring the intersection of digital experiences, product design and visual communication.
              </motion.p>

              {/* Call-to-action button */}
              <motion.button
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => {
                  (window as any).__suppressHeroAboutTransition = true;
                  const workEl = document.getElementById("work");
                  const lenis = (window as any).lenis;
                  if (workEl) {
                    if (lenis) {
                      lenis.scrollTo(workEl, {
                        offset: 0,
                        duration: 1.2,
                        onComplete: () => {
                          (window as any).__suppressHeroAboutTransition = false;
                        },
                      });
                    } else {
                      workEl.scrollIntoView({ behavior: "smooth", block: "start" });
                    }
                  }
                  setTimeout(() => {
                    (window as any).__suppressHeroAboutTransition = false;
                  }, 1400);
                }}
                className="group inline-flex items-center gap-2.5 self-start rounded-full bg-[#E1E0CC] py-1.5 pl-5 pr-1.5 text-sm font-medium text-black transition-all duration-300 hover:bg-white hover:gap-3.5 sm:text-base cursor-pointer shadow-xl active:scale-95"
              >
                <span>Explore my work</span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-black transition-transform duration-300 group-hover:scale-110 sm:h-10 sm:w-10 shadow-inner">
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" style={{ color: "#E1E0CC" }} />
                </span>
              </motion.button>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
