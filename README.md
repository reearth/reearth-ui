# @reearth/ui

Shared UI components for Re:Earth products. The first component is the **common
header** (logo, app launcher, account switcher, user menu), distributed so that
Dashboard / Visualizer / CMS / Flow render a unified header.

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
npm install
npm run dev          # vite build --watch
npm run build        # type-check + bundle to dist/ (ESM + CJS + d.ts)
npm run type-check
npm run lint
```

## Release

Publishing is automated via [`.github/workflows/release.yml`](.github/workflows/release.yml)
using npm **Trusted Publishing (OIDC)** — no long-lived `NPM_TOKEN` — and
publishes with `--provenance`.

```sh
# 1. Bump "version" in package.json and merge via PR.
# 2. Tag the release commit and push.
git tag -a v0.1.1 -m "release 0.1.1"
git push origin v0.1.1
# 3. The publish job pauses on the `npm-publish` environment for reviewer approval.
# 4. After approval, npm publishes with provenance — no token involved.
```

Verify after publish:

```sh
npm view @reearth/ui
npm audit signatures
```

### One-time setup (admin)

Before the automated flow works, these must be configured once:

1. **Create the `reearth` npm org** and become a publisher.
2. **Bootstrap publish** `0.1.0` once with a short-lived token (npm's UI needs
   the package to exist before a Trusted Publisher can be attached), then revoke
   the token.
3. **npm → package → Settings → Trusted Publisher**: org `reearth`, repo
   `reearth-ui`, workflow `release.yml`, environment `npm-publish`.
4. **GitHub → Settings → Environments → `npm-publish`**: required reviewer(s),
   restrict deployment to `v*` tags.
5. **GitHub rulesets**: protect `main` (PR + linear history) and `refs/tags/v*`
   (no creation/update/deletion except admin bypass). Add rulesets **last** to
   avoid locking yourself out of the bootstrap commits.

## License

Apache-2.0
