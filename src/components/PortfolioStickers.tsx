import React from "react";
import HoloSticker, { StickerSettings } from "./holo-sticker";

export const STITCH_SETTINGS: Partial<StickerSettings> = {
  finish: "matte",
  size: 0.42,
  border: 0.023,
  cutTolerance: 0.03,
  overlay: "none",
  ink: 1,
  relief: 0.22,
  layersOn: true,
  layerDepth: 0.005,
  layerMaterials: ["matte", "auto", "matte"],
  holoIntensity: 0,
  bands: 9,
  hueShift: 0,
  grain: 0.05,
  pattern: "linear",
  peelDirection: "top-right",
  peelAmount: 0.31,
  curl: 0.25,
  shadow: 0,
  light: { x: 0.65, y: 0.7 },
  background: "transparent",
  exportSize: 2048,
};

export const FIGMA_SETTINGS: Partial<StickerSettings> = {
  finish: "matte",
  size: 0.42,
  border: 0.023,
  cutTolerance: 0.03,
  overlay: "none",
  ink: 1,
  relief: 0.22,
  layersOn: true,
  layerDepth: 0.013,
  layerMaterials: ["gloss", "auto", "matte"],
  holoIntensity: 0,
  bands: 9,
  hueShift: 0,
  grain: 0.05,
  pattern: "linear",
  peelDirection: "top-right",
  peelAmount: 0.31,
  curl: 0.25,
  shadow: 0,
  light: { x: 0.65, y: 0.7 },
  background: "transparent",
  exportSize: 2048,
};

export interface SingleStickerProps {
  className?: string;
  interactive?: boolean;
  style?: React.CSSProperties;
}

export const StitchSticker: React.FC<SingleStickerProps> = ({
  className = "w-44 h-44 sm:w-56 sm:h-56 md:w-64 md:h-64",
  interactive = true,
  style,
}) => {
  return (
    <div className={`relative flex items-center justify-center ${className}`} title="Stitch 2.0 3D Holographic Sticker">
      <HoloSticker
        artSrc="/stitch-sticker-art.png"
        settings={STITCH_SETTINGS}
        interactive={interactive}
        className="w-full h-full object-contain"
        style={style}
      />
    </div>
  );
};

export const FigmaSticker: React.FC<SingleStickerProps> = ({
  className = "w-44 h-44 sm:w-56 sm:h-56 md:w-64 md:h-64",
  interactive = true,
  style,
}) => {
  return (
    <div className={`relative flex items-center justify-center ${className}`} title="Figma 3D Holographic Sticker">
      <HoloSticker
        artSrc="/figma-sticker-art.png"
        settings={FIGMA_SETTINGS}
        interactive={interactive}
        className="w-full h-full object-contain"
        style={style}
      />
    </div>
  );
};

interface PortfolioStickersProps {
  className?: string;
  stickerClassName?: string;
}

export const PortfolioStickers: React.FC<PortfolioStickersProps> = ({
  className = "w-full flex items-center justify-center gap-6 sm:gap-10",
  stickerClassName = "w-44 h-44 sm:w-56 sm:h-56 md:w-64 md:h-64",
}) => {
  return (
    <div className={`portfolio-stickers-container pointer-events-auto ${className}`}>
      <FigmaSticker className={stickerClassName} />
      <StitchSticker className={stickerClassName} />
    </div>
  );
};

export default PortfolioStickers;
