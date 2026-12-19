# Hell Yeah — App / Editor UI kit

The in-product editor. Operator-dense, dark, tight spacing, neon accents
reserved for primary actions and "live" indicators.

## Screens (toggleable via top tabs in `index.html`)
- **Brief composer** — the prompt-first entry screen
- **Render canvas** — vertical ad preview + variant rail + side panel
- **Library** — grid of past renders with filter bar
- **Insights** — performance dashboard for shipped ads

## Components
See `components.jsx`:
- `<AppShell>`, `<Sidebar>`, `<TopBar>`
- `<BriefComposer>`, `<RenderCanvas>`, `<Library>`, `<Insights>`
- `<VariantRail>`, `<Timeline>`, `<PromptInput>`, `<StatTile>`
- `<RenderCard>`, `<FilterBar>`

## Stack
- React 18 + Babel via CDN
- Lucide icons via CDN
- `colors_and_type.css` from project root
