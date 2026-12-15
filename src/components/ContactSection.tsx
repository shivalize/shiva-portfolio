import React, { useEffect, useRef } from "react";
import { ArrowUpRight, Mail, Linkedin, Instagram, MapPin, Briefcase } from "lucide-react";

export const ContactSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Playback control matching exact user specification:
  // - Paused at frame 0 before entry
  // - Plays once from beginning when sufficiently visible in viewport
  // - Pauses and preserves final connected handshake on 'ended' (NO loop)
  // - Resets to frame 0 when visitor scrolls away
  // - Replays fresh from frame 0 when visitor returns
  useEffect(() => {
    const video = videoRef.current;
    const container = containerRef.current;
    if (!video || !container) return;

    // Check prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      video.pause();
      if (video.duration) {
        video.currentTime = video.duration - 0.1;
      }
      return;
    }

    const handleEnded = () => {
      video.pause();
      // Hold on the final connected handshake frame (do not reset, do not loop)
      if (video.duration) {
        video.currentTime = Math.max(0, video.duration - 0.08);
      }
    };

    video.addEventListener("ended", handleEnded);

    let isPlaying = false;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.15) {
            // When sufficiently visible, start fresh from frame 0 and play once
            if (!isPlaying) {
              isPlaying = true;
              video.currentTime = 0;
              const playPromise = video.play();
              if (playPromise !== undefined) {
                playPromise.catch(() => {
                  // Autoplay policy fallback: video remains paused at frame 0
                });
              }
            }
          } else if (!entry.isIntersecting) {
            // When visitor scrolls away, pause and reset
            video.pause();
            video.currentTime = 0;
            isPlaying = false;
          }
        });
      },
      {
        threshold: [0, 0.15, 0.3],
      }
    );

    observer.observe(container);

    return () => {
      observer.disconnect();
      video.removeEventListener("ended", handleEnded);
    };
  }, []);

  return (
    <section
      id="contact"
      ref={containerRef}
      className="relative w-full py-12 sm:py-16 md:py-24 px-4 sm:px-6 md:px-10 lg:px-14 flex items-center justify-center overflow-hidden"
      aria-label="Contact Section & Handshake Experience"
    >
      {/* ========================================================
          BACKGROUND: STUDIO DARK SQUARE GRID
          Consistent warm off-white (#F5F4EF) with dark 30px grid pattern,
          seamless with the rest of the portfolio.
         ======================================================== */}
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

      {/* ========================================================
          WIDE HORIZONTAL RECTANGULAR FOOTER PANEL
          - Large landscape 16:9 / wide proportions on desktop.
          - Occupies maximum available width with balanced margins.
          - Rounded corners created via CSS overflow-hidden.
          - Handshake video fills the entire background.
         ======================================================== */}
      <div
        className="relative z-10 w-full max-w-[1400px] min-h-[660px] sm:min-h-[720px] md:min-h-[780px] lg:min-h-[820px] bg-[#1052D8] text-white rounded-[28px] sm:rounded-[40px] md:rounded-[48px] overflow-hidden flex flex-col justify-between p-6 sm:p-10 md:p-12 lg:p-16 shadow-[0_30px_70px_-16px_rgba(16,82,216,0.45),0_12px_28px_-6px_rgba(0,0,0,0.18)] border border-white/10 select-none"
      >
        {/* ========================================================
            VIDEO AS THE FULL PANEL BACKGROUND
            Preserves the original blue background, black-and-white
            halftone hands, and white circular orbital lines.
            Subtle vignette overlay enhances text contrast without
            overpowering the video.
           ======================================================== */}
        <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden z-0">
          <video
            ref={videoRef}
            src="/assets/aistudio/Two_hands_shaking_hands_580fa262_t0-8_1080p_05ce7dd0.mp4"
            poster="/assets/aistudio/Halftone_Hands_with_Orbital_Rings_725a4185.png"
            muted
            playsInline
            preload="auto"
            className="w-full h-full object-cover object-center"
          />

          {/* Gentle gradient overlay for high editorial readability */}
          <div
            className="absolute inset-0 bg-gradient-to-b from-[#1052D8]/60 via-transparent to-[#0d44b0]/85 pointer-events-none"
            aria-hidden="true"
          />
        </div>

        {/* ========================================================
            TOP BAR OVER THE VIDEO
            Left: Small label CONTACT / LET'S CONNECT
            Right: BENGALURU, INDIA & Supporting Paragraph
           ======================================================== */}
        <div className="relative z-20 w-full flex items-start justify-between pb-4 border-b border-white/20 gap-6">
          <div className="flex items-center gap-2.5 pt-1">
            <span className="w-2 h-2 rounded-full bg-[#E52222] inline-block animate-pulse" />
            <span className="font-mono-ibm text-xs sm:text-sm font-semibold tracking-widest uppercase text-white/90">
              CONTACT / LET'S CONNECT
            </span>
          </div>

          <div className="flex flex-col items-end text-right max-w-xs sm:max-w-sm md:max-w-md">
            <span className="font-mono-ibm text-xs sm:text-sm text-white/70 uppercase tracking-widest mb-1.5">
              BENGALURU, INDIA
            </span>
          </div>
        </div>

        {/* Text moved below the white line */}
        <div className="relative z-20 w-full flex justify-end pt-4">
          <p className="font-space text-xs sm:text-sm md:text-base text-white font-medium leading-relaxed text-right max-w-xs sm:max-w-sm md:max-w-md">
            Have an idea, a project or an opportunity? I'd love to hear from you. Let's make something
            meaningful together.
          </p>
        </div>

        {/* ========================================================
            UPPER / MIDDLE CONTENT (Positioned away from central hands)
            - Main Heading: LET'S WORK TOGETHER.
            - Prominent CTA Button: GET IN TOUCH ↗
           ======================================================== */}
        <div className="relative z-20 w-full my-auto py-8 sm:py-12 flex flex-col items-start max-w-2xl lg:max-w-3xl">
          <h2
            className="font-display font-black tracking-tighter text-4xl sm:text-6xl md:text-7xl lg:text-8xl text-white uppercase leading-[0.92] mb-6 sm:mb-8"
            style={{
              textShadow: "0 2px 14px rgba(0,0,0,0.35)",
            }}
          >
            LET'S WORK
            <br />
            TOGETHER.
          </h2>

          {/* Prominent CTA Button */}
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=shiva.meppadath@gmail.com&su=Portfolio%20Inquiry%20%E2%80%94%20Shiva%20M.&body=Hi%20Shiva%2C%0AI%20came%20across%20your%20portfolio%20and%20would%20love%20to%20connect%20with%20you.%0A%5BWrite%20your%20message%20here%5D"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-7 sm:px-10 py-3.5 sm:py-4.5 bg-[#FAF9F5] text-[#1052D8] hover:bg-white rounded-full font-space font-bold text-sm sm:text-base tracking-wide uppercase transition-all duration-300 shadow-2xl hover:shadow-[0_12px_28px_rgba(0,0,0,0.3)] hover:scale-105 active:scale-95 group"
          >
            <span>GET IN TOUCH</span>
            <ArrowUpRight className="w-5 h-5 text-[#E52222] transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-200" />
          </a>
        </div>

        {/* ========================================================
            LOWER PORTION: HORIZONTAL CONTACT INFO & FOOTER
            - Horizontal contact items separated by thin white rules
            - Open to Design Opportunities labels
            - Designed & Built by Me • Closing Statement
           ======================================================== */}
        <div className="relative z-20 w-full pt-4 sm:pt-6 border-t border-white/20 flex flex-col gap-5 sm:gap-8 bg-[#1052D8]/30 backdrop-blur-sm sm:bg-transparent sm:backdrop-blur-none rounded-2xl sm:rounded-none p-4 sm:p-0 border border-white/20 sm:border-0 sm:border-t sm:border-white/20">
          {/* Horizontal Contact Row with Thin Dividers */}
          <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 lg:gap-0 divide-y divide-white/15 sm:divide-y-0 lg:divide-x lg:divide-white/20 text-left">
            {/* EMAIL */}
            <div className="pb-3 sm:pb-0 lg:pr-6 flex flex-col justify-between">
              <span className="font-mono-ibm text-[11px] sm:text-xs text-white/60 uppercase font-medium mb-1.5 flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-white/60" />
                Email
              </span>
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=shiva.meppadath@gmail.com&su=Portfolio%20Inquiry%20%E2%80%94%20Shiva%20M.&body=Hi%20Shiva%2C%0AI%20came%20across%20your%20portfolio%20and%20would%20love%20to%20connect%20with%20you.%0A%5BWrite%20your%20message%20here%5D"
                target="_blank"
                rel="noopener noreferrer"
                className="font-space font-bold text-sm sm:text-base text-white hover:text-white/80 transition-colors break-all"
              >
                shiva.meppadath@gmail.com
              </a>
            </div>

            {/* LINKEDIN */}
            <div className="pt-3 pb-3 sm:pt-0 sm:pb-0 lg:px-6 flex flex-col justify-between">
              <span className="font-mono-ibm text-[11px] sm:text-xs text-white/60 uppercase font-medium mb-1.5 flex items-center gap-1.5">
                <Linkedin className="w-3.5 h-3.5 text-white/60" />
                LinkedIn
              </span>
              <a
                href="https://www.linkedin.com/in/shiva-m-38352032b"
                target="_blank"
                rel="noopener noreferrer"
                className="font-space font-bold text-sm sm:text-base text-white hover:text-white/80 transition-colors inline-flex items-center gap-1 group"
              >
                <span>/shiva-m-38352032b</span>
                <ArrowUpRight className="w-4 h-4 opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>

            {/* INSTAGRAM */}
            <div className="pt-3 pb-3 sm:pt-0 sm:pb-0 lg:px-6 flex flex-col justify-between">
              <span className="font-mono-ibm text-[11px] sm:text-xs text-white/60 uppercase font-medium mb-1.5 flex items-center gap-1.5">
                <Instagram className="w-3.5 h-3.5 text-white/60" />
                Instagram
              </span>
              <a
                href="https://www.instagram.com/shivalization?obrf=MWIwdnN1d29pdnE2ZA=="
                target="_blank"
                rel="noopener noreferrer"
                className="font-space font-bold text-sm sm:text-base text-white hover:text-white/80 transition-colors inline-flex items-center gap-1 group"
              >
                <span>@shivalization</span>
                <ArrowUpRight className="w-4 h-4 opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>

            {/* LOCATION */}
            <div className="pt-3 sm:pt-0 lg:pl-6 flex flex-col justify-between">
              <span className="font-mono-ibm text-[11px] sm:text-xs text-white/60 uppercase font-medium mb-1.5 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-white/60" />
                Location
              </span>
              <span className="font-space font-bold text-sm sm:text-base text-white">
                Bengaluru, India
              </span>
            </div>
          </div>

          {/* OPEN TO OPPORTUNITIES ROW */}
          <div className="w-full flex flex-col md:flex-row items-start md:items-center justify-between gap-4 py-4 border-t border-b border-white/15">
            <div className="flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-[#E52222]" />
              <span className="font-mono-ibm text-xs font-bold tracking-widest uppercase text-white/90">
                OPEN TO DESIGN OPPORTUNITIES
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
              {["UI/UX DESIGN", "PRODUCT DESIGN", "VISUAL DESIGN", "CREATIVE CODING"].map(
                (role, rIdx) => (
                  <span
                    key={rIdx}
                    className="font-space text-xs font-semibold px-3.5 py-1 rounded-full border border-white/25 text-white bg-white/10"
                  >
                    {role}
                  </span>
                )
              )}
            </div>
          </div>

          {/* BOTTOM CLOSING METADATA */}
          <div className="w-full flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs font-mono-ibm text-white/70">
            <div className="w-full sm:w-auto flex flex-wrap items-center justify-between sm:justify-start gap-x-3 gap-y-1">
              <span>DESIGNED & BUILT BY ME</span>
              <span className="hidden sm:inline">•</span>
              <span>BENGALURU, INDIA</span>
            </div>

            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=shiva.meppadath@gmail.com&su=Portfolio%20Inquiry%20%E2%80%94%20Shiva%20M.&body=Hi%20Shiva%2C%0AI%20came%20across%20your%20portfolio%20and%20would%20love%20to%20connect%20with%20you.%0A%5BWrite%20your%20message%20here%5D"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-white/80 font-space font-bold text-sm tracking-wide flex items-center gap-1.5 group"
            >
              <span>LET'S CREATE SOMETHING.</span>
              <ArrowUpRight className="w-4 h-4 text-[#E52222] transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
