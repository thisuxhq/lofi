# lofi

Turn any product idea, PRD, or feature spec into a **clickable, annotated lo-fi user flow prototype** — complete with numbered screen anatomy, web & mobile device frames, interactive hotspots, and falsifiable stakeholder review questions.

Built as a modular **3-skill suite** for [`skills.sh`](https://skills.sh) and coding agents, backed by a zero-dependency Node.js viewer & CLI.

## Why Lo-Fi Anatomy Mocks?

High-fidelity mockups and premature frontend code make teams debate button colors while missing broken journeys. Lo-fi paper-and-ink prototypes force attention onto what actually makes or breaks a product:

- **Discover hidden flows early** — first-visit empty states, partial/invalid CSV imports, stale data warnings, AI confidence flags, explicit approval gates, and transparent billing.
- **Pin the anatomy, not just the layout** — numbered orange pins (`1..N`) link every critical UI zone to *why it exists* and *what breaks without it*.
- **Ask falsifiable review questions** — every screen ends with pointed prompts (*"Is 'optional upload' a mistake if audits cannot start without it?"*) so founders, PMs, and engineers resolve real tradeoffs before writing production UI.
- **Keep selective fidelity** — real headlines, CTAs, status labels, error messages, and decision numbers; sketchy skeleton bars for everything else.

---

## Install (`skills.sh`)

Install the full 3-skill suite:

```sh
npx skills add thisuxhq/lofi
```

Or install an individual skill:

```sh
npx skills add thisuxhq/lofi --skill lofi-user-flow
npx skills add thisuxhq/lofi --skill lofi-wireframe-kit
npx skills add thisuxhq/lofi --skill lofi-flow-critique
```

---

## The Three Skills

Each skill works standalone and composes cleanly with the others:

| Skill | What It Does | Best Used When |
| --- | --- | --- |
| **[`lofi-user-flow`](skills/lofi-user-flow/SKILL.md)** | End-to-end clickable lo-fi prototype builder + zero-dep viewer templates & Node.js CLI (`init`, `validate`, `bundle`, `serve`). Supports `web`, `mobile`, and mixed flows. | Turning an idea, PRD, or spec into a navigable, shareable lo-fi prototype. |
| **[`lofi-wireframe-kit`](skills/lofi-wireframe-kit/SKILL.md)** | The paper-and-ink sketch design system, selective-fidelity guardrails, exact HTML/CSS wireframe primitives, and web + mobile screen recipes. | Composing clean lo-fi screens without drifting into hi-fi polish. |
| **[`lofi-flow-critique`](skills/lofi-flow-critique/SKILL.md)** | Screen anatomy pinning guide, 7-lens flow discovery & friction rubric, and falsifiable stakeholder review question craft (works on `screens.js` or standalone on any PRD/app). | Auditing a flow for dead ends, onboarding traps, missing edge states, and trust gaps. |

```text
  Idea / PRD / Spec
         │
         ▼
  ┌─────────────────────┐      ┌──────────────────────────┐
  │   lofi-user-flow    │◄────►│    lofi-wireframe-kit    │
  │  Map → Scaffold →   │      │  Primitives, web+mobile  │
  │  Author → Validate  │      │  layouts, fidelity rules │
  └──────────┬──────────┘      └──────────────────────────┘
             │
             ▼
  ┌─────────────────────┐
  │  lofi-flow-critique │  Anatomy pins, 7-lens friction audit,
  │  Stress-test & Ship │  and falsifiable review questions
  └─────────────────────┘
```

---

## What You Get in Every Prototype

- **3-column review workspace**: grouped flow rail on the left, interactive stage frame in the center, and a live critique panel (`why`, numbered `Anatomy`, `Check while reviewing`, and `Leads to`) on the right.
- **Web & Mobile device frames**: switch seamlessly between desktop browser frames (`web`) and 390px phone bezels (`mobile`) — per screen in a mixed journey or on the fly with the top-bar **Web / Mobile** toggle.
- **Interactive hotspots & toggles**: click any `[data-go]` button, row, tab, or link to walk the flow; toggle **Annotations** (`P(1)..P(k)` pins) and **Show clickable areas** (dashed orange hotspot outlines) from the top bar.
- **Pin-to-panel highlighting**: click an anatomy item in the right panel to highlight its matching pin on the wireframe.
- **Deep-linking & keyboard navigation**: share direct links to any screen (`#screen-id`) and step through with `ArrowLeft` / `ArrowRight`.
- **Single-file HTML export**: bundle `index.html`, `style.css`, `app.js`, and `screens.js` into one self-contained `flow.bundle.html` for async stakeholder review.

---

## Zero-Dependency CLI Quickstart

Requires **Node.js 18+** (no `npm install`, no build step, zero third-party packages).

```sh
# 1. Scaffold a new lo-fi flow workspace (web or mobile default frame)
node skills/lofi-user-flow/scripts/lofi-flow.mjs init ./my-flow \
  --title "My Product" \
  --subtitle "lo-fi user flow" \
  --frame web

# 2. Edit ./my-flow/screens.js (define FLOW_META and SCREENS[])

# 3. Validate schema, data-go targets, P(n) <-> notes parity, and reachability
node skills/lofi-user-flow/scripts/lofi-flow.mjs validate ./my-flow --strict

# 4. Preview locally at http://127.0.0.1:4173
node skills/lofi-user-flow/scripts/lofi-flow.mjs serve ./my-flow --port 4173

# 5. Bundle into a single shareable HTML file
node skills/lofi-user-flow/scripts/lofi-flow.mjs bundle ./my-flow --out ./my-flow/flow.bundle.html
```

---

## Example Prompts

Once installed in your agent:

- *"Use `lofi-user-flow` to turn this PRD into a clickable 12-screen lo-fi prototype for web, including empty states and approval gates."*
- *"Build a mobile-first lo-fi user flow for a neighborhood tool-lending app, with a web ops screen for dispute resolution."*
- *"Use `lofi-flow-critique` to audit our signup-to-first-invoice flow and list the hidden screens and friction traps we missed."*

---

## Repository Structure

```text
lofi/
├── README.md
├── LICENSE
└── skills/
    ├── lofi-user-flow/
    │   ├── SKILL.md
    │   ├── scripts/
    │   │   └── lofi-flow.mjs
    │   ├── templates/
    │   │   ├── index.html
    │   │   ├── style.css
    │   │   ├── app.js
    │   │   └── screens.starter.js
    │   └── references/
    │       ├── screen-schema.md
    │       ├── flow-patterns.md
    │       └── example-flow.md
    ├── lofi-wireframe-kit/
    │   ├── SKILL.md
    │   └── references/
    │       ├── primitives.md
    │       ├── layouts-web-mobile.md
    │       └── fidelity-rules.md
    └── lofi-flow-critique/
        ├── SKILL.md
        └── references/
            ├── anatomy-pinning.md
            ├── friction-rubric.md
            └── review-questions.md
```

## License

[MIT](LICENSE)
