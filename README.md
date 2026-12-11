# Klim Systems - Personal Engineering Portfolio (TSIS #01)

Original trilingual (`kk` / `ru` / `en`) static personal website for **Yeraly Abutalifuly** (KBTU BSc Software Engineering, Class of 2028; Founder of **Klim Systems**).

## Key Engineering Highlights
- **Klim Systems Visual System**: High-contrast obsidian (`#07080b`) + accessible crimson (`#b8142e` / `#ff7a8e`) dark theme paired with an instant Light/Dark toggle (`data-theme`).
- **Complete Trilingual i18n**: Runtime switching across Kazakh (`kk`), Russian (`ru`), and English (`en`) updating `<html lang>`, `<title>`, `aria-pressed`, and all 8 semantic sections (`intro`, `education`, `subjects`, `activities`, `projects`, `plans`, `contact`, `privacy`).
- **Privacy & Performance**: Zero external CDNs, zero third-party analytics/cookies, zero personal phone numbers exposed, inline data-URI architecture SVG, and DOM updates strictly via `textContent` (`innerHTML` avoided).

## Local & Hosted Verification
```bash
node docs/evidence/verify_tsis01.mjs
```
