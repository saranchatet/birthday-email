# Spaceberry Design System

A complete design system for **Spaceberry Studio** — a UI/UX design subscription service for tech businesses.

> **Tagline:** "Dream it. We'll deliver."
> **Descriptor:** "Subscription service for design that works."
> **Founded:** 2016 (originally "Maincode", rebranded to Spaceberry).

Spaceberry positions itself as a small, expert team of designers and product thinkers who speak fluent tech, ask "tricky questions" and produce interfaces "that actually work" — not "just pretty screens." The brand is confident, direct, slightly playful, and unapologetically design-led.

## Sources

- **Figma file:** `Design System & Branding.fig` — pages used: `/Style-guide`, `/Logo`, `/Forms`, plus quotes from `/Brandbook`.
- **Uploaded assets:** PP Neue Montreal (Medium, Regular), three logo SVGs (Black, White, Colored), 16 brand-form icon SVGs.

---

## CONTENT FUNDAMENTALS

**Voice.** First person plural ("we"), addressed to a "you" who is a tech founder or PM. Confident, opinionated, mildly self-aware, with light, dry humor. Never corporate, never gushy.

**Casing.** Sentence case for headlines and UI; Title Case avoided. The brand wordmark is always written **Spaceberry** (one word, capital S). Slogan punctuates with a period: "Dream it. We'll deliver."

**Tone examples (verbatim from Brandbook):**

- "Spaceberry is a UI/UX design studio for tech businesses that want clarity, not chaos."
- "We don't do 'just pretty screens' – we dive deep, ask tricky questions, and build interfaces that actually work."
- "With a background in dev, product, and branding, we speak fluent tech and get the big picture fast."
- "We've been in the game since 2016, and we're still curious like it's day one."
- "If you want a team that gets design, business, and good memes – you're in the right orbit."
- "Cooperation with Spaceberry means getting the expertise of the whole team, not a single designer."

**Patterns to copy:**

- Lead with a strong, plain-language claim, then qualify with a quick contrast ("clarity, not chaos").
- En-dashes ` – ` are the connective glue.
- Light space-pun seasoning ("right orbit", "Space and berry") — used sparingly, never twice in one screen.
- Rhetorical asides set in handwritten script ("Слоган", "We are AI-savvy", "Minimum set per project") add a casual annotation layer.

**Emoji.** No emoji in product copy or marketing. Decorative accents are done with the brand-form icons (sparkles, asterisks, orbits) instead.

**Bilingual.** Source brandbook is in **Ukrainian + English**. Public-facing voice is English. The system supports Cyrillic via PP Neue Montreal.

---

## VISUAL FOUNDATIONS

**Palette.** Three-tier system. The whole brand stands on **one** signal color.

- `--sb-accent-500` `#FC4A22` — vivid red-orange. Used for: logo, all brand "Forms", primary headlines, primary buttons, links. ~1400 occurrences in the source file.
- `--sb-base-900` `#12031C` — near-black with a violet undertone. Body text, dark hero surfaces.
- `--sb-base-100` `#F4F5F5` — off-white page background; `--sb-base-0` white for cards.
- Tints `#FEDBD3`, `#FFF4F1` for soft accent washes.
- Sparingly: `electricblue-500 #5E2BFF`, `aquamarine-500 #16CBB0`, `pink-500 #FE8BFF`, `lime #8DBE22` — used as small chips/highlights, never as primary surface.

**Type.** Two faces do almost everything.

- **PP Neue Montreal** — Regular for body, Medium for headlines + UI labels. Tight tracking on display sizes.
- **Inter** — backup UI label font in style-guide tables (14px Medium).
- **Caveat (handwritten substitute for Biro Script Plus)** — orange, slightly off-axis, used as marginalia and slogan annotations only.

**Backgrounds.** Flat. The page is `#F4F5F5`; cards are pure white with 12px radius. The brand never uses gradients as page backgrounds. The only gradient in the system is the radial glassy fill inside the AI-icon logo variant (orange → tinted-orange with inset white highlights). Photography is rare; the brand prefers its own bold geometric "Forms" instead.

**The "Forms" library.** A 16-piece set of geometric icon-marks rendered in solid `#FC4A22`, each on a 160×160 grid: sparks, orbits, asterisks, four-leaf clovers, knot-loops, rings, arches, globes. They serve the role photography would in another brand — large, full-bleed decorations on hero panels, compositional pivots in card layouts, and small ornaments next to slogans. **Do not generate new ones; pick from `assets/forms/`.**

**Animation.** Quiet and confident. `cubic-bezier(0.2, 0.8, 0.2, 1)` ease, 120–200ms for hover, 400ms for layout. No bounces, no parallax. Brand-forms can rotate slowly (8–20s loop) as ambient decoration.

