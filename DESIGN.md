# Design System

<!-- impeccable:design-schema 1 -->

## Brand Identity

- Project: `mono` / `@tinhtute/design`
- Light is the design target; dark is derived.
- Primary Brand: navy `#124b68` (≈ `oklch(39.17% 0.0748 236)`) with a white label in light; `oklch(72% 0.08 235)` with a dark ink label (`oklch(14.5% 0 0)`) in dark (`--primary` / `--primary-foreground` / `--kumo-brand`)
- Links use `--primary` in both modes (`--text-color-kumo-link`); hover uses `oklch(33% 0.065 236)` light and `oklch(78% 0.07 235)` dark (`--kumo-brand-hover`)
- Focus Ring: `oklch(15% 0 0)` light, `oklch(93.5% 0 0)` dark (`--kumo-focus`)
- Border & Line: `oklch(14.5% 0 0 / 0.1)` light, `oklch(32% 0 0)` dark (`--border` / `--kumo-line`)
- Hairline: `oklch(93.5% 0 0)` light, `oklch(26.9% 0 0)` dark (`--kumo-hairline`)

## Typography

- Sans: Familjen Grotesk, ui-sans-serif, system-ui, sans-serif (`--font-sans`)
- Mono: Google Sans Code, ui-monospace, monospace (`--font-mono`)
- Serif / heading: Literata, ui-serif, Georgia, serif (`--font-serif`, `--font-heading`)
- Headings: Semibold, default tracking (Kumo `font-tracking`), fluid scale
- Body: 14px base (`text-sm`), 1.5 line height

## Color Tokens

Resolved from the [Kumo UI 2.19.1 theme](https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/styles/theme-kumo.css)
and its deployed Tailwind primitives. Only blue used for primary actions and links becomes the navy primary; the orange brand text, status, badge, and chart hues are separate roles.

The old theme used the same value for line and hairline and paired muted,
warm dark surfaces with dimmer body text. Kumo separates the borders and
stacks neutral canvas, elevated, recessed, base, and control surfaces.
Dark default text on base goes from 8.33:1 to 17.58:1. The primary button
label keeps at least 4.5:1 on every part of its fill: white on navy is
9.41:1 (7.67:1 on the gradient start, 6.37:1 on hover), and dark ink on the
dark primary is 8.10:1 (8.82:1 and 9.38:1).

| Role                       | Light               | Dark                |
| -------------------------- | ------------------- | ------------------- |
| Canvas (showroom and demo) | `oklch(98.75% 0 0)` | `var(--background)` |
| Elevated                   | `oklch(98% 0 0)`    | `oklch(20% 0 0)`    |
| Recessed                   | `oklch(96.5% 0 0)`  | `oklch(15% 0 0)`    |
| Base (`--background`)      | `#fff`              | `oklch(17% 0 0)`    |
| Control                    | `#fff`              | `oklch(20.5% 0 0)`  |
| Default text               | `oklch(20.5% 0 0)`  | `oklch(97% 0 0)`    |
| Subtle text                | `oklch(48% 0 0)`    | `oklch(78% 0 0)`    |
| Tertiary text              | `oklch(55.8% 0 0)`  | `oklch(65% 0 0)`    |
| Placeholder text           | `#767676`           | `#808080`           |

- Status Hues: Success (green), Warning (amber), Danger (crimson), Info (sky blue)

### Text ramp

Three steps, each at least 4.5:1 on base (`--background`):

| Step                                                          | Light                       | Dark                      |
| ------------------------------------------------------------- | --------------------------- | ------------------------- |
| Default (`text-kumo-default`)                                 | `oklch(20.5% 0 0)`, 17.93:1 | `oklch(97% 0 0)`, 17.58:1 |
| Subtle (`text-kumo-subtle`, `--muted-foreground`)             | `oklch(48% 0 0)`, 6.58:1    | `oklch(78% 0 0)`, 9.56:1  |
| Tertiary (`text-kumo-tertiary`, `--text-color-kumo-tertiary`) | `oklch(55.8% 0 0)`, 4.67:1  | `oklch(65% 0 0)`, 5.93:1  |

Light tertiary sits near the 4.5:1 floor on `#fff`, so light subtle is
darkened to `oklch(48% 0 0)` to keep the three light steps distinct
(20.5 / 48 / 55.8 L).

### Dark surface ladder

