import React, { useEffect } from "react";
import {
  X,
  ExternalLink,
  ArrowRight,
  Layers,
  Layout,
  Smartphone,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  Search,
  ShoppingBag,
  MapPin,
  CreditCard,
  Truck,
  UserCheck,
  Compass,
  FileText,
  Workflow,
  Sparkles,
  Palette,
  Play,
  Lock,
  ShieldCheck,
  KeyRound,
  LogIn,
  UserPlus
} from "lucide-react";

interface FoodelaCaseStudyProps {
  onClose: () => void;
}

export const FoodelaCaseStudy: React.FC<FoodelaCaseStudyProps> = ({ onClose }) => {
  // Lock body scroll, pause Lenis, and handle Escape key
  useEffect(() => {
    const lenis = (window as any).lenis;
    if (lenis) lenis.stop();
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      if (lenis) lenis.start();
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  const figmaLink =
    "https://www.figma.com/proto/iR9YiGEctT0wxhyFVI8SRA/Foodela?node-id=55-395&viewport=758%2C694%2C0.05&t=Oax5VnOhoE9pzkKe-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=544%3A5123&show-proto-sidebar=1&page-id=0%3A1";

  const scrollToOverview = () => {
    const element = document.getElementById("foodela-overview");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-black/85 backdrop-blur-md overflow-hidden animate-in fade-in duration-200"
      onWheel={(e) => e.stopPropagation()}
      onTouchMove={(e) => e.stopPropagation()}
      role="dialog"
      aria-modal="true"
      aria-labelledby="foodela-title"
    >
      {/* CASE STUDY CONTAINER — PALE LAVENDER EDITORIAL CANVAS */}
      <div
        data-lenis-prevent
        className="relative w-full max-w-5xl h-full max-h-[90dvh] sm:max-h-[92dvh] overflow-y-auto overscroll-y-contain bg-[#F7F2FF] border border-[#DCD3F2] rounded-sm shadow-2xl text-zinc-900 select-text"
        style={{
          backgroundImage: `
            radial-gradient(circle at 50% 0%, rgba(112, 0, 255, 0.05) 0%, transparent 60%),
            radial-gradient(circle at 100% 50%, rgba(107, 221, 191, 0.05) 0%, transparent 50%),
            radial-gradient(circle at 0% 80%, rgba(74, 122, 194, 0.05) 0%, transparent 50%),
            linear-gradient(to right, rgba(112, 0, 255, 0.04) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(112, 0, 255, 0.04) 1px, transparent 1px)
          `,
          backgroundSize: "100% 100%, 100% 100%, 100% 100%, 32px 32px, 32px 32px",
        }}
      >
        {/* STICKY TOP ACTION BAR */}
        <div className="sticky top-0 z-40 flex items-center justify-between px-4 sm:px-8 py-3.5 bg-[#F7F2FF]/95 backdrop-blur-md border-b border-[#DCD3F2]">
          <div className="flex items-center gap-2 sm:gap-3">
            <span className="font-mono text-xs font-bold text-[#7000FF] tracking-wider uppercase flex items-center gap-1.5">
              <ShoppingBag className="w-3.5 h-3.5 text-[#7000FF]" />
              <span>CASE STUDY // FOODELA UX/UI</span>
            </span>
            <span className="text-zinc-400 hidden sm:inline">·</span>
            <span className="font-display font-bold text-sm text-zinc-900 hidden sm:inline">
              FOODELA
            </span>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={figmaLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#7000FF] hover:bg-[#5c00d6] text-white font-mono text-xs font-bold uppercase tracking-wider rounded-sm transition-colors shadow-sm"
              title="Open Figma Interactive Prototype"
            >
              <span>Explore Prototype</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 text-zinc-600 hover:text-zinc-900 bg-[#EFEEEE] hover:bg-[#DCD3F2]/60 rounded-sm transition-colors cursor-pointer"
              aria-label="Close Case Study"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* CASE STUDY CONTENT BODY */}
        <div className="p-4 sm:p-8 md:p-12 space-y-12 sm:space-y-16 max-w-4xl mx-auto">
          
          {/* ========================================================
              SECTION 1: HERO / PROJECT INTRODUCTION
             ======================================================== */}
          <header className="space-y-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-[#7000FF]/10 border border-[#7000FF]/20 rounded-xs font-mono text-xs font-bold text-[#7000FF] uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-[#7000FF]" />
                <span>MOBILE APP CONCEPT • END-TO-END PRODUCT DESIGN</span>
              </div>
              <h1 id="foodela-title" className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-[#121212] tracking-tight leading-tight">
                FOODELA — Designing a clearer food-ordering journey
              </h1>
              <p className="text-base sm:text-lg text-zinc-700 font-sans leading-relaxed pt-1">
                A mobile food-ordering app concept exploring a connected journey from app launch and authentication to restaurant discovery, menu selection, checkout, and live delivery tracking.
              </p>
            </div>

            {/* METADATA FACT GRID */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-4 sm:p-5 bg-[#EFECE4] border border-[#D4CFC3] rounded-sm font-mono text-xs text-zinc-800">
              <div>
                <div className="text-[10px] text-zinc-500 uppercase tracking-wider mb-0.5">Project Type</div>
                <div className="font-bold">Independent Assignment</div>
              </div>
              <div>
                <div className="text-[10px] text-zinc-500 uppercase tracking-wider mb-0.5">Role</div>
                <div className="font-bold">End-to-End Product Designer</div>
              </div>
              <div>
                <div className="text-[10px] text-zinc-500 uppercase tracking-wider mb-0.5">Duration</div>
                <div className="font-bold">Independent Exploration</div>
              </div>
              <div>
                <div className="text-[10px] text-zinc-500 uppercase tracking-wider mb-0.5">Platform</div>
                <div className="font-bold">iOS / Android Mobile App</div>
              </div>
              <div>
                <div className="text-[10px] text-zinc-500 uppercase tracking-wider mb-0.5">Tooling</div>
                <div className="font-bold">Figma & React UI</div>
              </div>
              <div>
                <div className="text-[10px] text-zinc-500 uppercase tracking-wider mb-0.5">Deliverables</div>
                <div className="font-bold">Screens + Interactive Prototype</div>
              </div>
            </div>

            {/* ACTION CTA ROW */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={figmaLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-[#7000FF] to-[#8132E8] hover:from-[#5c00d6] hover:to-[#6f24cb] text-white font-mono text-xs font-bold uppercase tracking-wider rounded-sm transition-all shadow-md hover:shadow-lg"
              >
                <span>Explore Prototype</span>
                <ExternalLink className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={scrollToOverview}
                className="inline-flex items-center gap-2 px-5 py-3 bg-white hover:bg-[#EFEEEE] text-zinc-900 border border-[#DCD3F2] font-mono text-xs font-bold uppercase tracking-wider rounded-sm transition-colors cursor-pointer"
              >
                <span>Explore Case Study</span>
                <ArrowRight className="w-4 h-4 text-[#7000FF]" />
              </button>
            </div>

            <p className="text-sm text-zinc-700 leading-relaxed">
              Foodela is a mobile food-ordering app concept created to explore how onboarding, splash identity, authentication, restaurant discovery, menu selection, cart review, checkout and delivery tracking can work as one connected experience. Working independently in Figma across the app structure, interface design and prototype interactions, this case study focuses on making each stage of the ordering journey understandable while identifying future validation opportunities.
            </p>

            {/* SCREEN SLOT 01: HERO MONTAGE */}
            <div
              id="FOODELA_HERO"
              className="relative w-full bg-[#EFE8F8]/80 border border-[#DCD3F2] rounded-sm overflow-hidden p-3 sm:p-4 flex items-center justify-center shadow-xs"
            >
              <div className="w-full bg-white p-2 sm:p-3 border border-[#DFD5F2] rounded-xs ring-1 ring-black/5 shadow-xs flex justify-center">
                <img
                  src="/assets/aistudio/Hero_Montage_4dcadfa0.jpg"
                  alt="Foodela Hero Montage — Connected Ordering Journey"
                  className="w-full h-auto max-h-[550px] object-contain"
                  loading="eager"
                />
              </div>
            </div>
          </header>

          {/* ========================================================
              SECTION 2: EXPLORE THE EXPERIENCE (EARLY PROTOTYPE PREVIEW)
             ======================================================== */}
          <section className="space-y-6 pt-6 border-t border-[#DCD3F2]">
            <div className="space-y-2">
              <span className="font-mono text-xs font-bold tracking-widest text-[#7000FF] uppercase">
                02 / EXPLORE THE EXPERIENCE
              </span>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#121212]">
                Interactive Prototype Preview
              </h2>
            </div>

            {/* PROTOTYPE EMBED / LAUNCH CARD */}
            <div className="p-6 bg-white border border-[#DCD3F2] rounded-sm space-y-4 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Play className="w-4 h-4 text-[#7000FF] fill-[#7000FF]" />
                  <span className="font-mono text-xs font-bold text-zinc-900 uppercase tracking-wider">
                    Interactive Figma Concept Flow
                  </span>
                </div>
                <span className="px-2.5 py-1 bg-[#7000FF]/10 text-[#7000FF] font-mono text-[10px] font-bold uppercase rounded-sm border border-[#7000FF]/20">
                  Figma Concept
                </span>
              </div>
              <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed">
                Interact with the primary Foodela prototype directly below or open the full Figma canvas in a new tab. The connected flow spans splash identity, authentication, discovery, restaurant selection, cart review, address entry, payment selection, and delivery tracking.
              </p>

              {/* CLEAN FUNCTIONAL PROTOTYPE LINK */}
              <div className="flex justify-center pt-2">
                <a
                  href={figmaLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#7000FF] hover:bg-[#5c00d6] text-white font-mono text-xs font-bold uppercase tracking-wider rounded-sm transition-all shadow-md"
                >
                  <span>Launch Figma Prototype</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          </section>

          {/* ========================================================
              SECTION 3: PROJECT OVERVIEW & DESIGN CHALLENGE
             ======================================================== */}
          <section id="foodela-overview" className="space-y-6 pt-6 border-t border-[#DCD3F2]">
            <div className="space-y-2">
              <span className="font-mono text-xs font-bold tracking-widest text-[#7000FF] uppercase">
                03 / DESIGN CHALLENGE & SCOPE
              </span>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#121212]">
                Food ordering is a sequence, not a single action
              </h2>
            </div>

            <p className="text-sm sm:text-base text-zinc-700 leading-relaxed">
              Food ordering involves a sequence of connected decisions. A person may launch the app, verify their account, discover a restaurant, compare menu options, select items, review the cart, provide delivery details, choose a payment method and follow the order after checkout. Foodela explores how these stages can be organised into a clear mobile experience where the next step is easy to understand.
            </p>

            {/* CORE DESIGN QUESTION BOX */}
            <div className="p-6 bg-white border border-[#DCD3F2] rounded-sm space-y-2 shadow-sm border-l-4 border-l-[#7000FF]">
              <div className="font-mono text-xs font-bold text-[#7000FF] uppercase tracking-wider">
                Core Design Question
              </div>
              <blockquote className="font-display font-bold text-lg sm:text-xl text-zinc-900 leading-snug">
                “How might I design a food-ordering experience that helps people move from app launch and authentication to discovering a restaurant, placing an order, and tracking delivery through clear, connected steps?”
              </blockquote>
              <p className="text-xs font-mono text-zinc-500 pt-1">
                * This is the design challenge explored in the project, not a user-validated problem statement.
              </p>
            </div>

            {/* SCREEN SLOT 02: JOURNEY OVERVIEW */}
            <div
              id="FOODELA_JOURNEY_OVERVIEW"
              className="relative w-full bg-[#EFE8F8]/80 border border-[#DCD3F2] rounded-sm overflow-hidden p-3 sm:p-4 flex flex-col items-center justify-center shadow-xs"
            >
              <div className="w-full bg-white p-2 sm:p-3 border border-[#DFD5F2] rounded-xs ring-1 ring-black/5 shadow-xs">
                <img
                  src="/assets/aistudio/FOODELA_JOURNEY_OVERVIEW_f354a8ef.png"
                  alt="Foodela Ordering Journey Overview"
                  className="w-full h-auto max-h-[550px] object-contain"
                  loading="lazy"
                />
              </div>
            </div>
          </section>

          {/* ========================================================
              SECTION 4: DESIGN EXPLORATION & WORKING HYPOTHESES
             ======================================================== */}
          <section className="space-y-6 pt-6 border-t border-[#DCD3F2]">
            <div className="space-y-2">
              <span className="font-mono text-xs font-bold tracking-widest text-[#7000FF] uppercase">
                04 / DESIGN EXPLORATION & DIRECTION
              </span>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#121212]">
                Be clear about what was — and wasn't — validated
              </h2>
            </div>

            <p className="text-sm text-zinc-700 leading-relaxed">
              The project began with independent exploration of food-delivery app interfaces and the structure of a typical ordering journey. I considered how people might launch the app, sign in or browse as a guest, discover restaurants, scan menu options, review an order, choose delivery and payment details, and understand progress after checkout.
            </p>

            {/* EVIDENCE TRANSPARENCY NOTICE */}
            <div className="p-4 bg-white/90 border border-[#DCD3F2] rounded-sm flex items-start gap-3 shadow-xs">
              <AlertCircle className="w-5 h-5 text-[#7000FF] shrink-0 mt-0.5" />
              <div className="text-xs text-zinc-700 leading-relaxed font-mono">
                <strong>Evidence Limitation Notice:</strong> No formal participant interviews, survey analysis or usability testing are claimed in this case study. The needs below are working hypotheses intended for future validation.
              </div>
            </div>

            {/* WORKING HYPOTHESES BOARD */}
            <div className="space-y-3 pt-2">
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-zinc-900">
                Working Hypotheses — What the design set out to make easier
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-4 bg-white border border-[#DCD3F2] rounded-sm space-y-1">
                  <div className="font-mono text-xs font-bold text-[#7000FF]">01 ONBOARD & AUTH</div>
                  <p className="text-xs text-zinc-700">People want instant brand recognition on launch and low-friction OTP login.</p>
                </div>
                <div className="p-4 bg-white border border-[#DCD3F2] rounded-sm space-y-1">
                  <div className="font-mono text-xs font-bold text-[#7000FF]">02 DISCOVER</div>
                  <p className="text-xs text-zinc-700">People may want multiple entry points, including categories and search.</p>
                </div>
                <div className="p-4 bg-white border border-[#DCD3F2] rounded-sm space-y-1">
                  <div className="font-mono text-xs font-bold text-[#7000FF]">03 EVALUATE</div>
                  <p className="text-xs text-zinc-700">People may want restaurant context and menu choices before deciding.</p>
                </div>
                <div className="p-4 bg-white border border-[#DCD3F2] rounded-sm space-y-1">
                  <div className="font-mono text-xs font-bold text-[#7000FF]">04 REVIEW & CHECKOUT</div>
                  <p className="text-xs text-zinc-700">People may want to check selected items and payable amount before payment.</p>
                </div>
                <div className="p-4 bg-white border border-[#DCD3F2] rounded-sm space-y-1">
                  <div className="font-mono text-xs font-bold text-[#7000FF]">05 TRACK</div>
                  <p className="text-xs text-zinc-700">People may want progress communicated through distinct delivery stages.</p>
                </div>
                <div className="p-4 bg-white border border-[#DCD3F2] rounded-sm space-y-1">
                  <div className="font-mono text-xs font-bold text-[#7000FF]">06 RETURN</div>
                  <p className="text-xs text-zinc-700">People may need convenient access to orders, addresses, support and settings.</p>
                </div>
              </div>
            </div>

            {/* SCREEN SLOT 03: HYPOTHESIS MAP */}
            <div
              id="FOODELA_HYPOTHESIS_MAP"
              className="relative w-full bg-[#EFE8F8]/80 border border-[#DCD3F2] rounded-sm overflow-hidden p-3 sm:p-4 flex flex-col items-center justify-center shadow-xs"
            >
              <div className="w-full bg-white p-2 sm:p-3 border border-[#DFD5F2] rounded-xs ring-1 ring-black/5 shadow-xs">
                <img
                  src="/assets/aistudio/Hypotheses_Case_Study_0e71abe1.png"
                  alt="Foodela Working Hypotheses Map"
                  className="w-full h-auto max-h-[550px] object-contain"
                  loading="lazy"
                />
              </div>
            </div>
          </section>

          {/* ========================================================
              SECTION 5: INFORMATION ARCHITECTURE
             ======================================================== */}
          <section className="space-y-6 pt-6 border-t border-[#DCD3F2]">
            <div className="space-y-2">
              <span className="font-mono text-xs font-bold tracking-widest text-[#7000FF] uppercase">
                05 / INFORMATION ARCHITECTURE
              </span>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#121212]">
                App Structure & Information Architecture
              </h2>
            </div>

            <p className="text-sm text-zinc-700 leading-relaxed">
              The mind map organises the product scope into six connected areas: App Launch & Onboarding, Authentication, Discovery, Explore, Checkout & Tracking, and Account. It is a product-structure artefact derived from the intended experience and prototype screens.
            </p>

            {/* MIND MAP BOARD */}
            <div className="p-5 bg-white border border-[#DCD3F2] rounded-sm space-y-4 shadow-xs">
              <div className="font-mono text-xs font-bold text-[#7000FF] uppercase tracking-wider">
                FOODELA MIND MAP (6 CONNECTED AREAS)
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 font-mono text-xs">
                <div className="p-3 bg-[#F8F9FA] border border-[#EDEEEF] rounded-sm">
                  <div className="font-bold text-[#7000FF] mb-1">LAUNCH & AUTH</div>
                  <div className="text-zinc-600 text-[11px]">Splash • Login • Sign-up • OTP</div>
                </div>
                <div className="p-3 bg-[#F8F9FA] border border-[#EDEEEF] rounded-sm">
                  <div className="font-bold text-zinc-900 mb-1">DISCOVER</div>
                  <div className="text-zinc-600 text-[11px]">Home • Search • Categories</div>
                </div>
                <div className="p-3 bg-[#F8F9FA] border border-[#EDEEEF] rounded-sm">
                  <div className="font-bold text-zinc-900 mb-1">EXPLORE</div>
                  <div className="text-zinc-600 text-[11px]">Restaurant • Menu • Items</div>
                </div>
                <div className="p-3 bg-[#F8F9FA] border border-[#EDEEEF] rounded-sm">
                  <div className="font-bold text-zinc-900 mb-1">ORDER & CHECKOUT</div>
                  <div className="text-zinc-600 text-[11px]">Cart • Address • Payment</div>
                </div>
                <div className="p-3 bg-[#F8F9FA] border border-[#EDEEEF] rounded-sm">
                  <div className="font-bold text-zinc-900 mb-1">TRACK</div>
                  <div className="text-zinc-600 text-[11px]">Preparing • Packing • Out • Delivered</div>
                </div>
                <div className="p-3 bg-[#F8F9FA] border border-[#EDEEEF] rounded-sm">
                  <div className="font-bold text-zinc-900 mb-1">ACCOUNT</div>
                  <div className="text-zinc-600 text-[11px]">Profile • Orders • Addresses • Settings</div>
                </div>
              </div>
            </div>

            {/* SCREEN SLOT 04: MIND MAP MEDIA */}
            <div
              id="FOODELA_MIND_MAP"
              className="relative w-full bg-[#EFE8F8]/80 border border-[#DCD3F2] rounded-sm overflow-hidden p-3 sm:p-4 flex flex-col items-center justify-center shadow-xs"
            >
              <div className="w-full bg-white p-2 sm:p-3 border border-[#DFD5F2] rounded-xs ring-1 ring-black/5 shadow-xs">
                <img
                  src="/assets/aistudio/_Mind_Map__92323574.png"
                  alt="Foodela Product Mind Map"
                  className="w-full h-auto max-h-[550px] object-contain"
                  loading="lazy"
                />
              </div>
            </div>

            {/* INFORMATION ARCHITECTURE BOARD */}
            <div className="space-y-3 pt-4">
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-zinc-900">
                Information Architecture — App Destination Grouping
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 font-mono text-xs">
                <div className="p-4 bg-white border border-[#DCD3F2] rounded-sm space-y-1.5 border-t-2 border-t-[#7000FF]">
                  <div className="font-bold text-[#7000FF]">APP LAUNCH & AUTH</div>
                  <ul className="text-zinc-700 space-y-0.5 text-[11px]">
                    <li>• Splash Screen</li>
                    <li>• Login (Phone / Email)</li>
                    <li>• Sign-up / Register</li>
                    <li>• OTP Verification</li>
                  </ul>
                </div>
                <div className="p-4 bg-white border border-[#DCD3F2] rounded-sm space-y-1.5">
                  <div className="font-bold text-[#7000FF]">DISCOVERY</div>
                  <ul className="text-zinc-700 space-y-0.5 text-[11px]">
                    <li>• Home</li>
                    <li>• Search</li>
                    <li>• Filter / sort</li>
                    <li>• Categories</li>
                  </ul>
                </div>
                <div className="p-4 bg-white border border-[#DCD3F2] rounded-sm space-y-1.5">
                  <div className="font-bold text-[#7000FF]">RESTAURANT & MENU</div>
                  <ul className="text-zinc-700 space-y-0.5 text-[11px]">
                    <li>• Restaurant overview</li>
                    <li>• Menu categories</li>
                    <li>• Food selection</li>
                  </ul>
                </div>
                <div className="p-4 bg-white border border-[#DCD3F2] rounded-sm space-y-1.5">
                  <div className="font-bold text-[#7000FF]">CART & CHECKOUT</div>
                  <ul className="text-zinc-700 space-y-0.5 text-[11px]">
                    <li>• Cart</li>
                    <li>• Delivery address</li>
                    <li>• Payment method</li>
                    <li>• Confirmation</li>
                  </ul>
                </div>
                <div className="p-4 bg-white border border-[#DCD3F2] rounded-sm space-y-1.5">
                  <div className="font-bold text-[#7000FF]">TRACKING</div>
                  <ul className="text-zinc-700 space-y-0.5 text-[11px]">
                    <li>• Preparing</li>
                    <li>• Packing</li>
                    <li>• Out for Delivery</li>
                    <li>• Delivered</li>
                    <li>• Order details</li>
                  </ul>
                </div>
                <div className="p-4 bg-white border border-[#DCD3F2] rounded-sm space-y-1.5">
                  <div className="font-bold text-[#7000FF]">ACCOUNT</div>
                  <ul className="text-zinc-700 space-y-0.5 text-[11px]">
                    <li>• Profile</li>
                    <li>• Personal details</li>
                    <li>• My Orders</li>
                    <li>• Saved addresses</li>
                    <li>• Help & Support</li>
                    <li>• Settings</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* SCREEN SLOT 05: IA DIAGRAM */}
            <div
              id="FOODELA_INFORMATION_ARCHITECTURE"
              className="relative w-full bg-[#EFE8F8]/80 border border-[#DCD3F2] rounded-sm overflow-hidden p-3 sm:p-4 flex flex-col items-center justify-center shadow-xs"
            >
              <div className="w-full bg-white p-2 sm:p-3 border border-[#DFD5F2] rounded-xs ring-1 ring-black/5 shadow-xs">
                <img
                  src="/assets/aistudio/_Information_Architecture_998f4710.png"
                  alt="Foodela Information Architecture Diagram"
                  className="w-full h-auto max-h-[550px] object-contain"
                  loading="lazy"
                />
              </div>
            </div>
          </section>

          {/* ========================================================
              SECTION 6: MAIN USER JOURNEY & WIREFRAMES
             ======================================================== */}
          <section className="space-y-6 pt-6 border-t border-[#DCD3F2]">
            <div className="space-y-2">
              <span className="font-mono text-xs font-bold tracking-widest text-[#7000FF] uppercase">
                06 / MAIN USER JOURNEY
              </span>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#121212]">
                From Launch to Delivery
              </h2>
            </div>

            {/* USER FLOW SEQUENCE DIAGRAM */}
            <div className="p-5 bg-white border border-[#DCD3F2] rounded-sm space-y-3 shadow-xs">
              <div className="flex items-center justify-between">
                <div className="font-mono text-xs font-bold text-[#7000FF] uppercase tracking-wider">
                  PRIMARY USER FLOW SEQUENCE (12 STEPS)
                </div>
                <span className="text-[11px] font-mono text-zinc-500">Flexible Entry: Guest or Auth</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 font-mono text-[11px] text-zinc-800">
                <div className="p-2 bg-[#F8F9FA] rounded-sm border border-[#7000FF]/30 font-bold text-[#7000FF]">01 App Launch & Splash</div>
                <div className="p-2 bg-[#F8F9FA] rounded-sm border border-[#7000FF]/30 font-bold text-[#7000FF]">02 Login / Sign-up</div>
                <div className="p-2 bg-[#F8F9FA] rounded-sm border border-[#7000FF]/30 font-bold text-[#7000FF]">03 OTP Verification</div>
                <div className="p-2 bg-[#F8F9FA] rounded-sm border border-[#EDEEEF]">04 Home / Discovery</div>
                <div className="p-2 bg-[#F8F9FA] rounded-sm border border-[#EDEEEF]">05 Search or Browse</div>
                <div className="p-2 bg-[#F8F9FA] rounded-sm border border-[#EDEEEF]">06 Restaurant Overview</div>
                <div className="p-2 bg-[#F8F9FA] rounded-sm border border-[#EDEEEF]">07 Menu Exploration</div>
                <div className="p-2 bg-[#F8F9FA] rounded-sm border border-[#EDEEEF]">08 Select Items & Cart</div>
                <div className="p-2 bg-[#F8F9FA] rounded-sm border border-[#EDEEEF]">09 Delivery Address</div>
                <div className="p-2 bg-[#F8F9FA] rounded-sm border border-[#EDEEEF]">10 Payment Method</div>
                <div className="p-2 bg-[#F8F9FA] rounded-sm border border-[#EDEEEF]">11 Confirmation Anim</div>
                <div className="p-2 bg-[#F8F9FA] rounded-sm border border-[#EDEEEF]">12 Live Order Tracking</div>
              </div>
              <p className="text-[11px] text-zinc-500 font-mono pt-1">
                * Navigation logic supports guest exploration: users can browse restaurants and menus as guests before completing authentication during checkout.
              </p>
            </div>

            {/* SCREEN SLOT 06: USER FLOW */}
            <div
              id="FOODELA_USER_FLOW"
              className="relative w-full bg-[#EFE8F8]/80 border border-[#DCD3F2] rounded-sm overflow-hidden p-3 sm:p-4 flex flex-col items-center justify-center shadow-xs"
            >
              <div className="w-full bg-white p-2 sm:p-3 border border-[#DFD5F2] rounded-xs ring-1 ring-black/5 shadow-xs">
                <img
                  src="/assets/aistudio/User_Flow_55658741.png"
                  alt="Foodela Primary User Flow Diagram"
                  className="w-full h-auto max-h-[550px] object-contain"
                  loading="lazy"
                />
              </div>
            </div>

            {/* SCREEN SLOT 07: WIREFRAMES */}
            <div
              id="FOODELA_WIREFRAMES"
              className="relative w-full bg-[#EFE8F8]/80 border border-[#DCD3F2] rounded-sm overflow-hidden p-3 sm:p-4 flex flex-col items-center justify-center shadow-xs"
            >
              <div className="w-full bg-white p-2 sm:p-3 border border-[#DFD5F2] rounded-xs ring-1 ring-black/5 shadow-xs">
                <img
                  src="/assets/aistudio/wireframe_foodela_bb2c9fd0.png"
                  alt="Foodela Original Wireframes"
                  className="w-full h-auto max-h-[550px] object-contain"
                  loading="lazy"
                />
              </div>
            </div>
          </section>

          {/* ========================================================
              SECTION 7: KEY SCREEN WALKTHROUGH
             ======================================================== */}
          <section className="space-y-8 pt-6 border-t border-[#DCD3F2]">
            <div className="space-y-2">
              <span className="font-mono text-xs font-bold tracking-widest text-[#7000FF] uppercase">
                07 / KEY SCREEN WALKTHROUGH
              </span>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#121212]">
                Designing the App Journey: Onboarding to Tracking
              </h2>
            </div>

            {/* ----------------------------------------------------
                ENTRY & AUTHENTICATION STAGES
               ---------------------------------------------------- */}
            <div className="space-y-6 bg-white p-6 border border-[#DCD3F2] rounded-sm shadow-xs">
              <div className="flex items-center gap-2">
                <Lock className="w-5 h-5 text-[#7000FF]" />
                <h3 className="font-display font-bold text-xl text-[#121212]">
                  1. App Launch, Onboarding & Authentication
                </h3>
              </div>
              <p className="text-sm text-zinc-700 leading-relaxed">
                The onboarding sequence introduces Foodela's electric purple identity while establishing quick, low-friction entry pathways. Users can sign in immediately using OTP verification or browse restaurants as a guest.
              </p>

              {/* SPLASH SCREEN SLOT */}
              <div className="space-y-3 pt-2">
                <div className="flex items-center justify-between">
                  <h4 className="font-display font-bold text-base text-zinc-900 flex items-center gap-2">
                    <span>A. App Splash Screen</span>
                    <span className="px-2 py-0.5 bg-[#7000FF]/10 text-[#7000FF] text-[10px] font-mono font-bold uppercase rounded-xs">
                      Brand Onboarding
                    </span>
                  </h4>
                </div>
                <p className="text-xs text-zinc-600 leading-relaxed">
                  Establishes immediate brand recognition with the Foodela wordmark and icon mark set against a clean electric purple gradient background.
                </p>
                <div
                  id="FOODELA_SPLASH_SCREEN"
                  className="relative w-full aspect-[16/9] bg-zinc-950 rounded-sm overflow-hidden flex items-center justify-center shadow-xs"
                >
                  <video
                    src="/assets/aistudio/foodela_splash_in_phone_loop_3dd564b8.mp4"
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>

              {/* LOGIN & SIGNUP SLOTS */}
              <div className="space-y-3 pt-4 border-t border-[#EDEEEF]">
                <div className="flex items-center justify-between">
                  <h4 className="font-display font-bold text-base text-zinc-900 flex items-center gap-2">
                    <span>B. Login & Sign-Up Credentials</span>
                    <span className="px-2 py-0.5 bg-[#7000FF]/10 text-[#7000FF] text-[10px] font-mono font-bold uppercase rounded-xs">
                      Account Access
                    </span>
                  </h4>
                </div>
                <p className="text-xs text-zinc-600 leading-relaxed">
                  Presents phone-number input and email credentials with clear secondary actions, allowing returning users to sign in quickly or new users to register.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div
                    id="FOODELA_LOGIN_SCREEN"
                    className="relative w-full bg-[#EFE8F8]/80 border border-[#DCD3F2] rounded-sm overflow-hidden p-3 flex flex-col items-center justify-between shadow-xs"
                  >
                    <div className="w-full bg-white p-2 sm:p-2.5 border border-[#DFD5F2] rounded-xs ring-1 ring-black/5 flex flex-col items-center shadow-xs">
                      <img
                        src="/assets/aistudio/login_b0c0b8e0.png"
                        alt="Foodela Login Screen"
                        className="w-full h-auto max-h-[480px] object-contain"
                        loading="lazy"
                      />
                    </div>
                    <span className="text-[11px] font-mono text-zinc-600 mt-2.5 text-center font-medium">
                      Login Screen (Phone / Email)
                    </span>
                  </div>

                  <div
                    id="FOODELA_SIGNUP_SCREEN"
                    className="relative w-full bg-[#EFE8F8]/80 border border-[#DCD3F2] rounded-sm overflow-hidden p-3 flex flex-col items-center justify-between shadow-xs"
                  >
                    <div className="w-full bg-white p-2 sm:p-2.5 border border-[#DFD5F2] rounded-xs ring-1 ring-black/5 flex flex-col items-center shadow-xs">
                      <img
                        src="/assets/aistudio/register_8f010c21.png"
                        alt="Foodela Sign-up Screen"
                        className="w-full h-auto max-h-[480px] object-contain"
                        loading="lazy"
                      />
                    </div>
                    <span className="text-[11px] font-mono text-zinc-600 mt-2.5 text-center font-medium">
                      Sign-Up Screen (New Account Registration)
                    </span>
                  </div>
                </div>
              </div>

              {/* SECURITY & VERIFICATION SLOTS (FORGOT PASSWORD + OTP) */}
              <div className="space-y-3 pt-4 border-t border-[#EDEEEF]">
                <div className="flex items-center justify-between">
                  <h4 className="font-display font-bold text-base text-zinc-900 flex items-center gap-2">
                    <span>C. Security, Password Recovery & OTP Verification</span>
                    <span className="px-2 py-0.5 bg-[#6BDDBF]/20 text-[#0F6851] text-[10px] font-mono font-bold uppercase rounded-xs border border-[#6BDDBF]/50">
                      High-Trust Security
                    </span>
                  </h4>
                </div>
                <p className="text-xs text-zinc-600 leading-relaxed">
                  Dedicated Forgot Password email recovery flow and 4-digit / 6-digit OTP verification screens for fast, secure authentication.
                </p>
                <div
                  id="FOODELA_VERIFICATION_SCREEN"
                  className="relative w-full bg-[#EFE8F8]/80 border border-[#DCD3F2] rounded-sm overflow-hidden p-3 sm:p-4 shadow-xs"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col items-center justify-between bg-white p-2.5 border border-[#DFD5F2] rounded-xs ring-1 ring-black/5 shadow-xs">
                      <img
                        src="/assets/aistudio/password.png"
                        alt="Foodela Forgot Password Recovery Screen"
                        className="w-full h-auto max-h-[480px] object-contain"
                        loading="lazy"
                      />
                      <span className="text-[11px] font-mono text-zinc-600 mt-2.5 text-center font-medium">
                        Forgot Password (Email Verification Link)
                      </span>
                    </div>

                    <div className="flex flex-col items-center justify-between bg-white p-2.5 border border-[#DFD5F2] rounded-xs ring-1 ring-black/5 shadow-xs">
                      <img
                        src="/assets/aistudio/code_72dc3d89.png"
                        alt="Foodela Security & OTP Verification Screen"
                        className="w-full h-auto max-h-[480px] object-contain"
                        loading="lazy"
                      />
                      <span className="text-[11px] font-mono text-zinc-600 mt-2.5 text-center font-medium">
                        OTP Verification Code (Auto-Confirm)
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 2. DISCOVERY / HOME */}
            <div className="space-y-4 pt-4 border-t border-[#DCD3F2]/60">
              <h3 className="font-display font-bold text-lg text-zinc-900">2. Discovery (Home & Search)</h3>
              <p className="text-sm text-zinc-700 leading-relaxed">
                The home screen acts as the entry point to restaurant and food discovery. The layout brings search, food categories and restaurant options into one browsing surface, exploring multiple ways to begin an order.
              </p>
              <div
                id="FOODELA_HOME_SCREEN"
                className="relative w-full bg-[#EFE8F8]/80 border border-[#DCD3F2] rounded-sm overflow-hidden p-3 sm:p-4 space-y-4 shadow-xs"
              >
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 items-start">
                  <div className="flex flex-col items-center bg-white p-2.5 border border-[#DFD5F2] rounded-xs ring-1 ring-black/5 shadow-xs h-full justify-between">
                    <img
                      src="/assets/aistudio/home_a1d33b7f.png"
                      alt="Foodela Home Discovery View"
                      className="w-full h-auto max-h-[480px] object-contain"
                      loading="lazy"
                    />
                    <span className="text-[11px] font-mono text-zinc-600 mt-2.5 text-center font-medium">Home Overview</span>
                  </div>

                  <div className="flex flex-col items-center bg-white p-2.5 border border-[#DFD5F2] rounded-xs ring-1 ring-black/5 shadow-xs h-full justify-between">
                    <img
                      src="/assets/aistudio/home_hull_height_1fb66681.png"
                      alt="Foodela Home Full Height View"
                      className="w-full h-auto max-h-[480px] object-contain"
                      loading="lazy"
                    />
                    <span className="text-[11px] font-mono text-zinc-600 mt-2.5 text-center font-medium">Full Length Feed</span>
                  </div>

                  <div className="flex flex-col items-center bg-white p-2.5 border border-[#DFD5F2] rounded-xs ring-1 ring-black/5 shadow-xs h-full justify-between">
                    <img
                      src="/assets/aistudio/Filter_sort_ba2e83d9.png"
                      alt="Foodela Filter and Sort Options"
                      className="w-full h-auto max-h-[480px] object-contain"
                      loading="lazy"
                    />
                    <span className="text-[11px] font-mono text-zinc-600 mt-2.5 text-center font-medium">Filter & Sort Sheet</span>
                  </div>
                </div>
              </div>
            </div>

            {/* 3. RESTAURANT & MENU */}
            <div className="space-y-4 pt-4 border-t border-[#DCD3F2]/60">
              <h3 className="font-display font-bold text-lg text-zinc-900">3. Restaurant & Menu</h3>
              <p className="text-sm text-zinc-700 leading-relaxed">
                The restaurant view establishes context before presenting menu categories and food choices. Item imagery, names and prices support scanning, while category tabs allow seamless navigation across Signature Pizzas, Sides, and Desserts.
              </p>
              <div
                id="FOODELA_RESTAURANT_MENU"
                className="relative w-full bg-[#EFE8F8]/80 border border-[#DCD3F2] rounded-sm overflow-hidden p-3 sm:p-4 shadow-xs"
              >
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-start">
                  <div className="flex flex-col items-center bg-white p-2.5 border border-[#DFD5F2] rounded-xs ring-1 ring-black/5 shadow-xs h-full justify-between">
                    <img
                      src="/assets/aistudio/dominos_0a351e64.png"
                      alt="Domino's Signature Pizza Menu"
                      className="w-full h-auto max-h-[480px] object-contain"
                      loading="lazy"
                    />
                    <span className="text-[11px] font-mono text-zinc-600 mt-2.5 text-center font-medium">
                      <strong className="text-[#7000FF]">1.</strong> Signature Pizzas
                    </span>
                  </div>

                  <div className="flex flex-col items-center bg-white p-2.5 border border-[#DFD5F2] rounded-xs ring-1 ring-black/5 shadow-xs h-full justify-between">
                    <img
                      src="/assets/aistudio/restaurnat_3f20b790.png"
                      alt="Domino's Signature Sides Menu"
                      className="w-full h-auto max-h-[480px] object-contain"
                      loading="lazy"
                    />
                    <span className="text-[11px] font-mono text-zinc-600 mt-2.5 text-center font-medium">
                      <strong className="text-[#7000FF]">2.</strong> Signature Sides
                    </span>
                  </div>

                  <div className="flex flex-col items-center bg-white p-2.5 border border-[#DFD5F2] rounded-xs ring-1 ring-black/5 shadow-xs h-full justify-between">
                    <img
                      src="/assets/aistudio/restaurant_page_0f7eb753.png"
                      alt="Domino's Signature Desserts Menu"
                      className="w-full h-auto max-h-[480px] object-contain"
                      loading="lazy"
                    />
                    <span className="text-[11px] font-mono text-zinc-600 mt-2.5 text-center font-medium">
                      <strong className="text-[#7000FF]">3.</strong> Signature Desserts
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* 4. CART REVIEW */}
            <div className="space-y-4 pt-4 border-t border-[#DCD3F2]/60">
              <h3 className="font-display font-bold text-lg text-zinc-900">4. Cart Review</h3>
              <p className="text-sm text-zinc-700 leading-relaxed">
                The cart collects selected items and their prices in one review step. Savings are separated from the item list, and the payment action moves the journey forward.
              </p>
              <div
                id="FOODELA_CART"
                className="relative w-full bg-[#EFE8F8]/80 border border-[#DCD3F2] rounded-sm overflow-hidden p-3 sm:p-4 shadow-xs"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
                  <div className="flex flex-col items-center bg-white p-2.5 border border-[#DFD5F2] rounded-xs ring-1 ring-black/5 shadow-xs h-full justify-between">
                    <img
                      src="/assets/aistudio/cart_aeda9282.png"
                      alt="Foodela Cart Review Screen"
                      className="w-full h-auto max-h-[480px] object-contain"
                      loading="lazy"
                    />
                    <span className="text-[11px] font-mono text-zinc-600 mt-2.5 text-center font-medium">Cart Item Breakdown</span>
                  </div>
                  <div className="flex flex-col items-center bg-white p-2.5 border border-[#DFD5F2] rounded-xs ring-1 ring-black/5 shadow-xs h-full justify-between">
                    <img
                      src="/assets/aistudio/push_cart_57c19ecc.png"
                      alt="Foodela Quick Add Cart Sheet"
                      className="w-full h-auto max-h-[480px] object-contain"
                      loading="lazy"
                    />
                    <span className="text-[11px] font-mono text-zinc-600 mt-2.5 text-center font-medium">Cart Push Sheet</span>
                  </div>
                </div>
              </div>
            </div>

            {/* 5. DELIVERY ADDRESS */}
            <div className="space-y-4 pt-4 border-t border-[#DCD3F2]/60">
              <h3 className="font-display font-bold text-lg text-zinc-900">5. Delivery Address</h3>
              <p className="text-sm text-zinc-700 leading-relaxed">
                The address-selection screen offers search, current-location access, adding a new address and choosing a saved address. The collapsed list is the primary view.
              </p>
              <div
                id="FOODELA_ADDRESS"
                className="relative w-full bg-[#EFE8F8]/80 border border-[#DCD3F2] rounded-sm overflow-hidden p-3 sm:p-4 shadow-xs"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
                  <div className="flex flex-col items-center bg-white p-2.5 border border-[#DFD5F2] rounded-xs ring-1 ring-black/5 shadow-xs h-full justify-between">
                    <img
                      src="/assets/aistudio/address_6f5547d4.png"
                      alt="Foodela Delivery Address Selection"
                      className="w-full h-auto max-h-[480px] object-contain"
                      loading="lazy"
                    />
                    <span className="text-[11px] font-mono text-zinc-600 mt-2.5 text-center font-medium">Saved Delivery Addresses</span>
                  </div>
                  <div className="flex flex-col items-center bg-white p-2.5 border border-[#DFD5F2] rounded-xs ring-1 ring-black/5 shadow-xs h-full justify-between">
                    <img
                      src="/assets/aistudio/address_2_2d8db4a4.png"
                      alt="Foodela Add New Address"
                      className="w-full h-auto max-h-[480px] object-contain"
                      loading="lazy"
                    />
                    <span className="text-[11px] font-mono text-zinc-600 mt-2.5 text-center font-medium">Add New Location Form</span>
                  </div>
                </div>
              </div>
            </div>

            {/* 6. PAYMENT SELECTION */}
            <div className="space-y-4 pt-4 border-t border-[#DCD3F2]/60">
              <h3 className="font-display font-bold text-lg text-zinc-900">6. Payment Selection</h3>
              <p className="text-sm text-zinc-700 leading-relaxed">
                Payment choices are grouped into UPI apps, cards and pay on delivery. The design places available methods in distinct sections and gives the user a visible Pay action.
              </p>
              <div
                id="FOODELA_PAYMENT"
                className="relative w-full bg-[#EFE8F8]/80 border border-[#DCD3F2] rounded-sm overflow-hidden p-3 sm:p-4 shadow-xs"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
                  <div className="flex flex-col items-center bg-white p-2.5 border border-[#DFD5F2] rounded-xs ring-1 ring-black/5 shadow-xs h-full justify-between">
                    <img
                      src="/assets/aistudio/payement_989f7b15.png"
                      alt="Foodela Payment Method Selection"
                      className="w-full h-auto max-h-[480px] object-contain"
                      loading="lazy"
                    />
                    <span className="text-[11px] font-mono text-zinc-600 mt-2.5 text-center font-medium">Payment Methods (UPI / Cards / COD)</span>
                  </div>
                  <div className="flex flex-col items-center bg-white p-2.5 border border-[#DFD5F2] rounded-xs ring-1 ring-black/5 shadow-xs h-full justify-between">
                    <img
                      src="/assets/aistudio/payement-1_3679063e.png"
                      alt="Foodela Payment Processing & Confirmation"
                      className="w-full h-auto max-h-[480px] object-contain"
                      loading="lazy"
                    />
                    <span className="text-[11px] font-mono text-zinc-600 mt-2.5 text-center font-medium">Payment Authorization State</span>
                  </div>
                </div>
              </div>
            </div>

            {/* 7. ORDER CONFIRMATION ANIMATION */}
            <div className="space-y-4 pt-4 border-t border-[#DCD3F2]/60">
              <h3 className="font-display font-bold text-lg text-[#121212]">7. Order Confirmation</h3>
              <p className="text-sm text-zinc-700 leading-relaxed">
                A short confirmation animation marks the transition after the Pay action, giving the ordering journey a distinct acknowledgement before moving into tracking.
              </p>
              <div
                id="FOODELA_CONFIRMATION_ANIMATION"
                className="relative w-full bg-[#EFE8F8]/80 border border-[#DCD3F2] rounded-sm overflow-hidden p-3 sm:p-4 flex flex-col items-center justify-center shadow-xs"
              >
                <div className="bg-white p-2.5 border border-[#DFD5F2] rounded-xs ring-1 ring-black/5 flex flex-col items-center shadow-xs">
                  <img
                    src="/assets/aistudio/payement-1_3679063e.png"
                    alt="Order Confirmation Transition"
                    className="w-full h-auto max-h-[480px] object-contain"
                    loading="lazy"
                  />
                </div>
                <span className="text-[11px] font-mono text-zinc-600 mt-2.5 text-center font-medium">
                  Order Confirmation & Success Acknowledgment
                </span>
              </div>
            </div>
          </section>

          {/* ========================================================
              SECTION 8: INTERACTION & PROTOTYPE DETAILS — TRACKING REDESIGN
             ======================================================== */}
          <section className="space-y-6 pt-6 border-t border-[#DCD3F2]">
            <div className="space-y-2">
              <span className="font-mono text-xs font-bold tracking-widest text-[#7000FF] uppercase">
                08 / INTERACTION & PROTOTYPE DETAILS
              </span>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#121212]">
                Order Tracking Redesign & Stage Hierarchy
              </h2>
            </div>

            <p className="text-sm text-zinc-700 leading-relaxed">
              The earlier tracking screens used a map, a four-stage progress indicator and a short status message. In the revised direction, the tracking experience gives more space to the current delivery stage and supporting order information.
            </p>

            {/* BEFORE / AFTER REDESIGN COMPARISON */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 bg-white border border-[#DCD3F2] rounded-sm space-y-2 shadow-xs">
                <div className="font-mono text-xs font-bold text-zinc-500 uppercase tracking-wider">
                  EARLIER DIRECTION (OLD)
                </div>
                <ul className="text-xs font-mono text-zinc-700 space-y-1">
                  <li>• Map-led screen focus</li>
                  <li>• Four-stage progress indicator</li>
                  <li>• Short status message</li>
                  <li>• Basic delivery / restaurant context</li>
                </ul>
              </div>
              <div className="p-4 bg-white border border-[#DCD3F2] rounded-sm space-y-2 shadow-xs border-l-4 border-l-[#7000FF]">
                <div className="font-mono text-xs font-bold text-[#7000FF] uppercase tracking-wider">
                  REVISED DIRECTION (NEW)
                </div>
                <ul className="text-xs font-mono text-zinc-700 space-y-1">
                  <li>• Explicit current-stage hierarchy</li>
                  <li>• ETA & status messaging panel</li>
                  <li>• Delivery-partner & restaurant context cards</li>
                  <li>• Easy order summary & post-order actions</li>
                </ul>
              </div>
            </div>

            {/* SCREEN SLOTS 14A & 14B: BEFORE / AFTER */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div
                id="FOODELA_TRACKING_OLD"
                className="relative w-full bg-[#EFE8F8]/80 border border-[#DCD3F2] rounded-sm overflow-hidden p-3 sm:p-4 flex flex-col items-center justify-between shadow-xs"
              >
                <div className="grid grid-cols-2 gap-2 w-full">
                  <div className="bg-white p-1.5 border border-[#DFD5F2] rounded-xs ring-1 ring-black/5">
                    <img
                      src="/assets/aistudio/order_preparing_old___769566dd.png"
                      alt="Earlier Tracking: Preparing"
                      className="w-full h-auto max-h-[300px] object-contain"
                      loading="lazy"
                    />
                  </div>
                  <div className="bg-white p-1.5 border border-[#DFD5F2] rounded-xs ring-1 ring-black/5">
                    <img
                      src="/assets/aistudio/packing__old__3fe75187.png"
                      alt="Earlier Tracking: Packing"
                      className="w-full h-auto max-h-[300px] object-contain"
                      loading="lazy"
                    />
                  </div>
                  <div className="bg-white p-1.5 border border-[#DFD5F2] rounded-xs ring-1 ring-black/5">
                    <img
                      src="/assets/aistudio/out_for_delivery4_old__eff4225b.png"
                      alt="Earlier Tracking: Out for Delivery"
                      className="w-full h-auto max-h-[300px] object-contain"
                      loading="lazy"
                    />
                  </div>
                  <div className="bg-white p-1.5 border border-[#DFD5F2] rounded-xs ring-1 ring-black/5">
                    <img
                      src="/assets/aistudio/delivered_old__165cf711.png"
                      alt="Earlier Tracking: Delivered"
                      className="w-full h-auto max-h-[300px] object-contain"
                      loading="lazy"
                    />
                  </div>
                </div>
                <span className="text-[11px] font-mono text-zinc-600 mt-2.5 text-center font-medium">
                  Earlier Map-Led Tracking Sequence
                </span>
              </div>

              <div
                id="FOODELA_TRACKING_NEW"
                className="relative w-full bg-[#EFE8F8]/80 border border-[#DCD3F2] rounded-sm overflow-hidden p-3 sm:p-4 flex flex-col items-center justify-between shadow-xs"
              >
                <div className="bg-white p-2.5 border border-[#DFD5F2] rounded-xs ring-1 ring-black/5 w-full flex justify-center">
                  <img
                    src="/assets/aistudio/order_preparing__288675b3.png"
                    alt="Revised Stage-Hierarchy Tracking Screen"
                    className="w-full h-auto max-h-[460px] object-contain"
                    loading="lazy"
                  />
                </div>
                <span className="text-[11px] font-mono text-zinc-600 mt-2.5 text-center font-medium">
                  Revised Stage Hierarchy Direction (Preparing View)
                </span>
              </div>
            </div>

            {/* REVISED TRACKING STAGES */}
            <div className="space-y-3 pt-4">
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-zinc-900">
                Tracking Stages — Four Stages, One Continuous Journey
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 font-mono text-xs">
                <div className="p-3 bg-white border border-[#DCD3F2] rounded-sm">
                  <div className="font-bold text-[#7000FF] text-[11px]">01 PREPARING</div>
                  <div className="text-zinc-600 text-[10px] mt-0.5">Restaurant preparing order</div>
                </div>
                <div className="p-3 bg-white border border-[#DCD3F2] rounded-sm">
                  <div className="font-bold text-[#7000FF] text-[11px]">02 PACKING</div>
                  <div className="text-zinc-600 text-[10px] mt-0.5">Order packed & checked</div>
                </div>
                <div className="p-3 bg-white border border-[#DCD3F2] rounded-sm">
                  <div className="font-bold text-[#7000FF] text-[11px]">03 OUT FOR DELIVERY</div>
                  <div className="text-zinc-600 text-[10px] mt-0.5">Rider on the way</div>
                </div>
                <div className="p-3 bg-white border border-[#DCD3F2] rounded-sm">
                  <div className="font-bold text-[#7000FF] text-[11px]">04 DELIVERED</div>
                  <div className="text-zinc-600 text-[10px] mt-0.5">Completion & feedback</div>
                </div>
              </div>
            </div>

            {/* SCREEN SLOT 15: TRACKING STAGES */}
            <div
              id="FOODELA_TRACKING_STAGES"
              className="relative w-full bg-[#EFE8F8]/80 border border-[#DCD3F2] rounded-sm overflow-hidden p-3 sm:p-4 shadow-xs"
            >
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 items-start">
                <div className="flex flex-col items-center bg-white p-2 border border-[#DFD5F2] rounded-xs ring-1 ring-black/5 shadow-xs h-full justify-between">
                  <img
                    src="/assets/aistudio/order_preparing__288675b3.png"
                    alt="Stage 1: Preparing"
                    className="w-full h-auto max-h-[380px] object-contain"
                    loading="lazy"
                  />
                  <span className="text-[10px] font-mono text-zinc-600 mt-2 text-center font-medium">
                    <strong className="text-[#7000FF]">1.</strong> Preparing
                  </span>
                </div>
                <div className="flex flex-col items-center bg-white p-2 border border-[#DFD5F2] rounded-xs ring-1 ring-black/5 shadow-xs h-full justify-between">
                  <img
                    src="/assets/aistudio/packing_fdeb4285.png"
                    alt="Stage 2: Packing"
                    className="w-full h-auto max-h-[380px] object-contain"
                    loading="lazy"
                  />
                  <span className="text-[10px] font-mono text-zinc-600 mt-2 text-center font-medium">
                    <strong className="text-[#7000FF]">2.</strong> Packing
                  </span>
                </div>
                <div className="flex flex-col items-center bg-white p-2 border border-[#DFD5F2] rounded-xs ring-1 ring-black/5 shadow-xs h-full justify-between">
                  <img
                    src="/assets/aistudio/out_for_delivery_8c5af11c.png"
                    alt="Stage 3: Out for Delivery"
                    className="w-full h-auto max-h-[380px] object-contain"
                    loading="lazy"
                  />
                  <span className="text-[10px] font-mono text-zinc-600 mt-2 text-center font-medium">
                    <strong className="text-[#7000FF]">3.</strong> Out for Delivery
                  </span>
                </div>
                <div className="flex flex-col items-center bg-white p-2 border border-[#DFD5F2] rounded-xs ring-1 ring-black/5 shadow-xs h-full justify-between">
                  <img
                    src="/assets/aistudio/delivered_d9ee01c5.png"
                    alt="Stage 4: Delivered"
                    className="w-full h-auto max-h-[380px] object-contain"
                    loading="lazy"
                  />
                  <span className="text-[10px] font-mono text-zinc-600 mt-2 text-center font-medium">
                    <strong className="text-[#7000FF]">4.</strong> Delivered
                  </span>
                </div>
              </div>
            </div>

            {/* ACCOUNT EXPERIENCE SUB-BLOCK */}
            <div className="space-y-4 pt-6 border-t border-[#DCD3F2]/60">
              <h3 className="font-display font-bold text-xl text-[#121212]">
                Account Experience & Recurring Destinations
              </h3>
              <p className="text-sm text-zinc-700 leading-relaxed">
                The profile area groups common account destinations, including personal details, orders, saved addresses, help and settings into one accessible hub.
              </p>
              <div
                id="FOODELA_PROFILE"
                className="relative w-full bg-[#EFE8F8]/80 border border-[#DCD3F2] rounded-sm overflow-hidden p-3 sm:p-4 shadow-xs"
              >
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 items-start">
                  <div className="flex flex-col items-center bg-white p-2 border border-[#DFD5F2] rounded-xs ring-1 ring-black/5 shadow-xs h-full justify-between">
                    <img
                      src="/assets/aistudio/profile_sec_e8b8dbaa.png"
                      alt="Foodela Main Profile Screen"
                      className="w-full h-auto max-h-[380px] object-contain"
                      loading="lazy"
                    />
                    <span className="text-[10px] font-mono text-zinc-600 mt-2 text-center font-medium">Main Profile</span>
                  </div>
                  <div className="flex flex-col items-center bg-white p-2 border border-[#DFD5F2] rounded-xs ring-1 ring-black/5 shadow-xs h-full justify-between">
                    <img
                      src="/assets/aistudio/Edit_Profile_43fbc092.png"
                      alt="Foodela Edit Profile"
                      className="w-full h-auto max-h-[380px] object-contain"
                      loading="lazy"
                    />
                    <span className="text-[10px] font-mono text-zinc-600 mt-2 text-center font-medium">Edit Profile</span>
                  </div>
                  <div className="flex flex-col items-center bg-white p-2 border border-[#DFD5F2] rounded-xs ring-1 ring-black/5 shadow-xs h-full justify-between">
                    <img
                      src="/assets/aistudio/Help___Support_98f60c58.png"
                      alt="Foodela Help & Support"
                      className="w-full h-auto max-h-[380px] object-contain"
                      loading="lazy"
                    />
                    <span className="text-[10px] font-mono text-zinc-600 mt-2 text-center font-medium">Help & Support</span>
                  </div>
                  <div className="flex flex-col items-center bg-white p-2 border border-[#DFD5F2] rounded-xs ring-1 ring-black/5 shadow-xs h-full justify-between">
                    <img
                      src="/assets/aistudio/Settings_67091214.png"
                      alt="Foodela Settings"
                      className="w-full h-auto max-h-[380px] object-contain"
                      loading="lazy"
                    />
                    <span className="text-[10px] font-mono text-zinc-600 mt-2 text-center font-medium">Settings</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ========================================================
              SECTION 9: VISUAL IDENTITY & DESIGN SYSTEM
             ======================================================== */}
          <section className="space-y-8 pt-6 border-t border-[#DCD3F2]">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-[#7000FF]/10 border border-[#7000FF]/20 rounded-xs font-mono text-xs font-bold text-[#7000FF] uppercase tracking-wider">
                <Palette className="w-3.5 h-3.5 text-[#7000FF]" />
                <span>09 / VISUAL IDENTITY & DESIGN SYSTEM</span>
              </div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#121212]">
                Color System, Components & UI Tokens
              </h2>
              <p className="text-sm text-zinc-700 leading-relaxed pt-1">
                Sampling the core brand palette, gradient system, button treatments, card layouts, and UI tokens derived from the Foodela mobile application screenshots.
              </p>
            </div>

            {/* COLOR SWATCHES GRID */}
            <div className="space-y-4">
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-zinc-900">
                Primary Brand Palette & Representative Neutrals
              </h3>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {/* Electric Purple */}
                <div className="p-3 bg-white border border-[#DCD3F2] rounded-sm space-y-2 shadow-xs">
                  <div className="h-16 w-full rounded-xs bg-[#7000FF] shadow-inner" />
                  <div>
                    <div className="font-bold text-xs text-zinc-900">Electric Purple</div>
                    <div className="font-mono text-[11px] text-[#7000FF] font-bold">#7000FF</div>
                    <p className="text-[10px] text-zinc-500 mt-1 leading-tight">Primary brand accent, CTAs, hero badges</p>
                  </div>
                </div>

                {/* Violet */}
                <div className="p-3 bg-white border border-[#DCD3F2] rounded-sm space-y-2 shadow-xs">
                  <div className="h-16 w-full rounded-xs bg-[#8132E8] shadow-inner" />
                  <div>
                    <div className="font-bold text-xs text-zinc-900">Violet</div>
                    <div className="font-mono text-[11px] text-[#8132E8] font-bold">#8132E8</div>
                    <p className="text-[10px] text-zinc-500 mt-1 leading-tight">Secondary actions, active states, gradients</p>
                  </div>
                </div>

                {/* Blue */}
                <div className="p-3 bg-white border border-[#DCD3F2] rounded-sm space-y-2 shadow-xs">
                  <div className="h-16 w-full rounded-xs bg-[#4A7AC2] shadow-inner" />
                  <div>
                    <div className="font-bold text-xs text-zinc-900">Blue</div>
                    <div className="font-mono text-[11px] text-[#4A7AC2] font-bold">#4A7AC2</div>
                    <p className="text-[10px] text-zinc-500 mt-1 leading-tight">Status tracking bars, info banners, gradients</p>
                  </div>
                </div>

                {/* Mint Turquoise */}
                <div className="p-3 bg-white border border-[#DCD3F2] rounded-sm space-y-2 shadow-xs">
                  <div className="h-16 w-full rounded-xs bg-[#6BDDBF] shadow-inner" />
                  <div>
                    <div className="font-bold text-xs text-zinc-900">Mint Turquoise</div>
                    <div className="font-mono text-[11px] text-[#1B6E57] font-bold">#6BDDBF</div>
                    <p className="text-[10px] text-zinc-500 mt-1 leading-tight">Confirmation badges, success indicators, highlights</p>
                  </div>
                </div>
              </div>

              {/* Neutrals Swatches */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                {/* Cool White */}
                <div className="p-3 bg-white border border-[#DCD3F2] rounded-sm space-y-2 shadow-xs">
                  <div className="h-12 w-full rounded-xs bg-[#F8F9FA] border border-zinc-200" />
                  <div>
                    <div className="font-bold text-xs text-zinc-900">Cool White</div>
                    <div className="font-mono text-[11px] text-zinc-600">#F8F9FA</div>
                    <p className="text-[10px] text-zinc-500 mt-0.5">Primary canvas background</p>
                  </div>
                </div>

                {/* Pure White */}
                <div className="p-3 bg-white border border-[#DCD3F2] rounded-sm space-y-2 shadow-xs">
                  <div className="h-12 w-full rounded-xs bg-[#FFFFFF] border border-zinc-200" />
                  <div>
                    <div className="font-bold text-xs text-zinc-900">Pure White</div>
                    <div className="font-mono text-[11px] text-zinc-600">#FFFFFF</div>
                    <p className="text-[10px] text-zinc-500 mt-0.5">Elevated cards & dialogs</p>
                  </div>
                </div>

                {/* Light Grey */}
                <div className="p-3 bg-white border border-[#DCD3F2] rounded-sm space-y-2 shadow-xs">
                  <div className="h-12 w-full rounded-xs bg-[#EFEEEE] border border-zinc-200" />
                  <div>
                    <div className="font-bold text-xs text-zinc-900">Light Grey</div>
                    <div className="font-mono text-[11px] text-zinc-600">#EFEEEE</div>
                    <p className="text-[10px] text-zinc-500 mt-0.5">Search fields & dividers</p>
                  </div>
                </div>

                {/* Border Grey */}
                <div className="p-3 bg-white border border-[#DCD3F2] rounded-sm space-y-2 shadow-xs">
                  <div className="h-12 w-full rounded-xs bg-[#EDEEEF] border border-zinc-300" />
                  <div>
                    <div className="font-bold text-xs text-zinc-900">Border Grey</div>
                    <div className="font-mono text-[11px] text-zinc-600">#EDEEEF</div>
                    <p className="text-[10px] text-zinc-500 mt-0.5">Card boundaries & rules</p>
                  </div>
                </div>
              </div>
            </div>

            {/* GRADIENT SYSTEM SHOWCASE */}
            <div className="space-y-4 pt-2">
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-zinc-900">
                Brand Gradient Combinations
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {/* Purple to Violet */}
                <div className="p-4 bg-white border border-[#DCD3F2] rounded-sm space-y-2 shadow-xs">
                  <div className="h-16 w-full rounded-xs bg-gradient-to-r from-[#7000FF] to-[#8132E8] shadow-md flex items-center justify-center text-white font-mono text-xs font-bold">
                    Purple → Violet
                  </div>
                  <div className="font-bold text-xs text-zinc-900">Electric CTA Gradient</div>
                  <p className="text-[11px] text-zinc-600 leading-tight">Primary order action buttons, hero headers, special promo cards.</p>
                </div>

                {/* Blue to Purple */}
                <div className="p-4 bg-white border border-[#DCD3F2] rounded-sm space-y-2 shadow-xs">
                  <div className="h-16 w-full rounded-xs bg-gradient-to-r from-[#4A7AC2] to-[#7000FF] shadow-md flex items-center justify-center text-white font-mono text-xs font-bold">
                    Blue → Purple
                  </div>
                  <div className="font-bold text-xs text-zinc-900">Logistics Header Gradient</div>
                  <p className="text-[11px] text-zinc-600 leading-tight">Live delivery tracking header, order status progress indicators.</p>
                </div>

                {/* Blue to Mint */}
                <div className="p-4 bg-white border border-[#DCD3F2] rounded-sm space-y-2 shadow-xs">
                  <div className="h-16 w-full rounded-xs bg-gradient-to-r from-[#4A7AC2] to-[#6BDDBF] shadow-md flex items-center justify-center text-white font-mono text-xs font-bold">
                    Blue → Mint
                  </div>
                  <div className="font-bold text-xs text-zinc-900">Verification Banner Gradient</div>
                  <p className="text-[11px] text-zinc-600 leading-tight">Order confirmation success banner, eco-delivery packaging badges.</p>
                </div>
              </div>
            </div>


          </section>

          {/* ========================================================
              SECTION 10: REFLECTION, LIMITATIONS & NEXT STEPS
             ======================================================== */}
          <section className="space-y-8 pt-6 border-t border-[#DCD3F2]">
            {/* FIGMA PROTOTYPE RE-VISIT CALLOUT */}
            <div className="p-6 bg-white border border-[#DCD3F2] rounded-sm space-y-4 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-[#7000FF] uppercase tracking-wider">
                  INTERACTIVE FIGMA CONCEPT
                </span>
                <span className="px-2.5 py-0.5 bg-[#7000FF]/10 text-[#7000FF] font-mono text-[10px] font-bold uppercase rounded-sm">
                  Figma Concept
                </span>
              </div>
              <h3 className="font-display font-bold text-xl text-zinc-900">
                Revisit the interactive prototype
              </h3>
              <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed">
                This is a Figma concept prototype with selected connected interactions spanning restaurant discovery, menu selection, checkout, and delivery tracking.
              </p>
              <a
                href={figmaLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-[#7000FF] to-[#8132E8] hover:from-[#5c00d6] hover:to-[#6f24cb] text-white font-mono text-xs font-bold uppercase tracking-wider rounded-sm transition-colors shadow-md"
              >
                <span>Launch Figma Prototype</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>

            {/* GROUNDED LIMITATIONS */}
            <div className="space-y-3">
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[#7000FF]">
                PROTOTYPE LIMITATIONS & TRANSPARENCY
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 font-mono text-xs text-zinc-700">
                <div className="p-3 bg-white border border-[#DCD3F2] rounded-sm flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#7000FF] shrink-0" />
                  <span>Selected prototype interactions only</span>
                </div>
                <div className="p-3 bg-white border border-[#DCD3F2] rounded-sm flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#7000FF] shrink-0" />
                  <span>No live restaurant availability API</span>
                </div>
                <div className="p-3 bg-white border border-[#DCD3F2] rounded-sm flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#7000FF] shrink-0" />
                  <span>No real payment gateway processing</span>
                </div>
                <div className="p-3 bg-white border border-[#DCD3F2] rounded-sm flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#7000FF] shrink-0" />
                  <span>No live GPS / logistics tracking</span>
                </div>
                <div className="p-3 bg-white border border-[#DCD3F2] rounded-sm flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#7000FF] shrink-0" />
                  <span>No backend account synchronisation</span>
                </div>
                <div className="p-3 bg-white border border-[#DCD3F2] rounded-sm flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#7000FF] shrink-0" />
                  <span>No formal participant usability testing</span>
                </div>
              </div>
            </div>

            {/* REFLECTION & NEXT STEPS */}
            <div className="space-y-4 pt-4 border-t border-[#DCD3F2]">
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-zinc-900">
                REFLECTION & NEXT STEPS
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 bg-white border border-[#DCD3F2] rounded-sm space-y-2 shadow-xs">
                  <div className="font-mono text-xs font-bold text-[#7000FF]">WHAT I LEARNED</div>
                  <p className="text-xs text-zinc-700 leading-relaxed">
                    The ordering experience is a connected journey, not a set of isolated screens. Information architecture and flow mapping help clarify the relationship between discovery, checkout and tracking.
                  </p>
                </div>
                <div className="p-4 bg-white border border-[#DCD3F2] rounded-sm space-y-2 shadow-xs">
                  <div className="font-mono text-xs font-bold text-[#7000FF]">WHAT I WOULD DO NEXT</div>
                  <p className="text-xs text-zinc-700 leading-relaxed">
                    Test the primary ordering tasks with participants. Observe hesitation, backtracking and unclear labels. Validate cart totals, fee transparency, and refine based on evidence.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* FOOTER CLOSE ACTION */}
          <footer className="pt-8 border-t border-[#DCD3F2] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-500">
            <div>FOODELA CASE STUDY • STABLE PLACEHOLDER SLOTS READY</div>
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2.5 bg-[#121212] hover:bg-[#7000FF] text-white font-bold uppercase tracking-wider rounded-sm transition-colors cursor-pointer"
            >
              Close Case Study
            </button>
          </footer>
        </div>
      </div>
    </div>
  );
};
