import React, { useEffect, useState, useRef } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PrismaHero } from "./components/PrismaHero";
import { HeroAboutCloudTransition } from "./components/HeroAboutCloudTransition";
import { AboutSection } from "./components/AboutSection";
import { SelectedWorkSection } from "./components/SelectedWorkSection";
import { UiUxDesignSection } from "./components/UiUxDesignSection";
import { GraphicDesignSection } from "./components/GraphicDesignSection";
import { HtmlCssSection } from "./components/HtmlCssSection";
import { ContactSection } from "./components/ContactSection";
import { FloatingNavbar } from "./components/FloatingNavbar";
import { GraphicDesignExhibitionPage } from "./pages/GraphicDesignExhibitionPage";

gsap.registerPlugin(ScrollTrigger);

// Defensive patch to prevent ScrollTrigger refresh errors when elements unmount
try {
  const originalRefresh = ScrollTrigger.refresh;
  ScrollTrigger.refresh = function (all?: boolean, smooth?: boolean) {
    try {
      return (originalRefresh as any).call(this, all, smooth);
    } catch (err) {
      return null;
    }
  };
} catch (e) {}

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() => {
    return window.location.pathname.toLowerCase() === "/graphic-design" ? "/graphic-design" : "/";
  });

  const savedScrollPosRef = useRef<number>(0);

  // Sync state on popstate (browser back/forward buttons)
  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname.toLowerCase() === "/graphic-design" ? "/graphic-design" : "/";
      setCurrentPath(path);
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  // Initialize Lenis for smooth scrolling
  useEffect(() => {
    // Configure ScrollTrigger before creating Lenis so settings are in place
    // when the first refresh fires.
    ScrollTrigger.config({
      // Prevent needless recalculation on mobile address-bar resize events.
      ignoreMobileResize: true,
      // Only auto-refresh on meaningful document state changes.
      autoRefreshEvents: "visibilitychange,DOMContentLoaded,load",
    });

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      touchMultiplier: 2,
      smoothWheel: true,
      // Respect data-lenis-prevent attributes already used in modals.
      prevent: (node: any) => Boolean(node?.closest?.("[data-lenis-prevent]")),
    });

    lenis.on("scroll", ScrollTrigger.update);
    (window as any).lenis = lenis;

    const updateTicker = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(updateTicker);
    gsap.ticker.lagSmoothing(0);

    const refreshTimer = setTimeout(() => {
      try { ScrollTrigger.refresh(); } catch {}
    }, 200);

    return () => {
      clearTimeout(refreshTimer);
      gsap.ticker.remove(updateTicker);
      lenis.destroy();
    };
  }, [currentPath]);

  const handleNavigateToExhibition = () => {
    savedScrollPosRef.current = window.scrollY;
    window.history.pushState(null, "", "/graphic-design");
    setCurrentPath("/graphic-design");
  };

  const handleBackToPortfolio = () => {
    window.history.pushState(null, "", "/");
    setCurrentPath("/");

    // Restore saved scroll pos or scroll to graphic design section
    setTimeout(() => {
      const lenis = (window as any).lenis;
      const targetPos = savedScrollPosRef.current || 0;
      if (lenis) {
        lenis.scrollTo(targetPos > 0 ? targetPos : "#graphic-design", { offset: 0, duration: 1 });
      } else {
        window.scrollTo({ top: targetPos, behavior: "smooth" });
      }
      try { ScrollTrigger.refresh(); } catch {}
    }, 100);
  };

  const handleNavigateToSectionFromExhibition = (sectionId: string) => {
    window.history.pushState(null, "", "/");
    setCurrentPath("/");

    setTimeout(() => {
      const lenis = (window as any).lenis;
      if (sectionId === "hero" || sectionId === "") {
        if (lenis) lenis.scrollTo(0, { duration: 1.2 });
        else window.scrollTo({ top: 0, behavior: "smooth" });
      } else if (sectionId === "about") {
        const el = document.getElementById("about");
        if (el) {
          if (lenis) lenis.scrollTo(el, { offset: 0, duration: 1.2 });
          else window.scrollTo({ top: el.getBoundingClientRect().top + window.pageYOffset, behavior: "smooth" });
        }
      } else {
        (window as any).__suppressHeroAboutTransition = true;
        const el = document.getElementById(sectionId);
        if (el) {
          if (lenis) {
            lenis.scrollTo(el, {
              offset: 0,
              duration: 1.2,
              onComplete: () => {
                (window as any).__suppressHeroAboutTransition = false;
              },
            });
          } else {
            window.scrollTo({ top: el.getBoundingClientRect().top + window.pageYOffset, behavior: "smooth" });
            setTimeout(() => {
              (window as any).__suppressHeroAboutTransition = false;
            }, 1200);
          }
        }
      }
      try { ScrollTrigger.refresh(); } catch {}
    }, 120);
  };

  if (currentPath === "/graphic-design") {
    return (
      <>
        <FloatingNavbar
          isExhibitionPage={true}
          onNavigateToExhibition={handleNavigateToExhibition}
          onNavigateToSection={handleNavigateToSectionFromExhibition}
        />
        <GraphicDesignExhibitionPage onBackToPortfolio={handleBackToPortfolio} />
      </>
    );
  }

  return (
    <>
      {/* 1. Translucent Warm Off-White Top Floating Navigation Bar */}
      <FloatingNavbar
        onNavigateToExhibition={handleNavigateToExhibition}
      />

      {/* Cinematic Two-Sided Golden Cloud Transition (Hero -> About) */}
      <HeroAboutCloudTransition />

      <main className="min-h-screen bg-[#0a0a0c] text-[#E1E0CC] selection:bg-[#E1E0CC] selection:text-black overflow-x-hidden">
        {/* 2. Primary Cinematic Hero Section (Full Bleed) */}
        <PrismaHero />

        {/* 3. About Collage Section */}
        <AboutSection />

        {/* 4. Selected Work Scroll-Driven Editorial Index */}
        <SelectedWorkSection />

        {/* 5. UI/UX Design Vertical Scroll Showcase */}
        <UiUxDesignSection />

        {/* 6. Cinematic Graphic Design Archive Intro Section (Preserved Exactly) */}
        <GraphicDesignSection onExploreExhibition={handleNavigateToExhibition} />

        {/* 7. HTML / CSS DESIGN SECTION (Immediately follows Graphic Design Intro) */}
        <HtmlCssSection />

        {/* 8. Final Contact Section */}
        <ContactSection />
      </main>
    </>
  );
}
