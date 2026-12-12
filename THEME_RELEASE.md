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

## Canonical production release

Source implementation `138b712` and production `16cd3e2fccf4c9d9e075d89d8b6f856a9f28c1dc` were pushed to the existing source/main branches. GitHub Pages built the exact production commit and the canonical https://aileveragelab.pro/ serves the expected `index-BpvH5XkN.js` bundle and shared theme assets. All 18 live sitemap routes return HTTP 200 with their theme controls.

Live Chromium checks at 1280×900 and 390×844 passed both modes, destination labels, the preserved `/bundle/` footer link and adjacent order, zero horizontal overflow, and zero application runtime errors. Preference survived reload, topic navigation, Bundle navigation/toggling, and returning home at both widths. The live light body resolves to #F6F9FE and reading headings to #102B48. A first live browser attempt timed out waiting for external resources; verification then completed using explicit application readiness and excluding third-party analytics/fonts from the test. No production-code change was needed.

The managed checkpoint uses canonical URLs for existing large media only in its preview copy to satisfy checkpoint limits. Original local media remain intact in both the canonical GitHub source and production release. Do not copy that preview-only media offload back into the canonical repository.

## Added-site theme releases

My Human OS remains on `mikehinsvark/myhumanos`, GitHub Pages main/root, with CNAME `myhumanos.pro`. Production commit `5209ea4e2dec4121119ba02789e900b70484d9c1` adds only the independent preference script/styles and a top control outside the React root. Original compiled bundles, content, links, films and handout remain unchanged. The hybrid light palette covers reading modules, all 11 study panels, takeaways and footer while retaining the cinematic hero/film. Local desktop/mobile controls, menus, accordions, portal chapter selection/close, videos, keyboard, reload, cross-tab and storage-denial checks passed with zero horizontal overflow or runtime exceptions. Dark computed-style parity was confirmed.

Renewals for Lifestyle remains on `mikehinsvark/renewals-for-life`, GitHub Pages main/root, with CNAME `renewalsforlifestyle.com`. Production commit `0aa6e797f845738a36780463e067e9a635faa989` adds shared theme assets and two head includes to the homepage, Blueprint, Assets and Health Hub. Original seven-image cinematic carousel, photography, nine tabs, modals, calculator formulas, compiled bundles, downloads, links and unrelated microsites remain unchanged. The 16-view local four-page/theme/viewport matrix passed with zero overflow. Calculator values match the original; guide readers, cards, keyboard focus and persistence were exercised.

One inherited Blueprint bug was corrected with a single relative module-specifier change: `import("assets/index-UQYkGbkf.js")` became `import("./assets/index-UQYkGbkf.js")`. Original Blueprint carousel controls now respond in both themes at both widths, with zero runtime errors. Removing the theme includes and undoing that one import reproduces all four original HTML files exactly; the other 246 tracked files remain unchanged. Both added-site exact-commit Pages builds are built and the live canonical pages/theme assets return HTTP 200.

Lifestyle follow-up `a47ac56319870877be770b4e51c0041b9b92d53c` mounts the independent control as soon as the document body exists, avoiding a wait for the image-rich original document's DOMContentLoaded event. Blueprint retains its hydration-safe insertion timing. The four script includes use `?v=20261212b` to bypass older cached controller code. A local test deliberately held the original carousel script request: the document remained in `loading` state while one working theme control was already visible. Desktop/mobile early-control and reload checks passed with no runtime errors or overflow; original content and interaction scripts remain unchanged.

## Final added-site live verification

The exact final My Human OS and Lifestyle Pages commits are built and verified live. All nine requested page/theme-asset URLs return HTTP 200. Both homepages passed dark/light checks at 1280×900 and 390×844, with one correctly labelled control, matching preferences, zero horizontal overflow and zero application runtime errors. Preference persisted on reload at both widths. My Human OS's study portal opened successfully; Lifestyle's original calculator updated correctly, the preference carried across Blueprint/Assets/Health Hub, all three linked pages had zero overflow/runtime errors, and the restored Blueprint carousel responded at both widths.

Evidence is saved at `/home/ubuntu/analysis/added-site-theme-live/verification.json`, alongside live screenshots. Earlier interrupted runs exposed test-selector/callback mistakes and the Lifestyle late-mount behavior; the final corrected and refined release passed. No hosting domains, unrelated microsites, original media, downloads or business-logic formulas were replaced. The AI Leverage Lab rollback preview remains checkpoint `3340af89`.

## December 12 — Daylight Contrast and Dreams ecosystem footer

The light experience now uses deeper navy, teal and gold inks, distinct teal/violet/gold/blue/green/rose card families, colored frames and leading edges, and restrained optical glows. Headers retain dark navy and the original dark-header brand artwork. Topic and While You Sleep introductions use approximately 96px dark upper bands. Reading-first standalone pages use coherent dark introduction ribbons; complete cinematic heroes remain intact rather than cutting through their artwork or headline.

