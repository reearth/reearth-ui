import type { CSSProperties } from "react";

import { tokens } from "../theme";
import type { Theme } from "../types";

export interface LogoProps {
  /** Optional link target. When set, the logo renders as an anchor. */
  href?: string;
  /** Custom logo image URL. Falls back to the wordmark when omitted. */
  src?: string;
  theme?: Theme;
}

/**
 * Re:Earth brand mark. Slot component — exported individually so hosts can
 * compose their own header layout.
 */
export function Logo({ href, src, theme = "light" }: LogoProps) {
  const t = tokens(theme);
  const content = src ? (
    <img src={src} alt="Re:Earth" style={{ height: 24, display: "block" }} />
  ) : (
    <span style={wordmark(t.fg)}>
      Re:Earth
    </span>
  );

  if (href) {
    return (
      <a href={href} style={{ ...anchor, color: t.fg }} aria-label="Re:Earth home">
        {content}
      </a>
    );
  }
  return <span style={anchor}>{content}</span>;
}

const anchor: CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  textDecoration: "none",
  height: "100%"
};

function wordmark(fg: string): CSSProperties {
  return {
    fontWeight: 700,
    fontSize: 18,
    letterSpacing: "-0.01em",
    color: fg
  };
}
