import React, { useLayoutEffect, useRef, useState, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ArrowLeft, X, Sparkles, Eye } from "lucide-react";
// @ts-ignore - Official React Bits Folder component
import Folder from "./Folder/Folder";

gsap.registerPlugin(ScrollTrigger);

export interface HtmlCssProject {
  id: string; // "butterfly" | "last-tide"
  number: string;
  title: string;
  subtitle: string;
  description: string;
  category: string;
  tags: string[];
  overview: string;
  visualDirection: {
    title: string;
    description: string;
  }[];
  interactionMotion: string;
  technicalExploration: {
    label: string;
    value: string;
  }[];
}

const PROJECTS: HtmlCssProject[] = [
  {
    id: "butterfly",
    number: "01",
    title: "Butterfly After the Rain",
    subtitle: "An atmospheric experiment in turning characters into a living environment.",
    description:
      "An atmospheric digital environment where ASCII characters transform into a living world of rain, light, reflections and movement.",
    category: "ASCII ART / CREATIVE CODING",
    tags: ["HTML5", "CSS3", "JavaScript", "ASCII Animation", "Generative Canvas"],
    overview:
      "This experiment explores how an environment can be constructed through text-based visual elements. The aim is to create an atmospheric digital world using ASCII characters, light, colour and movement.",
    visualDirection: [
      {
        title: "Atmospheric Environment",
        description:
          "Dense character matrix creating humidity, drifting mist, and deep ambient air density across the frame.",
      },
      {
        title: "Rain & Environmental Details",
        description:
          "Directional streaks of falling typography simulating downpours, water droplets, and surface ripples.",
      },
      {
        title: "Light, Reflections & Depth",
        description:
          "Subtle luminescence gradients layered behind text glyphs, simulating diffused sunlight breaking through rainfall.",
      },
      {
        title: "Organic Visual Composition",
        description:
          "Delicate wing forms articulated through varying typographic weight, density, and natural fluttering timing.",
      },
    ],
    interactionMotion:
      "The scene uses animated visual elements to create a sense of movement and atmosphere. The interaction and motion are central to experiencing the environment.",
    technicalExploration: [
      { label: "Core Architecture", value: "Semantic HTML5, Vanilla JavaScript DOM canvas" },
      { label: "Styling & Motion", value: "Modular CSS3 Keyframes, GPU-accelerated transforms" },
      { label: "Typographic Grid", value: "Monospaced character coordinates & dynamic sizing" },
      { label: "Deployment", value: "Embedded interactive canvas & standalone viewport" },
    ],
  },
  {
    id: "last-tide",
    number: "02",
    title: "The Last Tide",
    subtitle: "An interactive experiment exploring a sinking boat and the movement of the ocean.",
    description:
      "An interactive ASCII experiment exploring a sinking boat, moving water and a changing ocean environment.",
    category: "ASCII ART / INTERACTIVE EXPERIMENT",
    tags: ["HTML5", "CSS3", "JavaScript", "Interactive Waves", "State Trigger"],
    overview:
      "The Last Tide is an experimental digital scene built around a solitary boat and an animated ocean environment. The experience explores movement, interaction and atmosphere through ASCII visuals.",
    visualDirection: [
      {
        title: "Dark Blue Ocean Environment",
        description:
          "Deep maritime palette fading into abyss-black character strata, setting a solitary, introspective tone.",
      },
      {
        title: "Gradient Water",
        description:
          "Layered wave crests formed by fluctuating character strings, simulating tidal swell and crest foam.",
      },
      {
        title: "Shooting-Star Details",
        description:
          "Transient luminous streaks darting across the upper celestial character grid at randomized intervals.",
      },
      {
        title: "Atmospheric Depth & Composition",
        description:
          "Silhouetted vessel anchored against vast oceanic negative space, creating strong narrative tension.",
      },
    ],
    interactionMotion:
      "The boat acts as the central interactive element. Clicking it triggers its movement and a large wave sequence, transforming the surrounding environment.",
    technicalExploration: [
      { label: "Core Architecture", value: "Lightweight HTML document & procedural loop" },
      { label: "Interactive Triggers", value: "Event-driven state mutation & wave sequencing" },
      { label: "Fluid Simulation", value: "Mathematical sine-wave character displacement" },
      { label: "Deployment", value: "Embedded interactive canvas & standalone viewport" },
    ],
  },
];

