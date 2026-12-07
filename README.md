# sessi-ui-theme

Shared look & feel for all SESSI portals (Employer, HIMS, Pharmacy): design tokens, stylesheets and a few React components.
Extracted from the Employer Portal frontend, so every portal looks identical.

## Install (in HIMS / Pharmacy frontend — React 19 + Vite + Tailwind v4)

```bash
npm install github:Pawan-web-dev/sessi-ui-theme     # or the repo URL / a version tag, e.g. #v1.0.0
```

## Use

In your main stylesheet (e.g. `src/styles/global.css`):

```css
@import 'sessi-ui-theme/css/theme.css';
@source '../../node_modules/sessi-ui-theme/components';  /* adjust path: lets Tailwind see classes used in shared components */
```

In code:

```tsx
import { PortalPage, PortalHeader, PortalFooter, ActionButton, Alert, Modal, GlobalLoader } from 'sessi-ui-theme';

<PortalPage label="Login">
  <PortalHeader subtitle="Pharmacy Portal" />
  ...
  <PortalFooter />
</PortalPage>
```

`GlobalLoader` is driven by your own state: `<GlobalLoader active={isLoading} label="Saving…" />`.

## What is inside

| Path | Contents |
|---|---|
| `css/tokens.css` | `@theme` colors, shadows, fonts (`bg-essi-green`, `text-ink-muted`, `border-essi-line`, …) |
| `css/theme.css` | Entry file: layer order + imports of everything below |
| `css/portal.css`, `workspace.css`, `loader.css`, `print.css` | Class rules from the approved design (`.portal`, `.workspace`, loader, print) |
| `components/` | ActionButton, Alert, Modal, SearchableSelect, PortalHeader/Page/Footer, AppFooter, GlobalLoader |
| `assets/` | ESSI logo, banner image, favicon |

## Rules for all teams

- Do **not** edit these files in your own project. Need a change? Open it here, release a new version, then `npm update`.
- Use the token classes (`bg-essi-green`), never hard-coded hex colors.
- Tailwind preflight is intentionally off; keep it off.
- Page titles: header subtitle changes per portal (e.g. "Pharmacy Portal"); everything else stays the same.
- Compare against `design-reference` in the main SESSI repo for the approved visuals.

## Releasing a change

```bash
git commit -am "describe change"
git tag v1.1.0 && git push --tags
```
Teams then run `npm install github:Pawan-web-dev/sessi-ui-theme#v1.1.0`.
