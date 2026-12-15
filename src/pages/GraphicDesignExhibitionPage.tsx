import React, { useEffect, useState } from "react";
import { ArrowLeft, ArrowUp, Grid, Layers, Sparkles } from "lucide-react";
import { FlexCarouselSection } from "../components/FlexCarouselSection";
import { PosterExhibitionBoard } from "../components/PosterExhibitionBoard";
import { AdPostersBoard } from "../components/AdPostersBoard";
import { MobileUIBoard } from "../components/MobileUIBoard";
import { MagazineBoard } from "../components/MagazineBoard";
import { AlbumBoard } from "../components/AlbumBoard";
import { BusinessCardBoard } from "../components/BusinessCardBoard";
import { BrandBoard } from "../components/BrandBoard";
import { BillboardBannerBoard } from "../components/BillboardBannerBoard";
import { WebsiteUIBoard } from "../components/WebsiteUIBoard";
import { CreativeArchiveBoard } from "../components/CreativeArchiveBoard";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import CinematicPreloader from "../components/CinematicPreloader";

import { FooterMarqueeRibbon } from "../components/FooterMarqueeRibbon";
import Folder from "../components/Folder/Folder";
import HoloSticker, { StickerSettings } from "../components/holo-sticker";
import { Lanyard } from "../components/Lanyard";

interface GraphicDesignExhibitionPageProps {
  onBackToPortfolio: () => void;
}

const CATEGORIES = [
  { id: "all", label: "ALL WORK" },
  { id: "poster-exhibition", label: "POSTERS" },
  { id: "ad-posters", label: "ADVERTISING" },
  { id: "mobile-ui", label: "MOBILE UI" },
  { id: "magazine", label: "EDITORIAL" },
  { id: "album-board", label: "ALBUMS" },
  { id: "business-card", label: "BUSINESS CARD" },
  { id: "brand-board", label: "BRANDING" },
  { id: "billboard-banner", label: "BILLBOARDS" },
  { id: "website-ui", label: "WEB UI" },
  { id: "creative-archive", label: "CREATIVE ARCHIVE" },
];

const PHOTOSHOP_STICKER_SETTINGS: Partial<StickerSettings> = {
  finish: "chrome",
  size: 1.0,
  border: 0.012,
  cutTolerance: 0.035,
  overlay: "stripes",
  ink: 1,
  relief: 0.22,
  layersOn: true,
  layerDepth: 0.014,
  layerMaterials: ["matte", "auto", "matte"],
  holoIntensity: 0.25,
  bands: 9,
  hueShift: 0.34,
  grain: 0.17,
  pattern: "patches",
  peelAmount: 0,
  curl: 0.25,
  shadow: 0,
  light: { x: 0.65, y: 0.7 }
};

const ILLUSTRATOR_STICKER_SETTINGS: Partial<StickerSettings> = {
  finish: "chrome",
  size: 1.0,
  border: 0.012,
  cutTolerance: 0.035,
  overlay: "stripes",
  ink: 1,
  relief: 0.22,
  layersOn: true,
  layerDepth: 0.014,
  layerMaterials: ["matte", "auto", "matte"],
  holoIntensity: 0.25,
  bands: 9,
  hueShift: 0.34,
  grain: 0.17,
  pattern: "patches",
  peelAmount: 0,
  curl: 0.25,
  shadow: 0,
  light: { x: 0.65, y: 0.7 }
};

const INDESIGN_STICKER_SETTINGS: Partial<StickerSettings> = {
  finish: "chrome",
  size: 1.0,
  border: 0.012,
  cutTolerance: 0.035,
  overlay: "stripes",
  ink: 1,
  relief: 0.22,
  layersOn: true,
  layerDepth: 0.014,
  layerMaterials: ["matte", "auto", "matte"],
  holoIntensity: 0.25,
  bands: 9,
  hueShift: 0.34,
  grain: 0.17,
  pattern: "patches",
  peelAmount: 0,
  curl: 0.25,
  shadow: 0,
  light: { x: 0.65, y: 0.7 }
};

