// Public API of @reearth/ui.
//
// Hybrid + slot pattern (RDD-DASHBOARD-2026-04 §D-1):
// - default integrated component: ReearthHeader
// - individual slot components: Logo / AppLauncher / AccountSwitcher / UserMenu

export { ReearthHeader } from "./components/ReearthHeader";
export { Logo } from "./components/Logo";
export { AppLauncher } from "./components/AppLauncher";
export { AccountSwitcher } from "./components/AccountSwitcher";
export { UserMenu } from "./components/UserMenu";

export type { LogoProps } from "./components/Logo";
export type { AppLauncherProps } from "./components/AppLauncher";
export type { AccountSwitcherProps } from "./components/AccountSwitcher";
export type { UserMenuProps } from "./components/UserMenu";

export type {
  ReearthHeaderProps,
  User,
  Workspace,
  Product,
  Theme
} from "./types";
