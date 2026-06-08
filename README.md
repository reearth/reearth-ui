# @reearth/ui

Shared UI components for Re:Earth products. The first component is the **common
header** (logo, app launcher, account switcher, user menu), distributed so that
Dashboard / Visualizer / CMS / Flow render a unified header.

Implements requirement **D-1 (Common Header Component)** of
RDD-DASHBOARD-2026-04.

## Install

```sh
npm install @reearth/ui
# or
yarn add @reearth/ui
```

`react` and `react-dom` (v18 or v19) are peer dependencies — your app provides them.

## Usage

The header is **props-only**: it never calls APIs. Your app's backend fetches the
data from reearth-accounts and passes it in; the header reports user actions back
through callbacks.

```tsx
import { ReearthHeader } from "@reearth/ui";

export function AppShell() {
  return (
    <ReearthHeader
      user={{ id: "u1", name: "Yuya Soneda", email: "y.soneda@eukarya.io" }}
      workspaces={[
        { id: "w1", name: "Eukarya", plan: "pro" },
        { id: "w2", name: "Personal", plan: "free" }
      ]}
      currentWorkspaceId="w1"
      products={[
        { id: "visualizer", name: "Visualizer", url: "https://...", available: true },
        { id: "cms", name: "CMS", url: "https://...", available: true },
        { id: "flow", name: "Flow", url: "https://...", available: false }
      ]}
      settingsUrl="/settings"
      logoutUrl="/logout"
      theme="light"
      onWorkspaceChange={(id) => {/* navigate / refetch */}}
      onProductSelect={(p) => { window.location.href = p.url; }}
      onLogout={() => {/* clear session */}}
    />
  );
}
```

### Slot components

The package follows a **hybrid + slot pattern**. If you need a custom layout,
import the individual pieces instead of the integrated header:

```tsx
import { Logo, AppLauncher, AccountSwitcher, UserMenu } from "@reearth/ui";
```

All exports are tree-shakable (`sideEffects: false`).

## Props

See [`src/types.ts`](src/types.ts) for the full TypeScript contract:
`ReearthHeaderProps`, `User`, `Workspace`, `Product`, `Theme`.

## Development

```sh
yarn install
yarn dev          # vite build --watch
yarn build        # type-check + bundle to dist/ (ESM + CJS + d.ts)
yarn type-check
yarn lint
```

## License

Apache-2.0
