import type { CSSProperties } from "react";

import { tokens } from "../theme";
import type { ReearthHeaderProps } from "../types";

import { AccountSwitcher } from "./AccountSwitcher";
import { AppLauncher } from "./AppLauncher";
import { Logo } from "./Logo";
import { UserMenu } from "./UserMenu";

/**
 * Default integrated Re:Earth common header.
 *
 * Composes the slot components (Logo / AppLauncher / AccountSwitcher /
 * UserMenu). Hosts that need a different layout can import and arrange those
 * slot components directly instead.
 *
 * Props-only: this component never calls APIs; the host supplies all data and
 * handles events via callbacks.
 */
export function ReearthHeader({
  user,
  workspaces,
  currentWorkspaceId,
  products = [],
  logoutUrl,
  settingsUrl,
  theme = "light",
  onWorkspaceChange,
  onProductSelect,
  onLogout
}: ReearthHeaderProps) {
  const t = tokens(theme);

  return (
    <header style={bar(t)} data-reearth-header data-theme={theme}>
      <div style={group}>
        <Logo theme={theme} />
        {products.length > 0 && (
          <AppLauncher products={products} onProductSelect={onProductSelect} theme={theme} />
        )}
        <AccountSwitcher
          workspaces={workspaces}
          currentWorkspaceId={currentWorkspaceId}
          onWorkspaceChange={onWorkspaceChange}
          theme={theme}
        />
      </div>
      <div style={group}>
        <UserMenu
          user={user}
          settingsUrl={settingsUrl}
          logoutUrl={logoutUrl}
          onLogout={onLogout}
          theme={theme}
        />
      </div>
    </header>
  );
}

function bar(t: ReturnType<typeof tokens>): CSSProperties {
  return {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 16,
    height: 56,
    padding: "0 16px",
    background: t.bg,
    borderBottom: `1px solid ${t.border}`,
    color: t.fg,
    fontFamily:
      'system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
    boxSizing: "border-box"
  };
}

const group: CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: 12
};