export const HtmlCssSection: React.FC = () => {
  // Returns the static HTML path for each ASCII project
  const getAsciiSrc = (projectId: string): string =>
    projectId === "last-tide"
      ? "/ascii/sinking-ship/index.html"
      : "/ascii/after-the-rain/index.html";

  const sectionRef = useRef<HTMLDivElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  // Responsive folder scale factor (reduced by ~23% overall for optimal viewport fit)
  const [folderSize, setFolderSize] = useState<number>(2.45);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 480) {
        setFolderSize(1.45); // ~324px on mobile for crisp, legible previews
      } else if (window.innerWidth < 768) {
        setFolderSize(1.85); // ~414px on tablet
      } else {
        setFolderSize(2.45); // ~548px on desktop (reduced by ~23% from 3.2)
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Active case study modal state
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  const activeProject = PROJECTS.find((p) => p.id === activeProjectId);

  // Close modal on Escape key & manage body scroll
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveProjectId(null);
      }
    };

    if (activeProjectId) {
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
  }, [activeProjectId]);

  // GSAP ScrollTrigger intro entrance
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

      // 1. Introduction reveals smoothly
      if (introRef.current) {
        tl.fromTo(
          introRef.current,
          { opacity: 0, y: 35 },
          { opacity: 1, y: 0, duration: 0.75, ease: "power2.out" }
        );
      }

      // 2. Orange divider line draws across from left to right
      if (lineRef.current) {
        tl.fromTo(
          lineRef.current,
          { scaleX: 0, transformOrigin: "left center" },
          { scaleX: 1, duration: 0.85, ease: "power2.inOut" },
          "-=0.3"
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleNextProject = () => {
    if (!activeProjectId) return;
    const currentIndex = PROJECTS.findIndex((p) => p.id === activeProjectId);
    const nextIndex = (currentIndex + 1) % PROJECTS.length;
    setActiveProjectId(PROJECTS[nextIndex].id);
  };

  const handlePrevProject = () => {
    if (!activeProjectId) return;
    const currentIndex = PROJECTS.findIndex((p) => p.id === activeProjectId);
    const prevIndex = (currentIndex - 1 + PROJECTS.length) % PROJECTS.length;
    setActiveProjectId(PROJECTS[prevIndex].id);
  };

  return (
    <section
      id="html-css"
      ref={sectionRef}
      className="relative w-full pt-20 sm:pt-24 pb-32 px-4 sm:px-8 md:px-12 lg:px-16 flex flex-col items-center justify-start overflow-hidden select-none text-[#171717]"
      aria-label="HTML and CSS Design Interactive Experiments"
    >
      {/* 
        BACKGROUND: STUDIO DARK SQUARE GRID
        Consistent warm off-white (#F5F4EF) with dark 30px grid pattern.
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
      <div className="relative z-10 w-full max-w-6xl flex flex-col items-center">
        {/* ========================================================
            1. SECTION INTRODUCTION
            Editorial, confident, and structured:
            - Main heading: HTML / CSS DESIGN
            - Supporting text: "Creative coding, interactive experiments and visual storytelling."
            - Subsection label: INTERACTIVE EXPERIMENTS
            - Main statement: "Small worlds. Different realities."
            - Description: "Two experiments exploring atmosphere, motion and interaction through code."
           ======================================================== */}
        <div ref={introRef} className="w-full flex flex-col items-center text-center mb-12 sm:mb-16">
          {/* Main Heading */}
          <div className="w-full flex items-center justify-center mb-2 sm:mb-3">
            <h2
              className="font-display font-black tracking-tighter text-[#E52222] uppercase leading-none"
              style={{
                fontSize: "clamp(2rem, 5.5vw, 4.25rem)",
                textShadow: "0 1px 0 rgba(0,0,0,0.05)",
              }}
            >
              HTML / CSS DESIGN
            </h2>
          </div>

          {/* Supporting Intro Text */}
          <p className="font-space text-sm sm:text-base md:text-lg text-neutral-600 font-medium tracking-tight mb-6 sm:mb-8 max-w-2xl mx-auto">
            Creative coding, interactive experiments and visual storytelling.
          </p>

          {/* Editorial Two-Column Statement Banner */}
          <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6 pt-4 border-t border-neutral-300/80 items-start">
            <div className="md:col-span-4 flex flex-col items-start">
              <span className="font-mono-ibm text-xs sm:text-sm font-semibold tracking-widest text-[#E52222] uppercase flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#E52222] inline-block animate-pulse" />
                INTERACTIVE EXPERIMENTS
              </span>
            </div>

            <div className="md:col-span-8 flex flex-col items-start">
              <h3 className="font-display font-extrabold text-xl sm:text-2xl md:text-3xl tracking-tight text-[#171717] leading-tight mb-2">
                “Small worlds. Different realities.”
              </h3>
              <p className="font-space text-xs sm:text-sm text-neutral-600 max-w-xl leading-relaxed">
                Two experiments exploring atmosphere, motion and interaction through code.
              </p>
            </div>
          </div>
        </div>

        {/* ========================================================
            2. SCROLL-REVEAL DIVIDER LINE WITH ORANGE MARKERS
            Thin horizontal orange line drawing across with marker accents.
           ======================================================== */}
        <div className="relative w-full mb-10 sm:mb-12">
          <div
            ref={lineRef}
            className="w-full h-[2px] bg-[#FF5500] relative"
            style={{
              boxShadow: "0 0 10px rgba(255, 85, 0, 0.3)",
            }}
          >
            <div className="absolute left-0 -top-1 w-2.5 h-2.5 bg-[#FF5500] rounded-[1px]" />
            <div className="absolute left-1/2 -translate-x-1/2 -top-1 w-2.5 h-2.5 bg-[#FF5500] rounded-[1px]" />
            <div className="absolute right-0 -top-1 w-2.5 h-2.5 bg-[#FF5500] rounded-[1px]" />
          </div>
        </div>

        {/* ========================================================
            3. OFFICIAL REACT BITS FOLDER COMPONENT
            Proportionally scaled down by ~23% (size={folderSize}):
            - Mode="flap"
            - Variant="solid"
            - Color="#EAB308" (vibrant golden yellow)
            - PaperColor="#F8F5ED"
            - Label="HTML / CSS PROJECTS"
            - Layout="spread"
            - OpenOn="click"
            - Theme="light"
            - Draggable={false}
           ======================================================== */}
        <div className="w-full flex flex-col items-center justify-center min-h-[440px] sm:min-h-[520px] md:min-h-[560px] pb-16 sm:pb-20 relative z-10">
          <Folder
            mode="flap"
            variant="solid"
            color="#EAB308"
            paperColor="#F8F5ED"
            label="HTML / CSS PROJECTS"
            layout="spread"
            openOn="click"
            theme="light"
            draggable={false}
            size={folderSize}
            itemSize={0.55}
            onItemClick={(item: any, index: number) => {
              if (PROJECTS[index]) {
                setActiveProjectId(PROJECTS[index].id);
              }
            }}
          >
            {PROJECTS.map((project) => (
              <div
                key={project.id}
                className="w-full h-full p-2 sm:p-4.5 flex flex-col justify-between bg-[#F8F5ED] text-[#171717] select-none cursor-pointer group overflow-hidden"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveProjectId(project.id);
                }}
              >
                {/* Header */}
                <div className="w-full flex items-center justify-between pb-1 sm:pb-1.5 border-b border-neutral-300/80 mb-1 sm:mb-1.5">
                  <span className="font-display font-black text-sm sm:text-xl text-[#E52222]">
                    {project.number}
                  </span>
                  <span className="font-mono-ibm text-[7.5px] sm:text-[9.5px] font-semibold text-neutral-500 uppercase bg-neutral-200/70 px-1.5 sm:px-2 py-0.5 rounded-[1px]">
                    {project.category}
                  </span>
                </div>

                {/* Preview Slot Container */}
                <div className="relative w-full aspect-[4/3] sm:aspect-[16/10] bg-neutral-900 rounded-[2px] overflow-hidden flex items-center justify-center p-0 sm:p-2.5 border border-neutral-800 my-1 sm:my-1.5 group-hover:border-[#FF5500]/40 transition-colors">
                  <img
                    src={
                      project.id === "last-tide"
                        ? "/assets/aistudio/image_fc29bdad.png"
                        : "/assets/aistudio/image_9cb09ee5.png"
                    }
                    alt={project.title}
                    className="w-full h-full object-cover object-center rounded-[1px]"
                    loading="lazy"
                  />

                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center pointer-events-none z-20">
                    <span className="font-space text-[9.5px] font-semibold uppercase text-white bg-[#FF5500] px-2 py-0.5 rounded-[1px] flex items-center gap-1 shadow">
                      <Eye className="w-3 h-3" /> View
                    </span>
                  </div>
                </div>

                {/* Details */}
                <div className="flex-1 flex flex-col justify-between pt-0.5 sm:pt-1 min-h-0">
                  <div>
                    <h4 className="font-display font-extrabold text-[11px] sm:text-sm text-[#171717] leading-tight mb-0.5 group-hover:text-[#E52222] transition-colors line-clamp-1 sm:line-clamp-none">
                      {project.title}
                    </h4>
                    <p className="font-space text-[9px] sm:text-[11px] text-neutral-600 line-clamp-1 sm:line-clamp-2 leading-snug">
                      {project.description}
                    </p>
                  </div>

                  <div className="pt-1 sm:pt-1.5 border-t border-neutral-300/60 flex items-center justify-between mt-1 sm:mt-1.5">
                    <div className="flex items-center gap-1 flex-wrap">
                      {project.tags.slice(0, 2).map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="font-mono-ibm text-[8.5px] text-neutral-500 bg-neutral-200/50 px-1.5 py-0.5 rounded-[1px]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveProjectId(project.id);
                      }}
                      className="font-space font-semibold text-[10px] text-[#FF5500] hover:text-[#E52222] flex items-center gap-1 group/btn"
                      aria-label={`Explore project ${project.title}`}
                    >
                      <span>Explore Project</span>
                      <ArrowRight className="w-3 h-3 transform group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </Folder>
        </div>
      </div>

      {/* ========================================================
          4 & 5. INTERNAL CASE STUDY VIEW (OVERLAY / MODAL)
          Complete dedicated project-detail view for each experiment
         ======================================================== */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-black/85 backdrop-blur-md overflow-hidden animate-in fade-in duration-200"
          onClick={() => setActiveProjectId(null)}
          onWheel={(e) => e.stopPropagation()}
          onTouchMove={(e) => e.stopPropagation()}
        >
          <div
            data-lenis-prevent
            className="relative w-full max-w-5xl h-full max-h-[90dvh] sm:max-h-[92dvh] overflow-y-auto overscroll-y-contain bg-[#FAF9F5] border border-neutral-300 rounded-sm shadow-2xl text-[#171717] flex flex-col select-text"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Sticky Navigation Bar */}
            <div className="sticky top-0 z-50 w-full bg-[#FAF9F5]/95 backdrop-blur-md border-b border-neutral-300 px-4 sm:px-8 py-3.5 sm:py-4 flex items-center justify-between shadow-sm shrink-0">
              <button
                type="button"
                onClick={() => setActiveProjectId(null)}
                className="font-space font-medium text-xs sm:text-sm text-neutral-700 hover:text-[#E52222] flex items-center gap-2 cursor-pointer transition-colors"
              >
                <ArrowLeft className="w-4 h-4 text-[#FF5500]" />
                <span>Back to Experiments</span>
              </button>

              <div className="flex items-center gap-2 sm:gap-3">
                <button
                  type="button"
                  onClick={handlePrevProject}
                  className="font-mono-ibm text-xs px-2.5 py-1 rounded border border-neutral-300 hover:border-neutral-500 hover:bg-neutral-100 text-neutral-700 transition-colors cursor-pointer"
                  title="Previous Experiment"
                >
                  Prev
                </button>
                <span className="font-mono-ibm text-xs text-neutral-400">
                  {activeProject.number} / 02
                </span>
                <button
                  type="button"
                  onClick={handleNextProject}
                  className="font-mono-ibm text-xs px-2.5 py-1 rounded border border-neutral-300 hover:border-neutral-500 hover:bg-neutral-100 text-neutral-700 transition-colors cursor-pointer"
                  title="Next Experiment"
                >
                  Next
                </button>

                <button
                  type="button"
                  onClick={() => setActiveProjectId(null)}
                  className="p-1.5 ml-2 rounded-full hover:bg-neutral-200 text-neutral-600 hover:text-black transition-colors cursor-pointer"
                  aria-label="Close Case Study"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Main Case Study Article Body */}
            <div className="p-6 sm:p-10 md:p-14 text-[#171717] flex flex-col gap-12 sm:gap-16 flex-1 min-h-0">
              {/* HERO SECTION */}
              <div className="flex flex-col items-start border-b border-neutral-300/80 pb-10">
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-mono-ibm text-xs font-bold tracking-widest text-[#FF5500] uppercase bg-[#FF5500]/10 px-2.5 py-1 rounded-[1px]">
                    EXPERIMENT {activeProject.number}
                  </span>
                  <span className="font-mono-ibm text-xs text-neutral-500 uppercase">
                    {activeProject.category}
                  </span>
                </div>

                <h1
                  id="case-study-title"
                  className="font-display font-black text-3xl sm:text-5xl md:text-6xl text-[#171717] tracking-tighter leading-tight mb-4"
                >
                  {activeProject.title}
                </h1>

                <p className="font-space text-base sm:text-xl text-neutral-600 max-w-3xl leading-relaxed mb-8">
                  {activeProject.subtitle}
                </p>

                <div className="relative w-full h-[320px] sm:h-auto sm:aspect-[16/9] bg-neutral-950 rounded-[2px] border border-neutral-800 overflow-hidden shadow-inner">
                  <iframe
                    src={getAsciiSrc(activeProject.id)}
                    className="absolute inset-0 w-full h-full border-0"
                    title={activeProject.title}
                    allow="fullscreen"
                    id={`case_study_hero_${activeProject.id}`}
                    data-slot={`case_study_hero_${activeProject.id}`}
                  />
                </div>
              </div>

              {/* OVERVIEW */}
              <div className="flex flex-col items-start">
                <span className="font-mono-ibm text-xs font-semibold tracking-widest text-[#E52222] uppercase mb-3">
                  // 01. OVERVIEW
                </span>
                <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#171717] tracking-tight mb-4">
                  Project Overview
                </h2>
                <p className="font-space text-base sm:text-lg text-neutral-700 leading-relaxed max-w-3xl">
                  {activeProject.overview}
                </p>
              </div>

              {/* ART DIRECTION */}
              <div className="flex flex-col items-start border-t border-neutral-300/80 pt-10">
                <span className="font-mono-ibm text-xs font-semibold tracking-widest text-[#E52222] uppercase mb-3">
                  // 02. ART DIRECTION
                </span>
                <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#171717] tracking-tight mb-6">
                  Visual Direction
                </h2>

                <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
                  {activeProject.visualDirection.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-5 sm:p-6 bg-white border border-neutral-200 rounded-[2px] shadow-sm flex flex-col"
                    >
                      <span className="font-mono-ibm text-[11px] font-bold text-[#FF5500] tracking-wider mb-2">
                        POINT {idx + 1}
                      </span>
                      <h3 className="font-display font-bold text-lg text-[#171717] mb-2">
                        {item.title}
                      </h3>
                      <p className="font-space text-sm text-neutral-600 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* INTERACTIVITY */}
              <div className="flex flex-col items-start border-t border-neutral-300/80 pt-10">
                <span className="font-mono-ibm text-xs font-semibold tracking-widest text-[#E52222] uppercase mb-3">
                  // 03. INTERACTIVITY
                </span>
                <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#171717] tracking-tight mb-4">
                  Interaction & Motion
                </h2>
                <div className="p-6 sm:p-8 bg-white border border-neutral-200 rounded-[2px] w-full shadow-sm flex items-start gap-4">
                  <Sparkles className="w-6 h-6 text-[#FF5500] shrink-0 mt-1" />
                  <p className="font-space text-base sm:text-lg text-neutral-700 leading-relaxed">
                    {activeProject.interactionMotion}
                  </p>
                </div>
              </div>

              {/* ENGINEERING */}
              <div className="flex flex-col items-start border-t border-neutral-300/80 pt-10">
                <span className="font-mono-ibm text-xs font-semibold tracking-widest text-[#E52222] uppercase mb-3">
                  // 04. ENGINEERING
                </span>
                <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#171717] tracking-tight mb-4">
                  Technical Exploration
                </h2>
                <p className="font-space text-sm text-neutral-500 mb-6">
                  Modular creative coding architecture & real-time canvas animation.
                </p>

                <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {activeProject.technicalExploration.map((tech, idx) => (
                    <div
                      key={idx}
                      className="p-4 bg-white border border-neutral-200 rounded-[2px] flex flex-col justify-between"
                    >
                      <span className="font-mono-ibm text-xs text-neutral-400 uppercase tracking-wider mb-1">
                        {tech.label}
                      </span>
                      <span className="font-space font-medium text-sm sm:text-base text-neutral-800">
                        {tech.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* LIVE DEMO */}
              <div className="flex flex-col items-start border-t border-neutral-300/80 pt-10">
                <span className="font-mono-ibm text-xs font-semibold tracking-widest text-[#E52222] uppercase mb-3">
                  // 05. LIVE DEMO
                </span>
                <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#171717] tracking-tight mb-4">
                  Actual Experience
                </h2>

                <div className="relative w-full h-[360px] sm:h-auto sm:aspect-[16/10] bg-neutral-950 rounded-[2px] border border-neutral-800 overflow-hidden mb-6">
                  <iframe
                    src={getAsciiSrc(activeProject.id)}
                    className="absolute inset-0 w-full h-full border-0 pointer-events-none select-none"
                    title={`${activeProject.title} standalone preview`}
                    tabIndex={-1}
                    aria-hidden="true"
                    id={`experience_placeholder_${activeProject.id}`}
                    data-slot={`experience_placeholder_${activeProject.id}`}
                  />
                  <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-neutral-950/80 to-transparent pointer-events-none z-10 flex items-end justify-center pb-2">
                    <span className="font-mono-ibm text-[9px] text-neutral-500 uppercase tracking-widest">
                      Non-interactive preview — launch below for full viewport
                    </span>
                  </div>
                </div>

                <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-4 p-5 bg-white border border-neutral-200 rounded-[2px]">
                  <div className="text-left">
                    <span className="font-space font-bold text-sm text-neutral-900 block">
                      Standalone Fullscreen Viewport
                    </span>
                    <span className="font-space text-xs text-neutral-500">
                      Launch the full standalone interactive ASCII study in a dedicated viewport.
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => window.open(getAsciiSrc(activeProject.id), "_blank", "noopener,noreferrer")}
                    className="font-space font-bold text-xs sm:text-sm tracking-wider uppercase px-6 py-3.5 bg-[#FF5500] text-white rounded-[2px] shadow-md hover:bg-[#E52222] transition-colors cursor-pointer flex items-center gap-2"
                  >
                    <span>LAUNCH FULL EXPERIENCE</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Bottom Modal Footer with Next / Prev */}
              <div className="border-t border-neutral-300/80 pt-8 flex items-center justify-between">
                <button
                  type="button"
                  onClick={handlePrevProject}
                  className="font-space font-semibold text-xs sm:text-sm text-neutral-700 hover:text-[#E52222] flex items-center gap-2 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4 text-[#FF5500]" />
                  <span>Previous Experiment</span>
                </button>

                <button
                  type="button"
                  onClick={handleNextProject}
                  className="font-space font-semibold text-xs sm:text-sm text-[#171717] hover:text-[#E52222] flex items-center gap-2 cursor-pointer"
                >
                  <span>Next Experiment</span>
                  <ArrowRight className="w-4 h-4 text-[#FF5500]" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
