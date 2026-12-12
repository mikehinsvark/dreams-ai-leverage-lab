# Architecture and visual direction

Existing React 19, TypeScript, Vite, Tailwind 4, Wouter and prerendered GitHub Pages documents remain unchanged. Shared and standalone routes use early storage-safe lab-theme.js, deterministic SSR ThemeContext, accessible ThemeToggle, role-scoped lab-palette.css, and route-specific theme styles.

## Daylight Contrast

The reference is the Dreams ecosystem footer and the user's existing light-mode screenshots. Bright reading canvases, deeper navy/teal/gold text, saturated pastel cards, clear colored edges, and restrained glows add structure to light mode. Dark navy headers frame the page. Topic heroes use a white 96px return-link strip followed by a dark, full-width rounded title/badge/description box with a topic-colored luminous edge. The wrapper uses display:contents in dark mode to preserve the original layout; all feature-box styling is scoped to light mode. While You Sleep retains its dark 96px introduction band. Original cinematic media stays dark where necessary; no inversion filters are used. Space Grotesk and DM Sans remain the site's primary typography. The footer uses reference-inspired editorial serif headings and existing official transparent brand artwork.

Shared contrast rules live in client/public/lab-contrast.css. Standalone refinements live in client/public/lab-static-contrast.css. The portable Dreams ecosystem footer assets live under client/public/dbr-ecosystem; shared React Footer uses the same source markup with deterministic SSR. Original site-specific footer links/legal disclosures remain in compact tails. Native static and compiled standalone applications mount independent footer markers outside hydrated roots.

The managed review project deliberately externalizes original large media to their canonical production URLs to stay within checkpoint limits. New source refinements are copied selectively from canonical /home/ubuntu/aileveragelab-theme into /home/ubuntu/while-you-sleep. GitHub source/production repositories retain their original local media, domain CNAMEs and Pages configuration. No wholesale reverse sync is allowed.

The managed runtime runs the original foreground Vite command on port 3000. Registered TypeScript/JavaScript/HTML/CSS diagnostics and targeted typecheck/build/route/viewport/persistence tests verify changes. Production publication remains on the user's existing GitHub Pages domains.
