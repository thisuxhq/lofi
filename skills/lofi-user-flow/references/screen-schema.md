# Screen Schema & Viewer Contract

This document defines the exact data contract for `screens.js`, the built-in rendering helpers, viewer behaviors, and validation rules enforced by `scripts/lofi-flow.mjs`.

## File Layout

A scaffolded prototype directory contains four files:

```text
my-flow/
├── index.html   # Viewer shell (top bar, left rail, stage frame, right critique panel)
├── style.css    # Paper-and-ink design system + web/mobile wireframe primitives
├── app.js       # Navigation, hash deep-linking, pin highlight, toggle logic
└── screens.js   # YOUR FILE: helpers, FLOW_META, and SCREENS[]
```

Only edit `screens.js`. Leave `index.html`, `style.css`, and `app.js` untouched so upgrades and bundling stay clean.

## `FLOW_META`

Optional top-level object configuring the viewer chrome. All fields have safe defaults.

```js
const FLOW_META = {
  brand: 'Acme',
  subtitle: 'lo-fi user flow',
  defaultFrame: 'web', // 'web' | 'mobile'
  footerNote: 'All names, numbers and dates are placeholder data. Click highlighted areas to move through the flow.'
};
```

| Field | Type | Default | Behavior |
| --- | --- | --- | --- |
| `brand` | `string` | `'Product Flow'` | Shown bold in top bar and used in `document.title` |
| `subtitle` | `string` | `'lo-fi user flow'` | Shown muted beside `brand` in top bar |
| `defaultFrame` | `'web' \| 'mobile'` | `'web'` | Frame style used when a screen omits `frame` |
| `footerNote` | `string` | `'All names, numbers and dates are placeholder data. Click anywhere highlighted to move through the flow.'` | Caption rendered under the center frame |

## `SCREENS[]`

An ordered, non-empty array of screen objects. Index `0` is the entry screen used as the reachability root.

```js
const SCREENS = [
  {
    id: 'landing',
    group: 'Public',
    title: 'Landing page',
    url: 'acme.example',
    frame: 'web', // optional: overrides FLOW_META.defaultFrame
    refs: ['F1'],
    why: 'First impression. One job: get the visitor to start the free check.',
    notes: [
      ['Headline and promise', 'Names the concrete pain and the pricing model in two lines.'],
      ['Primary CTA', 'Starts the low-friction check without forcing account creation.']
    ],
    ask: [
      'Is the value proposition clear within five seconds?'
    ],
    go: ['intake'],
    html: () => `...`
  }
];
```

### Field Reference

| Field | Type | Required | Rules & Craft Guidance |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Unique slug (lowercase alphanumeric, `-`, `_`). Used in `data-go`, `go[]`, and `#<id>` URL hash. |
| `group` | `string` | Yes | Phase heading in the left rail (e.g. `Public`, `Onboarding`, `Setup`, `Operate`). Keep contiguous screens in the same group. |
| `title` | `string` | Yes | Concise screen name shown in the rail, stage header (`01. Title`), panel, and `Leads to` chips. |
| `url` | `string` | Recommended | Realistic route/URL displayed in the web address bar or mobile status chrome (e.g. `app.acme.com/items/42` or `App › Check-in`). Warning if missing. |
| `frame` | `'web' \| 'mobile'` | Optional | Overrides `FLOW_META.defaultFrame` for this screen. Enables mixed web + mobile journeys in one flow. |
| `refs` | `string[]` | Optional | Feature/PRD/ticket IDs (e.g. `['F1', 'F4']`) rendered as pill badges in the stage header. Defaults to `[]`. |
| `why` | `string` | Yes | Exactly one plain sentence stating the screen's single job. |
| `notes` | `[string, string][]` | Yes | Ordered `[title, detail]` pairs rendered as numbered anatomy items `1..N`. Must match rendered `P(1)..P(N)` pins strictly. |
| `ask` | `string[]` | Recommended | Falsifiable review questions ("Check while reviewing"). Warning if empty. |
| `go` | `string[]` | Yes | Valid screen `id`s rendered as dashed orange `Leads to` buttons in the right panel. May be `[]` on a deliberate terminal screen. |
| `html` | `() => string` | Yes | Pure function returning the wireframe HTML markup for the screen. |

## Built-In JS Helpers

`screens.starter.js` defines the standard helper set at the top of `screens.js`. Preserve these exact signatures:

