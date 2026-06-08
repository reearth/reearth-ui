import type { Theme } from "./types";

/** Resolved color tokens for a given theme. */
export interface ThemeTokens {
  bg: string;
  fg: string;
  fgMuted: string;
  border: string;
  hover: string;
  accent: string;
}

const TOKENS: Record<Theme, ThemeTokens> = {
  light: {
    bg: "#ffffff",
    fg: "#1a1a1a",
    fgMuted: "#6b7280",
    border: "#e5e7eb",
    hover: "#f3f4f6",
    accent: "#1e88e5"
  },
  dark: {
    bg: "#1f2127",
    fg: "#f5f5f5",
    fgMuted: "#9ca3af",
    border: "#33363d",
    hover: "#2a2d34",
    accent: "#4f9cf9"
  }
};

export function tokens(theme: Theme = "light"): ThemeTokens {
  return TOKENS[theme];
}
