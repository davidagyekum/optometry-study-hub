# Systemic Pathology expansion browser QA

Date: 2026-08-10

The expansion was exercised with `NEXT_PUBLIC_ENABLE_SYSTEMIC_PATHOLOGY_EXPANSION=true` in a clean in-app browser tab.

## Responsive route matrix

The following 13 routes were checked at 360 x 800, 768 x 1024, 1280 x 800, and 1440 x 900:

- the Systemic Pathology course page;
- all five expansion Notes V3 pages;
- all five expansion practice landing pages;
- the Practice Hub; and
- the Progress Hub.

All 52 route/viewport combinations rendered their expected heading and document title, had no horizontal document overflow, and contained no completed images with a zero natural width.

## Visual and console checks

- The 1280px Systemic Pathology course page was visually inspected, including its six-module summary and the five-enabled-practice status.
- The 1440px renal Notes V3 page was visually inspected, including its hero, objectives, source notice, and first authored section.
- The 360px female-genital practice page was visually inspected for mobile navigation, status messaging, readable wrapping, and card containment.
- A fresh development-server QA tab reported no console warnings or errors after the matrix.

## Build coverage

Separate production builds completed successfully with the expansion flag disabled and enabled. Local `vinext start` was not used as the hydration oracle because this vinext runtime returned the HTML shell for an existing hashed `/assets/` JavaScript request. The generated production asset was present and the production builds themselves succeeded; browser interaction was therefore verified against the clean development server.
