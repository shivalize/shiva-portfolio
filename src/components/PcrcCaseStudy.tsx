import React, { useEffect, useState } from "react";
import {
  X,
  ExternalLink,
  Layers,
  Layout,
  Music,
  Disc,
  Compass,
  FileText,
  Workflow,
  AlertCircle,
  CheckCircle2,
  Sparkles,
  Globe,
  Maximize2,
  Play,
  ArrowRight
} from "lucide-react";

interface PcrcCaseStudyProps {
  onClose: () => void;
}

export const PcrcCaseStudy: React.FC<PcrcCaseStudyProps> = ({ onClose }) => {
  // Lightbox state for expanding inspectable assets
  const [activeImage, setActiveImage] = useState<{ src: string; alt: string; title: string } | null>(null);

  // Lock body scroll, pause Lenis, and handle Escape key
  useEffect(() => {
    const lenis = (window as any).lenis;
    if (lenis) lenis.stop();
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (activeImage) {
          setActiveImage(null);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      if (lenis) lenis.start();
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose, activeImage]);

  const figmaLink = "https://www.figma.com/proto/iR9YiGEctT0wxhyFVI8SRA/Foodela?node-id=327-1273&viewport=2256%2C-580%2C0.25&t=f7U3fQWsdfPgWVm-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=327%3A1273&page-id=0%3A1";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-black/80 backdrop-blur-md overflow-hidden animate-in fade-in duration-200"
      onWheel={(e) => e.stopPropagation()}
      onTouchMove={(e) => e.stopPropagation()}
      role="dialog"
      aria-modal="true"
      aria-labelledby="pcrc-title"
    >
      {/* CASE STUDY CONTAINER — LIGHT EDITORIAL THEME FOR PCRC */}
      <div
        data-lenis-prevent
        className="relative w-full max-w-5xl h-full max-h-[90dvh] sm:max-h-[92dvh] overflow-y-auto overscroll-y-contain bg-[#F2EFF5] text-[#241D31] border border-[#D9D0E2] rounded-sm shadow-2xl select-text"
      >
        {/* STICKY TOP ACTION BAR */}
        <div className="sticky top-0 z-40 flex items-center justify-between px-4 sm:px-8 py-3.5 bg-[#F2EFF5]/95 backdrop-blur-md border-b border-[#D9D0E2]">
          <div className="flex items-center gap-2 sm:gap-3">
            <span className="font-mono text-xs font-bold text-[#7541B8] tracking-wider uppercase flex items-center gap-1.5">
              <Disc className="w-3.5 h-3.5 text-[#7541B8]" />
              <span>CASE STUDY // BAND DIGITAL EXPERIENCE</span>
            </span>
            <span className="text-[#6D6578] hidden sm:inline">·</span>
            <span className="font-display font-bold text-sm text-[#241D31] hidden sm:inline">
              PETER CAT RECORDING CO.
            </span>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={figmaLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#7541B8] hover:bg-[#62329E] text-white font-mono text-xs font-bold uppercase tracking-wider rounded-sm transition-colors shadow-sm"
              title="Open Figma Interactive Prototype"
            >
              <span>Figma Prototype</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 text-[#6D6578] hover:text-[#241D31] bg-[#E7E1EF] hover:bg-[#D9D0E2] rounded-sm transition-colors cursor-pointer"
              aria-label="Close Case Study"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* CASE STUDY CONTENT BODY */}
        <div className="p-4 sm:p-8 md:p-12 space-y-12 sm:space-y-16 max-w-4xl mx-auto">

          {/* ========================================================
              1. PROJECT OPENING & HERO METADATA
             ======================================================== */}
          <header className="space-y-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 font-mono text-xs font-bold tracking-widest text-[#7541B8] uppercase">
                <span>01</span>
                <span>/</span>
                <span>SINGLE-PAGE BAND WEBSITE CONCEPT</span>
              </div>
              <h1 id="pcrc-title" className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-[#241D31] tracking-tight leading-tight">
                Peter Cat Recording Co. — Designing a digital home for an independent band
              </h1>
              <p className="text-base sm:text-lg text-[#6D6578] font-sans leading-relaxed pt-1">
                A single-page promotional website concept for Peter Cat Recording Co., designed to bring the band's visual identity, story, releases and music destinations together in one expressive digital experience.
              </p>
            </div>

            {/* METADATA GRID */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-4 sm:p-5 bg-[#E7E1EF] border border-[#D9D0E2] rounded-sm font-mono text-xs text-[#241D31]">
              <div>
                <div className="text-[10px] text-[#6D6578] uppercase tracking-wider mb-0.5">Project Type</div>
                <div className="font-bold text-[#241D31]">Single-Page Band Website</div>
              </div>
              <div>
                <div className="text-[10px] text-[#6D6578] uppercase tracking-wider mb-0.5">Role</div>
                <div className="font-bold text-[#241D31]">Independent UI/UX Designer</div>
              </div>
              <div>
                <div className="text-[10px] text-[#6D6578] uppercase tracking-wider mb-0.5">Duration</div>
                <div className="font-bold text-[#241D31]">1–2 Months</div>
              </div>
              <div>
                <div className="text-[10px] text-[#6D6578] uppercase tracking-wider mb-0.5">Primary Tool</div>
                <div className="font-bold text-[#241D31]">Figma</div>
              </div>
              <div>
                <div className="text-[10px] text-[#6D6578] uppercase tracking-wider mb-0.5">Deliverable</div>
                <div className="font-bold text-[#241D31]">Figma Prototype & Design</div>
              </div>
              <div>
                <div className="text-[10px] text-[#6D6578] uppercase tracking-wider mb-0.5">Domain</div>
                <div className="font-bold text-[#7541B8]">Music & Visual Identity</div>
              </div>
            </div>

            {/* HERO SCREENSHOT: PCRC_HERO_FULL_PAGE */}
            <div className="space-y-2">
              <div className="flex items-center justify-between font-mono text-xs text-[#6D6578]">
                <span className="font-bold text-[#7541B8] uppercase">PCRC Hero Landing Page</span>
                <span>Original Desktop Artwork</span>
              </div>
              <div className="relative group overflow-hidden bg-[#130D1D] border border-[#D9D0E2] rounded-sm p-2">
                <img
                  src="/assets/aistudio/PCRC_HERO_FULL_PAGE_c9a60460.png"
                  alt="Peter Cat Recording Co Hero Full Page"
                  className="w-full h-auto object-contain rounded-xs"
                />
                <button
                  type="button"
                  onClick={() =>
                    setActiveImage({
                      src: "/assets/aistudio/PCRC_HERO_FULL_PAGE_c9a60460.png",
                      alt: "Peter Cat Recording Co Hero Full Page",
                      title: "PCRC Hero Full Page Design"
                    })
                  }
                  className="absolute bottom-4 right-4 px-3 py-1.5 bg-[#7541B8]/90 hover:bg-[#7541B8] text-white font-mono text-xs font-bold rounded-sm backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1.5 cursor-pointer"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Inspect Full Resolution</span>
                </button>
              </div>
            </div>
          </header>

          {/* ========================================================
              FIRST VIDEO LOOP — PROTOTYPE DEMONSTRATION
             ======================================================== */}
          <section className="space-y-4 pt-6 border-t border-[#D9D0E2]">
            <div className="flex items-center gap-2 font-mono text-xs font-bold tracking-widest text-[#7541B8] uppercase">
              <Play className="w-4 h-4 text-[#7541B8]" />
              <span>INTERACTIVE PROTOTYPE DEMONSTRATION</span>
            </div>
            <div className="space-y-2">
              <h2 className="font-display font-bold text-2xl text-[#241D31]">
                Live Website Interaction & Motion Showcase
              </h2>
              <p className="text-xs sm:text-sm text-[#6D6578] font-sans">
                Real-time video recording demonstrating the interactive prototype in action, including header navigation, ambient lighting transitions, and discography interactions.
              </p>
            </div>

            <div className="overflow-hidden bg-[#0D0914] border border-[#D9D0E2] rounded-sm p-2 shadow-lg">
              <video
                src="/assets/aistudio/Recording_2026-11-06_215112_5b1f5ec8.mp4"
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-auto max-h-[500px] object-contain rounded-xs"
              />
            </div>
          </section>

          {/* ========================================================
              2. PROJECT OVERVIEW
             ======================================================== */}
          <section className="space-y-6 pt-6 border-t border-[#D9D0E2]">
            <div className="space-y-2">
              <div className="flex items-center gap-2 font-mono text-xs font-bold tracking-widest text-[#7541B8] uppercase">
                <span>02</span>
                <span>/</span>
                <span>PROJECT OVERVIEW</span>
              </div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#241D31]">
                An expressive, music-led promotional experience
              </h2>
            </div>

            <p className="text-sm sm:text-base text-[#241D31] leading-relaxed">
              Peter Cat Recording Co. is presented through a music-led website concept. The experience uses expressive imagery, a dark visual environment, purple/blue atmospheric lighting, editorial typography and release artwork to establish a distinctive identity.
            </p>

            <div className="p-5 bg-[#E7E1EF] border border-[#D9D0E2] rounded-sm space-y-3">
              <div className="font-mono text-xs font-bold text-[#7541B8] uppercase tracking-wider">
                Core Website Purpose
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono text-[#241D31]">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#7541B8] shrink-0" />
                  <span>Introduce the band and its identity</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#7541B8] shrink-0" />
                  <span>Communicate creative & musical character</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#7541B8] shrink-0" />
                  <span>Present selected releases & artwork</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#7541B8] shrink-0" />
                  <span>Direct to official listening platforms</span>
                </li>
              </ul>
            </div>

            {/* STRICT ZERO E-COMMERCE NOTICE */}
            <div className="p-4 bg-[#F8F5FB] border border-[#7541B8]/40 rounded-sm flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-[#7541B8] shrink-0 mt-0.5" />
              <div className="text-xs text-[#241D31] leading-relaxed font-mono">
                <strong className="text-[#241D31]">Promotional Scope Notice:</strong> The website is <span className="underline decoration-[#7541B8] underline-offset-2 font-bold">not an e-commerce store</span>. Release cards are designed for music discovery and platform redirection, not product purchasing or checkout.
              </div>
            </div>
          </section>

          {/* ========================================================
              3. DESIGN CHALLENGE & CORE QUESTION
             ======================================================== */}
          <section className="space-y-6 pt-6 border-t border-[#D9D0E2]">
            <div className="space-y-2">
              <div className="flex items-center gap-2 font-mono text-xs font-bold tracking-widest text-[#7541B8] uppercase">
                <span>03</span>
                <span>/</span>
                <span>DESIGN CHALLENGE</span>
              </div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#241D31]">
                Communicating identity while simplifying discovery
              </h2>
            </div>

            <p className="text-sm text-[#241D31] leading-relaxed">
              A band's website needs to communicate more than a list of songs or albums. It should establish the artist's identity, help visitors explore releases and make the next action—listening, watching, learning more or getting in touch—easy to understand.
            </p>

            {/* CORE DESIGN QUESTION */}
            <div className="p-6 bg-[#E7E1EF] border border-[#7541B8]/40 rounded-sm space-y-2">
              <div className="font-mono text-xs font-bold text-[#7541B8] uppercase tracking-wider">
                Core Design Question
              </div>
              <blockquote className="font-display font-bold text-lg sm:text-xl text-[#241D31] leading-snug">
                “How might I create a distinctive digital presence for Peter Cat Recording Co. that communicates its artistic identity while making its music and releases easy to discover?”
              </blockquote>
            </div>
          </section>

          {/* ========================================================
              4. PROJECT GOALS & SCOPE BOUNDARIES
             ======================================================== */}
          <section className="space-y-6 pt-6 border-t border-[#D9D0E2]">
            <div className="space-y-2">
              <div className="flex items-center gap-2 font-mono text-xs font-bold tracking-widest text-[#7541B8] uppercase">
                <span>04</span>
                <span>/</span>
                <span>PROJECT GOALS & SCOPE</span>
              </div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#241D31]">
                Visitor expectations vs website goals
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Visitor Goals */}
              <div className="p-5 bg-[#E7E1EF] border border-[#D9D0E2] rounded-sm space-y-3">
                <div className="font-mono text-xs font-bold text-[#7541B8] uppercase tracking-wider flex items-center gap-1.5">
                  <Compass className="w-4 h-4 text-[#7541B8]" />
                  <span>Visitor Goals</span>
                </div>
                <ul className="text-xs font-mono text-[#241D31] space-y-2">
                  <li>• Understand who the band is.</li>
                  <li>• Sense its sound and creative identity.</li>
                  <li>• Explore selected releases.</li>
                  <li>• Find official listening/watching links.</li>
                  <li>• Access band information & contact routes.</li>
                </ul>
              </div>

              {/* Website Goals */}
              <div className="p-5 bg-[#E7E1EF] border border-[#D9D0E2] rounded-sm space-y-3">
                <div className="font-mono text-xs font-bold text-[#7541B8] uppercase tracking-wider flex items-center gap-1.5">
                  <Globe className="w-4 h-4 text-[#7541B8]" />
                  <span>Website Goals</span>
                </div>
                <ul className="text-xs font-mono text-[#241D31] space-y-2">
                  <li>• Establish a memorable visual identity.</li>
                  <li>• Organise content into a clear single-page experience.</li>
                  <li>• Make release discovery engaging.</li>
                  <li>• Make external listening actions explicit.</li>
                  <li>• Maintain coherence across desktop & mobile.</li>
                </ul>
              </div>
            </div>

            {/* Scope Boundaries Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 bg-[#E7E1EF] border border-emerald-600/40 rounded-sm space-y-2">
                <div className="font-mono text-xs font-bold text-emerald-700 uppercase tracking-wider">
                  In Scope
                </div>
                <ul className="text-xs font-mono text-[#241D31] space-y-1">
                  <li>✓ Single-page promotional website</li>
                  <li>✓ Hero & band identity</li>
                  <li>✓ About / sound and identity content</li>
                  <li>✓ Selected releases / discography</li>
                  <li>✓ External music & video destinations</li>
                  <li>✓ Contact & booking section</li>
                </ul>
              </div>

              <div className="p-4 bg-[#E7E1EF] border border-[#7541B8]/40 rounded-sm space-y-2">
                <div className="font-mono text-xs font-bold text-[#7541B8] uppercase tracking-wider">
                  Explicitly Out of Scope
                </div>
                <ul className="text-xs font-mono text-[#241D31] space-y-1">
                  <li>✕ Product purchasing / e-commerce</li>
                  <li>✕ Shopping cart or checkout flows</li>
                  <li>✕ Payment processing or shipping</li>
                  <li>✕ User accounts or member logins</li>
                  <li>✕ Direct audio streaming without embed</li>
                  <li>✕ Unverified ticket booking engines</li>
                </ul>
              </div>
            </div>
          </section>

          {/* ========================================================
              5. RESEARCH & EXPLORATION (EVIDENCE INTEGRATION)
             ======================================================== */}
          <section className="space-y-6 pt-6 border-t border-[#D9D0E2]">
            <div className="space-y-2">
              <div className="flex items-center gap-2 font-mono text-xs font-bold tracking-widest text-[#7541B8] uppercase">
                <span>05</span>
                <span>/</span>
                <span>RESEARCH & DESIGN EXPLORATION</span>
              </div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#241D31]">
                Exploratory inputs & research synthesis
              </h2>
            </div>

            {/* EVIDENCE STATUS NOTICE */}
            <div className="p-5 bg-[#E7E1EF] border border-[#7541B8]/40 rounded-sm space-y-3">
              <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#7541B8] uppercase tracking-wider">
                <AlertCircle className="w-4 h-4 text-[#7541B8]" />
                <span>Exploratory Synthesis Note</span>
              </div>
              <p className="text-xs sm:text-sm text-[#241D31] leading-relaxed font-sans">
                “The early exploration combined research planning, interface observations and design exercises to frame the website's content and visual direction. The available project archive includes research questions and synthesis artefacts, treated here as exploratory inputs to guide the architecture.”
              </p>
            </div>

            {/* RESEARCH ARTEFACTS GRID */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <div className="font-mono text-xs font-bold text-[#7541B8] uppercase">Research Overview & Planning</div>
                <div className="bg-[#130D1D] p-1.5 border border-[#D9D0E2] rounded-sm group relative">
                  <img
                    src="/assets/aistudio/PCRC_RESEARCH_OVERVIEW__1__603a257a.png"
                    alt="PCRC Research Overview"
                    className="w-full h-auto object-contain rounded-xs cursor-pointer"
                    onClick={() =>
                      setActiveImage({
                        src: "/assets/aistudio/PCRC_RESEARCH_OVERVIEW__1__603a257a.png",
                        alt: "PCRC Research Overview",
                        title: "Research Planning & Overview"
                      })
                    }
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="font-mono text-xs font-bold text-[#7541B8] uppercase">Secondary Research & Benchmark</div>
                <div className="bg-[#130D1D] p-1.5 border border-[#D9D0E2] rounded-sm group relative">
                  <img
                    src="/assets/aistudio/PCRC_SECONDARY_RESEARCH__1__ce131a3c.png"
                    alt="PCRC Secondary Research"
                    className="w-full h-auto object-contain rounded-xs cursor-pointer"
                    onClick={() =>
                      setActiveImage({
                        src: "/assets/aistudio/PCRC_SECONDARY_RESEARCH__1__ce131a3c.png",
                        alt: "PCRC Secondary Research",
                        title: "Secondary Research & Competitor Benchmark"
                      })
                    }
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="font-mono text-xs font-bold text-[#7541B8] uppercase">Ideation & Brainstorming</div>
                <div className="bg-[#130D1D] p-1.5 border border-[#D9D0E2] rounded-sm group relative">
                  <img
                    src="/assets/aistudio/PCRC_BRAINSTORMING__1__6939deaa.png"
                    alt="PCRC Brainstorming Board"
                    className="w-full h-auto object-contain rounded-xs cursor-pointer"
                    onClick={() =>
                      setActiveImage({
                        src: "/assets/aistudio/PCRC_BRAINSTORMING__1__6939deaa.png",
                        alt: "PCRC Brainstorming Board",
                        title: "Ideation & Brainstorming Board"
                      })
                    }
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="font-mono text-xs font-bold text-[#7541B8] uppercase">Problem Statement & Framing</div>
                <div className="bg-[#130D1D] p-1.5 border border-[#D9D0E2] rounded-sm group relative">
                  <img
                    src="/assets/aistudio/PCRC_PROBLEM_STATEMENT__1__f8a45896.png"
                    alt="PCRC Problem Statement"
                    className="w-full h-auto object-contain rounded-xs cursor-pointer"
                    onClick={() =>
                      setActiveImage({
                        src: "/assets/aistudio/PCRC_PROBLEM_STATEMENT__1__f8a45896.png",
                        alt: "PCRC Problem Statement",
                        title: "Problem Statement & POV Framing"
                      })
                    }
                  />
                </div>
              </div>
            </div>

            {/* STORYBOARD */}
            <div className="space-y-2 pt-2">
              <div className="font-mono text-xs font-bold text-[#7541B8] uppercase">Listener Experience Storyboard</div>
              <div className="bg-[#130D1D] p-2 border border-[#D9D0E2] rounded-sm relative group">
                <img
                  src="/assets/aistudio/PCRC_Storyboard_fc8560b3.png"
                  alt="PCRC Storyboard"
                  className="w-full h-auto object-contain rounded-xs cursor-pointer"
                  onClick={() =>
                    setActiveImage({
                      src: "/assets/aistudio/PCRC_Storyboard_fc8560b3.png",
                      alt: "PCRC Storyboard",
                      title: "Listener Experience Storyboard"
                    })
                  }
                />
              </div>
            </div>
          </section>

          {/* ========================================================
              7. INFORMATION ARCHITECTURE & WIREFRAME
             ======================================================== */}
          <section className="space-y-6 pt-6 border-t border-[#D9D0E2]">
            <div className="space-y-2">
              <div className="flex items-center gap-2 font-mono text-xs font-bold tracking-widest text-[#7541B8] uppercase">
                <span>06</span>
                <span>/</span>
                <span>INFORMATION ARCHITECTURE & WIREFRAME</span>
              </div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#241D31]">
                Single-page layout structure & wireframing
              </h2>
            </div>

            <p className="text-sm text-[#241D31] leading-relaxed">
              This is a <strong className="text-[#241D31]">single-page promotional website</strong>. All navigation links smooth-scroll to sections within the page or open verified external music platforms in new tabs.
            </p>

            {/* IA DIAGRAM IMAGE */}
            <div className="space-y-2">
              <div className="font-mono text-xs font-bold text-[#7541B8] uppercase">Information Architecture Diagram</div>
              <div className="bg-[#130D1D] p-2 border border-[#D9D0E2] rounded-sm">
                <img
                  src="/assets/aistudio/information_architecture_c5783f62.PNG"
                  alt="Information Architecture Diagram"
                  className="w-full h-auto object-contain rounded-xs cursor-pointer"
                  onClick={() =>
                    setActiveImage({
                      src: "/assets/aistudio/information_architecture_c5783f62.PNG",
                      alt: "Information Architecture Diagram",
                      title: "Single-Page Information Architecture"
                    })
                  }
                />
              </div>
            </div>

            {/* FULL WIREFRAME INSPECTION */}
            <div className="space-y-2 pt-2">
              <div className="flex items-center justify-between font-mono text-xs">
                <span className="font-bold text-[#7541B8] uppercase">Website Low-Fidelity Wireframe</span>
                <span className="text-[#6D6578]">Full Length Layout</span>
              </div>
              <div className="relative group bg-[#130D1D] p-2 border border-[#D9D0E2] rounded-sm">
                <img
                  src="/assets/aistudio/wireframe_cd5109bd.png"
                  alt="PCRC Website Wireframe"
                  className="w-full h-auto max-h-[450px] object-cover object-top rounded-xs"
                />
                <button
                  type="button"
                  onClick={() =>
                    setActiveImage({
                      src: "/assets/aistudio/wireframe_cd5109bd.png",
                      alt: "PCRC Website Wireframe",
                      title: "Complete Wireframe Structure"
                    })
                  }
                  className="absolute bottom-4 right-4 px-3.5 py-2 bg-[#7541B8] hover:bg-[#62329E] text-white font-mono text-xs font-bold rounded-sm shadow-md transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <Maximize2 className="w-4 h-4" />
                  <span>Inspect Full Wireframe</span>
                </button>
              </div>
            </div>
          </section>

          {/* ========================================================
              8. VISITOR FLOWS & USER JOURNEY
             ======================================================== */}
          <section className="space-y-6 pt-6 border-t border-[#D9D0E2]">
            <div className="space-y-2">
              <div className="flex items-center gap-2 font-mono text-xs font-bold tracking-widest text-[#7541B8] uppercase">
                <span>07</span>
                <span>/</span>
                <span>USER JOURNEYS & VISITOR FLOWS</span>
              </div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#241D31]">
                Non-commercial visitor pathways
              </h2>
            </div>

            <div className="space-y-2">
              <div className="font-mono text-xs font-bold text-[#7541B8] uppercase">User Flow Diagram</div>
              <div className="bg-[#130D1D] p-2 border border-[#D9D0E2] rounded-sm">
                <img
                  src="/assets/aistudio/PCRC__User_Flow_d9aa4213.png"
                  alt="PCRC User Flow"
                  className="w-full h-auto object-contain rounded-xs cursor-pointer"
                  onClick={() =>
                    setActiveImage({
                      src: "/assets/aistudio/PCRC__User_Flow_d9aa4213.png",
                      alt: "PCRC User Flow",
                      title: "PCRC User Flow Mapping"
                    })
                  }
                />
              </div>
            </div>
          </section>

          {/* ========================================================
              10. HERO COMPONENT-SET & VARIANT STATES
             ======================================================== */}
          <section className="space-y-6 pt-6 border-t border-[#D9D0E2]">
            <div className="space-y-2">
              <div className="flex items-center gap-2 font-mono text-xs font-bold tracking-widest text-[#7541B8] uppercase">
                <span>08</span>
                <span>/</span>
                <span>HERO COMPOSITION & MOTION VARIANTS</span>
              </div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#241D31]">
                Hero detail & interactive variant states
              </h2>
            </div>

            <p className="text-sm text-[#241D31] leading-relaxed">
              The hero background was created using a Figma component set with multiple visual states, producing a moving background in the interactive prototype.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <div className="font-mono text-xs font-bold text-[#7541B8] uppercase">Hero Detail Composition</div>
                <div className="bg-[#130D1D] p-2 border border-[#D9D0E2] rounded-sm">
                  <img
                    src="/assets/aistudio/PCRC_HERO_DETAIL_27ea5e2d.png"
                    alt="PCRC Hero Detail"
                    className="w-full h-auto object-contain rounded-xs cursor-pointer"
                    onClick={() =>
                      setActiveImage({
                        src: "/assets/aistudio/PCRC_HERO_DETAIL_27ea5e2d.png",
                        alt: "PCRC Hero Detail",
                        title: "Hero Detail Composition"
                      })
                    }
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="font-mono text-xs font-bold text-[#7541B8] uppercase">Figma Component Set</div>
                <div className="bg-[#130D1D] p-2 border border-[#D9D0E2] rounded-sm">
                  <img
                    src="/assets/aistudio/PCRC_HERO_COMPONENT_SET_b9956fd1.png"
                    alt="PCRC Hero Component Set"
                    className="w-full h-auto object-contain rounded-xs cursor-pointer"
                    onClick={() =>
                      setActiveImage({
                        src: "/assets/aistudio/PCRC_HERO_COMPONENT_SET_b9956fd1.png",
                        alt: "PCRC Hero Component Set",
                        title: "Figma Component Set Overview"
                      })
                    }
                  />
                </div>
              </div>
            </div>
          </section>

          {/* ========================================================
              11. ALBUMS & RELEASES PRESENTATION
             ======================================================== */}
          <section className="space-y-6 pt-6 border-t border-[#D9D0E2]">
            <div className="space-y-2">
              <div className="flex items-center gap-2 font-mono text-xs font-bold tracking-widest text-[#7541B8] uppercase">
                <span>09</span>
                <span>/</span>
                <span>ALBUMS & RELEASES PRESENTATION</span>
              </div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#241D31]">
                Discography showcase & artwork presentation
              </h2>
            </div>

            <p className="text-sm text-[#241D31] leading-relaxed">
              The release section showcases the band's official discography in chronological sequence, giving visitors immediate visual entry points to listen on Spotify, YouTube, or Apple Music.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <div className="font-mono text-xs font-bold text-[#7541B8] uppercase">Release Artwork Grid</div>
                <div className="bg-[#130D1D] p-2 border border-[#D9D0E2] rounded-sm">
                  <img
                    src="/assets/aistudio/PCRC_RELEASE_ARTWORK_GRID_d7c888ac.png"
                    alt="PCRC Release Artwork Grid"
                    className="w-full h-auto object-contain rounded-xs cursor-pointer"
                    onClick={() =>
                      setActiveImage({
                        src: "/assets/aistudio/PCRC_RELEASE_ARTWORK_GRID_d7c888ac.png",
                        alt: "PCRC Release Artwork Grid",
                        title: "Release Artwork Collection"
                      })
                    }
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="font-mono text-xs font-bold text-[#7541B8] uppercase">Releases Section Design</div>
                <div className="bg-[#130D1D] p-2 border border-[#D9D0E2] rounded-sm">
                  <img
                    src="/assets/aistudio/Screenshot_2026-11-06_220123_633c35e4.png"
                    alt="Releases Section Screenshot"
                    className="w-full h-auto object-contain rounded-xs cursor-pointer"
                    onClick={() =>
                      setActiveImage({
                        src: "/assets/aistudio/Screenshot_2026-11-06_220123_633c35e4.png",
                        alt: "Releases Section Screenshot",
                        title: "Albums and Releases Section Layout"
                      })
                    }
                  />
                </div>
              </div>
            </div>
          </section>

          {/* ========================================================
              FULL PAGE WEBSITE OVERVIEW
             ======================================================== */}
          <section className="space-y-6 pt-6 border-t border-[#D9D0E2]">
            <div className="space-y-2">
              <div className="flex items-center gap-2 font-mono text-xs font-bold tracking-widest text-[#7541B8] uppercase">
                <span>10</span>
                <span>/</span>
                <span>FULL WEBSITE PRESENTATION</span>
              </div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#241D31]">
                Complete Single-Page Digital Experience
              </h2>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between font-mono text-xs">
                <span className="font-bold text-[#7541B8] uppercase">Full Desktop Website Layout</span>
                <span className="text-[#6D6578]">High Resolution Snapshot</span>
              </div>
              <div className="relative group bg-[#130D1D] p-2 border border-[#D9D0E2] rounded-sm">
                <img
                  src="/assets/aistudio/pcrc_full_screen_004bffed.png"
                  alt="PCRC Full Screen Website"
                  className="w-full h-auto max-h-[500px] object-cover object-top rounded-xs"
                />
                <button
                  type="button"
                  onClick={() =>
                    setActiveImage({
                      src: "/assets/aistudio/pcrc_full_screen_004bffed.png",
                      alt: "PCRC Full Screen Website",
                      title: "Full Website Desktop View"
                    })
                  }
                  className="absolute bottom-4 right-4 px-3.5 py-2 bg-[#7541B8] hover:bg-[#62329E] text-white font-mono text-xs font-bold rounded-sm shadow-md transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <Maximize2 className="w-4 h-4" />
                  <span>Inspect Full Website Screen</span>
                </button>
              </div>
            </div>
          </section>

          {/* ========================================================
              FOOTER REDESIGN COMPARISON
             ======================================================== */}
          <section className="space-y-6 pt-6 border-t border-[#D9D0E2]">
            <div className="space-y-2">
              <div className="flex items-center gap-2 font-mono text-xs font-bold tracking-widest text-[#7541B8] uppercase">
                <span>11</span>
                <span>/</span>
                <span>FOOTER & CONTACT SECTION REDESIGN</span>
              </div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#241D31]">
                Footer refinement & contact clarity
              </h2>
            </div>

            <p className="text-sm text-[#241D31] leading-relaxed">
              The footer was updated to remove cluttered e-commerce assumptions and replace them with direct, verified contact details for management, bookings, and press inquiries.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <div className="font-mono text-xs font-bold text-[#6D6578] uppercase">Previous Footer Concept</div>
                <div className="bg-[#130D1D] p-2 border border-[#D9D0E2] rounded-sm opacity-80">
                  <img
                    src="/assets/aistudio/old_footer_6e92f1b8.png"
                    alt="Old Footer Concept"
                    className="w-full h-auto object-contain rounded-xs cursor-pointer"
                    onClick={() =>
                      setActiveImage({
                        src: "/assets/aistudio/old_footer_6e92f1b8.png",
                        alt: "Old Footer Concept",
                        title: "Initial Footer Iteration"
                      })
                    }
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="font-mono text-xs font-bold text-[#7541B8] uppercase">Redesigned Promotional Footer</div>
                <div className="bg-[#130D1D] p-2 border border-[#7541B8] rounded-sm">
                  <img
                    src="/assets/aistudio/new_footer_d85b453b.png"
                    alt="New Footer Design"
                    className="w-full h-auto object-contain rounded-xs cursor-pointer"
                    onClick={() =>
                      setActiveImage({
                        src: "/assets/aistudio/new_footer_d85b453b.png",
                        alt: "New Footer Design",
                        title: "Final Promotional Footer Design"
                      })
                    }
                  />
                </div>
              </div>
            </div>
          </section>



          {/* ========================================================
              DESIGN REFLECTION & NEXT STEPS
             ======================================================== */}
          <section className="space-y-6 pt-6 border-t border-[#D9D0E2]">
            <div className="space-y-2">
              <div className="flex items-center gap-2 font-mono text-xs font-bold tracking-widest text-[#7541B8] uppercase">
                <span>12</span>
                <span>/</span>
                <span>DESIGN REFLECTION & FUTURE STEPS</span>
              </div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#241D31]">
                Takeaways & future roadmap
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 bg-[#E7E1EF] border border-[#D9D0E2] rounded-sm space-y-3">
                <div className="font-mono text-xs font-bold text-[#7541B8] uppercase">Key Design Takeaways</div>
                <ul className="text-xs font-mono text-[#241D31] space-y-2">
                  <li>• Expressive visual styling can coexist with readable navigation.</li>
                  <li>• Single-page architectures reduce friction for promotional band sites.</li>
                  <li>• Clear platform labelling builds trust with listeners.</li>
                </ul>
              </div>

              <div className="p-5 bg-[#E7E1EF] border border-[#D9D0E2] rounded-sm space-y-3">
                <div className="font-mono text-xs font-bold text-[#7541B8] uppercase">Future Roadmap</div>
                <ul className="text-xs font-mono text-[#241D31] space-y-2">
                  <li>• Integrate Spotify Web API for live track previews.</li>
                  <li>• Add responsive tour date & ticket status integration.</li>
                  <li>• Refine micro-interactions for album cover hover states.</li>
                </ul>
              </div>
            </div>
          </section>

          {/* FOOTER ACTION CTA */}
          <div className="pt-8 border-t border-[#D9D0E2] flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs font-mono text-[#6D6578]">
              Designed & Crafted by Multidisciplinary Designer
            </div>

            <div className="flex items-center gap-3">
              <a
                href={figmaLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#7541B8] hover:bg-[#62329E] text-white font-mono text-xs font-bold uppercase tracking-wider rounded-sm shadow-md transition-colors"
              >
                <span>Launch Figma Prototype</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 bg-[#E7E1EF] hover:bg-[#D9D0E2] text-[#241D31] font-mono text-xs font-bold uppercase tracking-wider rounded-sm transition-colors cursor-pointer"
              >
                Close Case Study
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* LIGHTBOX MODAL FOR EXPANDING IMAGES */}
      {activeImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-in fade-in duration-150"
          onClick={() => setActiveImage(null)}
        >
          <div
            className="relative max-w-5xl max-h-[90vh] bg-[#0D0914] border border-[#7541B8] rounded-sm p-3 overflow-auto flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full flex items-center justify-between pb-2 mb-2 border-b border-[#7541B8]/40">
              <span className="font-mono text-xs font-bold text-[#f3effa] uppercase tracking-wider">
                {activeImage.title}
              </span>
              <button
                type="button"
                onClick={() => setActiveImage(null)}
                className="p-1 text-[#6D6578] hover:text-white bg-white/10 rounded-sm cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <img
              src={activeImage.src}
              alt={activeImage.alt}
              className="max-w-full max-h-[80vh] object-contain rounded-xs"
            />
          </div>
        </div>
      )}
    </div>
  );
};
