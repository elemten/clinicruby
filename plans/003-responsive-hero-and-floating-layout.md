# 003 — Stabilize responsive hero and floating-control layout

- **Status**: DONE
- **Commit**: unversioned workspace (no Git repository detected)
- **Severity**: MEDIUM
- **Category**: Cohesion & tokens; performance
- **Estimated scope**: 4 files, approximately 90 lines

## Problem

The hero uses fixed 46–47rem minimum heights across device classes, while the header and floating controls use independent absolute/fixed offsets. On short phones, landscape devices, tablet widths, browser chrome changes, and when saved bookings appear, this produces wasted space or collisions rather than a layout controlled by available viewport space.

```tsx
// src/components/Hero.tsx:18-19,34-35 — current
<section id="hero" className="relative bg-[#F8F4EF] md:px-5 md:pt-5">
  <div className="relative mx-auto min-h-[46rem] max-w-[92rem] overflow-hidden bg-[#8e6f60] md:min-h-[47rem] md:rounded-t-[2.25rem]">
...
<div className="editorial-shell relative z-10 grid min-h-[46rem] md:min-h-[47rem] md:grid-cols-2">
  <div className="flex items-end pb-20 pt-40 md:items-center md:pb-10 md:pt-28 lg:ps-16">
```

```tsx
// src/App.tsx:185-196 — current
<div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-30 max-w-[calc(100vw-2rem)] safe-bottom">
  <button className="editorial-button editorial-button-dark pressable max-w-full shadow-xl">
```

```tsx
// src/components/WhatsAppButton.tsx:23 — current
className="... fixed bottom-20 right-4 ... sm:bottom-24 sm:right-6 ..."
```

## Target

- Use small/dynamic viewport units so mobile browser chrome does not create jumps: hero minimum block size `max(40rem, 100svh)` with a `100dvh` enhancement where supported.
- On desktop (`min-width: 768px`), cap the visual hero height with `min-height: min(52rem, calc(100dvh - 2.5rem))` while retaining enough space for copy.
- On short landscape screens (`max-height: 600px` and pointer fine), remove oversized vertical padding and use a minimum of `32rem`; never crop the CTA out of the viewport.
- Centralize fixed action positioning in one `FloatingActions` container owned by `App.tsx`, using logical `inset-inline-end` and a single flex column with `gap: 0.75rem`.
- Container bottom: `max(1rem, env(safe-area-inset-bottom))` on mobile and `max(1.5rem, env(safe-area-inset-bottom))` from `640px` upward.
- Place bookings and WhatsApp controls in the same stack so their geometry cannot collide.
- Keep the stack width intrinsic, but cap text-bearing controls to `calc(100vw - 2rem)`.

## Repo conventions to follow

- `App.tsx:101-104` already uses `min-h-[100dvh]`, `max-w-full`, and `overflow-x-hidden` for the application shell.
- `.editorial-shell` in `src/index.css:101-104` provides consistent responsive inline gutters.
- `.safe-bottom` in `src/index.css:238-240` already references `env(safe-area-inset-bottom)`; consolidate rather than introducing a second unrelated helper.
- Use logical properties to support the root `dir` switch in `App.tsx:105`.

## Steps

1. Add a `.hero-viewport` component class in `src/index.css` with the mobile, desktop, and short-landscape minimum-block-size rules specified above. Use `min-block-size`, not `height`, so content can grow.
2. Apply `.hero-viewport` to both the hero visual wrapper and its inner grid in `src/components/Hero.tsx`; remove duplicated `min-h-[46rem]` and `md:min-h-[47rem]` utilities.
3. Replace the hero copy wrapper's fixed mobile `pt-40 pb-20` with `padding-block-start: clamp(7rem, 18svh, 10rem)` and `padding-block-end: clamp(3rem, 8svh, 5rem)`. Retain desktop alignment, but add the short-landscape override so the CTA remains visible.
4. Create `src/components/FloatingActions.tsx` or an equivalent local component that receives the WhatsApp action and optional bookings action as children and renders one fixed, logical-positioned flex column.
5. In `src/App.tsx`, move both the WhatsApp button and the conditional saved-bookings trigger into that shared container. Keep z-index ordering explicit: container `z-40`; modal/drawer overlays remain `z-[70]`.
6. Remove `fixed`, bottom, right, and safe-bottom positioning from `WhatsAppButton.tsx` and the bookings wrapper. Each child owns only its own size; the parent owns placement and gap.
7. Ensure the shared stack uses `pointer-events-none` at the container and `pointer-events-auto` on interactive children so its empty box never blocks page interaction.
8. Test both `dir="rtl"` and `dir="ltr"`; the stack should remain at the intended logical end without duplicated directional classes.

## Boundaries

- Do NOT redesign page sections, alter copy, or change section ordering.
- Do NOT use JavaScript resize listeners for responsive layout.
- Do NOT use hardcoded user-agent detection.
- Do NOT set a fixed hero `height`; content must be allowed to grow.
- Do NOT change modal/drawer z-index or accessibility behavior.
- If the cited structures have drifted, STOP and report instead of improvising.

## Verification

- **Mechanical**: run `npm run lint` and `npm run build`; both must exit 0. Search `src/components/Hero.tsx`, `src/components/WhatsAppButton.tsx`, and the bookings wrapper for the removed fixed-height/fixed-offset utilities.
- **Feel check**: test 320×568, 568×320 landscape, 390×844, 768×1024, 1024×768, and 1440×900 in both language directions:
  - Header, hero copy, CTA, and subject framing remain legible without horizontal overflow.
  - Mobile browser chrome expansion/collapse does not create a visible blank strip or large jump.
  - WhatsApp and bookings controls form one stable stack and never overlap each other or the viewport edge.
  - Opening menus, drawers, and modals places overlays above the floating stack.
  - At 200% browser zoom, controls remain reachable and text-bearing actions stay within the viewport.
- **Done when**: the hero adapts to available viewport height without fixed-height dead space, and all bottom floating actions share one collision-free responsive layout.