All eighteen Lab routes share the Dreams ecosystem footer based closely on dreamsfaststart.com/dbrproducts: the supplied transparent DBR, Tax Prep Advocates and Trumark Health logos, five colored destination cards, contact details, three resource columns and a luminous edge. The shared React footer is deterministic during prerendering. Compiled standalone pages mount outside their hydrated roots. Original links, internal /bundle/ gold styling, copyright and educational/income disclosures remain in compact site-specific tails. The last mobile destination retains its 75px icon lane.

The inherited While You Sleep mobile rule that hid the viewing control was corrected, and session navigation styling now covers its actual anchor elements. Canonical TypeScript and the full static build pass. The exact canonical generated-static artifact passed 72 route/theme/viewport cases (18 routes, two modes, 1280px/390px): HTTP 200, one viewing control, one ecosystem footer, all supplied logos loaded, zero document horizontal overflow and zero page runtime errors. Keyboard switching, reload, topic/Bundle/home preference journeys and nine theme/footer/PDF assets passed. Canonical original large media remain local and untouched. The managed review build also passes, retaining its deliberately externalized existing media URLs.

My Human OS adds an independent 96px light-mode hero eyebrow lane, dark navigation, stronger colored reading cards and the same footer without altering its compiled application or original film. Its four-state desktop/mobile suite passes chapter controls, menus, study portal, native navigation, persistence and logo/overflow/runtime checks. Renewals scope remains home, Blueprint, Assets and Health Hub; its 16-state suite passes calculator, carousel, assessment, menu/readers, film, preferences and footer checks. Blueprint receives the 96px dark cap; other original cinematic heroes stay intact. Original executable inline scripts and media elements are byte-for-byte preserved on both additional sites.

Exact GitHub Pages commit verification and focused live browser results are maintained under /home/ubuntu/analysis/contrast-live and the corresponding contrast-release JSON records. Domains, existing GitHub Pages configuration and unrelated microsites are preserved.

## Verified Daylight Contrast production releases

All three exact GitHub Pages releases are built and verified live: AI Leverage Lab source c52d111 and production 956f4b8f009db10ce637f12ff7f323ab8a7c0889; My Human OS 9ebb6aa0a48a76a88b28cf00447956b322d73ab9; Renewals for Lifestyle 5bd1b54c24db81ece6c19f2178030a0bc45da49c. The unchanged custom domains return HTTP 200 and serve the new footer assets.

Final live Chromium checks pass sixteen Lab views (home, While You Sleep, a topic and Bundle in two themes at two widths), four Human OS views, and sixteen Renewals views across its four requested pages. All tested views have one accessible theme control, one ecosystem footer, five destination cards, loaded official logos, zero horizontal overflow and zero page runtime errors. Lab's eighteen sitemap routes and five footer asset endpoints return HTTP 200. Keyboard, reload and Lab cross-route preference journeys pass; Human OS study portal, Renewals calculator and Blueprint carousel remain functional. Health Hub's dark/light keyboard and reload checks pass.

Initial live checks exposed transport/readiness limitations in the QA harness rather than source defects: large original documents were repeatedly transferred, one keyboard test ran before DOMContentLoaded, and a CDN edge interrupted a Trumark logo download. The completed suites use header-only availability checks, application readiness and in-place theme/viewport changes; Health Hub's same live logo URLs finished with fresh cache keys. No production source change was needed for these checks.

Managed review checkpoint 0ec991ed752403c018ec27390d5a9b0cc089bd3a is recorded, with automatic publication submitted to the Dashboard. Its preview remains healthy. The public canonical release statements above refer to GitHub Pages, not an assumed Manus auto-publication result.

## Topic title-box refinement

All eight topic pages now place their existing badge, headline and description in a dark navy full-width rounded feature box in light mode, with a topic-colored luminous leading edge, bright title ink and readable supporting text. The 96px Back to AI Leverage Lab return strip is now white with a navy arrow/link and accessible teal hover/focus treatment. Calls to action remain outside the title box on the pale hero canvas. The wrapper uses display:contents in dark mode, preserving the original dark topic layout. Main navigation, While You Sleep's dark introduction, footers, original copy, links and media are unchanged.

Canonical and managed TypeScript/full static builds pass. Targeted canonical production QA passes 32 cases (eight topics × dark/light × 1280px/390px): white strips measure 96px, title boxes span available content width with light headings, dark wrappers remain layout-neutral, no horizontal overflow/runtime errors, and one theme control/footer per route. White return links, home preference, keyboard switching and reload persistence pass at both widths.