export const GraphicDesignExhibitionPage: React.FC<GraphicDesignExhibitionPageProps> = ({
  onBackToPortfolio,
}) => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [backgroundReady, setBackgroundReady] = useState(false);

  useEffect(() => {
    // Only begin the loading sequence once the GradientASCII background has mounted and rendered its first frame
    if (!backgroundReady) return;

    // List of critical images to preload across exhibition boards
    const criticalImages = [
      "/assets/aistudio/DOUBLE_EXPOSURE_EFFECT_40714560.jpg",
      "/assets/aistudio/the_shining_43723b65.jpg",
      "/assets/aistudio/worldcup_poster_0c0a3e2a.jpg",
      "/assets/aistudio/MIRROR_6c23ecb5.jpg",
      "/assets/aistudio/SODA_AD_901c5d54.png",
      "/assets/aistudio/yakult_poster_e48511d5.jpg",
      "/assets/aistudio/original_red_pushpin.png",
      "/assets/aistudio/BRANBOARD_7ef50a75.png",
      "/assets/aistudio/banner_billboard_ae0f29df.jpg",
      "/assets/aistudio/billboard_8889944a.jpg"
    ];

    let loadedCount = 0;
    const totalToLoad = criticalImages.length + 1; // +1 for font readiness
    let currentCalculatedProgress = 8;
    setLoadingProgress(currentCalculatedProgress);

    // Staged progress ticker to ensure the progress bar animates smoothly
    // and naturally catches up to genuine asset completion
    const ticker = setInterval(() => {
      setLoadingProgress((prev) => {
        const target = (loadedCount / totalToLoad) * 100;
        if (prev < target) {
          const step = Math.max(1, (target - prev) * 0.25);
          return Math.min(target, prev + step);
        } else if (prev < 90 && loadedCount < totalToLoad) {
          // Gradual advance while waiting for slower network assets
          return Math.min(88, prev + 0.8);
        }
        return prev;
      });
    }, 45);

    const checkComplete = () => {
      loadedCount++;
      if (loadedCount >= totalToLoad) {
        clearInterval(ticker);
        setLoadingProgress(100);
        // Hold the 100% completed state briefly (500ms) for visual impact
        setTimeout(() => {
          setIsLoaded(true);
        }, 550);
      }
    };

    // Preload Images
    criticalImages.forEach((src) => {
      const img = new Image();
      img.src = src;
      img.onload = checkComplete;
      img.onerror = checkComplete; // Continue gracefully on missing asset
    });

    // Wait for Fonts
    if (document.fonts) {
      document.fonts.ready.then(checkComplete).catch(checkComplete);
    } else {
      checkComplete();
    }

    // Safety fallback so the user is never stuck
    const safetyTimeout = setTimeout(() => {
      clearInterval(ticker);
      setLoadingProgress(100);
      setTimeout(() => setIsLoaded(true), 400);
    }, 6000);

    return () => {
      clearInterval(ticker);
      clearTimeout(safetyTimeout);
    };
  }, [backgroundReady]);

  useEffect(() => {
    // Scroll to top on page load
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    const lenis = (window as any).lenis;
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    }

    // Refresh ScrollTrigger for animations on mount safely
    const timer = setTimeout(() => {
      try { ScrollTrigger.refresh(); } catch {}
    }, 150);

    return () => clearTimeout(timer);
  }, []);

  const scrollToSection = (id: string) => {
    setActiveCategory(id);
    if (id === "all") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      const lenis = (window as any).lenis;
      if (lenis) {
        lenis.scrollTo(el, { offset: -70, duration: 1.2 });
      } else {
        const top = el.getBoundingClientRect().top + window.pageYOffset - 70;
        window.scrollTo({ top, behavior: "smooth" });
      }
    }
  };

  const scrollToTop = () => {
    const lenis = (window as any).lenis;
    if (lenis) {
      lenis.scrollTo(0, { duration: 1 });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  useEffect(() => {
    if (!isLoaded) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isLoaded]);

  return (
    <div className="relative min-h-screen bg-[#F6F4EE] text-zinc-900 selection:bg-[#D93632] selection:text-white overflow-x-hidden font-sans">
      <CinematicPreloader
        progress={loadingProgress}
        isLoaded={isLoaded}
        onBackgroundReady={() => setBackgroundReady(true)}
      />
      {/* 
        EDITORIAL LIGHT GRID BACKGROUND CANVAS
        Warm off-white (#F6F4EE) with crisp fine grid lines matching portfolio light sections
      */}
      <div
        className="fixed inset-0 pointer-events-none z-0 opacity-70"
        style={{
          backgroundColor: "#F6F4EE",
          backgroundImage: `
            linear-gradient(to right, rgba(0, 0, 0, 0.06) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(0, 0, 0, 0.06) 1px, transparent 1px)
          `,
          backgroundSize: "36px 36px",
        }}
        aria-hidden="true"
      />

      {/* INDEPENDENT STICKY BACK TO PORTFOLIO BUTTON */}
      <div className="fixed top-[68px] sm:top-5 left-3 sm:left-6 md:left-8 z-40">
        <button
          onClick={onBackToPortfolio}
          className="group inline-flex items-center gap-2 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full bg-[#121212]/90 hover:bg-[#D93632] text-white font-mono text-xs font-bold tracking-wider uppercase transition-all duration-300 shadow-md backdrop-blur-md cursor-pointer active:scale-95 border border-white/10"
          aria-label="Back to main portfolio"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          <span className="hidden sm:inline">Back to Portfolio</span>
          <span className="sm:hidden">Back</span>
        </button>
      </div>

      {/* PAGE HEADER HERO TITLE */}
      <section className="relative z-10 pt-28 sm:pt-24 md:pt-28 pb-8 px-4 sm:px-8 max-w-7xl mx-auto">
        {/* INTERACTIVE REACT BITS LANYARD ID CARD */}
        <div className="absolute z-5 top-[-20px] sm:top-[-40px] md:top-[-70px] left-[74%] sm:left-[62%] md:left-[52%] lg:left-[54%] -translate-x-1/2 w-[150px] sm:w-[220px] md:w-[310px] lg:w-[340px] h-[270px] sm:h-[380px] md:h-[560px] pointer-events-auto">
          <Lanyard
            frontImage="/assets/aistudio/Stern_Anime_Portrait_on_Textured_Paper_afb233ea.png"
            imageFit="contain"
            cardColor="#FAF8F5"
            strapColor="#D93632"
            strapWidth={0.65}
            orientation="portrait"
            finish="glossy"
            size={0.4}
            strapLength={0.65}
            gravity={0.8}
            damping={0.65}
            elasticity={0.4}
            breeze={0.2}
            interactive={true}
            className="w-full h-full"
          />
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-12 pb-8 sm:pb-10">
          <div className="max-w-3xl relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D93632]/10 border border-[#D93632]/20 text-[#D93632] font-mono text-xs font-bold tracking-widest uppercase mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Curated Graphic Design Archive</span>
            </div>

            <h1
              className="font-display font-black tracking-tighter text-[#D93632] uppercase leading-[0.95] mb-4"
              style={{ fontSize: "clamp(2.5rem, 7vw, 5.5rem)" }}
            >
              GRAPHIC DESIGN
              <br />
              EXHIBITION
            </h1>

            <p className="font-mono text-xs sm:text-sm md:text-base text-zinc-700 leading-relaxed max-w-2xl mb-6">
              An editorial showcase of visual communication, poster designs, brand identity systems, advertising campaigns, and graphic experiments created across physical and digital mediums.
            </p>

            {/* Metadata Badge */}
            <div className="font-mono text-xs text-zinc-500 space-y-1.5 border-l-2 border-[#D93632] pl-4">
              <div className="text-zinc-900 font-bold uppercase tracking-wider">Curated Works</div>
              <div>Posters · Campaigns · Editorial · Web UI · Archive</div>
              <div className="text-[#D93632] font-semibold">[ 9 SHOWCASE BOARDS ]</div>
            </div>
          </div>

          {/* INTERACTIVE TOOLS FOLDER */}
          <div className="flex-shrink-0 lg:mt-8 self-center lg:self-auto relative z-10 scale-[0.76] sm:scale-100 origin-center">
            <Folder
              label="TOOLS"
              color="#E6B84F"
              mode="flap"
              variant="matte"
              layout="row"
              theme="light"
              size={1.3}
              peek={false}
              zoomOnClick={false}
            >
              {/* PHOTOSHOP STICKER */}
              <div className="flex flex-col items-center justify-start gap-0 w-full h-full pt-2 px-2">
                <HoloSticker 
                  className="w-full aspect-square"
                  artSrc="/assets/aistudio/holo-sticker-art__5__bf113855.png"
                  settings={PHOTOSHOP_STICKER_SETTINGS}
                  style={{ marginTop: '55px', marginRight: '0px', marginLeft: '49px', fontSize: '26px', width: '252.663px', height: '267.663px' }}
                />
                <span className="folder-item-label font-mono text-[14px] font-bold tracking-tight text-zinc-900 bg-white/60 backdrop-blur-sm px-3 py-1 rounded border border-zinc-300/50 shadow-sm transition-opacity duration-300">PHOTOSHOP</span>
              </div>

              {/* ILLUSTRATOR STICKER */}
              <div className="flex flex-col items-center justify-start gap-0 w-full h-full pt-2 px-2" style={{ width: '252px', height: '267px' }}>
                <HoloSticker 
                  className="w-full aspect-square"
                  artSrc="/assets/aistudio/holo-sticker-art__6__d559cf67.png"
                  settings={ILLUSTRATOR_STICKER_SETTINGS}
                  style={{ marginLeft: '0px', marginTop: '49px', marginBottom: '0px', paddingRight: '0px', marginRight: '38px' }}
                />
                <span className="folder-item-label font-mono text-[14px] font-bold tracking-tight text-zinc-900 bg-white/60 backdrop-blur-sm px-3 py-1 rounded border border-zinc-300/50 shadow-sm transition-opacity duration-300">ILLUSTRATOR</span>
              </div>

              {/* INDESIGN STICKER */}
              <div className="flex flex-col items-center justify-start gap-0 w-full h-full pt-2 px-2">
                <HoloSticker 
                  className="w-full aspect-square"
                  artSrc="/assets/aistudio/holo-sticker-art__7__9a7c3415.png"
                  settings={INDESIGN_STICKER_SETTINGS}
                  style={{ marginLeft: '-55px', marginTop: '63px', marginBottom: '0px', paddingRight: '0px', width: '252px', height: '267px' }}
                />
                <span className="folder-item-label font-mono text-[14px] font-bold tracking-tight text-zinc-900 bg-white/60 backdrop-blur-sm px-3 py-1 rounded border border-zinc-300/50 shadow-sm transition-opacity duration-300">INDESIGN</span>
              </div>
            </Folder>
          </div>
        </div>

        {/* CATEGORY FILTER NAVIGATION BAR & ASSOCIATED HORIZONTAL DIVIDER (BELOW INTRO) */}
        <div className="pt-6 border-t border-[#D4CFC3]/80">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2 font-mono text-xs text-zinc-500 uppercase tracking-widest">
              <span className="w-2 h-2 rounded-full bg-[#D93632] animate-pulse" />
              <span>Filter Categories</span>
            </div>

            <nav className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => scrollToSection(cat.id)}
                  className={`px-3 py-1.5 sm:px-3.5 sm:py-1.5 rounded-full text-[11px] sm:text-xs font-mono font-semibold tracking-wider whitespace-nowrap transition-all duration-200 cursor-pointer ${
                    activeCategory === cat.id
                      ? "bg-[#D93632] text-white shadow-sm"
                      : "bg-[#EFECE4] hover:bg-[#D4CFC3]/60 text-zinc-700"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </nav>
          </div>
        </div>
      </section>

      {/* EXHIBITION BOARDS COLLECTION */}
      <main className="relative z-10 w-full">
        {/* INTRODUCTORY VISUAL EXHIBITION CAROUSEL */}
        <FlexCarouselSection />

        {/* 1. Poster Exhibition Board */}
        <section id="poster-exhibition" className="w-full">
          <PosterExhibitionBoard />
        </section>

        {/* 2. Ad Posters Board */}
        <section id="ad-posters" className="w-full">
          <AdPostersBoard />
        </section>

        {/* 3. Mobile UI Board */}
        <section id="mobile-ui" className="w-full">
          <MobileUIBoard />
        </section>

        {/* 4. Magazine Editorial Board */}
        <section id="magazine" className="w-full">
          <MagazineBoard />
        </section>

        {/* 5. Album Cover Board */}
        <section id="album-board" className="w-full">
          <AlbumBoard />
        </section>

        {/* Business Card Section (STRICTLY IMMEDIATELY BEFORE Brand Boards) */}
        <section id="business-card" className="w-full">
          <BusinessCardBoard />
        </section>

        {/* 6. Brand Identity Board */}
        <section id="brand-board" className="w-full">
          <BrandBoard />
        </section>

        {/* 7. Billboard Banner Board */}
        <section id="billboard-banner" className="w-full">
          <BillboardBannerBoard />
        </section>

        {/* 8. Website UI Board */}
        <section id="website-ui" className="w-full">
          <WebsiteUIBoard />
        </section>

        {/* 9. The Creative Archive (STRICTLY AFTER Website UI AND BEFORE Footer) */}
        <section id="creative-archive" className="w-full">
          <CreativeArchiveBoard />
        </section>
      </main>

      {/* ANIMATED ARTWORK RIBBON OVERLAPPING FOOTER TOP OUTLINE */}
      <FooterMarqueeRibbon />

      {/* EXHIBITION FOOTER & NAVIGATION RETURN */}
      <footer className="relative z-10 w-full pt-10 pb-16 px-4 bg-[#EFECE4] border-t border-[#D4CFC3] text-zinc-900">
        <div className="max-w-4xl mx-auto text-center flex flex-col items-center gap-6">
          <div className="font-mono text-xs text-[#D93632] font-bold tracking-widest uppercase">
            END OF GRAPHIC DESIGN EXHIBITION
          </div>

          <h3 className="font-display font-black text-2xl sm:text-4xl uppercase text-zinc-900 tracking-tight">
            Ready to return to the main portfolio?
          </h3>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              onClick={onBackToPortfolio}
              className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#121212] hover:bg-[#D93632] text-white font-mono text-sm font-bold tracking-wider uppercase transition-all duration-300 shadow-lg cursor-pointer active:scale-95"
            >
              <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
              <span>Return to Portfolio</span>
            </button>

            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white hover:bg-zinc-200 text-zinc-900 border border-zinc-300 font-mono text-sm font-bold tracking-wider uppercase transition-colors cursor-pointer"
            >
              <ArrowUp className="w-4 h-4" />
              <span>Back to Top</span>
            </button>
          </div>

          <div className="font-mono text-[11px] text-zinc-500 pt-6 border-t border-zinc-300/80 w-full flex flex-col sm:flex-row justify-between items-center gap-2">
            <span>© SHIVA M · Graphic Design & UI/UX Portfolio</span>
            <span>Editorial Grid Layout · Built with React & GSAP</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default GraphicDesignExhibitionPage;
