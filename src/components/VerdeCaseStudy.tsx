import React, { useEffect, useState } from "react";
import {
  X,
  ExternalLink,
  ArrowRight,
  Leaf,
  Compass,
  Workflow,
  AlertCircle,
  CheckCircle2,
  Maximize2,
  Play,
  Sun,
  Maximize,
  RefreshCw,
  ShieldAlert,
  Info,
  Globe,
  Sliders,
  Layout,
  BookOpen
} from "lucide-react";

interface VerdeCaseStudyProps {
  onClose: () => void;
}

interface ImageModalState {
  src: string;
  alt: string;
  title: string;
}

export const VerdeCaseStudy: React.FC<VerdeCaseStudyProps> = ({ onClose }) => {
  // Lightbox modal state for inspecting full-resolution diagrams and screenshots
  const [activeImage, setActiveImage] = useState<ImageModalState | null>(null);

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

  const liveProductUrl = "https://bespoke-toffee-06e752.netlify.app/";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-black/85 backdrop-blur-md overflow-hidden animate-in fade-in duration-200"
      onWheel={(e) => e.stopPropagation()}
      onTouchMove={(e) => e.stopPropagation()}
      role="dialog"
      aria-modal="true"
      aria-labelledby="verde-title"
    >
      {/* 
        CASE STUDY CONTAINER — EDITORIAL BOTANICAL CANVAS
        Base Canvas: Warm Linen / Light Sage (#EAEFE8)
        Media & Card Surfaces: Rich Evergreen (#15241C) & Warm Ivory (#F6F4EE)
      */}
      <div
        data-lenis-prevent
        className="relative w-full max-w-5xl h-full max-h-[90dvh] sm:max-h-[92dvh] overflow-y-auto overscroll-y-contain bg-[#EAEFE8] text-[#1A2E23] border border-[#B8C7BA] rounded-sm shadow-2xl select-text"
        style={{
          backgroundImage: `
            radial-gradient(circle at 50% 0%, rgba(27, 59, 43, 0.04) 0%, transparent 60%),
            linear-gradient(to right, rgba(27, 59, 43, 0.04) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(27, 59, 43, 0.04) 1px, transparent 1px)
          `,
          backgroundSize: "100% 100%, 32px 32px, 32px 32px",
        }}
      >
        {/* STICKY TOP ACTION BAR */}
        <div className="sticky top-0 z-40 flex items-center justify-between px-4 sm:px-8 py-3.5 bg-[#EAEFE8]/95 backdrop-blur-md border-b border-[#B8C7BA]">
          <div className="flex items-center gap-2 sm:gap-3">
            <span className="font-mono text-xs font-bold text-[#1B3B2B] tracking-wider uppercase flex items-center gap-1.5">
              <Leaf className="w-4 h-4 text-[#2D5A43]" />
              <span>CASE STUDY // VERDE BOTANICAL UX</span>
            </span>
            <span className="text-[#88A090] hidden sm:inline">·</span>
            <span className="font-display font-bold text-sm text-[#1A2E23] hidden sm:inline">
              VERDE
            </span>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={liveProductUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#1B3B2B] hover:bg-[#2D5A43] text-white font-mono text-xs font-bold uppercase tracking-wider rounded-sm transition-colors shadow-sm"
              title="Open Live VERDE Website"
            >
              <span>Live Website</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 text-[#35483C] hover:text-[#1A2E23] bg-[#D4DFD3] hover:bg-[#C5D5C3] rounded-sm transition-colors cursor-pointer"
              aria-label="Close Case Study"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* QUICK DESKTOP SECTION JUMP NAVIGATION */}
        <nav
          className="hidden md:flex items-center gap-2 px-8 py-2 bg-[#D8E4D6]/80 border-b border-[#B8C7BA] overflow-x-auto text-[11px] font-mono"
          aria-label="Case Study Section Navigation"
        >
          <span className="text-[#2D5A43] font-bold mr-1">JUMP TO:</span>
          {[
            { id: "hero", label: "01 Intro" },
            { id: "preview", label: "02 Live Preview" },
            { id: "overview", label: "03 Overview" },
            { id: "nav", label: "04 Navigation" },
            { id: "modes", label: "05 Discovery Modes" },
            { id: "finder", label: "06 Plant Finder" },
            { id: "collection", label: "07 Collection" },
            { id: "journal", label: "08 Journal" },
            { id: "footer", label: "09 Footer" },
            { id: "ia", label: "10 Architecture" },
            { id: "flows", label: "11 User Flows" },
            { id: "support-map", label: "12 Support Map" },
            { id: "reflection", label: "13 Reflection" },
          ].map((item) => (
            <a
              key={item.id}
              href={`#verde-${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                const target = document.getElementById(`verde-${item.id}`);
                if (target) {
                  target.scrollIntoView({ behavior: "smooth", block: "start" });
                }
              }}
              className="px-2 py-1 text-[#2A4233] hover:text-[#1B3B2B] hover:bg-[#C3D5C1] rounded-xs transition-colors whitespace-nowrap font-medium"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* CASE STUDY CONTENT BODY */}
        <div className="p-4 sm:p-8 md:p-12 space-y-12 sm:space-y-16 max-w-4xl mx-auto">

          {/* ========================================================
              1. HERO / PROJECT INTRODUCTION
             ======================================================== */}
          <header id="verde-hero" className="space-y-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-[#1B3B2B]/10 border border-[#1B3B2B]/20 rounded-xs font-mono text-xs font-bold text-[#1B3B2B] uppercase tracking-wider">
                <Leaf className="w-3.5 h-3.5 text-[#2D5A43]" />
                <span>BOTANICAL DISCOVERY & EDITORIAL UX</span>
              </div>

              <h1 id="verde-title" className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-[#1A2E23] tracking-tight leading-tight">
                VERDE — Designing a calmer way to discover indoor plants
              </h1>

              <p className="text-base sm:text-lg text-[#2A4233] font-sans leading-relaxed pt-1 max-w-3xl">
                An editorial botanical discovery experience connecting indoor plant selection to natural light, care cadence, and spatial fit through a brand-led homepage, 3-step Plant Finder, curated Collection, and Journal.
              </p>
            </div>

            {/* COMPACT PROJECT METADATA CARD */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 sm:p-5 bg-[#15241C] border border-[#263E30] rounded-sm font-mono text-xs text-[#E2EBE4] shadow-md">
              <div>
                <div className="text-[10px] text-[#88A090] uppercase tracking-wider mb-0.5">Project Type</div>
                <div className="font-bold text-white">Self-initiated UX/UI Experience</div>
              </div>
              <div>
                <div className="text-[10px] text-[#88A090] uppercase tracking-wider mb-0.5">Role</div>
                <div className="font-bold text-white">Product Concept & UX/UI Design</div>
              </div>
              <div>
                <div className="text-[10px] text-[#88A090] uppercase tracking-wider mb-0.5">Primary Tools</div>
                <div className="font-bold text-white">Figma, TypeScript, React, Tailwind</div>
              </div>
              <div>
                <div className="text-[10px] text-[#88A090] uppercase tracking-wider mb-0.5">Product Status</div>
                <div className="font-bold text-[#6CB087] flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-[#6CB087]" />
                  <span>Live Deployed Product</span>
                </div>
              </div>
            </div>

            {/* HERO EVIDENTIAL SCREENSHOT */}
            <div className="space-y-2 pt-2">
              <div className="flex items-center justify-between font-mono text-xs text-[#2D5A43]">
                <span className="font-bold text-[#1B3B2B] uppercase">VERDE Homepage Hero Preview</span>
                <span>Representative Captured Frame</span>
              </div>
              <div className="relative group overflow-hidden bg-[#15241C] border border-[#2B4737] rounded-sm p-2 shadow-lg">
                <img
                  src="/assets/aistudio/hero_home_36dde101.png"
                  alt="VERDE Homepage Hero"
                  className="w-full h-auto object-contain rounded-xs"
                />
                <button
                  type="button"
                  onClick={() =>
                    setActiveImage({
                      src: "/assets/aistudio/hero_home_36dde101.png",
                      alt: "VERDE Homepage Hero",
                      title: "VERDE Homepage Hero Section"
                    })
                  }
                  className="absolute bottom-4 right-4 px-3.5 py-2 bg-[#1B3B2B]/90 hover:bg-[#1B3B2B] text-white font-mono text-xs font-bold rounded-sm backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1.5 cursor-pointer shadow-md"
                >
                  <Maximize2 className="w-3.5 h-3.5 text-[#6CB087]" />
                  <span>Inspect Full Resolution</span>
                </button>
              </div>
              <p className="text-[11px] text-[#526B5C] font-mono italic">
                Note: The live Home page features a smooth moving frame-sequence background.
              </p>
            </div>
          </header>

          {/* ========================================================
              2. LIVE WEBSITE PREVIEW (INTERACTIVE IFRAME)
             ======================================================== */}
          <section id="verde-preview" className="w-full min-w-0 space-y-4 pt-6 border-t border-[#B8C7BA]">
            <div className="space-y-1">
              <div className="flex items-center gap-2 font-mono text-xs font-bold tracking-widest text-[#1B3B2B] uppercase">
                <span>02</span>
                <span>/</span>
                <span>LIVE PRODUCT PREVIEW</span>
              </div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#1A2E23]">
                Try the live experience
              </h2>
              <p className="text-sm text-[#35483C]">
                Explore the live deployed product directly below, or open it in a new browser tab.
              </p>
            </div>

            {/* EMBEDDED IFRAME CONTAINER */}
            <div className="relative w-full rounded-sm border border-[#2B4737] overflow-hidden bg-[#15241C] shadow-xl">
              <div className="flex items-center justify-between gap-2 px-3 sm:px-4 py-3 bg-[#0E1A14] border-b border-[#2B4737]">
                <div className="flex items-center gap-2 min-w-0 flex-1">
                  <div className="w-3 h-3 rounded-full bg-red-400/80 shrink-0" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400/80 shrink-0" />
                  <div className="w-3 h-3 rounded-full bg-green-400/80 shrink-0" />
                  <span className="font-mono text-xs text-[#88A090] ml-1 sm:ml-2 font-bold truncate min-w-0 sm:max-w-md">
                    {liveProductUrl}
                  </span>
                </div>
                <a
                  href={liveProductUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 bg-[#1B3B2B] hover:bg-[#2D5A43] text-[#6CB087] hover:text-white font-mono text-[11px] sm:text-xs font-bold uppercase rounded-xs transition-colors"
                >
                  <span>Open Live Site</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="relative w-full min-w-0 min-h-0 h-[70vh] min-h-[480px] sm:h-[600px] md:h-[680px] bg-[#F4F1EA]">
                <iframe
                  src={liveProductUrl}
                  title="VERDE Live Website Interactive Embed"
                  className="block w-full h-full min-w-0 min-h-0 border-none touch-auto"
                  style={{ width: "100%", height: "100%", display: "block" }}
                  loading="eager"
                />
              </div>
            </div>
          </section>

          {/* ========================================================
              3. PROJECT OVERVIEW & DESIGN CHALLENGE
             ======================================================== */}
          <section id="verde-overview" className="space-y-6 pt-6 border-t border-[#B8C7BA]">
            <div className="space-y-2">
              <div className="flex items-center gap-2 font-mono text-xs font-bold tracking-widest text-[#1B3B2B] uppercase">
                <span>03</span>
                <span>/</span>
                <span>PROJECT OVERVIEW</span>
              </div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#1A2E23]">
                Connecting botanical choices to space and lifestyle
              </h2>
            </div>

            <p className="text-sm sm:text-base text-[#2A4233] leading-relaxed">
              VERDE is an editorial botanical discovery experience built around a simple premise: the right plant should fit the person, the space and the way they live. Instead of treating plant discovery as a basic product grid, VERDE connects plant selection to three practical dimensions: natural light, care cadence, and available space.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 bg-[#15241C] border border-[#2B4737] rounded-sm space-y-2 text-[#E2EBE4]">
                <div className="font-mono text-xs font-bold text-[#6CB087] uppercase tracking-wider flex items-center gap-1.5">
                  <ShieldAlert className="w-4 h-4 text-[#C28B5E]" />
                  <span>The Design Premise</span>
                </div>
                <p className="text-xs text-[#C5D4CB] leading-relaxed font-sans">
                  Choosing an indoor plant involves several connected considerations—light conditions, room size, care expectations, placement, and pet safety. Conventional catalogues force visitors to compare these details manually.
                </p>
              </div>

              <div className="p-5 bg-[#15241C] border border-[#2B4737] rounded-sm space-y-2 text-[#E2EBE4]">
                <div className="font-mono text-xs font-bold text-[#6CB087] uppercase tracking-wider flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#6CB087]" />
                  <span>The UX Solution</span>
                </div>
                <p className="text-xs text-[#C5D4CB] leading-relaxed font-sans">
                  Make plant discovery feel calm and considered while helping visitors move from broad inspiration toward an informed plant choice tailored to their real-world environment.
                </p>
              </div>
            </div>
          </section>

          {/* ========================================================
              4. HEADER NAVIGATION & PRIMARY ROUTES
             ======================================================== */}
          <section id="verde-nav" className="space-y-6 pt-6 border-t border-[#B8C7BA]">
            <div className="space-y-2">
              <div className="flex items-center gap-2 font-mono text-xs font-bold tracking-widest text-[#1B3B2B] uppercase">
                <span>04</span>
                <span>/</span>
                <span>HEADER NAVIGATION & PRIMARY ROUTES</span>
              </div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#1A2E23]">
                Four focused entry points
              </h2>
            </div>

            <p className="text-sm text-[#2A4233] leading-relaxed">
              VERDE uses a transparent floating pill header with four primary navigation targets: <strong className="text-[#1A2E23]">Home</strong>, <strong className="text-[#1A2E23]">Collection</strong>, <strong className="text-[#1A2E23]">Find your plant</strong>, and <strong className="text-[#1A2E23]">Journal</strong>.
            </p>

            <div className="space-y-2">
              <div className="font-mono text-xs font-bold text-[#1B3B2B] uppercase">Header Navigation Screenshot</div>
              <div className="relative group bg-[#15241C] p-2 border border-[#2B4737] rounded-sm shadow-md">
                <img
                  src="/assets/aistudio/Header_Navigation_Bar___Primary_Routes_bf71c12d.png"
                  alt="VERDE Header Navigation Bar"
                  className="w-full h-auto object-contain rounded-xs"
                />
                <button
                  type="button"
                  onClick={() =>
                    setActiveImage({
                      src: "/assets/aistudio/Header_Navigation_Bar___Primary_Routes_bf71c12d.png",
                      alt: "VERDE Header Navigation Bar",
                      title: "Header Navigation Bar & Primary Routes"
                    })
                  }
                  className="absolute bottom-4 right-4 px-3 py-1.5 bg-[#1B3B2B]/90 hover:bg-[#1B3B2B] text-white font-mono text-xs font-bold rounded-sm backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1.5 cursor-pointer"
                >
                  <Maximize2 className="w-3.5 h-3.5 text-[#6CB087]" />
                  <span>Inspect Navigation Bar</span>
                </button>
              </div>
            </div>
          </section>

          {/* ========================================================
              5. DISCOVERY MODES DIAGRAM
             ======================================================== */}
          <section id="verde-modes" className="space-y-6 pt-6 border-t border-[#B8C7BA]">
            <div className="space-y-2">
              <div className="flex items-center gap-2 font-mono text-xs font-bold tracking-widest text-[#1B3B2B] uppercase">
                <span>05</span>
                <span>/</span>
                <span>DISCOVERY MODES</span>
              </div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#1A2E23]">
                Guided vs Exploratory discovery paths
              </h2>
            </div>

            <p className="text-sm text-[#2A4233] leading-relaxed">
              Visitors arrive with different needs: some want a guided recommendation quiz based on their room, while others prefer to explore the full botanical archive directly. VERDE accommodates both user mindsets seamlessly.
            </p>

            <div className="space-y-2">
              <div className="font-mono text-xs font-bold text-[#1B3B2B] uppercase">Discovery Modes Overview Diagram</div>
              <div className="relative group bg-[#15241C] p-2 border border-[#2B4737] rounded-sm shadow-md">
                <img
                  src="/assets/aistudio/Discovery_Modes_Diagram__Guided_vs_Exploratory__d154e4c3.png"
                  alt="Discovery Modes Diagram"
                  className="w-full h-auto object-contain rounded-xs"
                />
                <button
                  type="button"
                  onClick={() =>
                    setActiveImage({
                      src: "/assets/aistudio/Discovery_Modes_Diagram__Guided_vs_Exploratory__d154e4c3.png",
                      alt: "Discovery Modes Diagram",
                      title: "Discovery Modes Overview Diagram"
                    })
                  }
                  className="absolute bottom-4 right-4 px-3.5 py-2 bg-[#1B3B2B]/90 hover:bg-[#1B3B2B] text-white font-mono text-xs font-bold rounded-sm backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1.5 cursor-pointer shadow-md"
                >
                  <Maximize2 className="w-3.5 h-3.5 text-[#6CB087]" />
                  <span>Inspect Full Diagram</span>
                </button>
              </div>
            </div>
          </section>

          {/* ========================================================
              6. PLANT FINDER WALKTHROUGH
             ======================================================== */}
          <section id="verde-finder" className="space-y-6 pt-6 border-t border-[#B8C7BA]">
            <div className="space-y-2">
              <div className="flex items-center gap-2 font-mono text-xs font-bold tracking-widest text-[#1B3B2B] uppercase">
                <span>06</span>
                <span>/</span>
                <span>PLANT FINDER WALKTHROUGH</span>
              </div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#1A2E23]">
                Guided 3-step questionnaire: Light → Care → Space
              </h2>
            </div>

            <p className="text-sm text-[#2A4233] leading-relaxed">
              The Plant Finder guides visitors through three practical questions in natural sequential order: <strong className="text-[#1A2E23]">1. Light</strong> (Natural light level), <strong className="text-[#1A2E23]">2. Care</strong> (Watering/maintenance routine), and <strong className="text-[#1A2E23]">3. Space</strong> (Placement & scale), leading directly to matched plant recommendations.
            </p>

            {/* 1. PLANT FINDER VIDEO INTRO */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#1B3B2B] uppercase">
                <Play className="w-4 h-4 text-[#2D5A43]" />
                <span>Plant Finder Introduction Video</span>
              </div>
              <div className="overflow-hidden bg-[#0E1A14] border border-[#2B4737] rounded-sm p-2 shadow-lg">
                <video
                  src="/assets/aistudio/Plant_Finder_Introduction_Screen_1d144b71.mp4"
                  controls
                  playsInline
                  muted
                  loop
                  autoPlay
                  className="w-full h-auto max-h-[480px] object-contain rounded-xs"
                />
              </div>
            </div>

            {/* 2. FINDER STEPS WALKTHROUGH IN SEQUENTIAL ORDER */}
            <div className="space-y-4 pt-2">
              <div className="font-mono text-xs font-bold text-[#1B3B2B] uppercase">Sequential Step-by-Step Questionnaire Screens</div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* STEP 1: LIGHT */}
                <div className="space-y-2">
                  <div className="font-mono text-xs font-bold text-[#2D5A43]">Step 1 / Light Selection</div>
                  <div className="bg-[#15241C] p-1.5 border border-[#2B4737] rounded-sm relative group">
                    <img
                      src="/assets/aistudio/_finder_light_step.png_5b8c28a1.png"
                      alt="Plant Finder Light Step"
                      className="w-full h-auto object-contain rounded-xs cursor-pointer"
                      onClick={() =>
                        setActiveImage({
                          src: "/assets/aistudio/_finder_light_step.png_5b8c28a1.png",
                          alt: "Plant Finder Light Step",
                          title: "Step 1: Natural Light Question"
                        })
                      }
                    />
                  </div>
                  <p className="text-[11px] font-mono text-[#526B5C]">Assesses room exposure: Filtered Sunlight, Balanced Ambient, Subdued Corner.</p>
                </div>

                {/* STEP 2: CARE */}
                <div className="space-y-2">
                  <div className="font-mono text-xs font-bold text-[#2D5A43]">Step 2 / Care Commitment</div>
                  <div className="bg-[#15241C] p-1.5 border border-[#2B4737] rounded-sm relative group">
                    <img
                      src="/assets/aistudio/finder_care_step_7604638a.png"
                      alt="Plant Finder Care Step"
                      className="w-full h-auto object-contain rounded-xs cursor-pointer"
                      onClick={() =>
                        setActiveImage({
                          src: "/assets/aistudio/finder_care_step_7604638a.png",
                          alt: "Plant Finder Care Step",
                          title: "Step 2: Care Cadence Question"
                        })
                      }
                    />
                  </div>
                  <p className="text-[11px] font-mono text-[#526B5C]">Asks for realistic routine: Low maintenance, A little care, or Happy to nurture.</p>
                </div>

                {/* STEP 3: SPACE */}
                <div className="space-y-2">
                  <div className="font-mono text-xs font-bold text-[#2D5A43]">Step 3 / Available Space</div>
                  <div className="bg-[#15241C] p-1.5 border border-[#2B4737] rounded-sm relative group">
                    <img
                      src="/assets/aistudio/finder_space_step_6be6d3ad.png"
                      alt="Plant Finder Space Step"
                      className="w-full h-auto object-contain rounded-xs cursor-pointer"
                      onClick={() =>
                        setActiveImage({
                          src: "/assets/aistudio/finder_space_step_6be6d3ad.png",
                          alt: "Plant Finder Space Step",
                          title: "Step 3: Space & Placement Question"
                        })
                      }
                    />
                  </div>
                  <p className="text-[11px] font-mono text-[#526B5C]">Evaluates room scale & surfaces: Desk/Shelf, On the floor, or Hang/Display.</p>
                </div>

                {/* RESULTS */}
                <div className="space-y-2">
                  <div className="font-mono text-xs font-bold text-[#2D5A43]">Results / Matched Plant Recommendations</div>
                  <div className="bg-[#15241C] p-1.5 border border-[#2B4737] rounded-sm relative group">
                    <img
                      src="/assets/aistudio/finder_results_b3d29ce6.png"
                      alt="Plant Finder Matched Results"
                      className="w-full h-auto object-contain rounded-xs cursor-pointer"
                      onClick={() =>
                        setActiveImage({
                          src: "/assets/aistudio/finder_results_b3d29ce6.png",
                          alt: "Plant Finder Matched Results",
                          title: "Matched Recommendations Screen"
                        })
                      }
                    />
                  </div>
                  <p className="text-[11px] font-mono text-[#526B5C]">Displays tailored matches with % fit score and key care requirements.</p>
                </div>
              </div>
            </div>
          </section>

          {/* ========================================================
              7. COLLECTION WALKTHROUGH
             ======================================================== */}
          <section id="verde-collection" className="space-y-6 pt-6 border-t border-[#B8C7BA]">
            <div className="space-y-2">
              <div className="flex items-center gap-2 font-mono text-xs font-bold tracking-widest text-[#1B3B2B] uppercase">
                <span>07</span>
                <span>/</span>
                <span>COLLECTION WALKTHROUGH</span>
              </div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#1A2E23]">
                Botanical archive & specimen detail panel
              </h2>
            </div>

            <p className="text-sm text-[#2A4233] leading-relaxed">
              The Collection page offers open exploratory browsing through the botanical archive. Visitors can filter specimens by category or open any specimen to inspect its complete light, care, scale, and placement notes.
            </p>

            {/* COLLECTION TOP PAGE & FILTER STRIP */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <div className="font-mono text-xs font-bold text-[#1B3B2B] uppercase">Collection Top / Archive Header</div>
                <div className="bg-[#15241C] p-2 border border-[#2B4737] rounded-sm">
                  <img
                    src="/assets/aistudio/collection___top_page_271474ae.png"
                    alt="Collection Top Page"
                    className="w-full h-auto object-contain rounded-xs cursor-pointer"
                    onClick={() =>
                      setActiveImage({
                        src: "/assets/aistudio/collection___top_page_271474ae.png",
                        alt: "Collection Top Page",
                        title: "Collection Top Page Header"
                      })
                    }
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="font-mono text-xs font-bold text-[#1B3B2B] uppercase">Category Filter Navigation Strip</div>
                <div className="bg-[#15241C] p-2 border border-[#2B4737] rounded-sm">
                  <img
                    src="/assets/aistudio/filter_section_coolection_0b6ebcef.png"
                    alt="Collection Filter Section"
                    className="w-full h-auto object-contain rounded-xs cursor-pointer"
                    onClick={() =>
                      setActiveImage({
                        src: "/assets/aistudio/filter_section_coolection_0b6ebcef.png",
                        alt: "Collection Filter Section",
                        title: "Category Filter Navigation Bar"
                      })
                    }
                  />
                </div>
              </div>
            </div>

            {/* FULL-PAGE COLLECTION PREVIEW */}
            <div className="space-y-2 pt-2">
              <div className="flex items-center justify-between font-mono text-xs">
                <span className="font-bold text-[#1B3B2B] uppercase">Full Collection Botanical Archive Page</span>
                <span className="text-[#526B5C]">Full Length Capture</span>
              </div>
              <div className="relative group bg-[#15241C] p-2 border border-[#2B4737] rounded-sm">
                <img
                  src="/assets/aistudio/collection_full_page_17b1101a.jpeg"
                  alt="Full Collection Page"
                  className="w-full h-auto max-h-[480px] object-cover object-top rounded-xs"
                />
                <button
                  type="button"
                  onClick={() =>
                    setActiveImage({
                      src: "/assets/aistudio/collection_full_page_17b1101a.jpeg",
                      alt: "Full Collection Page",
                      title: "Full Botanical Collection Archive"
                    })
                  }
                  className="absolute bottom-4 right-4 px-3.5 py-2 bg-[#1B3B2B] hover:bg-[#2D5A43] text-white font-mono text-xs font-bold rounded-sm shadow-md transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <Maximize2 className="w-4 h-4 text-[#6CB087]" />
                  <span>Inspect Full Collection Page</span>
                </button>
              </div>
            </div>

            {/* SPECIMEN DETAIL PANEL COMPARISON */}
            <div className="space-y-2 pt-2">
              <div className="font-mono text-xs font-bold text-[#1B3B2B] uppercase">Specimen Detail Panel Interactions</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <div className="font-mono text-[11px] text-[#2D5A43]">Specimen Detail Panel (Portrait View)</div>
                  <div className="bg-[#15241C] p-2 border border-[#2B4737] rounded-sm">
                    <img
                      src="/assets/aistudio/Screenshot_2026-11-07_102745_f1e1374d.png"
                      alt="Specimen Detail Panel"
                      className="w-full h-auto object-contain rounded-xs cursor-pointer"
                      onClick={() =>
                        setActiveImage({
                          src: "/assets/aistudio/Screenshot_2026-11-07_102745_f1e1374d.png",
                          alt: "Specimen Detail Panel",
                          title: "Specimen Detail Panel View"
                        })
                      }
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="font-mono text-[11px] text-[#2D5A43]">Collection Page with Open Detail Slide-Over</div>
                  <div className="bg-[#15241C] p-2 border border-[#2B4737] rounded-sm">
                    <img
                      src="/assets/aistudio/Screenshot_2026-11-07_102643_d5d77555.png"
                      alt="Collection Page with Open Panel"
                      className="w-full h-auto object-contain rounded-xs cursor-pointer"
                      onClick={() =>
                        setActiveImage({
                          src: "/assets/aistudio/Screenshot_2026-11-07_102643_d5d77555.png",
                          alt: "Collection Page with Open Panel",
                          title: "Collection Page with Open Panel Context"
                        })
                      }
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ========================================================
              8. JOURNAL WALKTHROUGH
             ======================================================== */}
          <section id="verde-journal" className="space-y-6 pt-6 border-t border-[#B8C7BA]">
            <div className="space-y-2">
              <div className="flex items-center gap-2 font-mono text-xs font-bold tracking-widest text-[#1B3B2B] uppercase">
                <span>08</span>
                <span>/</span>
                <span>EDITORIAL JOURNAL</span>
              </div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#1A2E23]">
                "Living with Light" botanical articles & care notes
              </h2>
            </div>

            <p className="text-sm text-[#2A4233] leading-relaxed">
              The Journal section provides editorial stories and botanical knowledge under issue themes like "Living with Light". Articles offer practical guidance on light placement, humidity, and plant physiology.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <div className="font-mono text-xs font-bold text-[#1B3B2B] uppercase">Full Journal Page Capture</div>
                <div className="relative group bg-[#15241C] p-2 border border-[#2B4737] rounded-sm">
                  <img
                    src="/assets/aistudio/journal_full_page_b4142e32.jpeg"
                    alt="Full Journal Page"
                    className="w-full h-auto max-h-[380px] object-cover object-top rounded-xs"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setActiveImage({
                        src: "/assets/aistudio/journal_full_page_b4142e32.jpeg",
                        alt: "Full Journal Page",
                        title: "Full Journal Page Layout"
                      })
                    }
                    className="absolute bottom-4 right-4 px-3 py-1.5 bg-[#1B3B2B] hover:bg-[#2D5A43] text-white font-mono text-xs font-bold rounded-sm shadow-md transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    <Maximize2 className="w-3.5 h-3.5 text-[#6CB087]" />
                    <span>Inspect Journal</span>
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <div className="font-mono text-xs font-bold text-[#1B3B2B] uppercase">Editorial Article Modal / Card</div>
                <div className="bg-[#15241C] p-2 border border-[#2B4737] rounded-sm">
                  <img
                    src="/assets/aistudio/journal_card_847dadd4.png"
                    alt="Journal Article Card"
                    className="w-full h-auto object-contain rounded-xs cursor-pointer"
                    onClick={() =>
                      setActiveImage({
                        src: "/assets/aistudio/journal_card_847dadd4.png",
                        alt: "Journal Article Card",
                        title: "Journal Article Detail View"
                      })
                    }
                  />
                </div>
              </div>
            </div>
          </section>

          {/* ========================================================
              9. FOOTER SECTION
             ======================================================== */}
          <section id="verde-footer" className="space-y-6 pt-6 border-t border-[#B8C7BA]">
            <div className="space-y-2">
              <div className="flex items-center gap-2 font-mono text-xs font-bold tracking-widest text-[#1B3B2B] uppercase">
                <span>09</span>
                <span>/</span>
                <span>FOOTER & BRAND CLOSING</span>
              </div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#1A2E23]">
                Footer & brand messaging
              </h2>
            </div>

            <p className="text-sm text-[#2A4233] leading-relaxed">
              The VERDE footer reinforces the brand philosophy ("Plants for better spaces"), provides quick route links, and offers a newsletter signup for seasonal dispatches.
            </p>

            <div className="space-y-2">
              <div className="font-mono text-xs font-bold text-[#1B3B2B] uppercase">VERDE Footer Screenshot</div>
              <div className="bg-[#15241C] p-2 border border-[#2B4737] rounded-sm shadow-md">
                <img
                  src="/assets/aistudio/footer_9db06c67.png"
                  alt="VERDE Footer"
                  className="w-full h-auto object-contain rounded-xs cursor-pointer"
                  onClick={() =>
                    setActiveImage({
                      src: "/assets/aistudio/footer_9db06c67.png",
                      alt: "VERDE Footer",
                      title: "VERDE Footer & Brand Closing"
                    })
                  }
                />
              </div>
            </div>
          </section>

          {/* ========================================================
              10. INFORMATION ARCHITECTURE
             ======================================================== */}
          <section id="verde-ia" className="space-y-6 pt-6 border-t border-[#B8C7BA]">
            <div className="space-y-2">
              <div className="flex items-center gap-2 font-mono text-xs font-bold tracking-widest text-[#1B3B2B] uppercase">
                <span>10</span>
                <span>/</span>
                <span>INFORMATION ARCHITECTURE</span>
              </div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#1A2E23]">
                Information Architecture Map
              </h2>
            </div>

            <p className="text-sm text-[#2A4233] leading-relaxed">
              Organising VERDE around two complementary discovery routes—Guided matching (Finder) and open exploration (Collection)—connected to a four-route site structure.
            </p>

            <div className="space-y-2">
              <div className="font-mono text-xs font-bold text-[#1B3B2B] uppercase">Information Architecture Diagram</div>
              <div className="relative group bg-[#15241C] p-2 border border-[#2B4737] rounded-sm shadow-md">
                <img
                  src="/assets/aistudio/VERDE_Information_Architecture_Map_c47f6915.png"
                  alt="VERDE Information Architecture Map"
                  className="w-full h-auto object-contain rounded-xs"
                />
                <button
                  type="button"
                  onClick={() =>
                    setActiveImage({
                      src: "/assets/aistudio/VERDE_Information_Architecture_Map_c47f6915.png",
                      alt: "VERDE Information Architecture Map",
                      title: "VERDE Information Architecture Diagram"
                    })
                  }
                  className="absolute bottom-4 right-4 px-3.5 py-2 bg-[#1B3B2B]/90 hover:bg-[#1B3B2B] text-white font-mono text-xs font-bold rounded-sm backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1.5 cursor-pointer shadow-md"
                >
                  <Maximize2 className="w-3.5 h-3.5 text-[#6CB087]" />
                  <span>Inspect Full Diagram</span>
                </button>
              </div>
            </div>
          </section>

          {/* ========================================================
              11. USER FLOWS
             ======================================================== */}
          <section id="verde-flows" className="space-y-6 pt-6 border-t border-[#B8C7BA]">
            <div className="space-y-2">
              <div className="flex items-center gap-2 font-mono text-xs font-bold tracking-widest text-[#1B3B2B] uppercase">
                <span>11</span>
                <span>/</span>
                <span>USER FLOWS</span>
              </div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#1A2E23]">
                Plant Discovery User Flow
              </h2>
            </div>

            <p className="text-sm text-[#2A4233] leading-relaxed">
              Mapping out both Guided Discovery and Exploratory Discovery paths leading to informed plant selection.
            </p>

            <div className="space-y-2">
              <div className="font-mono text-xs font-bold text-[#1B3B2B] uppercase">User Flow Diagram</div>
              <div className="relative group bg-[#15241C] p-2 border border-[#2B4737] rounded-sm shadow-md">
                <img
                  src="/assets/aistudio/VERDE_Plant_Discovery_User_Flow_0eddf473.png"
                  alt="VERDE Plant Discovery User Flow"
                  className="w-full h-auto object-contain rounded-xs"
                />
                <button
                  type="button"
                  onClick={() =>
                    setActiveImage({
                      src: "/assets/aistudio/VERDE_Plant_Discovery_User_Flow_0eddf473.png",
                      alt: "VERDE Plant Discovery User Flow",
                      title: "Plant Discovery User Flow Diagram"
                    })
                  }
                  className="absolute bottom-4 right-4 px-3.5 py-2 bg-[#1B3B2B]/90 hover:bg-[#1B3B2B] text-white font-mono text-xs font-bold rounded-sm backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1.5 cursor-pointer shadow-md"
                >
                  <Maximize2 className="w-3.5 h-3.5 text-[#6CB087]" />
                  <span>Inspect Full User Flow</span>
                </button>
              </div>
            </div>
          </section>

          {/* ========================================================
              12. SUPPORT MAP
             ======================================================== */}
          <section id="verde-support-map" className="space-y-6 pt-6 border-t border-[#B8C7BA]">
            <div className="space-y-2">
              <div className="flex items-center gap-2 font-mono text-xs font-bold tracking-widest text-[#1B3B2B] uppercase">
                <span>12</span>
                <span>/</span>
                <span>SUPPORT MAP</span>
              </div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#1A2E23]">
                From user concerns to interface decisions
              </h2>
            </div>

            <p className="text-sm text-[#2A4233] leading-relaxed">
              How VERDE translates common visitor questions regarding light, care, space, and botanical guidance into explicit interface patterns.
            </p>

            <div className="space-y-2">
              <div className="font-mono text-xs font-bold text-[#1B3B2B] uppercase">Plant Discovery Support Map</div>
              <div className="relative group bg-[#15241C] p-2 border border-[#2B4737] rounded-sm shadow-md">
                <img
                  src="/assets/aistudio/Verde_Plant_Discovery_Support_Map_b383db78.png"
                  alt="Verde Plant Discovery Support Map"
                  className="w-full h-auto object-contain rounded-xs"
                />
                <button
                  type="button"
                  onClick={() =>
                    setActiveImage({
                      src: "/assets/aistudio/Verde_Plant_Discovery_Support_Map_b383db78.png",
                      alt: "Verde Plant Discovery Support Map",
                      title: "Plant Discovery Support Map"
                    })
                  }
                  className="absolute bottom-4 right-4 px-3.5 py-2 bg-[#1B3B2B]/90 hover:bg-[#1B3B2B] text-white font-mono text-xs font-bold rounded-sm backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1.5 cursor-pointer shadow-md"
                >
                  <Maximize2 className="w-3.5 h-3.5 text-[#6CB087]" />
                  <span>Inspect Support Map</span>
                </button>
              </div>
            </div>
          </section>



          {/* ========================================================
              14. REFLECTION & NEXT STEPS
             ======================================================== */}
          <section id="verde-reflection" className="space-y-6 pt-6 border-t border-[#B8C7BA]">
            <div className="space-y-2">
              <div className="flex items-center gap-2 font-mono text-xs font-bold tracking-widest text-[#1B3B2B] uppercase">
                <span>13</span>
                <span>/</span>
                <span>REFLECTION & FUTURE VALIDATION</span>
              </div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#1A2E23]">
                Botanical UX reflection
              </h2>
            </div>

            <div className="p-6 bg-[#15241C] border border-[#2B4737] rounded-sm space-y-3 text-[#E2EBE4]">
              <blockquote className="font-sans text-sm sm:text-base text-[#E2EBE4] leading-relaxed italic">
                “VERDE explores how a product catalogue can become a more supportive discovery experience by connecting environmental fit, care expectations and spatial context. Making plant selection feel calm and considered creates a more intentional relationship between people, their spaces, and nature.”
              </blockquote>
            </div>

            {/* FOOTER CLOSE ACTION */}
            <div className="pt-6 border-t border-[#B8C7BA] flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="text-xs font-mono text-[#2D5A43]">
                VERDE Case Study · End of Presentation
              </span>
              <button
                type="button"
                onClick={onClose}
                className="w-full sm:w-auto px-6 py-3 bg-[#1B3B2B] hover:bg-[#2D5A43] text-white font-mono text-xs font-bold uppercase tracking-wider rounded-sm transition-colors cursor-pointer text-center"
              >
                Close Case Study
              </button>
            </div>
          </section>

        </div>
      </div>

      {/* ========================================================
          LIGHTBOX MODAL FOR INSPECTING ASSETS IN FULL RESOLUTION
         ======================================================== */}
      {activeImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-in fade-in duration-150"
          onClick={() => setActiveImage(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="relative max-w-5xl max-h-[90vh] bg-[#0E1A14] border border-[#2B4737] rounded-sm p-3 overflow-auto flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full flex items-center justify-between pb-2 mb-2 border-b border-[#2B4737]">
              <span className="font-mono text-xs font-bold text-[#E2EBE4] uppercase tracking-wider">
                {activeImage.title}
              </span>
              <button
                type="button"
                onClick={() => setActiveImage(null)}
                className="p-1 text-zinc-400 hover:text-white bg-white/10 rounded-sm cursor-pointer"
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
