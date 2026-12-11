#!/usr/bin/env python3
"""Generate 05_presentation.pptx (9 Klim Systems 16:9 widescreen slides) using python-pptx."""
import json
import os
from pptx import Presentation
from pptx.dml.color import RGBColor
from pptx.util import Inches, Pt
from pptx.enum.shapes import MSO_SHAPE
from pptx.enum.text import PP_ALIGN

WS = "/home/tair/Загрузки/Telegram Desktop/xz/SE_Submissions_Abutalifuly_Yeraly"
TSIS = os.path.join(WS, "TSIS_01_Klim_Personal")
SUB = os.path.join(TSIS, "submission")
SHOTS = os.path.join(TSIS, "docs/evidence/screenshots")

with open(os.path.join(TSIS, "docs/evidence/verification_results.json"), encoding="utf-8") as f:
    VER = json.load(f)

BG = RGBColor(7, 8, 11)        # #07080b Obsidian
SURFACE = RGBColor(16, 19, 28) # #10131c Card
BORDER = RGBColor(42, 49, 66)
CRIMSON = RGBColor(184, 20, 46)
CORAL = RGBColor(255, 122, 142)
WHITE = RGBColor(243, 245, 248)
MUTED = RGBColor(180, 188, 203)
GREEN = RGBColor(134, 239, 172)

prs = Presentation()
prs.slide_width = Inches(13.333)
prs.slide_height = Inches(7.5)
BLANK = prs.slide_layouts[6]


def style_bg(slide):
    bg = slide.background
    fill = bg.fill
    fill.solid()
    fill.fore_color.rgb = BG
    # Top accent bar
    bar = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0), Inches(0), Inches(13.333), Inches(0.08))
    bar.fill.solid()
    bar.fill.fore_color.rgb = CRIMSON
    bar.line.fill.background()


def add_header(slide, kicker, title, slide_num):
    style_bg(slide)
    tb = slide.shapes.add_textbox(Inches(0.65), Inches(0.32), Inches(10.5), Inches(0.35))
    tf = tb.text_frame
    p = tf.paragraphs[0]
    p.text = kicker.upper()
    p.font.size = Pt(11)
    p.font.bold = True
    p.font.color.rgb = CORAL

    tb2 = slide.shapes.add_textbox(Inches(0.65), Inches(0.65), Inches(11.8), Inches(0.65))
    tf2 = tb2.text_frame
    p2 = tf2.paragraphs[0]
    p2.text = title
    p2.font.size = Pt(28)
    p2.font.bold = True
    p2.font.color.rgb = WHITE

    ft = slide.shapes.add_textbox(Inches(0.65), Inches(7.05), Inches(12.0), Inches(0.3))
    ft_p = ft.text_frame.paragraphs[0]
    ft_p.text = f"Yeraly Abutalifuly (24B030973 · Thu 12:00–15:00) · Klim Systems · KBTU SE TSIS #01                 Slide {slide_num} / 9"
    ft_p.font.size = Pt(10)
    ft_p.font.color.rgb = MUTED


def add_card(slide, left, top, width, height, title, bullets, accent=CRIMSON):
    box = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(left), Inches(top), Inches(width), Inches(height))
    box.fill.solid()
    box.fill.fore_color.rgb = SURFACE
    box.line.color.rgb = BORDER
    box.line.width = Pt(1.25)

    strip = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(left), Inches(top), Inches(width), Inches(0.06))
    strip.fill.solid()
    strip.fill.fore_color.rgb = accent
    strip.line.fill.background()

    tb = slide.shapes.add_textbox(Inches(left + 0.25), Inches(top + 0.2), Inches(width - 0.5), Inches(height - 0.35))
    tf = tb.text_frame
    tf.word_wrap = True
    p0 = tf.paragraphs[0]
    p0.text = title
    p0.font.size = Pt(16)
    p0.font.bold = True
    p0.font.color.rgb = CORAL
    p0.space_after = Pt(8)

    for b in bullets:
        p = tf.add_paragraph()
        p.text = f"•  {b}"
        p.font.size = Pt(13)
        p.font.color.rgb = WHITE
        p.space_after = Pt(6)


# Slide 1: Title
s1 = prs.slides.add_slide(BLANK)
style_bg(s1)
badge = s1.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.8), Inches(1.2), Inches(4.5), Inches(0.45))
badge.fill.solid()
badge.fill.fore_color.rgb = CRIMSON
badge.line.fill.background()
badge_p = badge.text_frame.paragraphs[0]
badge_p.text = "KBTU · SOFTWARE ENGINEERING · TSIS #01"
badge_p.font.size = Pt(12)
badge_p.font.bold = True
badge_p.font.color.rgb = WHITE
badge_p.alignment = PP_ALIGN.CENTER

t1 = s1.shapes.add_textbox(Inches(0.8), Inches(1.95), Inches(11.6), Inches(1.65))
t1.text_frame.word_wrap = True
p1 = t1.text_frame.paragraphs[0]
p1.text = "Yeraly Abutalifuly\nKlim Systems Engineering Portfolio"
p1.font.size = Pt(34)
p1.font.bold = True
p1.font.color.rgb = WHITE

