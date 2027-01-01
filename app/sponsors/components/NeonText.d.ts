import type { CSSProperties, ReactElement } from "react";

export interface NeonTextProps {
  text?: string;
  colors?: string | string[];
  fontFamily?: string;
  fontUrl?: string;
  fontWeight?: number | string;
  fontStyle?: string;
  letterSpacing?: number;
  lineHeight?: number;
  scale?: number;
  tubes?: "single" | "outline";
  thickness?: number;
  brightness?: number;
  core?: number;
  glow?: number;
  spread?: number;
  plasma?: number;
  grain?: number;
  flicker?: number;
  faultyLetters?: number;
  on?: boolean;
  intro?: boolean;
  introDelay?: number;
  glass?: boolean;
  glassShape?: "contour" | "panel";
  glassPadding?: number;
  glassColor?: string;
  glassOpacity?: number;
  interactive?: boolean;
  tilt?: number;
  clickable?: boolean;
  dpr?: number;
  className?: string;
  style?: CSSProperties;
}

export default function NeonText(props: NeonTextProps): ReactElement;
