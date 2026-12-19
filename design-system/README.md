# Hell Yeah — Design System

> **Prompt videos. Print money.**
> End‑to‑end software that turns prompts into ads for SaaS and digital products.

Hell Yeah is the Wall Street of the digital era — a high‑velocity ad‑creation
machine for operators who treat creative like a P&L line. The product lets you
go from prompt → ad in one shot: storyboarding, generation, editing, captions,
A/B variants, and shipping straight to Meta/TikTok/YouTube/X.

The brand mirrors that posture: **dark, brash, neon‑lit, swaggering.** Marine
blue and absolute black do the heavy lifting; the entire visible spectrum is
deployed as accent. Tutti‑frutti on midnight asphalt.

---

## Sources

No codebase, Figma, or sample slides were attached for this project. The system
was built from the written brand description:

> *"A very dark tutti‑frutti design, with most of the page as marine blue/black
> but the accent and other colors must be like a rainbow, all colors on it. The
> brand language is very [crisp] and made to people that want money, the Wall
> Street of digital era, so we must engage on a very arrogant [crisp] language."*

Because there is no reference codebase, the system below is a **proposed
direction**, not a recreation. Every visual decision is up for iteration — see
the bold ask at the bottom of this turn.

---

## Index

```
README.md                  ← you are here
SKILL.md                   ← Agent‑skill manifest (works in Claude Code too)
colors_and_type.css        ← Color + type tokens, semantic CSS vars, base reset
fonts/                     ← (Google Fonts — loaded via CDN; see note below)
assets/                    ← Logos, brand marks, generic imagery
preview/                   ← Design‑system tab cards (one HTML per swatch/spec)
ui_kits/
  website/                 ← Marketing site UI kit  (index.html + JSX components)
  app/                     ← In‑product editor UI kit (index.html + JSX components)
```

See **CONTENT FUNDAMENTALS** and **VISUAL FOUNDATIONS** below for the rules of
the road.

---

## UI kits

| Kit | What it is | Entry |
|---|---|---|
| **Marketing site** | Public hell-yeah.com surface — hero, social proof, how-it-works, showcase, pricing, big CTA, footer | [`ui_kits/website/index.html`](ui_kits/website/index.html) |
| **App / Editor** | The product — sidebar nav between Brief composer, Render canvas, Library, Insights | [`ui_kits/app/index.html`](ui_kits/app/index.html) |

Each kit has its own README and a `components.jsx` of well-factored, mainly
cosmetic React components you can lift into prototypes.

---

## CONTENT FUNDAMENTALS

### Voice in one line
**The cocky operator who already knows the numbers go up.** Hell Yeah talks
like a closer on a trading floor — short sentences, no hedging, casual contempt
for anyone still doing it the slow way.

### Tone dials
| Dial | Setting | Notes |
|---|---|---|
| Formality | Low | Contractions, profanity‑adjacent words, slang welcome |
| Confidence | Maxed | Never "we hope" or "we believe" — declare it |
| Warmth | Low | Not mean, just unbothered |
| Humor | Dry, smug | Punchlines land hard, then move on |
| Hype | Calibrated | Big claims with numbers behind them, not vibes |

### Casing
- **HEADLINES:** Title Case or ALL CAPS for short impact lines. Caps are
  reserved — they are the loudest tool in the box. Don't overuse.
- **Buttons / chips / labels:** Sentence case. (`Render ad`, not `RENDER AD`.)
- **Body:** Sentence case with periods. Real punctuation. We are not a startup
  that forgot how to write.
- **Numbers:** Always numerals. `4×`, `12s`, `$1.2M`, `0.3% CTR`.

### Person
- **"You"** does the work. The reader is the operator.
- **"We"** is used sparingly — for the company's posture ("We don't do
  templates"), never to soften a claim.
- Never **"users"**. They're **operators**, **closers**, **creatives**, or
  just **you**.

### Emoji
**No.** Emoji aren't in the visual vocabulary. The brand carries enough color
already — emoji would dilute it. The only exception: a single 🤘 / 💸 in a
tongue‑in‑cheek context, sparingly. Default to none.

### Punctuation
- Em dashes — yes, used like a knife.
- Ampersands in marketing only ("Prompt & Print").
- Exclamation points: one per page, max. Reserved for the wordmark.
- Trailing periods on headlines: optional, but consistent within a screen.

### Lexicon

