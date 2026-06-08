import { useState, type CSSProperties } from "react";

import { tokens } from "../theme";
import type { Product, Theme } from "../types";

export interface AppLauncherProps {
  products: Product[];
  onProductSelect?: (product: Product) => void;
  theme?: Theme;
}

/**
 * 9-cell icon grid for switching between Re:Earth products. Unavailable
 * products (per the workspace plan) are rendered disabled.
 */
export function AppLauncher({ products, onProductSelect, theme = "light" }: AppLauncherProps) {
  const t = tokens(theme);
  const [open, setOpen] = useState(false);

  return (
    <div style={{ position: "relative" }}>
      <button
        type="button"
        aria-label="App launcher"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        style={iconButton(t.fg, t.hover)}
      >
        <GridIcon />
      </button>
      {open && (
        <>
          <div style={backdrop} onClick={() => setOpen(false)} aria-hidden />
          <div role="menu" style={grid(t.bg, t.border)}>
            {products.map((p) => (
              <button
                key={p.id}
                type="button"
                role="menuitem"
                disabled={!p.available}
                title={p.name}
                onClick={() => {
                  onProductSelect?.(p);
                  setOpen(false);
                }}
                style={cell(t, p.available)}
              >
                {p.icon ? (
                  <img src={p.icon} alt="" style={{ width: 24, height: 24 }} />
                ) : (
                  <span style={{ fontSize: 20 }}>{p.name.charAt(0)}</span>
                )}
                <span style={{ fontSize: 11, color: t.fgMuted }}>{p.name}</span>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function GridIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
      {[0, 7, 14].flatMap((y) =>
        [0, 7, 14].map((x) => <rect key={`${x}-${y}`} x={x} y={y} width="6" height="6" rx="1" />)
      )}
    </svg>
  );
}

const backdrop: CSSProperties = {
  position: "fixed",
  inset: 0,
  zIndex: 10
};

function iconButton(fg: string, hover: string): CSSProperties {
  return {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: 36,
    height: 36,
    border: "none",
    borderRadius: 8,
    background: "transparent",
    color: fg,
    cursor: "pointer",
    ["--hover" as string]: hover
  };
}

function grid(bg: string, border: string): CSSProperties {
  return {
    position: "absolute",
    top: "calc(100% + 8px)",
    left: 0,
    zIndex: 11,
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: 4,
    padding: 8,
    width: 264,
    background: bg,
    border: `1px solid ${border}`,
    borderRadius: 12,
    boxShadow: "0 8px 24px rgba(0,0,0,0.12)"
  };
}

function cell(t: ReturnType<typeof tokens>, available: boolean): CSSProperties {
  return {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    height: 80,
    border: "none",
    borderRadius: 8,
    background: "transparent",
    color: t.fg,
    cursor: available ? "pointer" : "not-allowed",
    opacity: available ? 1 : 0.4
  };
}
