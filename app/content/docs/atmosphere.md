# Atmosphere

Atmosphere is controlled texture in service of product depth. It should frame
the interface, not compete with reading or make enterprise screens feel like a
marketing page.

## Dither depth

`Background` with `variant="dither-depth"` is the brand texture: a fine
ordered-dither lattice in the primary ink. The lattice stays anchored; only
tone and coverage move when animation is enabled.

Use it for:

- Thin frames around elevated product previews or demo surfaces.
- Hero-adjacent product moments, empty states, or contained visual studies.
- Quiet texture that still feels engineered rather than decorative noise.

Avoid it for:

- Page-level body copy, dense data tables, forms, or long reading surfaces.
- Large blocks of high-coverage texture that read as checkerboard.
- Communicating state by texture alone.

The treatment should stay sparse and micro-scale. If the dots become the first
thing the user notices before the product surface, reduce coverage or opacity
rather than making the surface louder.

## Translucent product surfaces

Pair the frame with an elevated, slightly translucent surface:

```tsx
<div className="relative isolate overflow-hidden rounded-xl bg-kumo-canvas p-5">
  <Background
    variant="dither-depth"
    animated={false}
    aria-hidden="true"
    className="absolute inset-0 min-h-0"
  />
  <div className="relative z-10 rounded-lg bg-card/90 p-6 shadow-md ring ring-kumo-line">
    Product content
  </div>
</div>
```

A faint amount of grain may show through inside the product surface. That is
acceptable only while it stays well below text contrast. Use an opaque
`bg-card` surface for dense forms, data-heavy content, or any screen where
readability matters more than atmosphere.

Keep the shape language intact: 5–6px radii, `ring` plus shadow for depth, and
no large marketing-page radii. Avoid heavy backdrop blur; enough blur to hide
the grain also removes the point of the texture.

## Motion and accessibility

Pass `animated={false}` for quiet frames. When animation is enabled, the
component pauses offscreen, in hidden tabs, and under reduced motion. Movement
should stay subtle: the pixels do not drift, only the underlying tone and
coverage change.

The canvas is decorative and already hidden from assistive technology. If the
`Background` is used as a sibling layer as in the example, keep `aria-hidden`
on the decorative layer; if meaningful children are rendered inside
`Background`, do not hide the whole subtree. Foreground content must carry the
meaning, state, and accessible names.