| Use | Don't use |
|---|---|
| Ad, spot, creative, cut | Video, content piece |
| Ship, push, deploy | Publish, share |
| Render | Generate (the verb is fine; the noun is "render") |
| Operator | User |
| Variant | Version |
| Brief | Project (a Brief is the input; a Render is the output) |
| Money, revenue, ROAS, CAC | Engagement, impressions (unless tied to $) |
| Hell yeah. | Yes / Sure / Okay |

### Sample copy

**Hero headline (marketing):**
> Make the ad. Take the money.

**Subhead:**
> Hell Yeah turns a prompt into a finished ad in 90 seconds — fully edited,
> captioned, and ready to ship. No editor. No agency. No excuses.

**CTA buttons:**
> `Render your first ad` · `See it work` · `Get in`

**Empty state in‑app:**
> Nothing to look at. Type a prompt and let's print.

**Error toast:**
> That render choked. Try again — and tighten the prompt.

**Success toast:**
> Done. Ship it.

**Pricing tier names:**
> `Closer` · `Operator` · `Cartel`

---

## VISUAL FOUNDATIONS

### The big idea
Dark room, neon signs. **Marine‑black canvas, rainbow accents.** Type is heavy
and tight. Imagery is grainy and saturated. UI chrome is minimal — the work
breathes; the color does the shouting.

### Color
See `colors_and_type.css` for the full token list.

- **Base.** `--ink-abyss` (`#04060f`) and `--ink-marine` (`#0a1124`) cover the
  page. Surfaces lift in 3–4 steps to `--ink-surface-3` (`#1a2342`).
- **The rainbow.** Seven accents — magenta, orange, yellow, lime, cyan, blue,
  violet — used like spotlights. **One accent per surface as a rule**; multiple
  accents only in deliberate "spectrum" moments (logo, hero, color swatches).
- **Foreground.** Bone white (`#f4f1e6`) for primary text — never pure white.
  Pure white is reserved for high‑emphasis numbers and the wordmark.
