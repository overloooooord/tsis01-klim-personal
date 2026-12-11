# AI Exchange #02 - Design & WCAG Crimson Contrast Remediation

**Prompt:** Apply the Klim Systems obsidian (`#07080b`) + crimson (`#ff2a4a`) identity while preserving WCAG AA (`>= 4.5:1`) contrast across dark and light modes.

**Defect Caught by Review:**
Pure bright crimson `#ff2a4a` as button background with white text fails WCAG AA (~3.9:1), and `#ff2a4a` on dark surface sits near borderline for small text.

**Human Fix Enforced:**
Separated button fill crimson `--accent-bg: #b8142e` (`7.24:1` against `#ffffff`) from foreground highlight crimson `--accent-text: #ff7a8e` (~`7.0:1` on obsidian `#10131c`) and `#9f1239` in light mode (`~7.8:1` on `#ffffff`). Verified mathematically in Chromium via `verify_tsis01.mjs`.
