# 03 — Architecture & Design

- **Visual System:** Klim Systems Obsidian (`#07080b`) + Card (`#10131c`) + Accessible Crimson (`#b8142e` button bg with `#ffffff` text = 7.24:1; `#ff7a8e` crimson highlight on obsidian = ~7.0:1). Light mode swaps `--bg`, `--surface`, `--panel`, `--text`, and `--accent-text` via `html[data-theme="light"]`.
- **Diagrams:** See `docs/diagrams/{sitemap.mmd, wireframe_desktop.svg, wireframe_mobile.svg, sequence_i18n.mmd, architecture.puml}`.
- **Module Separation:** Pure static structure (`index.html`), design tokens & responsive layout (`style.css`), and safe `textContent` state controller (`app.js`).
