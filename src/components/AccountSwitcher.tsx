import { useState, type CSSProperties } from "react";

import { tokens } from "../theme";
import type { Theme, Workspace } from "../types";

export interface AccountSwitcherProps {
  workspaces: Workspace[];
  currentWorkspaceId: string;
  onWorkspaceChange?: (workspaceId: string) => void;
  theme?: Theme;
}

/** Workspace switcher dropdown. */
export function AccountSwitcher({
  workspaces,
  currentWorkspaceId,
  onWorkspaceChange,
  theme = "light"
}: AccountSwitcherProps) {
  const t = tokens(theme);
  const [open, setOpen] = useState(false);
  const current = workspaces.find((w) => w.id === currentWorkspaceId);

  return (
    <div style={{ position: "relative" }}>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        style={trigger(t)}
      >
        <span style={{ fontWeight: 600 }}>{current?.name ?? "Select workspace"}</span>
        {current?.plan && <span style={planBadge(t)}>{current.plan}</span>}
        <Caret />
      </button>
      {open && (
        <>
          <div style={backdrop} onClick={() => setOpen(false)} aria-hidden />
          <ul role="listbox" style={list(t)}>
            {workspaces.map((w) => (
              <li key={w.id}>
                <button
                  type="button"
                  role="option"
                  aria-selected={w.id === currentWorkspaceId}
                  onClick={() => {
                    if (w.id !== currentWorkspaceId) onWorkspaceChange?.(w.id);
                    setOpen(false);
                  }}
                  style={option(t, w.id === currentWorkspaceId)}
                >
                  <span>{w.name}</span>
                  {w.plan && <span style={planBadge(t)}>{w.plan}</span>}
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

function Caret() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden>
      <path d="M3.5 5.25 7 8.75l3.5-3.5" stroke="currentColor" strokeWidth="1.5" fill="none" />
    </svg>
  );
}

const backdrop: CSSProperties = { position: "fixed", inset: 0, zIndex: 10 };

function trigger(t: ReturnType<typeof tokens>): CSSProperties {
  return {
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    height: 36,
    padding: "0 12px",
    border: `1px solid ${t.border}`,
    borderRadius: 8,
    background: t.bg,
    color: t.fg,
    cursor: "pointer",
    fontSize: 14
  };
}

function list(t: ReturnType<typeof tokens>): CSSProperties {
  return {
    position: "absolute",
    top: "calc(100% + 8px)",
    left: 0,
    zIndex: 11,
    margin: 0,
    padding: 4,
    listStyle: "none",
    minWidth: 220,
    background: t.bg,
    border: `1px solid ${t.border}`,
    borderRadius: 12,
    boxShadow: "0 8px 24px rgba(0,0,0,0.12)"
  };
}

function option(t: ReturnType<typeof tokens>, selected: boolean): CSSProperties {
  return {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
    width: "100%",
    padding: "8px 12px",
    border: "none",
    borderRadius: 8,
    background: selected ? t.hover : "transparent",
    color: t.fg,
    cursor: "pointer",
    fontSize: 14,
    textAlign: "left"
  };
}

function planBadge(t: ReturnType<typeof tokens>): CSSProperties {
  return {
    fontSize: 11,
    fontWeight: 600,
    textTransform: "uppercase",
    color: t.accent,
    border: `1px solid ${t.accent}`,
    borderRadius: 4,
    padding: "1px 5px"
  };
}