- **Semantic.** Success = lime. Warning = yellow. Danger = magenta (not red —
  red doesn't exist in this palette). Info = cyan.

### Typography
- **Display: Anton** — heavy condensed sans. Tracked tight (`-0.02em`), set
  in Title Case or ALL CAPS for hero lines and section openers.
- **Body: Space Grotesk** — geometric, sharp, modern. 400/500/700.
- **Mono: JetBrains Mono** — for numbers, code, timestamps, and the
  occasional "operator" label (`>` prefix in CLI moments).
- See **Type substitution note** below — these are Google Fonts substitutes
  because no custom font files were provided.

### Backgrounds
- **Default:** flat `--ink-abyss`. No gradients unless intentional.
- **Hero / marquee surfaces:** a single radial spotlight in one accent
  (`radial-gradient(ellipse at 30% 20%, color/22, transparent 60%)`), over
  marine‑black. Never a multi‑stop rainbow gradient — that's lazy.
- **Grain.** A faint film‑grain noise overlay (`background-blend-mode: overlay`,
  opacity ~0.08) lives on hero surfaces. The world is not clean.
- **Lines.** Hairline rules at `--line` (`#1a2342` @ 1px) divide sections.
  Sometimes a single neon hairline (`--neon-rule`) replaces the dark one for
  emphasis.

### Imagery
- **Vibe:** cool, saturated, contrasty. Night photography. Tungsten + neon.
- **Treatment:** slight desaturation in the midtones, crushed blacks, a hint
  of chromatic aberration. Always grainy.
- **Subjects:** money, screens, hands on keyboards, late‑night skylines,
  closed signs, racing/Formula 1 angles, arcade machines.
- **No stock smiles.** No conference rooms. No "diverse team collaborating."

### Animation
- **Easing:** `cubic-bezier(0.2, 0.9, 0.15, 1)` — fast out, slow in. Snappy.
- **Durations:** 120ms (micro), 240ms (panel), 480ms (page).
- **Pattern:** elements slide up 8px while fading in. No bounce. No spring
  overshoot. Confidence doesn't wobble.
- **Hover:** 120ms color shift, no scale.
- **Press:** 80ms inset shadow + brightness 0.92. No size change.

### Borders & corners
- **Radius:** `--r-sm: 6px`, `--r-md: 10px`, `--r-lg: 14px`, `--r-pill: 999px`.
  No `border-radius: 20px+` blobs. Tight, mechanical.
- **Borders:** 1px `--line` by default. Accent borders are 1px in the accent
  color at 60% alpha; hovered states lift to 100%.

### Shadows
- **Surface elevation:** none. Surfaces use lighter `--ink-surface-N` colors,
  not blurry shadows. Flat planes on flat planes.
- **Neon glow:** reserved for primary CTAs and "live" indicators —
  `box-shadow: 0 0 0 1px accent, 0 0 24px -4px accent`. Subtle, not Tron.
- **Inset:** pressed states use `inset 0 2px 0 rgba(0,0,0,0.4)` over the
  accent fill.

### Layout
- **Grid:** 12‑col, 24px gutter, 1280px max for marketing. App is fluid with
  280px sidebar.
- **Density:** marketing breathes (large margins, big type). App is tight
  (8/12/16/24/32 spacing scale, no wasted pixels — operators want signal).
- **Sticky chrome:** top bar 56px, sidebar 280px, both fixed.

### Transparency & blur
- **Modal backdrops:** `rgba(4, 6, 15, 0.72)` with `backdrop-filter: blur(12px)`.
- **Sticky bars over scrolling content:** `rgba(10, 17, 36, 0.6)` + blur(20px).
- **Otherwise:** opaque. Glassmorphism is not the brand.

### Buttons
- **Primary:** solid accent fill (default: magenta or lime), bone‑black text,
  neon glow on hover.
- **Secondary:** 1px `--line` border, transparent fill, fg1 text.
- **Ghost:** no border, fg2 text, fg1 on hover.
- **Destructive:** magenta primary with `--magenta-dim` fill.
- **Pill or rect:** mostly rect with `--r-md`. Pills only for filters/chips.

### Cards
- Surface: `--ink-surface-1` or `--ink-surface-2`.
- Border: 1px `--line`.
- Radius: `--r-md`.
- No shadow. The lighter surface IS the elevation.
- Hover (interactive cards only): border shifts to a single accent color.

### Protection gradients
- **Bottom‑of‑image overlay:** linear gradient `from transparent to --ink-abyss`
  over the bottom 40% of any image that has text on it. Never a vignette.

### Fixed elements
- Top nav (marketing): 64px, blurred translucent over scrolling content.
- Top bar (app): 56px, opaque.
- Sidebar (app): 280px, opaque, never collapses below desktop.
- Floating action / Render button: bottom‑right of the app editor canvas only.

---

## ICONOGRAPHY

**Primary set: [Lucide](https://lucide.dev/) (CDN).** 1.75px stroke,
square caps, square joins, rounded only where Lucide rounds them. Loaded via:

```html
<script src="https://unpkg.com/lucide@latest"></script>
```

Why Lucide: open‑source, sharp, geometric — matches Space Grotesk's
construction. The thicker‑than‑default stroke (1.75 vs 2) keeps the icons
present against the dark canvas without going feathery.

**Color:** icons inherit text color (`currentColor`). Accent icons use the
accent var directly. Never multicolor icons in‑product.

**Size scale:** 14 / 16 / 20 / 24 / 32. Icons sit on a 24px square hit area
minimum in interactive contexts.

**Custom marks.** The wordmark, the "HY" monogram, and a small set of
brand‑specific marks (the spectrum bar, the Render lightning, the "money
mouth" rosette) live in `assets/` as SVG.

**Emoji.** Not used in‑product. Marketing may deploy a single 🤘 or 💸 in a
deliberately ironic context — once per page max. Default to none.

**Unicode glyphs.** Allowed as functional ornaments: `→` `↗` `↑` `↓` `·` `×`.
These match the type's weight better than icons at very small sizes (chips,
inline links, breadcrumbs).

---

## Type substitution note

⚠️ **The fonts in this system are Google Fonts substitutes.**

No custom typefaces were provided with the brand description. The current
choices —

- **Display: Anton** (substitute for an industrial heavy‑condensed like Druk
  Wide Heavy or NB Architekt Bold)
- **Body: Space Grotesk** (substitute for a Geist/Inter‑adjacent geometric sans)
- **Mono: JetBrains Mono** (substitute for a JetBrains/Geist Mono‑style face)

— are loaded from Google Fonts via CDN inside `colors_and_type.css`. If the
brand has licensed typefaces (Druk, GT America, NB Architekt, ABC Diatype,
etc.), drop the `.woff2` files into `fonts/` and update the `@font-face`
blocks at the top of `colors_and_type.css`.

**Bold ask:** if you have license files for the real fonts, attach them.
