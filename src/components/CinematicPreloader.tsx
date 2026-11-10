import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import GradientASCII from './GradientASCII';

interface CinematicPreloaderProps {
  progress: number;
  isLoaded: boolean;
  onBackgroundReady?: () => void;
}

const CinematicPreloader: React.FC<CinematicPreloaderProps> = ({
  progress,
  isLoaded,
  onBackgroundReady,
}) => {
  const [backgroundVisible, setBackgroundVisible] = useState(false);
  const [showIndicator, setShowIndicator] = useState(false);
  const hasSignaledReadyRef = useRef(false);

  // Triggered when GradientASCII draws its first real frame to WebGL
  const handleAsciiRendered = () => {
    if (!hasSignaledReadyRef.current) {
      hasSignaledReadyRef.current = true;
      setBackgroundVisible(true);

      // Brief initialization breathing space (~600ms) for visual settling
      // before revealing the clean loading bar
      setTimeout(() => {
        setShowIndicator(true);
        if (onBackgroundReady) {
          onBackgroundReady();
        }
      }, 700);
    }
  };

  // Fallback safety timeout in case WebGL context initialization takes unusually long
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!hasSignaledReadyRef.current) {
        hasSignaledReadyRef.current = true;
        setBackgroundVisible(true);
        setShowIndicator(true);
        if (onBackgroundReady) {
          onBackgroundReady();
        }
      }
    }, 1400);

    return () => clearTimeout(timer);
  }, [onBackgroundReady]);

  // Clamp display progress between 0 and 100 with smooth rounding
  const displayProgress = Math.min(100, Math.max(0, Math.round(progress)));

  return (
    <AnimatePresence>
      {!isLoaded && (
        <motion.div
          key="cinematic-exhibition-preloader"
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#070b19] overflow-hidden select-none"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          aria-live="polite"
          aria-busy={!isLoaded}
          aria-label="Loading Graphic Design Exhibition"
        >
          {/*
            1. Full-screen GradientASCII Background
            Edge to edge, full opacity, exact requested configuration:
            - Colors: #1e3fd8, #f6f8ff, #a5d8ff, #38bdf8
            - Shape: horizon
            - Characters: ' =+xX0S8#@'
            - Cell size: 18
            - Density: 0.8
          */}
          <motion.div
            className="absolute inset-0 w-full h-full z-0 pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: backgroundVisible ? 1 : 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <GradientASCII
              shape="horizon"
              colors={['#1e3fd8', '#f6f8ff', '#a5d8ff', '#38bdf8']}
              characters=" =+xX0S8#@"
              cellSize={18}
              density={0.8}
              glyphOpacity={0.85}
              glow={0.25}
              softness={0.5}
              gradientOpacity={0.92}
              speed={0.85}
              grain={0.06}
              onRendered={handleAsciiRendered}
              className="w-full h-full"
            />
          </motion.div>

          {/*
            Subtle gentle vignette in center area to guarantee high-contrast
            readability for the white progress bar and typography over any horizon brightness
          */}
          <div
            className="absolute inset-0 z-10 pointer-events-none"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(6, 11, 28, 0.45) 0%, rgba(6, 11, 28, 0.15) 55%, rgba(4, 7, 18, 0.7) 100%)',
            }}
            aria-hidden="true"
          />

          {/*
            2. Minimal Centered Loading Indicator
            - "LOADING..." in small italic white text above bar
            - Long rectangular progress bar with thin double-line white border
            - Smooth white fill expanding left to right
            - Large italic percentage below bar, aligned to its right edge
          */}
          <AnimatePresence>
            {showIndicator && (
              <motion.div
                key="minimal-loader-indicator"
                className="relative z-20 w-full max-w-xs sm:max-w-sm md:max-w-md px-6 flex flex-col items-stretch"
                initial={{ opacity: 0, y: 12, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.98 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                {/* Top Label: "LOADING..." in small italic white text */}
                <div className="flex items-center justify-start mb-2.5">
                  <span
                    className="text-white text-xs sm:text-[13px] font-sans italic tracking-wider font-medium opacity-90 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]"
                    style={{ letterSpacing: '0.08em' }}
                  >
                    LOADING...
                  </span>
                </div>

                {/*
                  Progress Bar Container with Thin Double-Line White Border:
                  Outer white border (1px) -> 2px gap/padding -> Inner white border outline (1px) -> Inner bar fill
                */}
                <div
                  className="w-full h-6 sm:h-7 p-[2px] border border-white/90 bg-black/40 backdrop-blur-[2px] shadow-[0_4px_24px_rgba(0,0,0,0.6)]"
                  style={{
                    boxShadow: '0 0 16px rgba(0,0,0,0.5), inset 0 0 8px rgba(0,0,0,0.4)',
                  }}
                >
                  <div className="w-full h-full p-[2px] border border-white/80 relative overflow-hidden bg-transparent">
                    {/* Expanding White Fill */}
                    <div
                      className="h-full bg-white transition-[width] duration-300 ease-out will-change-[width]"
                      style={{
                        width: `${displayProgress}%`,
                        boxShadow: '0 0 10px rgba(255, 255, 255, 0.6)',
                      }}
                    />
                  </div>
                </div>

                {/*
                  Bottom: Large Italic Percentage, aligned to the right edge of the bar
                */}
                <div className="flex items-baseline justify-end mt-2">
                  <span
                    className="font-sans italic font-bold text-white text-3xl sm:text-4xl md:text-5xl tracking-tight tabular-nums select-none drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]"
                    style={{
                      fontVariantNumeric: 'tabular-nums',
                    }}
                  >
                    {displayProgress}%
                  </span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CinematicPreloader;
