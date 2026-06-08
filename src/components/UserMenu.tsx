import { useState, type CSSProperties } from "react";

import { tokens } from "../theme";
import type { Theme, User } from "../types";

export interface UserMenuProps {
  user: User;
  settingsUrl?: string;
  logoutUrl?: string;
  onLogout?: () => void;
  theme?: Theme;
}

/** Avatar button opening a menu with settings and logout. */
export function UserMenu({ user, settingsUrl, logoutUrl, onLogout, theme = "light" }: UserMenuProps) {
  const t = tokens(theme);
  const [open, setOpen] = useState(false);

  return (
    <div style={{ position: "relative" }}>
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`Account menu for ${user.name}`}
        onClick={() => setOpen((v) => !v)}
        style={avatarButton(t)}
      >
        {user.avatarUrl ? (
          <img src={user.avatarUrl} alt="" style={avatarImg} />
        ) : (
          <span style={initials(t)}>{initialsOf(user.name)}</span>
        )}
      </button>
      {open && (
        <>
          <div style={backdrop} onClick={() => setOpen(false)} aria-hidden />
          <div role="menu" style={menu(t)}>
            <div style={{ padding: "8px 12px" }}>
              <div style={{ fontWeight: 600, color: t.fg }}>{user.name}</div>
              <div style={{ fontSize: 12, color: t.fgMuted }}>{user.email}</div>
            </div>
            <div style={{ height: 1, background: t.border, margin: "4px 0" }} />
            {settingsUrl && (
              <a href={settingsUrl} role="menuitem" style={item(t)}>
                Settings
              </a>
            )}
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                setOpen(false);
                onLogout?.();
                if (logoutUrl) window.location.href = logoutUrl;
              }}
              style={{ ...item(t), border: "none", background: "transparent", width: "100%", textAlign: "left", cursor: "pointer" }}
            >
              Log out
            </button>
          </div>
        </>
      )}
    </div>
  );
}

function initialsOf(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p.charAt(0).toUpperCase())
    .join("");
}

const backdrop: CSSProperties = { position: "fixed", inset: 0, zIndex: 10 };

const avatarImg: CSSProperties = {
  width: 32,
  height: 32,
  borderRadius: "50%",
  objectFit: "cover",
  display: "block"
};

function avatarButton(t: ReturnType<typeof tokens>): CSSProperties {
  return {
    width: 32,
    height: 32,
    padding: 0,
    border: "none",
    borderRadius: "50%",
    background: t.hover,
    cursor: "pointer",
    overflow: "hidden"
  };
}

function initials(t: ReturnType<typeof tokens>): CSSProperties {
  return {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    height: "100%",
    fontSize: 13,
    fontWeight: 600,
    color: t.fg
  };
}

function menu(t: ReturnType<typeof tokens>): CSSProperties {
  return {
    position: "absolute",
    top: "calc(100% + 8px)",
    right: 0,
    zIndex: 11,
    minWidth: 220,
    padding: 4,
    background: t.bg,
    border: `1px solid ${t.border}`,
    borderRadius: 12,
    boxShadow: "0 8px 24px rgba(0,0,0,0.12)"
  };
}

function item(t: ReturnType<typeof tokens>): CSSProperties {
  return {
    display: "block",
    padding: "8px 12px",
    borderRadius: 8,
    color: t.fg,
    textDecoration: "none",
    fontSize: 14
  };
}
