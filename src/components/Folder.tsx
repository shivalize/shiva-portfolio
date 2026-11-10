import React, { useState, useEffect } from "react";
import "./Folder.css";

export interface FolderItem {
  title: string;
}

export interface FolderProps {
  label?: string;
  items?: FolderItem[];
  color?: string;
  theme?: "dark" | "light";
  isOpen?: boolean;
  onClick?: () => void;
  className?: string;
}

export const Folder: React.FC<FolderProps> = ({
  label = "tools",
  color = "#0B6BFB",
  isOpen: externalIsOpen,
  onClick,
  className = "",
}) => {
  const [internalIsOpen, setInternalIsOpen] = useState(false);
  const isOpen = externalIsOpen !== undefined ? externalIsOpen : internalIsOpen;

  useEffect(() => {
    if (externalIsOpen !== undefined) {
      setInternalIsOpen(externalIsOpen);
    }
  }, [externalIsOpen]);

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setInternalIsOpen(true);
    if (onClick) {
      onClick();
    }
  };

  return (
    <div
      className={`react-bits-folder group ${isOpen ? "is-open" : ""} ${className}`}
      onClick={handleClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleClick(e as any);
        }
      }}
      title="Click to view the tools"
      aria-label={`${label} folder`}
    >
      <div className="folder-container-inner">
        {/* White Backing Sheet subtly visible behind folder cover on the right side */}
        <div className="folder-white-sheet" aria-hidden="true" />

        {/* Folder Main Base / Back Body */}
        <div
          className="folder-main-body"
          style={{ backgroundColor: color }}
        >
          {/* Raised Folder Tab on Top */}
          <div
            className="folder-tab-top"
            style={{ backgroundColor: color }}
          >
            <span className="font-sans text-[12px] font-bold text-white tracking-wide">
              {label}
            </span>
          </div>

          {/* Front Cover / Flap (Completely closed, upright, clean blue surface) */}
          <div
            className="folder-front-cover-flat"
            style={{ backgroundColor: color }}
          >
            {/* Front Cover Layout */}
            <div className="w-full h-full flex flex-col justify-between p-5 text-white select-none relative z-10">
              {/* Top Accent Bar */}
              <div className="flex items-center justify-between border-b border-white/20 pb-2">
                <span className="font-mono text-[10px] font-bold text-white/90 tracking-widest uppercase">
                  TOOLKIT
                </span>
                <span className="w-2 h-2 rounded-full bg-white/90 animate-pulse" />
              </div>

              {/* Main Text Callout - Exactly as requested */}
              <div className="my-auto py-2 text-center">
                <div className="font-mono text-xs sm:text-sm font-black tracking-wider text-white uppercase leading-snug drop-shadow-sm">
                  CLICK TO VIEW THE TOOLS
                </div>
                <div className="font-mono text-[10px] text-white/80 mt-1">
                  09 tools across UI/UX, visual design & AI
                </div>
              </div>

              {/* Bottom Bar */}
              <div className="border-t border-white/20 pt-2 flex items-center justify-between font-mono text-[9.5px] text-white/85">
                <span>09 ACTIVE TOOLS</span>
                <span className="font-bold underline decoration-white/40 underline-offset-2 group-hover:text-white transition-colors">
                  EXPLORE STACK →
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Folder;
