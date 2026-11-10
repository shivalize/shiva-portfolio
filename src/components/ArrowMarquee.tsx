import React from "react";

interface ArrowMarqueeProps {
  direction?: "right" | "left";
  className?: string;
}

export const ArrowMarquee: React.FC<ArrowMarqueeProps> = ({
  direction = "right",
  className = "",
}) => {
  const arrows = Array(16).fill("ABOUT");
  const isRight = direction === "right";

  // Base Right-facing Arrow clipPath (Notch on left at 20px, Pointed head on right at 100%)
  const arrowClipPath = "polygon(0% 0%, calc(100% - 20px) 0%, 100% 50%, calc(100% - 20px) 100%, 0% 100%, 20px 50%)";

  return (
    <div
      className={`about-arrow-marquee relative w-full overflow-hidden select-none pointer-events-none bg-transparent ${className}`}
      aria-label={`Moving arrow ABOUT row pointing ${direction}`}
    >
      <div className={`flex whitespace-nowrap ${isRight ? "animate-marquee-ltr" : "animate-marquee-rtl"}`}>
        {/* Set 1 with ~14-16px distinct transparent gap between individual arrows */}
        <div className="flex items-center shrink-0 pr-3.5 sm:pr-4">
          {arrows.map((text, i) => (
            <div
              key={`a1-${i}`}
              className={`relative flex items-center justify-center bg-[#C41E3A] text-white font-black tracking-widest text-xs sm:text-sm md:text-base uppercase shadow-lg w-[160px] sm:w-[200px] md:w-[240px] h-[36px] sm:h-[42px] md:h-[48px] mr-3.5 sm:mr-4 shrink-0 ${
                !isRight ? "scale-x-[-1]" : ""
              }`}
              style={{
                clipPath: arrowClipPath,
              }}
            >
              <span className={`pl-2 ${!isRight ? "scale-x-[-1] inline-block" : ""}`}>
                {text}
              </span>
            </div>
          ))}
        </div>

        {/* Set 2 for 100% seamless infinite marquee loop */}
        <div className="flex items-center shrink-0 pr-3.5 sm:pr-4" aria-hidden="true">
          {arrows.map((text, i) => (
            <div
              key={`a2-${i}`}
              className={`relative flex items-center justify-center bg-[#C41E3A] text-white font-black tracking-widest text-xs sm:text-sm md:text-base uppercase shadow-lg w-[160px] sm:w-[200px] md:w-[240px] h-[36px] sm:h-[42px] md:h-[48px] mr-3.5 sm:mr-4 shrink-0 ${
                !isRight ? "scale-x-[-1]" : ""
              }`}
              style={{
                clipPath: arrowClipPath,
              }}
            >
              <span className={`pl-2 ${!isRight ? "scale-x-[-1] inline-block" : ""}`}>
                {text}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
