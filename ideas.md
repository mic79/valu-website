# Valu Landing Page — Design Ideas

## Design Brief
Valu is a mobile-first PWA for personal finance backed by Google Sheets. Its brand uses:
- **Colors:** Teal (#729c9c) primary, terracotta (#ad4b20) accent, warm off-white (#fcfbfa) background
- **Typography:** Lato, system sans-serif stack
- **Motif:** Three animated orbs/spheres (teal, terracotta, charcoal) that rotate and breathe
- **Feel:** Private, calm, trustworthy, minimal — not a flashy fintech startup

---

<response>
<text>

## Idea 1 — "Quiet Precision" (Organic Minimalism)
**Design Movement:** Organic Minimalism / Swiss Brutalism hybrid

**Core Principles:**
1. Negative space as a first-class design element — sections breathe
2. Typographic hierarchy through weight contrast (heavy display vs. light body)
3. Orbs as ambient decoration, never competing with content
4. Warm off-white base with teal/terracotta accents only on interactive elements

**Color Philosophy:** Near-monochromatic warm white (#fcfbfa) with teal and terracotta used sparingly as punctuation marks. The restraint signals trust and privacy.

**Layout Paradigm:** Asymmetric two-column sections alternating left/right alignment. Hero is full-bleed with orbs floating behind text. Features use a staggered card grid.

**Signature Elements:**
- Floating orb cluster (animated with CSS) in hero and section transitions
- Left-border accent lines on feature cards (3px teal)
- Monospaced numbers for financial figures

**Interaction Philosophy:** Hover states are subtle — slight elevation, not color changes. Scroll-triggered fade-ins.

**Animation:** Orbs rotate slowly (30s cycle) with breathing scale animation. Section entries use translateY(20px) → 0 with opacity fade.

**Typography System:** Lato 900 for hero display (72px), Lato 400 for body, Lato 700 for section titles. Letter-spacing 0.005em on headings.

</text>
<probability>0.08</probability>
</response>

<response>
<text>

## Idea 2 — "Warm Ledger" (Editorial Finance)
**Design Movement:** Editorial / Magazine Layout meets Personal Finance

**Core Principles:**
1. Content-first: large text blocks, generous line-height
2. Contrast through scale — massive numbers, small labels
3. Horizontal rule dividers as structural elements
4. Teal as the only "alive" color in an otherwise neutral palette

**Color Philosophy:** Warm charcoal (#4f4f4f) text on off-white (#fcfbfa), teal for links and CTAs, terracotta only for expense/negative indicators. Feels like a well-designed financial report.

**Layout Paradigm:** Single-column editorial flow with full-width section breaks. Feature widgets float in a masonry-like arrangement. Calculator gets a dedicated full-width section with a dark background inversion.

**Signature Elements:**
- Large typographic numbers (savings, FI index) as visual anchors
- Thin horizontal rules separating sections
- Phone mockup with app screenshot floating at an angle

**Interaction Philosophy:** Sliders and inputs feel tactile — custom styled range inputs with teal fill. Numbers animate on value change.

**Animation:** Counter animations for key stats. Smooth slider transitions. Orbs appear only in the hero, very slow and subtle.

**Typography System:** Lato 900 italic for hero tagline, Lato 700 for section headers, Lato 400 for body. Tabular-nums for all financial figures.

</text>
<probability>0.07</probability>
</response>

<response>
<text>

## Idea 3 — "Sphere & Structure" (App-Native Brand Extension) ← SELECTED
**Design Movement:** Material-adjacent / App-native Brand Extension

**Core Principles:**
1. The landing page IS the app's design language — same tokens, same components
2. Orbs are the hero — animated, central, brand-defining
3. Teal and terracotta as a complementary pair (income/expense metaphor)
4. Cards and surfaces mirror the app's own UI components

**Color Philosophy:** Background #fcfbfa (warm white), surfaces #ffffff, primary teal #729c9c, accent terracotta #ad4b20, text #4f4f4f. Dark mode variant available. The palette communicates balance — teal for growth, terracotta for spending awareness.

**Layout Paradigm:** Hero is full-viewport with animated orb cluster. Below: alternating feature sections with app widget mockups. Calculator section uses a dark-surface inversion (matching the app's dark mode). Footer is minimal.

**Signature Elements:**
- Animated three-sphere orb cluster (CSS/JS, matching the app exactly)
- App widget cards that mirror real app components (balance card, expense list, chart)
- Teal left-border on feature callout cards

**Interaction Philosophy:** CTA buttons match the app's btn-primary style. Sliders in the calculator match the app's range-slider style. Hover states use the app's --shadow-md elevation.

**Animation:** Orbs rotate and breathe (GSAP-style but pure CSS). Scroll-triggered section reveals. Calculator numbers animate on input change.

**Typography System:** Lato (Google Fonts) — 900 for hero, 700 for section titles, 400 for body. Same as the app. Letter-spacing 0.0225em on subtitles (matching .subpage-title).

</text>
<probability>0.09</probability>
</response>

---

## Selected: Idea 3 — "Sphere & Structure"
The landing page extends the app's own design language directly. Same colors, same typography (Lato), same orb motif, same card surfaces. The FI calculator section inverts to a dark surface to create visual contrast and mirror the app's dark mode. Widget mockups are hand-crafted HTML/CSS components that look like real app screens.
