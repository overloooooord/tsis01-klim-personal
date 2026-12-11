# 04–07 - Implementation, Verification, Deployment & Maintenance

- **Implementation:** Authored in 3 clean static files (`src/index.html`, `src/style.css`, `src/app.js`) with semantic landmarks (`<header>`, `<main id="main">`, `<footer>`, skip link).
- **Verification:** Executed via `node docs/evidence/verify_tsis01.mjs` against both local static HTTP server and live Vercel CDN URL across 6 test dimensions (`TC-01`–`TC-06`), desktop (`1280x800`) and mobile (`375x800`), all 3 languages (`kk`/`ru`/`en`), and dark/light modes.
- **Deployment & Maintenance:** Primary CDN deployed on Vercel (`outputDirectory: "src"`); mirror static drop-in retained in `htdocs_infinityfree/`. Release tag `v1.0` pinned cleanly on `main`.