sub1 = s1.shapes.add_textbox(Inches(0.8), Inches(3.85), Inches(11.4), Inches(0.85))
sub1.text_frame.word_wrap = True
sp1 = sub1.text_frame.paragraphs[0]
sp1.text = "Full SDLC Execution: Trilingual (KK / RU / EN) Static Web Platform, WCAG AA Compliance & Live Vercel Delivery"
sp1.font.size = Pt(18)
sp1.font.color.rgb = MUTED

add_card(
    s1, 0.8, 4.95, 11.7, 1.75, "Verified Deliverables & Endpoints",
    [
        "Live URL: https://tsis01-klim-personal.vercel.app (HTTP/2 200 · 0 Console Errors)",
        "Source Repo: https://github.com/overloooooord/tsis01-klim-personal (Release Tag v1.0)",
        "Academic Contact: Yeraly Abutalifuly (ID: 24B030973 · Thu 12:00–15:00) · e_abutalifuly@kbtu.kz · Zero phone numbers",
    ],
)

# Slide 2: Goal & Audience
s2 = prs.slides.add_slide(BLANK)
add_header(s2, "Phase 1 · Planning", "Project Objectives, Scope & Target Audience", 2)
add_card(s2, 0.65, 1.55, 5.8, 5.1, "Primary Objectives", [
    "Represent Yeraly Abutalifuly (KBTU SE 2028) & Klim Systems authentically.",
    "Cover all 8 required domains: intro, education, subjects, activities, projects, plans, contact, privacy.",
    "Deliver seamless Kazakh (ҚАЗ), Russian (РУС), and English (ENG) localization without reload.",
    "Guarantee zero external telemetry, zero CDNs, zero cookies, and zero phone exposure.",
])
add_card(s2, 6.85, 1.55, 5.8, 5.1, "Target Audience & Constraints", [
    "KBTU Faculty & Assessors checking SDLC artifacts, traceability, and release tags.",
    "Technical Recruiters reviewing QYRAN, QALQAN Voice, Flavor Tree, and Klim Systems builds.",
    "Strict WCAG AA (>= 4.5:1) color contrast across Obsidian Dark and Light toggle modes.",
    "375px mobile responsive layout with 0px horizontal scroll overflow.",
])

# Slide 3: Requirements & Traceability
s3 = prs.slides.add_slide(BLANK)
add_header(s3, "Phase 2 · Requirements", "Traceable Functional & Non-Functional Requirements", 3)
add_card(s3, 0.65, 1.55, 6.0, 5.1, "Functional Requirements (FR-01 – FR-04)", [
    "FR-01: Render 8 semantic data-section landmarks (intro..privacy).",
    "FR-02: Language switcher (data-testid=lang-kk|ru|en) updates html[lang] & aria-pressed.",
    "FR-03: Light/Dark theme switcher via CSS custom properties without layout shift.",
    "FR-04: Responsive 1-col mobile collapse at <= 820px and verified at 375x800.",
])
add_card(s3, 6.9, 1.55, 5.75, 5.1, "Non-Functional Requirements (NFR-01 – NFR-03)", [
    "NFR-01 (Accessibility): Measured minimum contrast 6.61:1 (>= 4.5:1 AA threshold).",
    "NFR-02 (Security/Privacy): Zero innerHTML sinks, HTTPS-only external links, 0 phones.",
    "NFR-03 (Portability): Pure 3-file static architecture deployed to Vercel & InfinityFree mirror.",
], accent=GREEN)

# Slide 4: Architecture & Design Diagrams
s4 = prs.slides.add_slide(BLANK)
add_header(s4, "Phase 3 · Design", "Klim Systems Visual Tokens & Architecture", 4)
add_card(s4, 0.65, 1.55, 5.8, 2.4, "Palette & Contrast Engineering", [
    "Obsidian bg #07080b + surface #10131c -> H1 contrast 16.99:1.",
    "Crimson button #b8142e + #ffffff -> 6.61:1 (replaces low-contrast #ff2a4a).",
    "Light mode card #ffffff + text #111827 -> 17.74:1.",
])
add_card(s4, 0.65, 4.15, 5.8, 2.5, "SDLC Design Artifacts", [
    "docs/diagrams/sitemap.mmd (Mermaid 8-section graph)",
    "docs/diagrams/sequence_i18n.mmd (Runtime i18n sequence)",
    "docs/diagrams/wireframe_desktop.svg & wireframe_mobile.svg",
])
add_card(s4, 6.85, 1.55, 5.8, 5.1, "Real Portfolio Highlights Included", [
    "QYRAN Platform - IT FEST 2026 Astana EXPO Finalist (Python/TS telemetry).",
    "QALQAN Voice - Real-time scam-call detection Voice AI assistant.",
    "Flavor Tree - Live production web app on Vercel (flavor-tree-frontend.vercel.app).",
    "InVision U - Decentrathon 5.0 Finalist accessible navigation assistant.",
    "Klim Systems Showcase - Studio architecture repository (overloooooord/klim-systems).",
])

