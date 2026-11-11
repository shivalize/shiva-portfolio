import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Maximize2, Folder as FolderIcon, FileText } from "lucide-react";
import { ArrowMarquee } from "./ArrowMarquee";
import { Folder } from "./Folder";

export const AboutSection: React.FC = () => {
  // Modal state: 'bio' | 'toolkit' | null
  const [activeModal, setActiveModal] = useState<"bio" | "toolkit" | null>(null);

  // Interactive portrait flip state (Toggles between default photo & new framed artwork)
  const [isPortraitFlipped, setIsPortraitFlipped] = useState(false);

  // Static contact details
  const designerName = "SHIVA M";
  const designerTitle = "Visual Designer · UI/UX Designer";
  const email = "shiva.meppadath@gmail.com";

  // Lock body scroll & listen for Escape key when pop-out is active
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveModal(null);
      }
    };

    if (activeModal) {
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
  }, [activeModal]);

  return (
    <section id="about" className="relative w-full bg-transparent text-[#E1E0CC] overflow-hidden p-0">
      {/* Full-bleed Container for the physical collage workspace */}
      <div className="relative w-full min-h-[1480px] sm:min-h-[1350px] md:min-h-[850px] lg:min-h-[900px] overflow-hidden bg-zinc-950">
        
        {/* ==========================================
            LAYER 1 — BACKGROUND (Lowest: z-0)
            High-res landscape teal lockers with open red locker
           ========================================== */}
        <div className="about-layer-background absolute inset-0 z-0 w-full h-full overflow-hidden flex items-center justify-center bg-zinc-950">
          <img
            src="/assets/aistudio/Teal_Lockers_with_a_Red_Door_bf0aa442.png"
            alt="High resolution teal lockers with open red locker backdrop"
            className="w-full h-full object-cover object-center filter brightness-[0.92] contrast-[1.05]"
          />
          {/* Subtle lighting vignette */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/50 pointer-events-none" />
        </div>

        {/* ==========================================
            TOP ARROW OVERLAY — Right-facing L->R (z-25)
            Shifted upward ~30px so it sits comfortably above collage elements
           ========================================== */}
        <div className="about-arrow-overlay-top absolute top-[-14px] sm:top-[-10px] md:top-[-6px] left-0 right-0 z-25 w-full pointer-events-none">
          <ArrowMarquee direction="right" />
        </div>

        {/* ==========================================
            LAYER 3 — COBALT BLUE FOLDER (React Bits Toolkit)
            Placed in exact same footprint on teal lockers
           ========================================== */}
        <div className="about-layer-folder absolute z-10 left-1/2 -translate-x-1/2 top-[340px] sm:left-[5%] sm:translate-x-0 sm:top-[75px] md:left-[6%] md:top-[90px] lg:left-[8%] lg:top-[100px] w-[240px] sm:w-[280px] md:w-[330px] h-[160px] sm:h-[185px] md:h-[210px] transform -rotate-3 transition-transform duration-300 hover:-rotate-1 hover:scale-[1.02]">
          <Folder
            label="tools"
            color="#0B6BFB"
            theme="dark"
            isOpen={activeModal === "toolkit"}
            onClick={() => setActiveModal("toolkit")}
          />
        </div>

        {/* ==========================================
            LAYER 5 — PORTRAIT (Interactive Stacked Photo Swap)
           ========================================== */}
        <div className="about-layer-portrait absolute z-10 left-1/2 -translate-x-1/2 top-[38px] sm:left-auto sm:translate-x-0 sm:right-[5%] sm:top-[65px] md:right-[8%] md:top-[80px] lg:right-[10%] lg:top-[90px] w-[260px] sm:w-[280px] md:w-[300px] transition-transform duration-300 hover:scale-[1.02]">
          <div
            onClick={() => setIsPortraitFlipped(!isPortraitFlipped)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setIsPortraitFlipped(!isPortraitFlipped);
              }
            }}
            role="button"
            tabIndex={0}
            title="Click to swap photo order"
            aria-label="Interactive stacked portraits. Click or tap to swap photo stack."
            className="relative cursor-pointer group"
          >
            {/* Primary Front Photo (Initial Page Load) — New Portrait Artwork (No Transparent Frame Overlay) */}
            <motion.div
              initial={false}
              animate={{
                x: !isPortraitFlipped ? 0 : 18,
                y: !isPortraitFlipped ? 0 : -14,
                rotate: !isPortraitFlipped ? -2 : 5,
                zIndex: !isPortraitFlipped ? 20 : 10,
                scale: !isPortraitFlipped ? 1 : 0.97,
              }}
              transition={{ duration: 0.38, ease: [0.34, 1.4, 0.64, 1] }}
              className="relative shadow-2xl rounded-[15px] overflow-hidden select-none"
            >
              <img
                src="/assets/aistudio/my_portrait_64204d30.jpg"
                alt="Shiva M portrait artwork"
                className="block object-contain filter contrast-[1.03] w-[260px] h-[280px] sm:w-[280px] sm:h-[300px] md:w-[300px] md:h-[320px]"
                style={{
                  paddingTop: "0px",
                  paddingBottom: "0px",
                  paddingLeft: "10px",
                  paddingRight: "10px",
                  marginLeft: "0px",
                  backgroundColor: "#fdf2e3",
                  borderWidth: "0px",
                  borderRadius: "15px",
                }}
              />
            </motion.div>

            {/* Rear Photo (Initial Page Load) — Original Locker Photo with Vintage Tape & Cream Polaroid Frame */}
            <motion.div
              initial={false}
              animate={{
                x: isPortraitFlipped ? 0 : 18,
                y: isPortraitFlipped ? 0 : -14,
                rotate: isPortraitFlipped ? -2 : 5,
                zIndex: isPortraitFlipped ? 20 : 10,
                scale: isPortraitFlipped ? 1 : 0.97,
              }}
              transition={{ duration: 0.38, ease: [0.34, 1.4, 0.64, 1] }}
              className="absolute top-0 left-0 w-full shadow-2xl p-3 sm:p-3.5 bg-[#f8f5ee] rounded-sm border border-black/10 select-none"
            >
              {/* Top-Left Masking Tape */}
              <div className="absolute -top-3 -left-3 w-14 sm:w-16 h-6 bg-amber-100/70 backdrop-blur-sm border border-black/5 transform -rotate-12 shadow-sm pointer-events-none z-30" />
              
              {/* Bottom-Right Masking Tape */}
              <div className="absolute -bottom-3 -right-3 w-14 sm:w-16 h-6 bg-amber-100/70 backdrop-blur-sm border border-black/5 transform rotate-12 shadow-sm pointer-events-none z-30" />

              {/* Photo Container */}
              <div className="relative w-full aspect-[4/5] bg-zinc-900 overflow-hidden border border-black/20 shadow-inner">
                <img
                  src="/assets/aistudio/about_me_pic_ec1752dc.jpeg"
                  alt="Designer portrait photograph"
                  className="w-full h-full object-cover object-center filter contrast-[1.05]"
                />
              </div>
            </motion.div>
          </div>
        </div>

        {/* ==========================================
            LAYER 4 — MAIN BIOGRAPHY PAPER SHEET
           ========================================== */}
        <div className="about-layer-main-bio absolute z-15 left-[50%] -translate-x-[50%] top-[530px] sm:top-[300px] md:top-[80px] md:left-[43%] lg:top-[90px] lg:left-[45%] w-[calc(100%-28px)] max-w-[420px] sm:w-[440px] md:w-[510px]">
          <motion.div
            whileHover={{ scale: 1.015, rotate: 3 }}
            whileTap={{ scale: 0.985 }}
            onClick={() => setActiveModal("bio")}
            className="relative shadow-[0_20px_50px_rgba(0,0,0,0.6)] p-5 sm:p-7 md:p-8 bg-[#FAF8F5] rounded-sm border border-zinc-300/80 transform rotate-[1.5deg] md:rotate-[4deg] cursor-pointer group transition-shadow duration-300 w-full md:w-[510px] md:min-h-[561px] md:ml-[51px] md:mt-[8px]"
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === "Enter" && setActiveModal("bio")}
            title="Click to expand Biography"
          >
            {/* Silver Paperclip */}
            <div className="absolute -top-5 left-8 sm:left-10 w-12 sm:w-14 h-18 sm:h-20 pointer-events-none z-40">
              <svg viewBox="0 0 60 100" fill="none" className="w-full h-full drop-shadow-md">
                <path
                  d="M20 90 L20 25 C20 12 38 12 38 25 L38 75 C38 82 28 82 28 75 L28 35 C28 30 34 30 34 35 L34 68"
                  stroke="#71717A"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M20 90 L20 25 C20 12 38 12 38 25 L38 75 C38 82 28 82 28 75 L28 35 C28 30 34 30 34 35 L34 68"
                  stroke="#E4E4E7"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {/* Expand Hint Button */}
            <div className="absolute top-4 right-4 flex items-center gap-1 text-[11px] font-mono text-zinc-500 bg-zinc-200/60 px-2 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity">
              <Maximize2 className="h-3 w-3" />
              <span>Expand</span>
            </div>

            {/* Paper Header */}
            <div className="flex items-center justify-between border-b border-zinc-300/60 pb-2 mb-4 font-mono text-[10px] sm:text-xs text-zinc-500 uppercase">
              <span>MANIFESTO // ABOUT ME</span>
              <span className="hidden sm:inline">READING SHEET</span>
            </div>

            {/* Biography Text */}
            <div className="font-mono text-zinc-900 text-xs sm:text-sm leading-relaxed space-y-3.5 sm:space-y-4">
              <p>
                I'm a <span className="text-[#E53935] font-bold">visual and UI/UX designer</span> with a background in Computer Applications (BCA), drawn to the intersection of <span className="text-[#E53935] font-bold">design, technology and visual storytelling</span>.
              </p>
              <p>
                My interest has always been in how things look, feel and work. That curiosity led me towards design, where I explore <span className="text-[#E53935] font-bold">digital interfaces and user experiences</span> and visual identities. I enjoy taking an idea from an early concept to a considered design, balancing aesthetics with <span className="text-[#E53935] font-bold">clarity, usability and purpose</span>.
              </p>
              <p>
                My work spans UI/UX design, graphic design and digital experiences. I use tools across design and implementation to explore ideas, build prototypes and bring concepts closer to reality.
              </p>
              <p>
                I believe good design should be <span className="text-[#E53935] font-bold">intentional, intuitive and memorable</span> — not just visually appealing, but meaningful in the way people experience it.
              </p>
            </div>

            {/* Resume Download Element */}
            <div className="mt-3.5 p-3 bg-white rounded border border-zinc-200/90 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3 group/resume">
              <div className="flex items-start gap-2.5">
                <div className="w-7 h-7 rounded bg-[#E53935]/10 flex items-center justify-center text-[#E53935] shrink-0 mt-0.5">
                  <FileText className="w-3.5 h-3.5" />
                </div>
                <div>
                  <div className="font-mono text-[9px] uppercase tracking-wider text-zinc-400 font-bold mb-0.5">
                    CURRICULUM VITAE / 2026
                  </div>
                  <h4 className="font-sans font-bold text-zinc-900 text-xs leading-snug">
                    Want the full picture?
                  </h4>
                  <p className="font-mono text-[10.5px] text-zinc-600 leading-normal mt-0.5">
                    Explore my background, design skills and selected projects in my resume.
                  </p>
                </div>
              </div>
              <div className="flex flex-col items-start sm:items-end shrink-0 gap-1 pt-1 sm:pt-0 border-t sm:border-t-0 border-zinc-100">
                <a
                  href="/assets/aistudio/Shiva_M_UX_UI_Designer_Resume_Updated_5bbc9149.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1 font-mono text-[11px] font-bold text-[#E53935] hover:text-[#c53030] transition-colors py-1 px-2 rounded bg-[#E53935]/5 hover:bg-[#E53935]/10 cursor-pointer"
                >
                  <span>DOWNLOAD RESUME ↗</span>
                </a>
                <span className="font-mono text-[8.5px] text-zinc-400 uppercase tracking-widest">
                  PDF · 1 PAGE
                </span>
              </div>
            </div>

            <div className="mt-3 pt-2.5 border-t border-zinc-200 flex items-center justify-between text-[11px] font-mono text-zinc-500">
              <span className="text-[#D93632] font-semibold">[CLICK SHEET TO READ FULL DOC]</span>
              <span>01 / 01</span>
            </div>
          </motion.div>
        </div>

        {/* ==========================================
            LAYER 7 — DESIGN NOTES & CONTACT SHEET (Static Presentation Card)
           ========================================== */}
        <div className="about-layer-design-notes absolute z-10 left-1/2 -translate-x-1/2 top-[1150px] sm:top-auto sm:left-[5%] sm:translate-x-0 sm:bottom-[75px] md:left-[5%] md:bottom-[80px] lg:left-[6%] lg:bottom-[85px] w-[calc(100%-28px)] max-w-[360px] sm:w-[285px] md:w-[315px]">
          <div className="relative bg-[#F5F2EA] p-4 sm:p-5 shadow-xl border border-zinc-300 transform -rotate-1 rounded-sm mb-0 md:mb-[88px]">
            <div className="flex items-center justify-between border-b border-zinc-300 pb-2 mb-2.5 font-mono text-[10px] text-zinc-500 uppercase">
              <span className="font-bold text-zinc-800">DESIGN NOTES</span>
              <span>CREATIVE PROCESS</span>
            </div>

            <div className="font-mono text-zinc-800 text-[11px] sm:text-xs leading-snug space-y-2">
              <div className="font-bold text-[#D93632] tracking-tight">
                Observe → Question → Explore → Build → Refine
              </div>
              <p className="text-zinc-700 italic text-[11px]">
                I like starting with a messy idea and slowly finding the visual language that makes it work.
              </p>

              {/* Static Contact Information */}
              <div className="pt-2 border-t border-zinc-300/70 space-y-1 text-[11px]">
                <div className="font-bold text-[#D93632] text-xs uppercase tracking-wide">{designerName}</div>
                <div className="text-zinc-700 font-sans">{designerTitle}</div>
                <div className="text-[#D93632] font-mono font-medium text-[10.5px] pt-0.5 break-all">
                  {email}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ==========================================
            LAYER 8 — 3D HOLOGRAPHIC STICKERS (Figma & Stitch 2.0)
           ========================================== */}

        {/* ==========================================
            BOTTOM ARROW OVERLAY — Left-facing R->L (z-25)
            Floats directly over lower edge of locker scene
           ========================================== */}
        <div className="about-arrow-overlay-bottom absolute bottom-0 left-0 right-0 z-25 w-full pointer-events-none">
          <ArrowMarquee direction="left" />
        </div>

      </div>

      {/* ==========================================
          INTERACTIVE POP-OUT MODALS
         ========================================== */}
      <AnimatePresence>
        {activeModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveModal(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-8 bg-black/80 backdrop-blur-md"
            onWheel={(e) => e.stopPropagation()}
            onTouchMove={(e) => e.stopPropagation()}
          >
            {/* Modal Dialog Card */}
            <motion.div
              initial={{ scale: 0.85, opacity: 0, y: 20, rotate: -2 }}
              animate={{ scale: 1, opacity: 1, y: 0, rotate: 0 }}
              exit={{ scale: 0.85, opacity: 0, y: 20, rotate: -2 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              data-lenis-prevent
              className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto overscroll-y-contain shadow-2xl rounded-sm p-6 sm:p-10 border border-zinc-300 z-50"
              style={{
                backgroundColor: "#FAF8F5",
              }}
            >
              {/* Close Button (X) */}
              <button
                onClick={() => setActiveModal(null)}
                aria-label="Close document"
                className="absolute top-4 right-4 p-2 rounded-full bg-black/10 hover:bg-black/20 text-zinc-900 transition-colors cursor-pointer z-50"
              >
                <X className="h-5 w-5" />
              </button>

              {/* Expanded Main Biography Content */}
              {activeModal === "bio" && (
                <div className="space-y-5 text-zinc-900 font-mono">
                  <div className="w-10 h-14 mb-2">
                    <svg viewBox="0 0 60 100" fill="none" className="w-full h-full drop-shadow">
                      <path
                        d="M20 90 L20 25 C20 12 38 12 38 25 L38 75 C38 82 28 82 28 75 L28 35 C28 30 34 30 34 35 L34 68"
                        stroke="#3F3F46"
                        strokeWidth="5"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>

                  <div className="flex items-center justify-between border-b border-zinc-400/60 pb-3 font-mono text-xs text-zinc-600 uppercase tracking-widest">
                    <span>MANIFESTO // FULL BIOGRAPHY</span>
                    <span>SHIVA M</span>
                  </div>

                  <div className="text-sm sm:text-base leading-relaxed space-y-5 pt-2">
                    <p>
                      I'm a <span className="text-[#E53935] font-bold">visual and UI/UX designer</span> with a background in Computer Applications (BCA), drawn to the intersection of <span className="text-[#E53935] font-bold">design, technology and visual storytelling</span>.
                    </p>
                    <p>
                      My interest has always been in how things look, feel and work. That curiosity led me towards design, where I explore <span className="text-[#E53935] font-bold">digital interfaces and user experiences</span> and visual identities. I enjoy taking an idea from an early concept to a considered design, balancing aesthetics with <span className="text-[#E53935] font-bold">clarity, usability and purpose</span>.
                    </p>
                    <p>
                      My work spans UI/UX design, graphic design and digital experiences. I use tools across design and implementation to explore ideas, build prototypes and bring concepts closer to reality.
                    </p>
                    <p>
                      I believe good design should be <span className="text-[#E53935] font-bold">intentional, intuitive and memorable</span> — not just visually appealing, but meaningful in the way people experience it.
                    </p>
                  </div>

                  {/* Resume Download Element */}
                  <div className="p-4 bg-white rounded border border-zinc-300/80 shadow-sm flex items-center justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <div className="w-9 h-9 rounded bg-[#E53935]/10 flex items-center justify-center text-[#E53935] shrink-0 mt-0.5">
                        <FileText className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-400 font-bold mb-0.5">
                          CURRICULUM VITAE / 2026
                        </div>
                        <h4 className="font-sans font-bold text-zinc-900 text-sm sm:text-base leading-snug">
                          Want the full picture?
                        </h4>
                        <p className="font-mono text-xs text-zinc-600 leading-normal mt-0.5">
                          Explore my background, design skills and selected projects in my resume.
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-col items-end shrink-0 gap-1.5">
                      <a
                        href="/assets/aistudio/Shiva_M_UX_UI_Designer_Resume_Updated_5bbc9149.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-xs sm:text-sm font-bold text-[#E53935] hover:text-[#c53030] transition-colors py-1.5 px-3 rounded bg-[#E53935]/5 hover:bg-[#E53935]/10 cursor-pointer"
                      >
                        <span>DOWNLOAD RESUME ↗</span>
                      </a>
                      <span className="font-mono text-[9.5px] text-zinc-400 uppercase tracking-widest">
                        PDF · 1 PAGE
                      </span>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-zinc-300 flex justify-between items-center text-xs text-zinc-600">
                    <span>Press ESC or click anywhere to close</span>
                    <span className="font-bold text-[#D93632]">— Intentional Design</span>
                  </div>
                </div>
              )}

              {/* Expanded Single-Page Blue Folder Toolkit Content */}
              {activeModal === "toolkit" && (
                <div className="space-y-6 text-zinc-900 font-sans">
                  {/* Header */}
                  <div className="flex items-start justify-between border-b border-zinc-900/15 pb-4 pr-10">
                    <div>
                      <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#0B6BFB] uppercase tracking-widest mb-1">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#0B6BFB] animate-pulse" />
                        <span>TOOLS & STACK // PROFESSIONAL TOOLKIT</span>
                      </div>
                      <h3 className="font-display text-xl sm:text-2xl font-black text-zinc-900 uppercase tracking-tight">
                        DESIGN & AI STACK
                      </h3>
                      <p className="text-xs font-mono text-zinc-500 mt-0.5">
                        09 tools across interface design, visual communication & AI implementation workflows.
                      </p>
                    </div>

                    <button
                      onClick={() => setActiveModal(null)}
                      className="hidden sm:flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-zinc-900 text-white hover:bg-[#0B6BFB] transition-colors text-xs font-mono font-bold cursor-pointer shrink-0"
                    >
                      <X className="w-3.5 h-3.5" />
                      <span>Close Folder</span>
                    </button>
                  </div>

                  {/* Single Page Categorized Grid */}
                  <div className="space-y-7 pt-1">
                    {/* 01 — UX / UI DESIGN */}
                    <div className="space-y-3">
                      <div className="flex items-center justify-between border-b border-zinc-300 pb-1.5">
                        <h4 className="font-mono text-xs font-black text-zinc-800 tracking-wider uppercase flex items-center gap-2">
                          <span className="text-[#0B6BFB]">01</span>
                          <span>UX / UI DESIGN</span>
                        </h4>
                        <span className="font-mono text-[10px] text-zinc-500 font-bold">2 TOOLS</span>
                      </div>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {/* Figma */}
                        <motion.div 
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.05 }}
                          className="flex items-start gap-3.5 p-3.5 bg-zinc-100/80 hover:bg-zinc-100 rounded-lg border border-zinc-200/90 transition-all hover:border-[#0B6BFB]/40"
                        >
                          <div className="w-10 h-10 shrink-0 flex items-center justify-center p-0.5 bg-transparent">
                            <img
                              src="/assets/aistudio/figma_d55a7bb5.png"
                              alt="Figma logo"
                              className="w-full h-full object-contain"
                            />
                          </div>
                          <div className="space-y-0.5">
                            <div className="font-bold text-zinc-900 text-sm">Figma</div>
                            <p className="text-xs text-zinc-600 leading-snug">
                              Interface design, wireframing and interactive prototyping.
                            </p>
                          </div>
                        </motion.div>

                        {/* Google Stitch */}
                        <motion.div 
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.1 }}
                          className="flex items-start gap-3.5 p-3.5 bg-zinc-100/80 hover:bg-zinc-100 rounded-lg border border-zinc-200/90 transition-all hover:border-[#0B6BFB]/40"
                        >
                          <div className="w-10 h-10 shrink-0 flex items-center justify-center p-0.5 bg-transparent">
                            <img
                              src="/assets/aistudio/google-stitch_f10aef65.webp"
                              alt="Google Stitch logo"
                              className="w-full h-full object-contain"
                            />
                          </div>
                          <div className="space-y-0.5">
                            <div className="font-bold text-zinc-900 text-sm">Google Stitch</div>
                            <p className="text-xs text-zinc-600 leading-snug">
                              AI-assisted interface exploration and UI concepts.
                            </p>
                          </div>
                        </motion.div>
                      </div>
                    </div>

                    {/* 02 — GRAPHIC & VISUAL DESIGN */}
                    <div className="space-y-3">
                      <div className="flex items-center justify-between border-b border-zinc-300 pb-1.5">
                        <h4 className="font-mono text-xs font-black text-zinc-800 tracking-wider uppercase flex items-center gap-2">
                          <span className="text-[#0B6BFB]">02</span>
                          <span>GRAPHIC & VISUAL DESIGN</span>
                        </h4>
                        <span className="font-mono text-[10px] text-zinc-500 font-bold">3 TOOLS</span>
                      </div>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {/* Adobe Photoshop */}
                        <motion.div 
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.15 }}
                          className="flex items-start gap-3 p-3 bg-zinc-100/80 hover:bg-zinc-100 rounded-lg border border-zinc-200/90 transition-all hover:border-[#0B6BFB]/40"
                        >
                          <div className="w-9 h-9 shrink-0 flex items-center justify-center p-0.5 bg-transparent">
                            <img
                              src="/assets/aistudio/photoshop_logo_transparent_2f078ec4.png"
                              alt="Adobe Photoshop logo"
                              className="w-full h-full object-contain"
                            />
                          </div>
                          <div className="space-y-0.5">
                            <div className="font-bold text-zinc-900 text-xs sm:text-sm">Adobe Photoshop</div>
                            <p className="text-[11px] text-zinc-600 leading-snug">
                              Image editing, visual composition and image manipulation.
                            </p>
                          </div>
                        </motion.div>

                        {/* Adobe Illustrator */}
                        <motion.div 
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.2 }}
                          className="flex items-start gap-3 p-3 bg-zinc-100/80 hover:bg-zinc-100 rounded-lg border border-zinc-200/90 transition-all hover:border-[#0B6BFB]/40"
                        >
                          <div className="w-9 h-9 shrink-0 flex items-center justify-center p-0.5 bg-transparent">
                            <img
                              src="/assets/aistudio/illustrator_logo_transparent_b1f953b3.png"
                              alt="Adobe Illustrator logo"
                              className="w-full h-full object-contain"
                            />
                          </div>
                          <div className="space-y-0.5">
                            <div className="font-bold text-zinc-900 text-xs sm:text-sm">Adobe Illustrator</div>
                            <p className="text-[11px] text-zinc-600 leading-snug">
                              Vector graphics, illustration and visual identity.
                            </p>
                          </div>
                        </motion.div>

                        {/* Adobe InDesign */}
                        <motion.div 
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.25 }}
                          className="flex items-start gap-3 p-3 bg-zinc-100/80 hover:bg-zinc-100 rounded-lg border border-zinc-200/90 transition-all hover:border-[#0B6BFB]/40"
                        >
                          <div className="w-9 h-9 shrink-0 flex items-center justify-center p-0.5 bg-transparent">
                            <img
                              src="/assets/aistudio/indesign_logo_transparent_15deef4d.png"
                              alt="Adobe InDesign logo"
                              className="w-full h-full object-contain"
                            />
                          </div>
                          <div className="space-y-0.5">
                            <div className="font-bold text-zinc-900 text-xs sm:text-sm">Adobe InDesign</div>
                            <p className="text-[11px] text-zinc-600 leading-snug">
                              Editorial layouts and publication design.
                            </p>
                          </div>
                        </motion.div>
                      </div>
                    </div>

                    {/* 03 — AI & IMPLEMENTATION */}
                    <div className="space-y-3">
                      <div className="flex items-center justify-between border-b border-zinc-300 pb-1.5">
                        <h4 className="font-mono text-xs font-black text-zinc-800 tracking-wider uppercase flex items-center gap-2">
                          <span className="text-[#0B6BFB]">03</span>
                          <span>AI & IMPLEMENTATION</span>
                        </h4>
                        <span className="font-mono text-[10px] text-zinc-500 font-bold">4 TOOLS</span>
                      </div>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
                        {/* Claude Code */}
                        <motion.div 
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.3 }}
                          className="flex items-start gap-3 p-3 bg-zinc-100/80 hover:bg-zinc-100 rounded-lg border border-zinc-200/90 transition-all hover:border-[#0B6BFB]/40"
                        >
                          <div className="w-8 h-8 shrink-0 flex items-center justify-center p-0.5 bg-transparent">
                            <img
                              src="/assets/aistudio/claude_e54cfb73.png"
                              alt="Claude Code logo"
                              className="w-full h-full object-contain"
                            />
                          </div>
                          <div className="space-y-0.5">
                            <div className="font-bold text-zinc-900 text-xs sm:text-sm">Claude Code</div>
                            <p className="text-[10px] text-zinc-600 leading-snug">
                              AI-assisted coding and implementation.
                            </p>
                          </div>
                        </motion.div>

                        {/* ChatGPT */}
                        <motion.div 
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.35 }}
                          className="flex items-start gap-3 p-3 bg-zinc-100/80 hover:bg-zinc-100 rounded-lg border border-zinc-200/90 transition-all hover:border-[#0B6BFB]/40"
                        >
                          <div className="w-8 h-8 shrink-0 flex items-center justify-center p-0.5 bg-transparent">
                            <img
                              src="/assets/aistudio/images__1__a8d0b45c.png"
                              alt="ChatGPT logo"
                              className="w-full h-full object-contain"
                            />
                          </div>
                          <div className="space-y-0.5">
                            <div className="font-bold text-zinc-900 text-xs sm:text-sm">ChatGPT</div>
                            <p className="text-[10px] text-zinc-600 leading-snug">
                              Creative ideation, problem-solving and design exploration.
                            </p>
                          </div>
                        </motion.div>

                        {/* Antigravity */}
                        <motion.div 
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.4 }}
                          className="flex items-start gap-3 p-3 bg-zinc-100/80 hover:bg-zinc-100 rounded-lg border border-zinc-200/90 transition-all hover:border-[#0B6BFB]/40"
                        >
                          <div className="w-8 h-8 shrink-0 flex items-center justify-center p-0.5 bg-transparent">
                            <img
                              src="/assets/aistudio/antigravity_logo_61ce7242.png"
                              alt="Antigravity logo"
                              className="w-full h-full object-contain"
                            />
                          </div>
                          <div className="space-y-0.5">
                            <div className="font-bold text-zinc-900 text-xs sm:text-sm">Antigravity</div>
                            <p className="text-[10px] text-zinc-600 leading-snug">
                              AI-assisted development and implementation workflows.
                            </p>
                          </div>
                        </motion.div>

                        {/* Google AI Studio */}
                        <motion.div 
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.45 }}
                          className="flex items-start gap-3 p-3 bg-zinc-100/80 hover:bg-zinc-100 rounded-lg border border-zinc-200/90 transition-all hover:border-[#0B6BFB]/40"
                        >
                          <div className="w-8 h-8 shrink-0 flex items-center justify-center p-0.5 bg-transparent">
                            <img
                              src="/assets/aistudio/google_ai_studio_eaafd052.png"
                              alt="Google AI Studio logo"
                              className="w-full h-full object-contain"
                            />
                          </div>
                          <div className="space-y-0.5">
                            <div className="font-bold text-zinc-900 text-xs sm:text-sm">Google AI Studio</div>
                            <p className="text-[10px] text-zinc-600 leading-snug">
                              AI prototyping and experimentation.
                            </p>
                          </div>
                        </motion.div>
                      </div>
                    </div>
                  </div>

                  {/* Footer note */}
                  <div className="pt-4 border-t border-zinc-300 flex justify-between items-center text-xs font-mono text-zinc-500">
                    <span>Press ESC or click outside to return to closed folder</span>
                    <span className="font-bold text-[#0B6BFB]">09 ACTIVE TOOLS</span>
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
