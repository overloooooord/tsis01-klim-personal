# AGENTS.md - TSIS #01 Klim Systems Personal Website

## Scope & Constraints
- Static 3-file site under `src/` (`index.html`, `style.css`, `app.js`) mirrored cleanly to `htdocs_infinityfree/` for Apache/shared hosting and deployed via Vercel (`outputDirectory: "src"`).
- Required semantic `data-section` blocks: `intro`, `education`, `subjects`, `activities`, `projects`, `plans`, `contact`, `privacy`.
- Language selector contract: buttons with `data-testid="lang-kk"`, `lang-ru`, `lang-en` updating `aria-pressed` and `<html lang>`.
- Accessibility & Security rules:
  - Maintain WCAG AA contrast (`>= 4.5:1`) in both Dark and Light themes.
  - Zero horizontal overflow at `375px` mobile viewport.
  - Zero inline event handlers, zero `innerHTML`, HTTPS-only external links, and ZERO personal phone numbers.

## Verification Gate
Run `node docs/evidence/verify_tsis01.mjs` against both local HTTP server and live Vercel URL before cutting release tag `v1.0`.
