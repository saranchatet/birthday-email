# Spaceberry — Skill Manifest

When designing for **Spaceberry Studio**, follow these rules tightly. The brand is opinionated and small slips read as off-brand fast.

## Identity in one line
Spaceberry is a UI/UX subscription studio for tech businesses — confident, plain-spoken, design-led, mildly playful. Tagline: **"Dream it. We'll deliver."**

## Always
- Pull tokens from `colors_and_type.css`. Never hand-type hex colors or font stacks.
- Use the **Logo** at `assets/logo/Logo-Colored.svg`, `Logo-Black.svg`, or `Logo-White.svg`. Never recolor or recreate.
- Anchor every screen on **`--sb-accent-500` (#FC4A22)** as the signal color — display headlines, primary CTAs, links, and brand Forms.
- Set type in **PP Neue Montreal** (Medium 500 for display + UI labels, Regular 400 for body), tight tracking (-0.02em) on display sizes.
- Decorate with the brand **Forms** in `assets/forms/` (16 marks, solid `#FC4A22`). Treat them like photography — full-bleed in heroes, peeking out of card corners, never inline as UI icons.
- Use **sentence case** for headlines and UI. Never Title Case.
- Page background is **`--sb-base-100` (#F4F5F5)**; cards are pure white with **12 px** radius. Hero cards and big illustrative blocks use **20–40 px**. Buttons are **pills (999 px)**.
- First person plural — "we", "our team". Address the reader as a tech founder/PM. Lead with a plain claim, then qualify ("clarity, not chaos"). Connect with the en-dash ` – `.
- Pricing copy uses dollars, "/ month", "flat / sprint", and lines like "cancel any time".

## Never
- No emoji in product or marketing copy. Use brand Forms instead.
- No gradients on page or section backgrounds. The only gradient in the system is the radial fill inside the AI-icon logo variant — don't reuse it elsewhere.
- No new brand Forms. No new logo variants. No alt color palette.
- No serif type. No Inter for headlines (Inter is the **UI label** font only).
- No marketing fluff: avoid "transform", "synergy", "unlock", "elevate", "rocket", "moon".
- Don't stack puns. One light space-pun per screen, max ("right orbit", "fluent tech").
- Don't shadow-up the design. The system is flat-first; reserve `--shadow-sm` for card hover.

## Decorative handwriting
Use sparingly — for slogans, marginalia, "Tagline ↘"-style annotations. Set in **`var(--font-decorative)`** (Caveat, our substitute for Biro Script Plus), color `--sb-accent-500`, slightly off-axis (-6° to -8°). One per screen.

## When you don't have an asset
- **UI icon needed:** use Lucide (1.5px stroke, rounded caps). Flag the substitution.
- **Photography needed:** prefer a brand Form on `--sb-accent-500` instead. If photo is unavoidable, use desaturated B&W or single-warm-wash placeholder.
- **Illustration needed:** compose from existing Forms — overlap, rotate, scale. Don't generate new geometry.

## Files to read first
1. `README.md` — the source of truth.
2. `colors_and_type.css` — every color, font, radius, shadow, easing token.
3. `preview/voice.html` — verbatim do/don'ts on tone.
4. `ui_kits/marketing-site/` — the canonical reference build, end to end.