| Helper | Signature | Renders |
| --- | --- | --- |
| `P` | `P(n)` | `<i class="pin" data-pin="${n}">${n}</i>` — numbered orange anatomy pin |
| `bars` | `bars(n = 3, w = [100, 88, 64])` | Skeleton placeholder text lines for non-decision copy |
| `btn` | `btn(t, go = '', c = '')` | Wireframe button; optional `data-go`; classes: `pri`, `ghost`, `sm`, `full` |
| `fld` | `fld(l, v = '', c = '')` | Labeled input field; classes: `sel` (dropdown chevron), `ta` (textarea) |
| `chip` | `chip(t, k = '')` | Status/category pill; variants: `''`, `ok`, `warn`, `bad`, `inf` (hatched) |
| `ph` | `ph(h, t = 'image')` | X-crossed wireframe placeholder box of height `h` px |
| `head` | `head(t, right = '')` | Page title row with optional right-aligned actions |
| `pubnav` | `pubnav(brand, links = [], ctaHtml = '')` | Public marketing top nav (`links`: `'Label'` strings or `['Label', 'screenId']` clickable pairs) |
| `app` | `app(brand, navItems, active, body)` | Desktop sidebar app shell (`navItems`: `[[label, screenId], ...]`) |
| `mobileApp` | `mobileApp(title, body, tabs = [], active = '', right = '')` | Mobile app shell with top bar, scrollable body, and optional bottom tab bar (`tabs`: `[[label, screenId], ...]`) |
| `modal` | `modal(title, body, backdropHtml = '')` | Centered overlay modal over dimmed backdrop |
| `sheet` | `sheet(title, body, backdropHtml = '')` | Mobile bottom sheet overlay over dimmed backdrop |
| `toast` | `toast(text)` | Floating ink feedback toast |
| `note` | `note(text)` | Tilted yellow sticky note for reviewer callouts |
| `cb` | `cb(checked = false, label = '')` | Checkbox with optional inline label |
| `tgl` | `tgl(on = false, label = '')` | Toggle switch with optional inline label |

## Pin Placement & Parity Rules

1. **1-to-1 correspondence**: If `notes` has 4 entries, `html()` must render `P(1)`, `P(2)`, `P(3)`, and `P(4)` — each appearing **once**, with no gaps and no extras.
2. **Positioning context**: `.pin` is `position: absolute; top: -10px; left: -10px`. Always place `P(n)` inside a container with class `.pr` (`position: relative`) or directly inside a positioned primitive (`.box`, `.card`, `.btn`, `.input`, `.drop`, `.stat`, `.chip`, `.tbl`, `.tl`, `.modal`, `.sheet`, `.step`, `.ph`, `.kan`, `.note`, `.toast`).
3. **Interactive pin highlight**: Clicking (or pressing `Enter`/`Space` on) an anatomy item in the right panel highlights and pulses the matching `[data-pin="n"]` pin on the stage (re-enabling Annotations automatically if hidden).

## Interactive Wiring & Navigation

- **Hotspots**: Add `data-go="target-id"` to any clickable element (`btn('Next', 'step2', 'pri')`, `<tr data-go="detail">`, `<div class="step" data-go="add">`, `<a data-go="signup">`).
- **Hotspot reveal**: Toggling **Show clickable areas** in the top bar applies `body.hot`, outlining every `[data-go]` target with a dashed orange border.
- **Annotations toggle**: Unchecking **Annotations** applies `body.noann`, hiding `.pin` badges for a clean wireframe walkthrough.
- **Hash deep-linking**: Navigating updates `location.hash` to `#<screen-id>`. Opening `index.html#check` (or `flow.bundle.html#check`) jumps directly to the `check` screen.
- **Keyboard shortcuts**: `ArrowLeft` and `ArrowRight` move to the previous/next screen (ignored when focus is inside an input, textarea, or select).

## Mixed Web + Mobile Flows

A single prototype can combine web and mobile screens — for example, a mobile customer check-in feeding into a web operations dashboard:

```js
const FLOW_META = { brand: 'ParcelDrop', subtitle: 'customer + ops flow', defaultFrame: 'mobile' };

const SCREENS = [
  { id: 'scan', group: 'Courier (Mobile)', title: 'Scan drop-off', url: 'Courier › Scan', /* inherits mobile */ ... },
  { id: 'ops',  group: 'Ops (Web)',        title: 'Dispatch board', url: 'ops.parceldrop.example', frame: 'web', ... }
];
```

The viewer automatically switches the stage chrome between `.frame-web` (browser bar + URL pill) and `.frame-mobile` (390px phone bezel + status bar + home indicator) as the reviewer steps through the flow. Reviewers can also manually toggle **Web / Mobile** in the top bar to preview any screen in either frame.

## Validation Rules (`lofi-flow.mjs validate`)

The CLI accepts `<target-dir>` (reading `<target-dir>/screens.js`) or a direct path to `screens.js`, executes it in an isolated Node `vm` sandbox, and checks:

### Errors (exit code `1`)
- `FLOW_META` (when defined) is not a plain object, or `FLOW_META.defaultFrame` is not `'web'` or `'mobile'`.
- `SCREENS` missing, not an array, or empty.
- Missing/duplicate screen `id`, or missing/invalid `group`, `title`, `why`, `notes` (must be `[title, detail]` pairs of non-empty strings), `ask` (array), `go` (array), `refs` (array when provided), or `html` function returning a string.
- `frame` set to anything other than `'web'` or `'mobile'`.
- Any `go` entry or rendered `data-go="..."` attribute pointing to an unknown screen `id`.
- Rendered pin numbers do not match `1..notes.length` exactly (missing pin, extra pin, out-of-range pin, non-numeric pin, mismatched `data-pin`, or duplicate pin number).
- `html()` throws a runtime error.

### Warnings (exit code `0`, or `1` with `--strict`)
- Unreachable screen: no directed path from `SCREENS[0]` via `go` or `data-go` edges.
- Empty `ask` array (no stakeholder review questions).
- Missing or empty `url`.
