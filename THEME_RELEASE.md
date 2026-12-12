# AI Leverage Lab — dual viewing modes

The existing Electric Blueprint dark experience remains the default. The top viewing-mode control adds a Daylight Blueprint alternative, modeled on the actual light states of dreamsfaststart.com and aigeniedatabase.com/gold. Both references use a hybrid composition: dark cinematic heroes and icon artwork, surrounded by pale reading surfaces and high-contrast text. This release retains that visual hierarchy rather than applying an inversion filter.

## Palette and architecture

Light surfaces use pale blue-white (#F3F7FC / #F6F9FE) and white, navy ink (#102B48), muted blue-gray (#49617C), readable teal (#007B83), and deep gold (#946100). Cyan, gold, violet, blue, and green cards have restrained pastel tints and matching optical edge glows. Original dark colors are retained verbatim in scoped palette tokens. Artwork and video media are not recolored.

`client/public/lab-theme.js` applies a saved preference in the head before content paints. It defaults to dark, safely handles unavailable local storage, updates browser color-scheme metadata, and synchronizes other tabs. `ThemeContext.tsx` starts with deterministic SSR markup, then synchronizes with that early preference after mount. `ThemeToggle.tsx` is keyboard-operable and announces the destination and current mode. CSS-driven visible labels and logo variants avoid a hydration flash.

`lab-palette.css` holds the original/alternative ink, fill, line, and shadow values for legacy inline styling. `lab-theme.css` holds shared controls and light-theme refinements. The migration manifest records the original/light pairs for maintenance. `lab-static-theme.css` extends the same preference to preserved standalone documents without rebuilding their existing applications or changing third-party registration forms.

## Preservation

The canonical source was recovered at `16122b5` after the environment reset, including the newer hero resource dock and Agenda favicon. The source/main GitHub Pages branch separation is retained. The AI Genie Bundle footer remains an internal `/bundle/` link, with the original exact gold treatment in dark mode and a readable gold counterpart in light mode. Adjacent footer links, original content, analytics, downloads, session restoration, the live class schedule/calendar links, and the GoHighLevel iframe are preserved.

## Validation

Shared-page Chromium checks passed at 1280×900 and 390×844 for the homepage, While You Sleep, and eight topic routes in both modes: HTTP 200, zero horizontal overflow, one top control, and no application console/runtime errors. Keyboard switching, reload persistence, and cross-route preference were verified. The homepage light text contrast audit returned zero flags, excluding intentionally dark artwork. Reduced-motion users can read revealed content immediately. A reusable generated-static browser audit lives at `scripts/validate_lab_themes.py`.

Standalone validation and GitHub Pages production verification are recorded below after the release is finalized.

## Standalone completion

All eight standalone routes passed the implementer’s 32-case light/dark 1440px/390px matrix and a final 16-case 1280px/390px light pass, with zero horizontal overflow and working persistent controls. Original inline CSS/scripts, anchors, artwork, and registration iframe were preserved. The complete build passes TypeScript, prerendering (18 sitemap entries), and 279 internal-link checks with zero missing.

## Complete release checks

The complete 72-case generated-static smoke matrix (18 routes × dark/light × 1280px/390px) passed: all HTTP 200, matching theme preferences, one viewing control, and zero horizontal overflow. No application runtime errors were captured. Existing debug collector POST requests to the plain local static server can report 501; this is a development collector/server mismatch, not an application failure. Both PDFs return 200 application/pdf. The preserved Bundle link computed styles exactly match the recovered dark gold values. Manus rollback checkpoint: 3340af89.
