# FE-05: Accessible Component Fundamentals - Comparison Notes

## Overview
This document compares our custom hand-written React + TypeScript components against production-ready `shadcn/ui` primitives (powered by Radix UI).

---

## Concrete Gaps Identified

### Gap 1: React Portals & Stacking Context Isolation (Modal)
* **Custom Version:** Renders inside the current DOM hierarchy. If a parent container applies CSS `overflow: hidden`, `z-index`, or `transform`, the modal can become clipped or improperly stacked.
* **shadcn/ui (Radix Dialog):** Uses Radix Portals (`@radix-ui/react-portal`) to render dialog overlays directly into `document.body`. This guarantees the dialog always stays on top regardless of parent CSS context.

### Gap 2: Body Scroll Lock & Layout Shift Compensation (Modal)
* **Custom Version:** The background document body remains scrollable unless scroll events are globally prevented. Manually locking body scroll often causes layout shift when scrollbars disappear.
* **shadcn/ui (Radix Dialog):** Automatically locks background scrolling when mounted and calculates scrollbar width to prevent horizontal layout jumps.

### Gap 3: Outer DOM Inertness (Focus Scope & Pointer Sweeps)
* **Custom Version:** Traps keyboard `Tab` cycles, but touch screen users or screen readers using virtual cursors can still interact with background content.
* **shadcn/ui (Radix Dialog):** Applies `aria-hidden="true"` and `pointer-events: none` across outer elements, making background content completely inert.