- Canvas is the page background: `--kumo-canvas` = `--background` = `oklch(17% 0 0)`. There is no darker shell layer.
- The sidebar sits on the canvas (`--sidebar` = `oklch(17% 0 0)`) and is separated by a `--kumo-line` border, not by a darker fill.
- Headers and cards sit 3 L points above the canvas: `--card` (`LayerCard` surfaces, `bg-card`) and `--kumo-elevated` (card headers, table stripes) = `oklch(20% 0 0)`. In light both stay at their old values (`#fff`, `oklch(98% 0 0)`). Controls stay at `oklch(20.5% 0 0)`.
- Recessed wells (`oklch(15% 0 0)`) and popovers (`oklch(12% 0 0)`) are unchanged.

### Contrast exceptions

| Pair                                                                | Kumo value                            | Local value | Contrast on the actual background                                 |
| ------------------------------------------------------------------- | ------------------------------------- | ----------- | ----------------------------------------------------------------- |
| Shared control placeholder, light (`--text-color-kumo-placeholder`) | `oklch(70.8% 0 0)`                    | `#767676`   | 4.54:1 on `#fff`                                                  |
| Shared control placeholder, dark (`--text-color-kumo-placeholder`)  | `oklch(55.6% 0 0)`                    | `#808080`   | 4.54:1 on `#171717`                                               |
| Vesper comment, dark                                                | `#8b8b8b94`                           | `#8b8b8bdf` | 4.53:1 on `#101010` in docs; 4.56:1 on `#0f0f0f` in the Code demo |
| Showroom search shortcut, light                                     | Kumo subtle text (`oklch(55.6% 0 0)`) | `#666666`   | 4.56:1 on `#e5e5e5`                                               |

Docs code blocks use the upstream Shiki backgrounds (`#fff` and `#101010`), so
the light syntax colors do not need an override.

## Layout & Rhythm

- Spacing unit: 4px (`0.25rem`) base increment
- Radius: Default `0.3125rem` (`5px`), scaled by `radiusScale`: `xs`/`sm`/`md`/`lg` 1× (every control is 5px), `xl` through `4xl` 1.2× (6px), keeping standard radii inside the 5–6px brand constraint; `rounded-full` unchanged
- Elevation: Multi-layer subtle box shadows (`shadow-sm`, `shadow-md`)

## Layout grid

- Container: `mx-auto max-w-350` (1400px), rendered by `PageContainer` (`@/components/ui/page-container`).
- Page padding: `p-6 md:p-8 lg:px-10` (24px → 32px → 40px horizontal). Only the page container owns it; sections add no horizontal padding.
- Columns: `Grid` presets `2up` / `3up` / `4up` with gap `base`, plus `hero` (`grid-cols-1 lg:grid-cols-[1.1fr_1fr]`) for a lead section. 1 column at 390px, 2 at 768px.
- Vertical rhythm between sections: `gap-4 md:gap-6` (16px → 24px), set on the page container.

## Atmosphere

- `dither-depth` is the brand texture: a fine anchored ordered-dither lattice in the primary ink, with tone/coverage doing the movement rather than the pixel grid. Keep it sparse and micro-scale; it frames elevated product surfaces and does not sit underneath page-level body copy.
- Showroom demo stages use the texture as a thin atmospheric frame around a translucent `bg-card/90` product surface. A faint amount of grain may show through inside the product surface, but it must stay well below text contrast. Keep translucency high enough for readability, and avoid heavy backdrop blur that destroys the crisp grain. The outer treatment stays inside the 5–6px radius system and uses `ring` + shadow depth rather than marketing-page radii.

## Motion & Transitions

- Durations: `fast` 100ms (hover, toggles), `base` 200ms (overlays, indicators), `slow` 400ms (one-off value changes) — utilities `duration-fast|base|slow`
- Easing: `standard` `cubic-bezier(0.2, 0, 0, 1)` by default, `emphasized` `cubic-bezier(0.4, 0, 0.2, 1)` for rest-to-rest movement — utilities `ease-standard|emphasized`
- Bumps (toast, copy) use ease-out-quart `cubic-bezier(0.25, 1, 0.5, 1)`; strict ban on bounce/elastic animations
- Name transitioned properties (no `transition-all`); every transition or animation has a `prefers-reduced-motion` fallback. Inventory and exceptions: `app/content/docs/motion.md`

## Kumo Rules (audit baseline)

Components port Cloudflare Kumo; audits apply the 15 Kumo design rules in
`.claude/skills/kumo-design/SKILL.md` (ids: content-text-size, heading-case,
font-tracking, font-weight, related-text-spacing, text-spacing,
hover-color-transitions, shadow-borders, concentric-border-radius,
icon-alignment, inline-monospace-size, sticky-borders, collapse-content-size,
layer-card-nesting, dialog-rendering). Report findings by rule id.

- Headings no longer use `tracking-tight` (Kumo `font-tracking` wins, 2026-10-20).
- Upstream drift (pin 2.13.0 → latest) is checked via the kumo-design skill.
