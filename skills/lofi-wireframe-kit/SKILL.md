---
name: lofi-wireframe-kit
description: Design low-fidelity paper-and-ink wireframes for web and mobile using a disciplined sketch aesthetic, reusable HTML/CSS primitives, and layout blueprints. Use when composing lo-fi screen mockups, choosing wireframe components, enforcing lo-fi visual restraint, or designing desktop and mobile screen layouts before hi-fi styling.
license: MIT
metadata:
  author: thisuxhq
  version: "1.0.0"
---

# Lo-Fi Wireframe Kit

Compose web and mobile wireframes in a disciplined paper-and-ink sketch language so stakeholders critique structure, copy, and user friction instead of colors, fonts, or spacing polish.

Use this kit standalone for HTML/CSS wireframes, or alongside `lofi-user-flow` (clickable viewer + CLI) and `lofi-flow-critique` (anatomy pinning + friction audits).

## Why Lo-Fi Works

- **Protects the right conversation.** Hand-drawn ink lines and dot-grid paper visibly signal "work in progress — challenge the flow, not the pixels."
- **Exposes copy and logic gaps early.** Stripping visual polish forces every headline, button label, status chip, and warning to carry its own weight.
- **Makes uncertainty visible.** Dedicated hatched styles (`.inf`) separate verified facts from inferred or AI-generated content before engineering bakes assumptions into the UI.

## Visual Language & Restraint

Stick strictly to the kit's design tokens. Do not invent brand palettes, gradients, blur effects, or custom shadows inside wireframes.

| Token | Value | Strict Role |
|---|---|---|
| `--paper` | `#f3f0e8` | Outer canvas with 18px `#d9d4c6` 1px radial dot grid |
| `--ink` / `--line` | `#26241f` | Primary text, 2px solid borders, hard shadows, `.btn.pri` fill |
| `--ink2` | `#6b675d` | Secondary/muted text, labels, table headers, timestamps |
| `--soft` / `--soft2` | `#e4e0d4` / `#ece9df` | Skeleton `bars()`, subtle row rules, sidebar/chrome/dropzone/empty fills |
| `--hi` / `--hi-bg` | `#e8590c` / `#fff0e6` | **Meta layer only:** annotation pins, clickable hotspots (`body.hot`), active viewer controls. **Never** use as a decorative brand accent inside screens. |
| `--ok` / `--warn` / `--bad` | `#2f7d4f` / `#a86a00` / `#b3261e` | Semantic status only: `.chip`, `.banner`, and flagged table rows (`tr.flag`) |
| `.inf` (hatched) | 45deg `#fff` / `--soft` stripes | Inferred, estimated, or AI-drafted content that requires human verification |

**Typography & geometry:**
- **Body & headings:** `Patrick Hand` (`--f`) — informal sketch voice that discourages pixel bikeshedding.
- **Metadata & system strings:** `JetBrains Mono` (`--m`) — URLs, chips, IDs, table headers, step/pin numbers.
- **Borders & depth:** `2px solid var(--line)`, hard offset shadows (`2px 2px 0` on controls, `4px 4px 0` on panels, `6px 6px 0` on frames/modals), and tactile active press (`translate(2px, 2px)` with `box-shadow: none`).

## Selective Fidelity (Real vs. Sketchy)

Lo-fi does **not** mean placeholder gibberish. Keep fidelity high where users make decisions and low where content is decorative.

| Keep Real (Domain Copy) | Keep Sketchy (Abstracted) |
|---|---|
| Headlines & value promises | Multi-sentence marketing copy → `bars()` |
| Primary & secondary CTA labels | Photos, avatars, maps, illustrations → `ph(h, 'label')` |
| Form field labels & realistic defaults | Brand colors, custom SVG icons, gradients |
| Status chips, error messages & caveats | Background screens behind modals/sheets (`bars()`) |
| Decision-driving numbers, dates, prices | Pixel-perfected spacing or decorative animations |
| Consent lines & approval checklists | Placeholder Lorem Ipsum (never use it) |

Read [references/fidelity-rules.md](references/fidelity-rules.md) for concrete good-vs-bad examples, AI/inferred provenance rules, and hi-fi creep anti-patterns.

## Desktop vs. Mobile Frame Rules

Match the layout grammar to each screen's `frame` (`'web'` or `'mobile'`). Never shrink a desktop table or sidebar into a phone frame.

