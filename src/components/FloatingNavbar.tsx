import React, { useState, useEffect, useRef, useCallback } from "react";

interface NavItem {
  id: string;
  label: string;
}

const navItems: NavItem[] = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "graphic-design", label: "Graphic Design" },
  { id: "contact", label: "Contact" },
];

export interface FloatingNavbarProps {
  onNavigateToExhibition?: () => void;
  onNavigateToSection?: (sectionId: string) => void;
  isExhibitionPage?: boolean;
}

export const FloatingNavbar: React.FC<FloatingNavbarProps> = ({
  onNavigateToExhibition,
  onNavigateToSection,
  isExhibitionPage = false,
}) => {
  const [activeSection, setActiveSection] = useState<string | null>(
    isExhibitionPage ? "graphic-design" : null
  );
  const isClickingRef = useRef<boolean>(false);
  const clickTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const updateActiveSection = useCallback(() => {
    if (isExhibitionPage) {
      setActiveSection("graphic-design");
      return;
    }
    if (isClickingRef.current) return;

    const scrollY = window.scrollY;
    const windowHeight = window.innerHeight;
    const scrollHeight = document.documentElement.scrollHeight;

    if (scrollY < 120) {
      setActiveSection(null);
      return;
    }

    if (windowHeight + scrollY >= scrollHeight - 60) {
      setActiveSection("contact");
      return;
    }

    const focalY = Math.min(windowHeight * 0.35, 260);

    const contactEl = document.getElementById("contact");
    const graphicEl = document.getElementById("graphic-design");
    const uiUxEl = document.getElementById("ui-ux");
    const workEl = document.getElementById("work");
    const aboutEl = document.getElementById("about");

    if (contactEl && contactEl.getBoundingClientRect().top <= focalY) {
      setActiveSection("contact");
    } else if (graphicEl && graphicEl.getBoundingClientRect().top <= focalY) {
      setActiveSection("graphic-design");
    } else if (
      (uiUxEl && uiUxEl.getBoundingClientRect().top <= focalY) ||
      (workEl && workEl.getBoundingClientRect().top <= focalY)
    ) {
      setActiveSection("work");
    } else if (aboutEl && aboutEl.getBoundingClientRect().top <= focalY) {
      setActiveSection("about");
    } else {
      setActiveSection(null);
    }
  }, [isExhibitionPage]);

  useEffect(() => {
    if (isExhibitionPage) {
      setActiveSection("graphic-design");
      return;
    }

    let animationFrameId: number;

    const handleScroll = () => {
      animationFrameId = requestAnimationFrame(updateActiveSection);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    updateActiveSection();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      if (clickTimeoutRef.current) clearTimeout(clickTimeoutRef.current);
    };
  }, [updateActiveSection, isExhibitionPage]);

  const handleAboutClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    e.stopPropagation();

    if (isExhibitionPage && onNavigateToSection) {
      onNavigateToSection("about");
      return;
    }

    if (clickTimeoutRef.current) clearTimeout(clickTimeoutRef.current);
    isClickingRef.current = true;
    setActiveSection("about");

    const scrollY = window.scrollY;
    const isAtHero = scrollY < window.innerHeight * 0.5;

    // When on Hero, invoke the golden cloud transition into About
    if (isAtHero && typeof (window as any).runHeroAboutTransition === "function") {
      (window as any).runHeroAboutTransition();
    } else {
      // If already below About, scroll smoothly back up to About without clouds
      (window as any).__suppressHeroAboutTransition = true;
      const aboutEl = document.getElementById("about");
      const lenis = (window as any).lenis;
      if (aboutEl) {
        if (lenis) {
          lenis.scrollTo(aboutEl, {
            offset: 0,
            duration: 1.2,
            onComplete: () => {
              (window as any).__suppressHeroAboutTransition = false;
            },
          });
        } else {
          aboutEl.scrollIntoView({ behavior: "smooth", block: "start" });
          setTimeout(() => {
            (window as any).__suppressHeroAboutTransition = false;
          }, 1200);
        }
      }
    }

    clickTimeoutRef.current = setTimeout(() => {
      isClickingRef.current = false;
      updateActiveSection();
    }, 1400);
  };

  const handleWorkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    e.stopPropagation();

    if (isExhibitionPage && onNavigateToSection) {
      onNavigateToSection("work");
      return;
    }

    if (clickTimeoutRef.current) clearTimeout(clickTimeoutRef.current);
    isClickingRef.current = true;
    setActiveSection("work");

    // Suppress Hero-to-About cloud transition during direct navigation to Work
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
        setTimeout(() => {
          (window as any).__suppressHeroAboutTransition = false;
        }, 1200);
      }
    }

    clickTimeoutRef.current = setTimeout(() => {
      (window as any).__suppressHeroAboutTransition = false;
      isClickingRef.current = false;
      updateActiveSection();
    }, 1400);
  };

  const handleContactClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    e.stopPropagation();

    if (isExhibitionPage && onNavigateToSection) {
      onNavigateToSection("contact");
      return;
    }

    if (clickTimeoutRef.current) clearTimeout(clickTimeoutRef.current);
    isClickingRef.current = true;
    setActiveSection("contact");

    // Suppress Hero-to-About cloud transition during direct navigation to Contact
    (window as any).__suppressHeroAboutTransition = true;

    const contactEl = document.getElementById("contact");
    const lenis = (window as any).lenis;

    if (contactEl) {
      if (lenis) {
        lenis.scrollTo(contactEl, {
          offset: 0,
          duration: 1.4,
          onComplete: () => {
            (window as any).__suppressHeroAboutTransition = false;
          },
        });
      } else {
        contactEl.scrollIntoView({ behavior: "smooth", block: "start" });
        setTimeout(() => {
          (window as any).__suppressHeroAboutTransition = false;
        }, 1400);
      }
    }

    clickTimeoutRef.current = setTimeout(() => {
      (window as any).__suppressHeroAboutTransition = false;
      isClickingRef.current = false;
      updateActiveSection();
    }, 1600);
  };

  const handleGraphicDesignClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (onNavigateToExhibition) {
      onNavigateToExhibition();
    }
  };

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    e.stopPropagation();

    if (isExhibitionPage && onNavigateToSection) {
      onNavigateToSection("hero");
      return;
    }

    if (clickTimeoutRef.current) clearTimeout(clickTimeoutRef.current);
    isClickingRef.current = true;
    setActiveSection(null);

    const lenis = (window as any).lenis;
    const heroElement = document.getElementById("hero");
    if (lenis) {
      lenis.scrollTo(heroElement || 0, { offset: 0, duration: 1.2 });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    clickTimeoutRef.current = setTimeout(() => {
      isClickingRef.current = false;
      updateActiveSection();
    }, 1200);
  };

  const getNavClickHandler = (id: string) => {
    switch (id) {
      case "about":
        return handleAboutClick;
      case "work":
        return handleWorkClick;
      case "contact":
        return handleContactClick;
      case "graphic-design":
        return handleGraphicDesignClick;
      default:
        return handleAboutClick;
    }
  };

  return (
    <nav
      className="fixed top-3.5 sm:top-5 left-1/2 -translate-x-1/2 z-50 pointer-events-auto"
      aria-label="Floating Top Navigation"
    >
      <div
        className="flex items-center gap-2 sm:gap-4 md:gap-6 rounded-full px-2.5 sm:px-4 py-1.5 sm:py-2 transition-all duration-300"
        style={{
          background: "rgba(12, 12, 12, 0.68)",
          backdropFilter: "blur(22px) saturate(140%)",
          WebkitBackdropFilter: "blur(22px) saturate(140%)",
          border: "1px solid rgba(255, 255, 255, 0.16)",
          boxShadow: "0 8px 30px rgba(0, 0, 0, 0.22)",
        }}
      >
        {/* Circular Manga Avatar Logo */}
        <a
          href="/"
          onClick={handleLogoClick}
          aria-label="Back to home"
          className="flex-shrink-0 group relative cursor-pointer flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E04444] rounded-full"
        >
          <div className="w-9 h-9 sm:w-[42px] sm:h-[42px] rounded-full bg-zinc-900 flex items-center justify-center overflow-hidden border border-white/25 group-hover:border-white/70 transition-all duration-200 group-hover:scale-105 shadow-sm">
            <img
              src="/assets/aistudio/Stern_Anime_Portrait_on_Textured_Paper_afb233ea.png"
              alt="Shiva M Portrait Avatar"
              className="w-full h-full object-cover object-[center_15%] scale-[1.18] transform"
            />
          </div>
        </a>

        {/* Subtle Vertical Divider */}
        <div className="h-4 sm:h-5 w-[1px] bg-white/20 mx-0.5 sm:mx-1" />

        {/* Navigation Links */}
        <div className="flex items-center gap-1 sm:gap-3 md:gap-5">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.id === "graphic-design" ? "/graphic-design" : `#${item.id}`}
                onClick={getNavClickHandler(item.id)}
                className="px-2 sm:px-3 py-1 text-xs sm:text-sm font-medium tracking-wide transition-colors duration-200 whitespace-nowrap cursor-pointer rounded-full focus:outline-none focus-visible:ring-1 focus-visible:ring-[#E04444]"
                style={{
                  color: isActive ? "#E04444" : "#F1EEE5",
                }}
              >
                {item.label}
              </a>
            );
          })}
        </div>
      </div>
    </nav>
  );
};
