# GadgetGo — Design System

## Direction: "Industrial Spec Sheet"

GadgetGo rents tools and professional gear. The interface should feel like a
well-made instrument: precise, legible, quietly confident. Think equipment
catalogue, not SaaS landing page.

The organizing metaphor is the **spec sheet** — the label plate on a machine.
Mono type for data, hairline rules instead of shadows, stamped status badges,
numbered sections.

## 1. Palette

| Token | Hex | Use |
| --- | --- | --- |
| `--ink` | `#0E1116` | Primary text, dark surfaces |
| `--ink-soft` | `#2A3038` | Secondary dark surface |
| `--paper` | `#F6F4EF` | Page background (warm off-white) |
| `--paper-raised` | `#FFFFFF` | Cards on paper |
| `--signal` | `#FF4D1C` | Primary action, active state, price emphasis |
| `--signal-ink` | `#1A0B05` | Text on signal |
| `--steel` | `#8A9199` | Muted text, disabled, hairlines |
| `--steel-line` | `#DFDCD4` | Borders on paper |
| `--moss` | `#2F6B4F` | Success / approved / paid |
| `--amber` | `#B4741A` | Pending |
| `--rust` | `#A32C1E` | Rejected / failed / cancelled |

Contrast: `ink` on `paper` is 16.4:1. `signal-ink` on `signal` is 6.9:1.
Never place `steel` text below 14px.

## 2. Typography

| Role | Family | Treatment |
| --- | --- | --- |
| Display | Bricolage Grotesque | 600/700, tight tracking `-0.02em` |
| Body | Inter | 400/500, `1.65` line-height |
| Data / labels | JetBrains Mono | 500, uppercase, `0.08em` tracking, 11–12px |

Rules:

- Section headings: one style everywhere. `clamp(1.75rem, 3vw, 2.5rem)`, weight 600.
- Overlines are mono uppercase with a leading index: `01 — FEATURED`
- Prices use `font-variant-numeric: tabular-nums`.
- Never use more than three weights on a page.

## 3. Structure & spacing

- Container: `max-w-[1240px]`, gutter `1.25rem` mobile / `2rem` desktop.
- Section rhythm: `py-20` mobile, `py-28` desktop. Consistent, not arbitrary.
- Grid: 12 columns desktop, 6 tablet, 1 mobile.
- Equipment grid: 3 columns desktop, 2 tablet, 1 mobile. Fixed 4:3 image box so
  every card is identical in height.

## 4. Surfaces

- Borders: `1px solid var(--steel-line)`. No drop shadows on cards.
- Radius scale, used consistently: `4px` (inputs, badges), `8px` (cards),
  `0` (section dividers, tables). Never `rounded-3xl`.
- Dark surfaces (hero, footer) use `--ink` with a 3% grain overlay.
- Section dividers are 1px hairlines spanning the container.

## 5. Components

**Equipment card**
```
┌────────────────────────────┐
│  [ 4:3 image ]             │  ← object-cover, fixed box
├────────────────────────────┤
│ PHOTOGRAPHY · DAILY        │  ← mono overline
│ Sony A7 IV Mirrorless      │  ← display, 2-line clamp
│ Dhaka · 2 available        │  ← body, steel
├────────────────────────────┤
│ $ 48 /day         Details →│
└────────────────────────────┘
```

**Status badge** — mono uppercase inside a 1px box, tinted background at 12%
opacity. `PENDING` amber, `APPROVED` moss, `REJECTED` rust, `PAID` moss.

**Buttons**
- Primary: `signal` fill, `signal-ink` text, 4px radius, mono uppercase 12px.
- Secondary: transparent, 1px `ink` border, fills `ink` on hover.
- Ghost: text only, underline on hover.
- One primary button style across the entire site — including dashboards.

**Booking card** — styled as a receipt: dashed rule between line items, total in
tabular figures with a solid top rule.

**Tables** (dashboards) — header row is mono uppercase 11px on `paper`, rows
separated by hairlines, no zebra striping, actions right-aligned as text links.

## 6. Motion

Framer Motion, restrained:

- Banner: heading and image fade + 16px rise, staggered 80ms.
- Featured equipment: cards rise 24px on scroll into view, `once: true`.
- Categories: scale from 0.96, staggered.
- Respect `prefers-reduced-motion` — wrap all variants in a
  `useReducedMotion()` guard.

## 7. Explicitly banned

These are the markers of a generic bootcamp build:

- Purple or blue-violet gradients
- Glassmorphism / backdrop blur cards
- Gradient blobs and floating orbs
- Three different corner radii on one screen
- Emoji used as icons
- Default DaisyUI or shadcn theme colors left untouched
- Centered hero with a single gradient CTA button

## 8. shadcn/ui mapping

Override the CSS variables in `globals.css` rather than restyling each component:

```css
--background: #F6F4EF;   --foreground: #0E1116;
--primary:    #FF4D1C;   --primary-foreground: #1A0B05;
--border:     #DFDCD4;   --radius: 0.5rem;
```

Then only per-component overrides are needed for: button casing, badge styling,
and table density.
