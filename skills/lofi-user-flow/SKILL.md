---
name: lofi-user-flow
description: Build clickable, annotated lo-fi user flow prototypes (web and mobile) from any product idea, PRD, or feature spec to map end-to-end journeys, expose anatomy, and surface UX friction early. Use when asked to wireframe a user flow, prototype a product idea, map screens before coding, or turn a spec into an interactive lo-fi mockup.
license: MIT
metadata:
  author: thisuxhq
  version: "1.0.0"
---

# Lo-Fi User Flow

Turn any product idea, PRD, or feature spec into a clickable, annotated lo-fi user flow prototype. The goal is not visual polish — it is exposing the full journey, pinning every screen's anatomy, and surfacing missing states and UX friction before anyone writes production UI.

## Workflow

### 1. Scope the idea and pick frames

Extract five facts from the user's idea or spec before sketching a single screen:

- **Primary actor & job**: Who is using this, and what concrete outcome counts as success?
- **Entry point**: Where does the journey start (marketing page, deep link, invite email, existing app screen)?
- **Return habit**: Where does the loop close (daily dashboard, alerts, billing, status tracker)?
- **Viewport frame**: Choose `web`, `mobile`, or mixed (set `FLOW_META.defaultFrame`, override individual screens with `frame: 'web' | 'mobile'`).
- **Right-sized scope**: Aim for **3–6 screens** for a focused feature, **8–12 screens** for an MVP core flow, or **12–20 screens** for a full end-to-end product lifecycle.

### 2. Map lifecycle phases and uncover hidden states

Organize screens into **4–7 ordered groups** that read like a story (for example: `Public` → `Onboarding` → `Setup` → `Core Work` → `Review` → `Operate`).

Do not stop at the happy path. Explicitly check whether the idea needs these commonly skipped screens:

- **First-visit empty state** — what a brand-new user sees before any data exists.
- **Partial / invalid input** — how bulk uploads, forms, or imports recover row-by-row instead of failing globally.
- **Low-confidence / inferred state** — where AI drafts, OCR extractions, or inferred events are visually distinguished from verified facts.
- **Explicit approval gate** — a dedicated confirmation step before irreversible external actions (sending emails, charging money, deleting records).
- **Stale / error / offline state** — what happens when upstream data stops updating or a mobile action fails.
- **Trust & habit loop** — alerts, audit logs, or itemized billing that bring the user back and justify trust.

Read [references/flow-patterns.md](references/flow-patterns.md) for concrete blueprints across B2B SaaS, consumer mobile, marketplaces, AI human-in-the-loop flows, and ops tools. Read [references/example-flow.md](references/example-flow.md) for a full 17-screen annotated case study.

### 3. Scaffold the prototype workspace

Use the bundled zero-dependency Node.js CLI (Node 18+, no `npm install`). Resolve `SKILL_DIR` to this skill's installed directory and scaffold into a dedicated project folder:

```sh
node "$SKILL_DIR/scripts/lofi-flow.mjs" init ./my-flow \
  --title "Product Name" \
  --subtitle "lo-fi user flow" \
  --frame web
```

This copies `index.html`, `style.css`, `app.js`, and a starter `screens.js`. Never rewrite the viewer shell per flow — keep all product content, copy, and wiring inside `screens.js`.

### 4. Author `screens.js`

Read [references/screen-schema.md](references/screen-schema.md) for the exact `FLOW_META`, `SCREENS[]`, and helper signatures. Follow four craft rules on every screen:

1. **One job per screen (`why`)**: Write one plain sentence explaining why the screen exists. If it needs three sentences, split the screen.
2. **Selective fidelity**: Use **real, honest domain copy** for headlines, primary CTAs, form labels, status chips, warning/error messages, and decision numbers. Use `bars()` for secondary prose and `ph()` for imagery. Avoid decorative color inside wireframes — reserve semantic chips (`ok`, `warn`, `bad`, `inf`) for genuine state meaning.
3. **Clickable wiring (`data-go` + `go`)**: Wire interactive buttons, table rows, steps, nav items, and links with `data-go="<screen-id>"` and list the screen's primary onward destinations in `go: ['...']`. Keep persistent navigation (`app()` or `mobileApp()`) consistent across in-app screens.
4. **Anatomy pins (`P(n)` ↔ `notes`) and falsifiable review questions (`ask`)**:
   - Place **3–6 numbered pins** (`P(1)`..`P(k)`) inside `.pr` (or positioned primitive) containers in visual scan order.
   - Match `P(1)..P(k)` strictly 1-to-1 with `notes: [[title, detail], ...]`. Explain **product intent, boundary, or tradeoff** — never repeat the visible label.
   - Write **1–2 pointed `ask` questions** that a founder, PM, or user can answer concretely (e.g., *"Would you trust extracted numbers without checking them?"* rather than *"Does this look good?"*).

Available helpers in `screens.js`: `P(n)`, `bars(n, w)`, `btn(t, go, c)`, `fld(l, v, c)`, `chip(t, k)`, `ph(h, t)`, `head(t, right)`, `pubnav(brand, links, ctaHtml)`, `app(brand, navItems, active, body)`, `mobileApp(title, body, tabs, active, right)`, `modal(title, body, backdropHtml)`, `sheet(title, body, backdropHtml)`, `toast(text)`, `note(text)`, `cb(checked, label)`, `tgl(on, label)`.

### 5. Validate structure and graph integrity

Run the validator after authoring or editing `screens.js`:

```sh
node "$SKILL_DIR/scripts/lofi-flow.mjs" validate ./my-flow --strict
```

Fix every error before delivery: duplicate or missing screen IDs, invalid `frame` values, broken `go` or `data-go` targets, pin mismatches (`P(1)..P(k)` must match `notes.length` with zero gaps or duplicates), unreachable screens, or empty `ask` arrays.

### 6. Preview, bundle, and hand off

Start a local preview server or emit a single self-contained HTML file for async sharing:

```sh
# Local live review (127.0.0.1)
node "$SKILL_DIR/scripts/lofi-flow.mjs" serve ./my-flow --port 4173

# Single-file shareable bundle (inlines CSS + JS)
node "$SKILL_DIR/scripts/lofi-flow.mjs" bundle ./my-flow --out ./my-flow/flow.bundle.html
```

Deliver the output path (and local URL if serving) along with a concise flow summary:
- Lifecycle groups and total screen count (noting `web` / `mobile` frames).
- Hidden states or friction gates explicitly surfaced by the flow.
- Top 3–5 open product questions (`ask`) that need stakeholder decisions before engineering starts.

## CLI Reference

| Command | Purpose |
| --- | --- |
| `lofi-flow.mjs init <dir> [--title "..."] [--subtitle "..."] [--frame web\|mobile] [--force]` | Scaffold viewer files and starter `screens.js` |
| `lofi-flow.mjs validate <dir> [--strict]` | Verify schema, `data-go` links, `P(n)` ↔ `notes` parity, reachability |
| `lofi-flow.mjs bundle <dir> [--out <file.html>]` | Build a single self-contained HTML artifact |
| `lofi-flow.mjs serve <dir> [--port 4173]` | Serve locally on `127.0.0.1` with clean MIME types |

## Optional Companion Skills

This skill works standalone, and pairs cleanly with two focused companions in the `lofi` suite:

- **`lofi-wireframe-kit`**: Load when composing complex screens and you want exact CSS primitives, web/mobile layout blueprints, or selective-fidelity rules.
- **`lofi-flow-critique`**: Load when auditing an existing flow (or a PRD before prototyping) with the 7-lens friction rubric, pin-writing craft guide, and falsifiable review question patterns.
