import React, { useEffect, useRef } from "react";
import gsap from "gsap";

export const HeroAboutCloudTransition: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const leftCloudRef = useRef<HTMLImageElement>(null);
  const rightCloudRef = useRef<HTMLImageElement>(null);
  const leftUnderlayRef = useRef<HTMLImageElement>(null);
  const rightUnderlayRef = useRef<HTMLImageElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const aboutPreviewRef = useRef<HTMLDivElement>(null);

  const hasTransitioned = useRef(false);

  useEffect(() => {
    // Respect prefers-reduced-motion
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const aboutEl = document.getElementById("about");
    if (!aboutEl) return;

    const leftCloud = leftCloudRef.current;
    const rightCloud = rightCloudRef.current;
    const leftUnderlay = leftUnderlayRef.current;
    const rightUnderlay = rightUnderlayRef.current;
    const backdrop = backdropRef.current;
    const glow = glowRef.current;
    const aboutPreview = aboutPreviewRef.current;

    if (!leftCloud || !rightCloud || !leftUnderlay || !rightUnderlay) return;

    // Initial state
    gsap.set(leftCloud, { xPercent: -115, scale: 1.0, opacity: 0 });
    gsap.set(rightCloud, { xPercent: 115, scale: 1.0, opacity: 0 });
    gsap.set(leftUnderlay, { xPercent: -120, scale: 1.15, opacity: 0 });
    gsap.set(rightUnderlay, { xPercent: 120, scale: 1.15, opacity: 0 });
    if (backdrop) gsap.set(backdrop, { opacity: 0 });
    if (glow) gsap.set(glow, { opacity: 0 });
    if (aboutPreview) gsap.set(aboutPreview, { opacity: 0 });

    const runTransition = () => {
      hasTransitioned.current = true;
      const isMobile = window.innerWidth < 640;
      const lenis = (window as any).lenis;
      if (lenis) lenis.stop();

      // On mobile, keep About concealed until clouds fully cover the viewport
      if (isMobile) {
        gsap.set(aboutEl, { autoAlpha: 0 });
      }

      const scrollToAboutTop = () => {
        const targetTop = aboutEl.getBoundingClientRect().top + window.scrollY;
        window.scrollTo(0, targetTop);
        if (lenis) {
          try {
            lenis.scrollTo(aboutEl, { immediate: true, offset: 0, force: true });
          } catch { }
        }
        if (isMobile) {
          gsap.set(aboutEl, { autoAlpha: 1 });
        }
      };

      const tl = gsap.timeline({
        onComplete: () => {
          if (isMobile) {
            gsap.set(aboutEl, { autoAlpha: 1 });
          }
          if (lenis) lenis.start();
          try {
            const ScrollTrigger = (window as any).ScrollTrigger || (gsap as any).ScrollTrigger;
            if (ScrollTrigger) ScrollTrigger.refresh();
          } catch { }
        },
      });

      // STAGE A: Entrance (0s -> 0.22s)
      tl.to([leftCloud, rightCloud, leftUnderlay, rightUnderlay], { opacity: 1, duration: 0.1 }, 0);
      tl.to(leftCloud, { xPercent: -50, scale: 1.06, duration: 0.22, ease: "power1.inOut" }, 0);
      tl.to(rightCloud, { xPercent: 50, scale: 1.06, duration: 0.22, ease: "power1.inOut" }, 0);
      tl.to(leftUnderlay, { xPercent: -45, scale: 1.2, opacity: 0.85, duration: 0.22, ease: "power1.inOut" }, 0);
      tl.to(rightUnderlay, { xPercent: 45, scale: 1.2, opacity: 0.85, duration: 0.22, ease: "power1.inOut" }, 0);
      if (backdrop) tl.to(backdrop, { opacity: 0.65, duration: 0.22, ease: "power1.inOut" }, 0);
      if (glow) tl.to(glow, { opacity: 0.45, duration: 0.22, ease: "power1.inOut" }, 0);

      // STAGE B: Convergence (0.22s -> 0.44s)
      tl.to(leftCloud, { xPercent: -12, scale: 1.14, duration: 0.22, ease: "power2.out" }, 0.22);
      tl.to(rightCloud, { xPercent: 12, scale: 1.16, duration: 0.22, ease: "power2.out" }, 0.22);
      tl.to(leftUnderlay, { xPercent: -8, scale: 1.26, opacity: 0.95, duration: 0.22, ease: "power2.out" }, 0.22);
      tl.to(rightUnderlay, { xPercent: 8, scale: 1.26, opacity: 0.95, duration: 0.22, ease: "power2.out" }, 0.22);
      if (backdrop) tl.to(backdrop, { opacity: 1.0, duration: 0.22, ease: "power1.out" }, 0.22);
      if (glow) tl.to(glow, { opacity: 0.85, duration: 0.22, ease: "power1.out" }, 0.22);

      // STAGE C: Full Coverage (0.44s -> 0.52s)
      tl.to(leftCloud, { xPercent: 0, scale: 1.18, duration: 0.08, ease: "sine.inOut" }, 0.44);
      tl.to(rightCloud, { xPercent: 0, scale: 1.2, duration: 0.08, ease: "sine.inOut" }, 0.44);
      tl.to(leftUnderlay, { xPercent: 0, scale: 1.28, opacity: 1.0, duration: 0.08, ease: "sine.inOut" }, 0.44);
      tl.to(rightUnderlay, { xPercent: 0, scale: 1.28, opacity: 1.0, duration: 0.08, ease: "sine.inOut" }, 0.44);
      if (aboutPreview) tl.to(aboutPreview, { opacity: 1.0, duration: 0.16, ease: "power1.inOut" }, 0.44);

      // While the clouds fully cover the viewport, align scroll cleanly to top of About
      tl.call(scrollToAboutTop, [], 0.52);

      // STAGE D: Hold (1.5s)
      tl.to({}, { duration: 1.5 }, 0.52);

      // STAGE E: Dispersion & About Reveal (Start: 2.02s -> End: 2.4s)
      tl.to(leftCloud, { xPercent: -125, scale: 1.35, duration: 0.26, ease: "power2.inOut" }, 2.02);
      tl.to(rightCloud, { xPercent: 125, scale: 1.35, duration: 0.26, ease: "power2.inOut" }, 2.02);
      tl.to(leftUnderlay, { xPercent: -130, scale: 1.4, duration: 0.26, ease: "power2.inOut" }, 2.02);
      tl.to(rightUnderlay, { xPercent: 130, scale: 1.4, duration: 0.26, ease: "power2.inOut" }, 2.02);
      tl.to([leftCloud, rightCloud, leftUnderlay, rightUnderlay], { opacity: 0, duration: 0.12, ease: "power1.out" }, 2.28);
      if (backdrop) tl.to(backdrop, { opacity: 0, duration: 0.2, ease: "power2.in" }, 2.02);
      if (glow) tl.to(glow, { opacity: 0, duration: 0.18, ease: "power2.in" }, 2.02);
      if (aboutPreview) tl.to(aboutPreview, { opacity: 0, duration: 0.08, ease: "power1.out" }, 2.32);
    };

    const isMobileViewport = window.innerWidth < 640;
    const observer = new IntersectionObserver(
      ([entry]) => {
        // If direct navigation to Work, Contact or other section is in progress, suppress cloud transition
        if ((window as any).__suppressHeroAboutTransition) {
          hasTransitioned.current = true;
          return;
        }

        // Only trigger the cloud transition when entering About from above (from Hero)
        const isComingFromAbove = window.scrollY < aboutEl.offsetTop + 100;

        if (entry.isIntersecting && !hasTransitioned.current && isComingFromAbove) {
          hasTransitioned.current = true;
          runTransition();
        } else if (!entry.isIntersecting) {
          // Reset only when visitor has scrolled all the way back up to the Hero section
          if (window.scrollY < aboutEl.offsetTop * 0.5) {
            hasTransitioned.current = false;
          }
        }
      },
      {
        threshold: isMobileViewport ? 0.01 : 0.1,
        rootMargin: isMobileViewport ? "0px 0px 180px 0px" : "0px",
      }
    );
    observer.observe(aboutEl);

    // On mobile, trigger cloud transition ONLY when scrolling DOWN from Hero,
    // before the red ABOUT ribbon or any About content enters the viewport.
    let lastScrollY = window.scrollY;
    const handleMobileEarlyScroll = () => {
      if (!isMobileViewport) return;
      const y = window.scrollY;
      const isScrollingDown = y > lastScrollY;
      lastScrollY = y;

      if ((window as any).__suppressHeroAboutTransition) return;

      if (isScrollingDown && y > window.innerHeight * 0.12 && y < aboutEl.offsetTop + 100 && !hasTransitioned.current) {
        hasTransitioned.current = true;
        runTransition();
      } else if (!isScrollingDown && y < aboutEl.offsetTop * 0.35 && hasTransitioned.current) {
        hasTransitioned.current = false;
      }
    };

    if (isMobileViewport) {
      window.addEventListener("scroll", handleMobileEarlyScroll, { passive: true });
    }

    // Expose programmatic trigger exclusively for About navigation from Hero
    (window as any).runHeroAboutTransition = () => {
      if ((window as any).__suppressHeroAboutTransition) return;
      if (!hasTransitioned.current) {
        hasTransitioned.current = true;
        runTransition();
      }
    };

    return () => {
      observer.disconnect();
      if (isMobileViewport) {
        window.removeEventListener("scroll", handleMobileEarlyScroll);
      }
      delete (window as any).runHeroAboutTransition;
    };
  }, []);

  return (
    <>
      <div
        ref={containerRef}
        className="fixed inset-0 pointer-events-none overflow-hidden"
        style={{ zIndex: 45 }}
        aria-hidden="true"
      >
        <div ref={aboutPreviewRef} className="absolute inset-0 pointer-events-none opacity-0 overflow-hidden" style={{ zIndex: 1 }}>
          <img src="/assets/aistudio/Teal_Lockers_with_a_Red_Door_bf0aa442.png" alt="" className="w-full h-full object-cover object-center filter brightness-[0.92] contrast-[1.05]" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/50" />
        </div>
        <div
          ref={backdropRef}
          className="absolute inset-0 pointer-events-none opacity-0"
          style={{ zIndex: 2, background: "radial-gradient(ellipse 95% 85% at 50% 50%, rgba(215, 138, 48, 0.72) 0%, rgba(135, 68, 22, 0.85) 32%, rgba(38, 24, 18, 0.98) 64%, #0c0b0a 100%)" }}
        />
        <div
          ref={glowRef}
          className="absolute inset-0 pointer-events-none opacity-0"
          style={{ zIndex: 3, background: "radial-gradient(circle at 50% 50%, rgba(240, 160, 60, 0.55) 0%, rgba(190, 95, 30, 0.35) 45%, transparent 75%)", mixBlendMode: "screen" }}
        />
        <img ref={leftUnderlayRef} src="/assets/aistudio/Dramatic_Golden_Storm_Clouds_534d8529.png" alt="" className="absolute left-[-8vw] top-[-22vh] max-w-none pointer-events-none select-none will-change-transform" style={{ zIndex: 4, width: "max(145vw, 185vh)", height: "auto", filter: "blur(14px) brightness(0.92)" }} />
        <img ref={rightUnderlayRef} src="/assets/aistudio/Dramatic_Golden-Edged_Cumulus_Cloud_8d2eb424.png" alt="" className="absolute right-[-8vw] bottom-[-22vh] max-w-none pointer-events-none select-none will-change-transform" style={{ zIndex: 4, width: "max(145vw, 185vh)", height: "auto", filter: "blur(14px) brightness(0.92)" }} />
        <img ref={leftCloudRef} src="/assets/aistudio/Dramatic_Golden_Storm_Clouds_534d8529.png" alt="" className="absolute left-[-5vw] top-[-18vh] sm:top-[-20vh] md:top-[-22vh] max-w-none pointer-events-none select-none will-change-transform" style={{ zIndex: 5, width: "max(130vw, 165vh)", height: "auto" }} />
        <img ref={rightCloudRef} src="/assets/aistudio/Dramatic_Golden-Edged_Cumulus_Cloud_8d2eb424.png" alt="" className="absolute right-[-5vw] bottom-[-18vh] sm:bottom-[-20vh] md:bottom-[-22vh] max-w-none pointer-events-none select-none will-change-transform" style={{ zIndex: 5, width: "max(130vw, 165vh)", height: "auto" }} />
      </div>
    </>
  );
};