| Dimension | Web (`frame: 'web'`) | Mobile (`frame: 'mobile'`) |
|---|---|---|
| **Shell** | `pubnav()` for public pages; `app(brand, navItems, active, body)` for signed-in workspaces | `mobileApp(title, body, tabs, active, right)` inside the 390px phone bezel |
| **Grids** | `.grid2`, `.grid3`, `.grid4`, `.split` (1.6fr / 1fr) | Single-column stacks (`.grid3`/`.grid4`/`.split`/`.kan` collapse to 1fr); `.grid2` stays 2-up for compact stats |
| **Data lists** | `.tblwrap` + `.tbl` with `tr[data-go]` and `tr.flag` | Stacked clickable `.card` rows with `data-go` and inline `.chip` badges |
| **Primary CTA** | Inline `.btn.pri` in `.pagehead` or `.flex` footer | Full-width `.btn.pri.full` placed in the lower thumb zone |
| **Overlays** | `modal(title, body, backdropHtml)` | `sheet(title, body, backdropHtml)` bottom sheet (avoid wide modals on phone) |

## Quick Helper Cheat Sheet

All 16 JS helpers shared with `lofi-user-flow` (`screens.starter.js`):

- **Shells:** `pubnav(brand, links=[], ctaHtml='')`, `app(brand, navItems, active, body)`, `head(t, right='')`, `mobileApp(title, body, tabs=[], active='', right='')`
- **Controls:** `btn(t, go='', c='')` (`pri`, `ghost`, `sm`, `full`), `fld(l, v='', c='')` (`sel`, `ta`), `chip(t, k='')` (`ok`, `warn`, `bad`, `inf`), `cb(checked=false, label='')`, `tgl(on=false, label='')`
- **Placeholders & Callouts:** `bars(n=3, w=[100,88,64])`, `ph(h, t='image')`, `note(text)`, `toast(text)`
- **Overlays & Pins:** `modal(title, body, backdropHtml='')`, `sheet(title, body, backdropHtml='')`, `P(n)`

## Screen Composition Workflow

1. **Pick the frame and shell** (`pubnav`, `app`, `mobileApp`, `modal`, or `sheet`).
2. **Place real decision copy first** — page title, primary CTA, key numbers, warnings, and consent lines.
3. **Fill structure with kit primitives** (`.split`, `.box`, `.card`, `.tblwrap`, `.tl`, `.stepper`, `.kan`, `.banner`, `.empty`) and abstract filler with `bars()` and `ph()`.
4. **Wire every clickable path** via `btn(..., targetId, ...)` or `data-go="targetId"`.
5. **Attach 3–6 numbered pins** (`P(1)..P(k)`) in visual scan order matching `notes` 1-to-1.

## Pin Placement Rules

`P(n)` renders `<i class="pin" data-pin="n">n</i>` at `top: -10px; left: -10px` (`pointer-events: none`, pulsing when its anatomy note is clicked in the right panel).

1. **Always anchor to a positioned parent.** `.box`, `.card`, `.btn`, `.input`, `.drop`, `.nav`, `.hdr`, `.stat`, `.chip`, `.tbl`, `.sec`, `.row`, `.tl`, `.ev`, `.modal`, `.sheet`, `.note`, `.kan`, `.toast`, `.ph`, `.side a`, `.step`, `.tabs`, `.empty`, `.banner`, `.m-bar`, `.m-tabs`, `.m-tabs a` already set `position: relative`. For plain `<div>`, `<p>`, `<span>`, `.grid*`, `.split`, `.flex`, `.tblwrap`, `.stepper`, or `.letter` containers, add class `.pr`.
2. **Never collide two pins on one corner.** If a section and its first child both need pins, place the child pin on a specific inner `<span class="pr">${P(2)}...</span>`.
3. **Inside timelines (`.tl .ev`),** put `P(n)` directly inside `.ev` — `.tl .ev .pin` offsets automatically to the left of the timeline dot.
4. **Keep strict 1-to-1 parity.** Rendered pins on each screen must form the exact set `1..notes.length` with no gaps or duplicates.

## Reference Map

| Need | Read |
|---|---|
| Every JS helper signature, CSS class, variant, and pin tip | [references/primitives.md](references/primitives.md) |
| Copy-paste screen recipes (12 web + 6 mobile blueprints) & adaptation matrix | [references/layouts-web-mobile.md](references/layouts-web-mobile.md) |
| Selective fidelity craft guide, `.inf` provenance rules, and hi-fi anti-patterns | [references/fidelity-rules.md](references/fidelity-rules.md) |
