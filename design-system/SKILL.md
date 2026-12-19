---
name: hell-yeah-design
description: Use this skill to generate well-branded interfaces and assets for Hell Yeah — an end-to-end prompt-to-ad video platform for SaaS — either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping. Hell Yeah is dark, marine-blue/black with full-spectrum (tutti-frutti) accents; the voice is brash, smug, Wall-Street-of-digital-era.
user-invocable: true
---

Read the `README.md` file within this skill, and explore the other available files (`colors_and_type.css`, `assets/`, `ui_kits/`, `preview/`).

If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy
assets out and create static HTML files for the user to view. If working on
production code, you can copy assets and read the rules here to become an
expert in designing with this brand.

If the user invokes this skill without any other guidance, ask them what they
want to build or design, ask some questions, and act as an expert designer who
outputs HTML artifacts *or* production code, depending on the need.

## Quick rules of the road

- **Canvas is marine-black**: default `--ink-abyss` (`#04060f`) or
  `--ink-marine` (`#0a1124`). Never light backgrounds.
- **One accent per surface.** The rainbow is a system, not a fill. Pick one of
  `--magenta` / `--orange` / `--yellow` / `--lime` / `--cyan` / `--blue` /
  `--violet` per surface and stick to it. Multi-color is reserved for the
  spectrum bar, logo, and color swatches.
- **Type:** Anton for display (heavy condensed, tight tracking), Space Grotesk
  for body/UI, JetBrains Mono for numbers and operator labels.
- **Voice:** cocky operator, short sentences, no hedging. "Make the ad. Take
  the money." Read the CONTENT FUNDAMENTALS section of the README before
  writing any copy.
- **No emoji** in product. No bluish-purple gradients. No glassmorphism. No
  emoji cards. No rounded-corner-with-colored-left-border tropes.
- **Icons:** Lucide at 1.75px stroke, via CDN. Inherits `currentColor`.

## What's where

```
README.md                  brand context, content + visual rules, iconography
colors_and_type.css        all tokens — drop into any HTML and use the vars
assets/                    logos, monograms, spectrum bar, placeholders, grain
ui_kits/website/           marketing-site recreation (hero, pricing, footer, etc.)
ui_kits/app/               in-product editor (brief, render, library, insights)
preview/                   small standalone swatch/specimen cards
```
