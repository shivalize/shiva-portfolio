import React from "react";

export interface FolderProps {
  items?: any[];
  label?: string;
  mode?: "flap" | "book";
  variant?: "solid" | "glass" | "matte";
  color?: string;
  paperColor?: string;
  tabPosition?: "left" | "center" | "right";
  layout?: "spread" | "row" | "stack";
  size?: number;
  itemSize?: number;
  openOn?: "click" | "hover";
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  onItemClick?: (item: any, index: number) => void;
  onItemDrop?: (item: any, index: number, inside: boolean) => void;
  draggable?: boolean;
  zoomOnClick?: boolean;
  peek?: boolean;
  intro?: boolean;
  tilt?: number;
  bounce?: number;
  speed?: number;
  frost?: number;
  closeOnOutsideClick?: boolean;
  theme?: "light" | "dark";
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

declare const Folder: React.FC<FolderProps>;

export default Folder;