**Hover.** Buttons: darken accent by ~6%. Links: shift to `--sb-base-900`. Cards: subtle lift (`--shadow-md` → `--shadow-lg`), no scale. Never use opacity-only hover.

**Press.** Translate-y of 1px on buttons. No shrink/scale. Solid fills only.

**Borders.** Hairlines are `#EDEDED` (1px) — they're the dominant divider in the style guide tables. On dark surfaces, hairlines flip to `rgba(255,255,255,0.12)`. Buttons have no border by default; secondary buttons use a 1.5px `--sb-base-900` outline.

**Shadows.** Used minimally — the system is flat-first. `--shadow-sm` for cards on hover. Soft, low-opacity, slightly violet (`rgba(18,3,28,...)`). The "AI-savvy" badge uses an inset white highlight + outer orange glow — a one-off effect, reserved for that mark.

**Transparency / blur.** Almost never. The brand prefers honest, solid color. Reserve translucency for the loading overlay and modal scrim only.

**Imagery vibe.** When photography is used (rare), it is desaturated/document-style — black & white or a single warm wash. The default is no photography at all; brand-forms in `--sb-accent-500` carry the visual load.

**Corner radii.** The radius scale is unusually wide:

- `8 / 12 / 20 / 40 / 80 / 999`
- Default card radius: **12px**.
- Pills/buttons: full (`999`).
- Hero cards & illustrative blocks: `20–40px`.

**Cards.** White background, 12px radius, **no border, no shadow** by default. Spacing is internal: `20px` padding for tight cards, `64–72px` for hero/marquee cards. Section headlines sit inside the card, not above it.

**Layout.** 12-col, generous margins (60px outer on a 1920 frame). The Brandbook frames are 1920×1080. Spaceberry favours **two-cell** asymmetric grids over balanced ones — left chunky type, right flat illustration.

**Fixed elements.** Sticky top nav with the wordmark+icon in `--sb-accent-500`, slim and unobtrusive. Footers are dark-mode (`--sb-base-900`) with the wordmark in `--sb-accent-500`.

---

## ICONOGRAPHY

Spaceberry uses **two parallel icon systems**:

1. **Brand "Forms" (custom, mark-level).** 16 hand-designed geometric SVGs in `assets/forms/` — solid `#FC4A22` on a 160×160 grid. These are *not* UI icons; they are decorative marks at 80–224px sizes. Examples: sparks (`form-01-spark-disc.svg`, `form-03-spark-square.svg`), asterisks (`form-05-asterisk.svg`, `form-11-asterisk-fill.svg`), orbits (`form-06-orbit-spark.svg`, `form-10-orbit.svg`), clovers (`form-12-quatrefoil.svg`, `form-14-clover.svg`), globes (`form-15-globe.svg`, `form-16-globe-spark.svg`), bursts and rings.

2. **Functional UI icons.** No bespoke set was provided in the file for the Forms/Logo/Style-guide pages we have access to. We substitute **Lucide** (CDN, 1.5px stroke, rounded line caps) — a clean match for PP Neue Montreal's geometry. Loaded from `https://unpkg.com/lucide@latest/dist/umd/lucide.js`. **Flagged substitution** — replace with a bespoke set when available.

**Emoji.** Not used. **Unicode glyphs** as icons (e.g. `→`) are acceptable inside running copy.

---

## INDEX

- `README.md` — this file.
- `colors_and_type.css` — CSS custom properties for the whole system.
- `fonts/` — PP Neue Montreal (Regular, Medium).
- `assets/logo/` — Black / White / Colored logo SVGs.
- `assets/forms/` — 30 brand-form decorative SVGs.
- `preview/` — design-system cards (registered for the Design System tab).
- `ui_kits/marketing-site/` — UI kit recreating Spaceberry's marketing site.
- `SKILL.md` — agent skill manifest.

## CAVEATS

- **Biro Script Plus** (decorative font) is a paid font and was not provided. We substitute **Caveat** from Google Fonts. Replace `--font-decorative` and the `@import` in `colors_and_type.css` if you have a Biro Script Plus license.
- **UI icon set** was not part of the Figma export we received — we substitute **Lucide**. Swap when a bespoke set is available.
- The Brandbook is bilingual (Ukrainian + English); the system is documented in English.
- The full Spaceberry marketing site was not in scope (the Brandbook describes it but doesn't lay it out screen-for-screen). Our `ui_kits/marketing-site/` is a *plausible* reconstruction in the Spaceberry visual language, faithful to the Brandbook's typography, color, voice, and Forms — not a screen-perfect replica.
