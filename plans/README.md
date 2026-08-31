# Animation and responsive-polish plans

These plans were produced by the `improve-animations` audit and have been implemented in dependency order.

| # | Plan | Severity | Status | Dependencies |
| --- | --- | --- | --- | --- |
| 001 | [Make content reveals controlled and blank-safe](001-controlled-content-reveals.md) | HIGH | DONE | None |
| 002 | [Replace the WhatsApp glyph and stabilize the floating control](002-whatsapp-svg-and-stable-control.md) | HIGH | DONE | None |
| 003 | [Stabilize responsive hero and floating-control layout](003-responsive-hero-and-floating-layout.md) | MEDIUM | DONE | 002 |

## Recommended execution order

1. Execute plan 001 first because content visibility and first paint are the highest-risk UX issues.
2. Execute plan 002 next to establish the WhatsApp control's final stable geometry and SVG.
3. Execute plan 003 last; it consolidates the WhatsApp and bookings controls after plan 002 defines the control dimensions.

Run each through `improve-animations execute <plan-path>`. After all three pass their verification sections, run the production build, perform mobile and desktop browser checks, and deploy through the authenticated Vercel plugin.
