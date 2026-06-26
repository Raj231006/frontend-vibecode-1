# Cadence — AI Data Automation Landing Page

Built for the Next-Gen AI Platform Speed Run. React 19 + Vite, zero UI/animation dependencies.

## Stack

- React 19 (function components only, no class components)
- Vite 8 for build/dev
- Plain CSS with custom properties — no Tailwind/Bootstrap, no CSS-in-JS
- **Dependencies: `react`, `react-dom`. That's the whole list.**

## Feature 1 — Matrix-driven pricing + isolated currency switcher

`src/lib/pricingStore.js` defines a multi-dimensional config matrix:

```
PRICING_MATRIX = {
  pulse:   { baseMonthlyUSD, tariff: { USD, EUR, INR }, features: [...] },
  current: { ...same shape... },
  grid:    { ...same shape... },
}
```

`computePrice(tier, currency, cycle)` derives every displayed figure from
`baseMonthlyUSD × tariff[currency] × (cycle === 'annual' ? 12 × 0.8 / 12 : 1)`.
Nothing is a hardcoded price string.

**Render isolation.** Currency and billing cycle live in a tiny vanilla
pub/sub store *outside* React state — not `useState`, not `useContext`.
Toggle buttons call `setCurrency()` / `setCycle()` and then patch their own
active-pill classes directly via `querySelectorAll` in the same event
handler. The `PriceValue` / `SavingsBadge` leaf components subscribe in
`useEffect` and write `el.textContent` imperatively on each store update.

Net effect: React renders the page tree exactly once on mount. Every
subsequent currency/cycle toggle is pure DOM mutation with zero React
reconciliation anywhere. Verified with a `MutationObserver` over
`document.body` during a toggle — the only mutations recorded are the
three `.price-value` text nodes plus the toggle's own `class`/`aria-pressed`
attributes. No `childList` mutation touches anything outside those nodes.

## Feature 2 — Bento-to-Accordion with Context Lock

`src/components/FeatureGrid.jsx` renders both the bento grid and the
accordion list at all times. A CSS media query (`max-width: 768px`)
decides which one is visible — there's no JS-driven conditional mount/
unmount swapping the two trees.

Both views read from one `activeIndex` state value, so there's nothing to
"transfer" in the common case — hovering a bento card and opening an
accordion panel are the same state write. For the literal Context Lock
requirement (an in-flight hover surviving a breakpoint crossing even after
the pointer leaves the element during resize), a `lastActiveRef` retains
the most recent index independent of hover-out, and a
`matchMedia('(max-width: 768px)')` `change` listener forces that index
open the instant the layout crosses into mobile.

All open/close motion is hand-written with the native Web Animations API
(`element.animate(...)`, height 0 → `scrollHeight`) — no Framer Motion, no
Radix, no Headless UI, no GSAP. Hover/press micro-interactions are plain
CSS transitions. The hero's pipeline visualization uses CSS `offset-path`
rather than SMIL (`<animateMotion>`), keeping every motion primitive on the
brief's allowed list (CSS Transitions/Animations or WAAPI).

## Verifying the guardrails yourself

```bash
npm install
npm run build && npm run preview
```

Open DevTools → Performance, record, then toggle the currency pills or
billing switch. You should see no component re-render outside the price
text. Resize the viewport below 768px while hovering a bento card to see
the Context Lock fire.

## Project layout

```
src/
  components/   Header, Hero, FeatureGrid, Pricing, SocialProof, Footer
  lib/          pricingStore.js (vanilla store + matrix), icons.jsx (hand-drawn SVGs)
  styles/       tokens.css (design tokens, reset)
  App.css       component styles
```
