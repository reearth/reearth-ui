// Public data contract for the Re:Earth common header.
//
// The header is **Props-only**: it never calls APIs itself. The host app's
// backend retrieves this data from reearth-accounts and passes it in as props.
// See RDD-DASHBOARD-2026-04 §D-1 "API Design" and application-design §3.1.

/** Theme of the header. */
export type Theme = "light" | "dark";

/** The signed-in user. */
export interface User {
  id: string;
  name: string;
  email: string;
  /** URL of the user's avatar image. Falls back to initials when omitted. */
  avatarUrl?: string;
}

/** A workspace the user belongs to. */
export interface Workspace {
  id: string;
  name: string;
  /** Plan identifier (e.g. "free", "pro"). Used for badges / app availability. */
  plan?: string;
}

/** A Re:Earth product shown in the app launcher (9-cell icon grid). */
export interface Product {
  id: string;
  name: string;
  /** Destination URL when the product is selected. */
  url: string;
  /** Icon URL or identifier rendered in the launcher grid. */
  icon?: string;
  /** Whether the product is available for the current workspace plan. */
  available: boolean;
}

/** Props for the default integrated `<ReearthHeader>` component. */
export interface ReearthHeaderProps {
  user: User;
  workspaces: Workspace[];
  /** ID of the currently active workspace (must exist in `workspaces`). */
  currentWorkspaceId: string;
  /** Products listed in the app launcher. */
  products?: Product[];
  /** URL the user is sent to on logout. */
  logoutUrl?: string;
  /** URL of the account / workspace settings screen. */
  settingsUrl?: string;
  /** Visual theme. Defaults to "light". */
  theme?: Theme;

  // --- Event callbacks (propagated to the host) ---
  /** Fired when the user switches the active workspace. */
  onWorkspaceChange?: (workspaceId: string) => void;
  /** Fired when the user selects a product from the launcher. */
  onProductSelect?: (product: Product) => void;
  /** Fired when the user triggers logout. */
  onLogout?: () => void;
}
