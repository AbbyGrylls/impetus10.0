export interface GrayscalePalette {
  border: string;
  text: string;
  hover: string;
  hoverText: string;
}

export const GRAYSCALE_PALETTES = {
  // Neutral / True grayscale (recommended default)
  neutral: {
    border: "border-neutral-400/60 shadow-neutral-900/20",
    text: "text-neutral-300",
    hover: "hover:border-neutral-300 hover:shadow-neutral-900/35",
    hoverText: "hover:text-neutral-100",
  },
  neutralDeep: {
    border: "border-neutral-600/60 shadow-neutral-950/30",
    text: "text-neutral-400",
    hover: "hover:border-neutral-400 hover:shadow-neutral-950/45",
    hoverText: "hover:text-neutral-200",
  },
  neutralLight: {
    border: "border-neutral-300/60 shadow-neutral-800/15",
    text: "text-neutral-200",
    hover: "hover:border-neutral-100 hover:shadow-neutral-800/30",
    hoverText: "hover:text-white",
  },

  // Zinc (slight cool-industrial edge)
  zinc: {
    border: "border-zinc-400/60 shadow-zinc-900/20",
    text: "text-zinc-300",
    hover: "hover:border-zinc-300 hover:shadow-zinc-900/35",
    hoverText: "hover:text-zinc-100",
  },
  zincDeep: {
    border: "border-zinc-600/60 shadow-zinc-950/30",
    text: "text-zinc-400",
    hover: "hover:border-zinc-400 hover:shadow-zinc-950/45",
    hoverText: "hover:text-zinc-200",
  },
  zincLight: {
    border: "border-zinc-300/60 shadow-zinc-800/15",
    text: "text-zinc-200",
    hover: "hover:border-zinc-100 hover:shadow-zinc-800/30",
    hoverText: "hover:text-white",
  },

  // Gray (classic Tailwind gray)
  gray: {
    border: "border-gray-400/60 shadow-gray-900/20",
    text: "text-gray-300",
    hover: "hover:border-gray-300 hover:shadow-gray-900/35",
    hoverText: "hover:text-gray-100",
  },
  grayDeep: {
    border: "border-gray-600/60 shadow-gray-950/30",
    text: "text-gray-400",
    hover: "hover:border-gray-400 hover:shadow-gray-950/45",
    hoverText: "hover:text-gray-200",
  },
  grayLight: {
    border: "border-gray-300/60 shadow-gray-800/15",
    text: "text-gray-200",
    hover: "hover:border-gray-100 hover:shadow-gray-800/30",
    hoverText: "hover:text-white",
  },

  // Slate (subtle blue-tinted monochrome)
  slate: {
    border: "border-slate-400/60 shadow-slate-900/20",
    text: "text-slate-300",
    hover: "hover:border-slate-300 hover:shadow-slate-900/35",
    hoverText: "hover:text-slate-100",
  },
  slateDeep: {
    border: "border-slate-600/60 shadow-slate-950/30",
    text: "text-slate-400",
    hover: "hover:border-slate-400 hover:shadow-slate-950/45",
    hoverText: "hover:text-slate-200",
  },
  slateLight: {
    border: "border-slate-300/60 shadow-slate-800/15",
    text: "text-slate-200",
    hover: "hover:border-slate-100 hover:shadow-slate-800/30",
    hoverText: "hover:text-white",
  },

  // Stone (warm newsprint / paper-tinted monochrome — pairs well with ImpetusIntro)
  stone: {
    border: "border-stone-400/60 shadow-stone-900/20",
    text: "text-stone-300",
    hover: "hover:border-stone-300 hover:shadow-stone-900/35",
    hoverText: "hover:text-stone-100",
  },
  stoneDeep: {
    border: "border-stone-600/60 shadow-stone-950/30",
    text: "text-stone-400",
    hover: "hover:border-stone-400 hover:shadow-stone-950/45",
    hoverText: "hover:text-stone-200",
  },
  stoneLight: {
    border: "border-stone-300/60 shadow-stone-800/15",
    text: "text-stone-200",
    hover: "hover:border-stone-100 hover:shadow-stone-800/30",
    hoverText: "hover:text-white",
  },

  // High-contrast monochrome extremes
  obsidian: {
    border: "border-neutral-800/80 shadow-black/40",
    text: "text-neutral-500",
    hover: "hover:border-neutral-600 hover:shadow-black/60",
    hoverText: "hover:text-neutral-300",
  },
  chalk: {
    border: "border-neutral-200/70 shadow-neutral-900/10",
    text: "text-neutral-100",
    hover: "hover:border-white hover:shadow-neutral-900/25",
    hoverText: "hover:text-white",
  },
  // Add inside GRAYSCALE_PALETTES
  black: {
    border: "border-black/90 shadow-black/60",
    text: "text-black",
    hover: "hover:border-neutral-900 hover:shadow-black/80",
    hoverText: "hover:text-neutral-900",
  },
} as const satisfies Record<string, GrayscalePalette>;

export type GrayscalePaletteKey = keyof typeof GRAYSCALE_PALETTES;

// Pre-built 4-item arrays matching your original structure
export const GRAYSCALE_BORDER_COLORS = [
  GRAYSCALE_PALETTES.stone.border,
  GRAYSCALE_PALETTES.neutral.border,
  GRAYSCALE_PALETTES.zinc.border,
  GRAYSCALE_PALETTES.slate.border,
];

export const GRAYSCALE_TEXT_COLORS = [
  GRAYSCALE_PALETTES.stone.text,
  GRAYSCALE_PALETTES.neutral.text,
  GRAYSCALE_PALETTES.zinc.text,
  GRAYSCALE_PALETTES.slate.text,
];

export const GRAYSCALE_HOVER_COLORS = [
  GRAYSCALE_PALETTES.stone.hover,
  GRAYSCALE_PALETTES.neutral.hover,
  GRAYSCALE_PALETTES.zinc.hover,
  GRAYSCALE_PALETTES.slate.hover,
];

export const GRAYSCALE_HOVER_TEXT_COLORS = [
  GRAYSCALE_PALETTES.stone.hoverText,
  GRAYSCALE_PALETTES.neutral.hoverText,
  GRAYSCALE_PALETTES.zinc.hoverText,
  GRAYSCALE_PALETTES.slate.hoverText,
];

// Flat list if you want to cycle through every single variant
export const ALL_GRAYSCALE_PALETTES = Object.values(GRAYSCALE_PALETTES);