# Slide 5: Implementation Details
s5 = prs.slides.add_slide(BLANK)
add_header(s5, "Phase 4 · Implementation", "Clean Static Implementation (Zero Dependencies)", 5)
add_card(s5, 0.65, 1.55, 3.85, 5.1, "src/index.html", [
    "Semantic <header>, <main id='main'>, <footer> landmarks.",
    "Skip-link keyboard jump for screen readers.",
    "Inline data-URI SVG pipeline figure + KS monogram favicon (zero 404s).",
    "8 required data-section anchors intact.",
])
add_card(s5, 4.75, 1.55, 3.85, 5.1, "src/style.css", [
    "Tokenized Dark & Light variables.",
    "CSS Grid 3-col / 2-col desktop collapsing cleanly below 820px.",
    "Sticky topbar with :focus-visible crimson outline rings.",
])
add_card(s5, 8.85, 1.55, 3.8, 5.1, "src/app.js", [
    "TRANSLATIONS dictionary for kk, ru, and en.",
    "DOM built exclusively via createElement + textContent + replaceChildren.",
    "Zero eval, zero innerHTML, zero third-party script tags.",
])

# Slide 6: Live Desktop Evidence
s6 = prs.slides.add_slide(BLANK)
add_header(s6, "Phase 5 · Hosted Verification", "Live Vercel Renderings (Russian & Kazakh Desktop)", 6)
s6.shapes.add_picture(os.path.join(SHOTS, "hosted_desktop_ru.png"), Inches(0.65), Inches(1.55), width=Inches(5.8))
s6.shapes.add_picture(os.path.join(SHOTS, "hosted_desktop_kk.png"), Inches(6.85), Inches(1.55), width=Inches(5.8))

# Slide 7: Mobile Responsive Evidence
s7 = prs.slides.add_slide(BLANK)
add_header(s7, "Phase 5 · Mobile QA", "375x800 Mobile Verification (0px Horizontal Overflow)", 7)
s7.shapes.add_picture(os.path.join(SHOTS, "hosted_mobile_kk.png"), Inches(1.4), Inches(1.45), height=Inches(5.3))
s7.shapes.add_picture(os.path.join(SHOTS, "hosted_mobile_en.png"), Inches(5.0), Inches(1.45), height=Inches(5.3))
add_card(s7, 8.5, 1.55, 4.2, 5.1, "Automated QA Results", [
    f"local.pass = {VER['local']['pass']} (min contrast {VER['local']['contrastMin']}:1)",
    f"hosted.pass = {VER['hosted']['pass']} (min contrast {VER['hosted']['contrastMin']}:1)",
    "Mobile scrollWidth == 375px across kk & en.",
    "0 console errors · 0 external CDN calls · 0 phone regex matches.",
], accent=GREEN)

# Slide 8: AI Evidence & Human Audits
s8 = prs.slides.add_slide(BLANK)
add_header(s8, "AI Collaboration", "Responsible AI Workflow & Caught Defects", 8)
add_card(s8, 0.65, 1.55, 12.0, 5.1, "3 Defects Caught & Remediated Before Tag v1.0", [
    "1. Missing Favicon 404: First Playwright pass logged 1 console 404 error; resolved with inline SVG favicon -> 0 console errors.",
    "2. Crimson Contrast Remediation: Replaced borderline #ff2a4a button fill with #b8142e (#ffffff text -> 6.61:1 AA contrast).",
    "3. DOM Injection Prevention: Replaced template strings with createElement + textContent across all dynamic lists.",
    "Full audit trail stored in ai/exchange-01.md through exchange-05.md and submission/03_AI_Evidence.pdf.",
])

# Slide 9: Release Summary & Next Steps
s9 = prs.slides.add_slide(BLANK)
add_header(s9, "Phase 6 · Deployment & Maintenance", "Release v1.0, Git History & Maintenance Plan", 9)
add_card(s9, 0.65, 1.55, 5.8, 5.1, "Release Artifacts", [
    "GitHub: github.com/overloooooord/tsis01-klim-personal (4 SDLC commits + tag v1.0)",
    "Live CDN: https://tsis01-klim-personal.vercel.app (HTTP/2 200 OK)",
    "Shared-host mirror: htdocs_infinityfree/",
    "Submission files: 01_Report.pdf, 02_Source.txt, 03_AI_Evidence.pdf, 04_Demo.txt, 05_presentation.pptx",
])
add_card(s9, 6.85, 1.55, 5.8, 5.1, "Ongoing Maintenance", [
    "Run node docs/evidence/verify_tsis01.mjs on every portfolio update.",
    "Keep zero-tracker privacy guarantee and WCAG AA >= 4.5:1 automated gate.",
    "Use set_student_id.py to stamp verified KBTU Student ID prior to LMS upload.",
], accent=GREEN)

out_pptx = os.path.join(SUB, "05_presentation.pptx")
prs.save(out_pptx)
print("Saved PPTX:", out_pptx)
