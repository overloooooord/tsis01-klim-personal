# AI Exchange #05 - Cross-Environment Playwright & Accessibility Verification

**Prompt:** Write `docs/evidence/verify_tsis01.mjs` to verify both local static server and deployed Vercel URL on `1280x800` desktop and `375x800` mobile viewports.

**Verification Gate Executed:**
- Verified 8/8 `data-section` blocks, `kk`/`ru`/`en` switching (`<html lang>` + `aria-pressed`), Light/Dark toggle, `0px` horizontal overflow at `375px`, `0` console/page errors, `img[alt]`, HTTPS-only external links, `0` external CDN requests, and computed WCAG contrast >= 4.5:1.
