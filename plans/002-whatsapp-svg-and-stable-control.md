# 002 — Replace the WhatsApp glyph and stabilize the floating control

- **Status**: DONE
- **Commit**: unversioned workspace (no Git repository detected)
- **Severity**: HIGH
- **Category**: Performance; physicality & origin
- **Estimated scope**: 2 files, approximately 70 lines

## Problem

The floating action uses Lucide's generic `MessageCircle`, so it does not read as WhatsApp. Its desktop label animates `max-width` through `transition-all`, which forces layout work and causes the fixed button to change width under the pointer. Its physical offsets also ignore safe-area insets.

```tsx
// src/components/WhatsAppButton.tsx:1-3,23-27 — current
import { MessageCircle } from 'lucide-react';

className="group pressable fixed bottom-20 right-4 z-40 flex items-center gap-2 rounded-full bg-[#292724] p-4 text-[#f2d6c6] shadow-2xl transition-colors hover:bg-[#3a322e] sm:bottom-24 sm:right-6 sm:p-5"
...
<MessageCircle className="h-6 w-6" />
<span className="hidden max-w-0 overflow-hidden whitespace-nowrap text-xs font-bold text-white transition-all duration-300 group-hover:max-w-[10rem] group-hover:pe-1 lg:inline-block">
```

`transition-all` is explicitly disallowed because it animates unintended and layout-triggering properties. A branded communication action also needs a recognizably correct vector mark.

## Target

- Use a local, inline React SVG component for the official WhatsApp-style speech bubble/phone silhouette; do not use a font icon, PNG, external CDN, or Lucide approximation.
- Give the SVG `viewBox="0 0 32 32"`, `aria-hidden="true"`, `focusable="false"`, `fill="currentColor"`, and `className="h-6 w-6"`.
- Keep the tappable control a stable `3.5rem × 3.5rem` circle on mobile and `3.75rem × 3.75rem` on desktop.
- Keep the button background `#25D366`, icon white, and hover background `#1fb858`.
- Do not animate the button width. Render the desktop text as an absolutely positioned tooltip/pill outside the circle and reveal it with only `opacity` and `transform`.
- Tooltip transition: `opacity 180ms cubic-bezier(0.23, 1, 0.32, 1), transform 180ms cubic-bezier(0.23, 1, 0.32, 1)`.
- Tooltip hidden transform: `translateX(6px)` in RTL and `translateX(-6px)` in LTR; visible transform: `translateX(0)`.
- Button press feedback remains `scale(0.97)` for `140ms` using the existing `.pressable` convention.

## Repo conventions to follow

- `.pressable` in `src/index.css:153-159` already supplies `transform 140ms var(--ease-out)` and `scale(0.97)` press feedback.
- Hover-only effects are gated by `@media (hover: hover) and (pointer: fine)` in `src/index.css:279`.
- The app uses logical properties and `dir` for RTL/LTR; position the tooltip with `inset-inline-end`/`margin-inline-end`, not duplicated left/right classes.

## Steps

1. Add `src/components/icons/WhatsAppIcon.tsx` exporting a small typed React SVG component. Use a single recognizable WhatsApp bubble-and-handset path, current color, the accessibility attributes above, and no runtime dependency.
2. Replace the `MessageCircle` import and element in `src/components/WhatsAppButton.tsx` with `WhatsAppIcon`.
3. Refactor the anchor to a stable circular box: `h-14 w-14 sm:h-15 sm:w-15`, `items-center justify-center`, `rounded-full`, `bg-[#25D366]`, `text-white`. Preserve `aria-label`, `title`, target, and `rel`.
4. Use logical safe-area offsets: bottom must be `max(1rem, env(safe-area-inset-bottom))` plus enough clearance when the bookings control exists. Add an optional `raised?: boolean` prop or a CSS custom property owned by `App.tsx`; do not infer layout by querying the DOM.
5. Move the visible desktop label into an absolutely positioned, pointer-events-none sibling inside the anchor. Keep it `hidden lg:block`, opaque only on group hover/focus-visible, and animate only opacity and transform for 180ms with `EASE_OUT`/`--ease-out`.
6. Add explicit `focus-visible` behavior equal to hover. Touch devices must never retain an expanded label after tapping.
7. In the reduced-motion media query, keep the label opacity feedback but set its transform to none.

## Boundaries

- Do NOT use an external logo URL, base64 image, icon font, or PNG.
- Do NOT copy a third-party React icon package into dependencies.
- Do NOT animate `width`, `max-width`, padding, or gap.
- Do NOT change the WhatsApp number or prefilled messages.
- Do NOT cover booking controls, bottom navigation, or safe-area regions.
- If the cited structures have drifted, STOP and report instead of improvising.

## Verification

- **Mechanical**: run `npm run lint` and `npm run build`; both must exit 0. Run `rg -n "transition-all|MessageCircle" src/components/WhatsAppButton.tsx` and expect no matches.
- **Feel check**: inspect at 320×568, 390×844, 768×1024, and 1440×900:
  - The mark is immediately recognizable as WhatsApp and stays crisp at 100%, 125%, and 200% zoom.
  - The circle never changes width or shifts when hovered, focused, pressed, or when language direction changes.
  - Desktop tooltip appears beside the circle in 180ms and does not move surrounding/fixed controls.
  - Touch emulation shows no sticky hover label.
  - With a saved appointment, the WhatsApp and bookings controls have at least 12px visual separation.
  - With reduced motion, the label fades without translation.
- **Done when**: the correct SVG mark is used, the floating control has stable geometry at all breakpoints, and no layout property participates in its animation.
