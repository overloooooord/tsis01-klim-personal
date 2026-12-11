# AI Exchange #01 — Planning, Requirements & Semantic Contract

**Prompt:** Design a static personal website SDLC package for Yeraly Abutalifuly (KBTU Software Engineering, Founder of Klim Systems) in Kazakh, Russian, and English without copying external templates or exposing any personal phone numbers.

**AI Output & Human Review Decision:**
- Defined `docs/requirements.csv` (`FR-01`..`FR-04`, `NFR-01`..`NFR-03`) mapped 1:1 to `docs/tests.csv`.
- Locked the semantic contract: 8 `data-section` blocks (`intro`..`privacy`) and `data-testid="lang-kk|ru|en"` controls.
- Rejected external icon CDNs / Google Fonts to satisfy zero-telemetry (`NFR-02`, `NFR-03`).
