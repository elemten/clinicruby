# 001 — Make content reveals controlled and blank-safe

- **Status**: DONE
- **Commit**: unversioned workspace (no Git repository detected)
- **Severity**: HIGH
- **Category**: Purpose & frequency; accessibility; performance
- **Estimated scope**: 4 files, approximately 80 lines

## Problem

The initial hero media, hero copy, and every shared `Reveal` start at `opacity: 0`. Before the client bundle runs, while the hero image decodes, or when an in-view observer is late on mobile, meaningful content can remain invisible and read as a blank page. The reveal duration is also 600ms with a negative viewport margin, so content does not start until it is already well inside the viewport.

```tsx
// src/components/Hero.tsx:20-27 — current
<motion.img
  src={taliaHeroApproved}
  className="absolute inset-0 h-full w-full object-cover object-[40%_center] md:object-center"
  initial={{ opacity: 0, transform: reduceMotion ? 'none' : 'scale(1.035)' }}
  animate={{ opacity: 1, transform: 'scale(1)' }}
  transition={{ duration: reduceMotion ? 0.2 : 0.9, ease: EASE_OUT }}
/>
```

```tsx
// src/components/Reveal.tsx:24-31 — current
initial={{
  opacity: 0,
  transform: reduceMotion ? 'none' : 'translateY(18px)',
  clipPath: reduceMotion ? 'none' : 'inset(0 0 12% 0)',
}}
whileInView={{ opacity: 1, transform: 'translateY(0)', clipPath: reduceMotion ? 'none' : 'inset(0 0 0 0)' }}
viewport={{ once: true, margin: '-80px' }}
transition={{ duration: reduceMotion ? 0.2 : 0.6, delay: reduceMotion ? 0 : delay, ease: EASE_OUT }}
```

The page is a client-rendered Vite app, so CSS and semantic content must remain visible before motion enhancement becomes active. Motion cannot be the gate that makes content exist.

## Target

- Render all meaningful content visible by default.
- Add a root `data-motion-ready="true"` flag only after React mounts.
- Only opt elements into hidden initial states after that flag exists.
- Never hide the hero image. Keep its warm fallback background visible and animate only `transform` after decode/mount.
- Use `250ms` with `cubic-bezier(0.23, 1, 0.32, 1)` for shared content entrances.
- Use at most `40ms` of decorative stagger and never delay the first visible content.
- Trigger reveals with `viewport={{ once: true, amount: 0.12 }}` instead of a `-80px` margin.
- With reduced motion, keep content visible and retain at most a `200ms` opacity transition; remove translation and clipping.

## Repo conventions to follow

- The existing Motion easing token is `EASE_OUT = [0.23, 1, 0.32, 1]` in `src/lib/motion.ts:3`.
- CSS exposes the matching `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)` in `src/index.css:12`.
- Motion elements use full `transform` strings and `data-motion="transform"`; retain that performance convention.
- `useReducedMotion()` is already used in `Hero.tsx` and `Reveal.tsx`.

## Steps

1. In `src/main.tsx`, after the React root mounts, set `document.documentElement.dataset.motionReady = 'true'` in a mount effect owned by a tiny root wrapper. Do not set it before the first committed render.
2. In `src/index.css`, add a progressive-enhancement rule that guarantees `[data-reveal]` is visible and untransformed by default. Scope hidden preparation to `html[data-motion-ready='true'] [data-reveal][data-reveal-pending='true']` only. Use `opacity` and a full `transform: translateY(12px)`; do not animate layout properties.
3. Refactor `src/components/Reveal.tsx` so its server/pre-JS/default render is visible. Once mounted and motion-ready, allow Motion to begin from `opacity: 0` and `transform: translateY(12px)`, then reach `opacity: 1` and `transform: translateY(0)`. Remove `clipPath`; it adds paint work and is not necessary for these editorial section entrances.
4. Change the shared reveal transition to `{ duration: reduceMotion ? 0.2 : 0.25, delay: reduceMotion ? 0 : Math.min(delay, 0.04), ease: EASE_OUT }` and viewport behavior to `{ once: true, amount: 0.12 }`.
5. In `src/components/Hero.tsx`, keep the image at `opacity: 1` in every state. Use `initial={{ transform: reduceMotion ? 'none' : 'scale(1.02)' }}`, animate to `scale(1)`, and use `duration: 0.5`. Keep the existing `bg-[#8e6f60]` container fallback.
6. In `src/components/Hero.tsx`, make the text visible without waiting on the image. Use no delay for reduced motion and cap the normal delay at `0.08`; use `duration: 0.25` and `translateY(12px)`.
7. In GSAP sections (`src/components/BeautyClinicSection.tsx` and `src/components/DoctorsSection.tsx`), ensure cleanup/re-initialization never leaves targets at reduced opacity. Set final visible values before creating ScrollTriggers, and use `gsap.context`/the existing `useGSAP` cleanup so route or language changes restore visible state.

## Boundaries

- Do NOT add a loader, splash screen, or full-page overlay.
- Do NOT make content visibility depend on image loading or network completion.
- Do NOT alter copy, section order, or data.
- Do NOT add dependencies.
- Do NOT animate width, height, margin, padding, top, or left.
- If the cited structures have drifted, STOP and report instead of improvising.

## Verification

- **Mechanical**: run `npm run lint` and `npm run build`; both must exit 0.
- **Feel check**: throttle to Slow 3G and disable cache. Reload at 390×844 and 1440×900:
  - The first painted frame has the warm hero background and readable hero content; there is never a white blank frame.
  - Scroll quickly from hero through three sections; content is already readable or begins revealing near the viewport edge, never after the user has stopped.
  - In DevTools Animations, set playback to 10%; entrances move only 12px, finish in 250ms, and never overlap in a way that blocks reading.
  - Toggle `prefers-reduced-motion`; position and scale movement disappear while content remains visible.
  - Disable JavaScript and reload; meaningful HTML should not be hidden by stylesheet rules.
- **Done when**: no meaningful element is hidden before motion initialization, the hero never produces a blank first paint, and all reveal motion is short, bounded, and reduced-motion safe.
