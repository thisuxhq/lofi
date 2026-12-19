# Lo-Fi Wireframe Primitives Reference

Copy-paste reference for every JS helper (from `screens.starter.js`) and CSS primitive (from `style.css`). Keep markup flat, semantic, and free of ad-hoc hi-fi styling.

---

## 1. Tokens & Typography Utilities

| Token / Class | Value / Effect | When to Use |
|---|---|---|
| `--paper` | `#f3f0e8` + 18px `#d9d4c6` dot grid | Outer viewer workspace (never re-apply inside a white `.screen`) |
| `--ink` / `--line` | `#26241f` | Body text, 2px borders, hard offset shadows, `.btn.pri` fill |
| `--ink2` | `#6b675d` | Helper copy, timestamps, field labels, table headers |
| `--soft` / `--soft2` | `#e4e0d4` / `#ece9df` | Skeleton bars, dividers, sidebar/chrome/dropzone/kanban backgrounds |
| `--hi` / `--hi-bg` | `#e8590c` / `#fff0e6` | **Meta layer only:** `.pin`, `body.hot [data-go]`, viewer controls |
| `--ok` / `--warn` / `--bad` | `#2f7d4f` / `#a86a00` / `#b3261e` | Semantic status in `.chip`, `.banner`, and `tr.flag` |
| `.huge` | `34px`, `line-height: 1.1` | Hero headline or standout audit metric (`$1,840`) |
| `.big` | `24px`, `font-weight: 600` | Key stat, price tier, or section callout |
| `.muted` | `color: var(--ink2)` | Caveats, timestamps, helper hints, metadata |
| `.mono` | `JetBrains Mono`, `12px` | IDs, container/order numbers, file types, URLs, pin numbers |

---

## 2. Layout & Spacing Classes

| Class | Behavior | Notes |
|---|---|---|
| `.pad` | `padding: 22px 26px` | Standard inner padding for standalone public screens (not needed inside `app()` `.main`) |
| `.mt` / `.mt2` | `margin-top: 14px` / `24px` | Vertical rhythm between stacked sections |
| `.grid2` / `.grid3` / `.grid4` | Equal 2 / 3 / 4-column CSS grids (`gap: 14px`, `12px` on `.grid4`) | Collapses to 1 column at `<= 760px` |
| `.split` | `minmax(0, 1.6fr) minmax(0, 1fr)`, `gap: 14px` | Primary content left + detail/summary/preview card right |
| `.flex` | `display: flex; gap: 10px; align-items: center; flex-wrap: wrap` | Button rows, filter bars, chip rows |
| `.sp` | `justify-content: space-between` | Combine with `.flex` (`class="flex sp"`) for label-value pairs or headers |
| `.pr` | `position: relative` | Pin anchor wrapper for any element that is not already positioned |

---

## 3. Shells & Navigation

### `pubnav(brand, links=[], ctaHtml='')`
Public marketing/landing top bar (`.pub-nav` + `.logo` + `.links`). Each entry in `links` can be a plain label string (`'Pricing'`) or a clickable `[label, screenId]` tuple (`['Pricing', 'pricing']`).

```js
pubnav('Acme', ['How it works', ['Pricing', 'pricing'], 'FAQ'], btn('Start free audit', 'intake', 'pri sm'))
```
- **When to use:** Unauthenticated landing, signup, audit request, or public report screens (`frame: 'web'`).
- **Pin tip:** Wrap the CTA in `<span class="pr">${P(2)}${btn(...)}</span>` if annotating the header action.

### `app(brand, navItems, active, body)`
Persistent desktop workspace shell (`.app` -> `170px` `.side` + `.main`).
- `navItems`: array of `[label, screenId]` pairs, e.g. `[['Dashboard', 'dash'], ['Items', 'list'], ['Settings', 'settings']]`.
- `active`: label string matching the active item (`a.on`).

```js
const NAV = [['Dashboard', 'dash'], ['Orders', 'list'], ['Cases', 'cases'], ['Billing', 'billing']];
app('Acme', NAV, 'Orders', `${head('Orders', btn('Add order', 'new', 'pri sm'))} ...`)
```
- **When to use:** Every signed-in desktop screen so navigation continuity stays constant.
- **Pin tip:** Keep `NAV` in a shared constant at the top of `screens.js` so every screen uses the exact same sidebar order.

### `head(t, right='')`
In-app page header (`.pagehead` with `<h2>` left and `.flex` right slot).

```js
head(`Order #4812 ${chip('Priority', 'warn')}`, btn('Upload receipt', 'upload', 'pri sm'))
```
- **Pin tip:** Put `P(n)` inside a `<span class="pr">` wrapper inside `right` to annotate header badges or primary actions.

### `mobileApp(title, body, tabs=[], active='', right='')`
Mobile phone app shell (`.m-app` -> `.m-bar` top bar + `.m-body` scrollable content + optional `.m-tabs` bottom tab bar).
- `tabs`: array of `[label, screenId]` pairs (3–5 short labels max). Omit or pass `[]` for focused push/onboarding screens without a tab bar.
- `active`: label matching the active bottom tab (`.on`).
- `right`: optional top-right action HTML (e.g. `btn('Filter', 'filter', 'sm ghost')` or a status `chip()`).

```js
const TABS = [['Home', 'm_home'], ['Tasks', 'm_list'], ['Alerts', 'm_alerts'], ['Profile', 'm_profile']];
mobileApp('Home', `<div class="card">...</div>`, TABS, 'Home', btn('Filter', 'm_filter', 'sm ghost'))
```
- **When to use:** All `frame: 'mobile'` screens. For pushed detail screens, pass a back action inside `title` (e.g., `<a data-go="m_list">&larr;</a> Order #4812`) and omit `tabs`.

### `.tabs` (Inline Folder Tabs)
In-page folder-tab view switcher (`border-bottom: 2px solid var(--line)`, `.tabs > .on` raised white tab).

```html
<div class="tabs">${P(1)}
  <span class="on">Active (4)</span>
  <span data-go="archived">Archived (12)</span>
</div>
```
- **When to use:** Switching sub-views within one screen without changing sidebar/bottom-bar navigation.
- **Pin tip:** `.tabs` already sets `position: relative`, so `P(n)` attaches directly without `.pr`.

---

## 4. Core Controls & Helpers

### `btn(t, go='', c='')`
Sketch button with 2px border, `2px 2px 0` hard shadow, and tactile active press.
- `t`: visible verb+object label (never generic "Click here").
- `go`: target screen `id` (wires `data-go="${go}"`; pass `''` for non-navigating secondary controls).
- `c`: space-separated modifier classes:
  - `''` — default white button with ink border/shadow (secondary action)
  - `'pri'` — solid `--ink` background, white text (one primary CTA per screen/section)
  - `'ghost'` — dashed border, no shadow (cancel, escape, tertiary link)
  - `'sm'` — compact padding (`2px 10px`, `14px`) for headers, table rows, previews
  - `'full'` — `width: 100%` (standard for mobile thumb-zone primary CTAs)

```js
btn('Approve and send', 'confirm', 'pri')
btn('Back to edit', 'draft', 'ghost')
btn('Continue', 'm_next', 'pri full')
```
- **Pin tip:** `.btn` is already `position: relative`, or wrap the button group in `<div class="flex pr">${P(2)}...</div>` so one pin explains the primary/secondary action pair.

### `fld(l, v='', c='')`
Form field (`.fld` label + `.input` box).
- `l`: field label (always real domain copy).
- `v`: example value or placeholder hint.
- `c`: `''` (text input), `'sel'` (adds dropdown `v` chevron), `'ta'` (90px textarea).

```js
fld('Work email', 'ops@acme.example')
fld('Main region', 'EU West', 'sel')
fld('Rejection reason', 'Explain what is missing...', 'ta')
```
- **Pin tip:** To annotate a group of fields as one unit ("Short intake form"), wrap them in `<div class="pr">${P(1)}...</div>` instead of pinning every input.

### `chip(t, k='')`
Compact monospace pill badge (`.chip`).
- `k`:
  - `''` — neutral white pill (category, source tag, clickable micro-action with `data-go`)
  - `'ok'` — green tint (`--ok`) for verified, ready, reported, or won states
  - `'warn'` — amber tint (`--warn`) for approaching deadline, needs review, partial match
  - `'bad'` — red tint (`--bad`) for error, invalid, stale, overdue, flagged
  - `'inf'` — **diagonal hatched** for inferred, estimated, or AI-drafted values

```js
chip('Reported', 'ok')
chip('Needs carrier', 'warn')
chip('Stale 52h', 'bad')
chip('AI draft, editable', 'inf')
```

### `cb(checked=false, label='')` & `tgl(on=false, label='')`
Lo-fi checkbox (`.cb` / `.cb.on` showing `x`) and toggle switch (`.tgl` / `.tgl.on`).

```js
`<p>${cb(true, 'Nothing is sent externally without my approval.')}</p>`
`<p>${tgl(true, 'Notify when data is stale > 48h')}</p>`
```
- **When to use:** `cb()` for consent lines, multi-select table rows, and pre-send approval checklists; `tgl()` for persistent settings and notification rules.

### `ph(h, t='image')`
X-crossed wireframe placeholder box (`.ph`) with centered label `t` and explicit pixel height `h`.

```js
ph(140, 'Map preview')
ph(180, 'Receipt scan')
```
- **When to use:** Photos, maps, charts, avatars, document thumbnails, video previews. Never leave `t` empty — name what the visual proves.

### `bars(n=3, w=[100,88,64])`
Skeleton text bars (`.bar`) for non-critical body copy. Use `<span class="bar d" style="width:60%"></span>` (`.bar.d`) for darker horizontal comparison bars (e.g., cost calculators).

```js
bars(2)                  // 2 default-width placeholder lines
bars(3, [100, 92, 55])   // custom line lengths
```
- **When to use:** Secondary marketing blurbs, dimmed modal backdrops, email preview body filler. **Never** use `bars()` for headlines, CTAs, warnings, or table headers.

### `note(text)` & `toast(text)`
- `note(text)`: tilted yellow sticky note (`.note`) for inline assumptions, open questions, or prototype caveats inside a screen.
- `toast(text)`: bottom-right dark confirmation banner (`.toast`, positioned absolute inside `.screen`) for post-action feedback.

```js
note('Assumption: finance approves refunds over $500.')
toast('Draft saved. Nothing sent yet.')
```

---

## 5. Overlays (`modal` & `sheet`)

### `modal(title, body, backdropHtml='')`
Desktop overlay (`.modalwrap` dimmed scrim + `.modal` 560px max card with `6px 6px 0` shadow). If `backdropHtml` is omitted, it automatically renders a dimmed `bars(7)` backdrop (`opacity: .32; pointer-events: none`).

```js
modal(
  'Send dispute to carrier?',
  `<div class="pr">${P(1)}<p>${cb(true, 'Evidence attached')}</p><p>${cb(true, 'Recipient verified')}</p></div>
   <div class="flex mt">${btn('Send now', 'cases', 'pri')}${btn('Back to edit', 'draft', 'ghost')}</div>`
)
```
- **When to use:** Web approval gates, focused sub-forms (contract terms, invite teammate), destructive confirmations.

### `sheet(title, body, backdropHtml='')`
Mobile bottom sheet (`.sheetwrap` dimmed scrim + bottom-anchored `.sheet` with drag handle). Like `modal()`, omitting `backdropHtml` auto-renders a dimmed `bars(7)` backdrop.

```js
sheet(
  'Filter orders',
  `<div class="pr">${P(1)}${fld('Status', 'Needs review', 'sel')}${fld('Carrier', 'Any', 'sel')}</div>
   <div class="mt">${btn('Apply filters', 'm_list', 'pri full')}</div>`
)
```
- **When to use:** Mobile filters, quick actions, confirmation drawers, sort pickers. Prefer `sheet()` over `modal()` on `frame: 'mobile'`.

---

## 6. Data, Workflow & Status Surfaces

### `.box` & `.card`
Standard 2px ink-bordered white containers (`border-radius: 6px; padding: 12px`). Use `<h4>` inside for crisp card titles.

### `.stat`
KPI tile (`<div class="stat">Label<div class="v">42</div></div>`). Pair in `.grid4` (web) or `.grid2` (mobile).

### `.step` & `.stepper`
- `.step`: clickable numbered onboarding step (`<div class="step" data-go="add"><span class="nn">1</span><div><b>Add items</b><br><span class="muted">Single or CSV</span></div></div>`).
- `.stepper`: horizontal lifecycle progress strip with `.done` (soft fill) and `.cur` (inverted `--ink` fill).

```html
<div class="stepper pr">${P(1)}
  <div class="done">Draft</div>
  <div class="done">Checked</div>
  <div class="cur">Approval</div>
  <div>Sent</div>
</div>
```

### `.tl` / `.ev` / `.ev.inf` (Evidence & Activity Timeline)
Vertical timeline with solid dots for verified/reported events and dashed soft dots (`.ev.inf`) for inferred or AI-derived events.

```html
<div class="tl">
  <div class="ev pr">${P(2)}<b>Discharged</b> ${chip('Reported', 'ok')}<br><span class="muted">04 Nov 09:30 · Terminal feed</span></div>
  <div class="ev inf pr">${P(3)}<b>Available for pickup</b> ${chip('Inferred', 'inf')}<br><span class="muted">05 Nov 11:00 · No hold flag after discharge</span></div>
</div>
```
- **Pin tip:** `.tl .ev .pin` shifts automatically to `left: -34px; top: -2px` so pins sit cleanly outside the timeline rail.

### `.tblwrap` & `.tbl`
Responsive horizontally scrollable table wrapper + ink-ruled table with uppercase monospace `<th>` headers.
- Add `data-go="screenId"` on `<tr>` for clickable rows (highlights on hover with `--hi-bg`).
- Add `class="flag"` on `<tr>` to tint flagged/disputable rows (`#fdf1ef`).

```html
<div class="tblwrap pr">${P(2)}
  <table class="tbl">
    <tr><th>Item</th><th>Billed</th><th>Expected</th><th>Status</th></tr>
    <tr class="flag" data-go="detail"><td>INV-1042</td><td>4 days</td><td>0 days</td><td>${chip('Flag', 'bad')}</td></tr>
    <tr data-go="detail"><td>INV-1043</td><td>2 days</td><td>2 days</td><td>${chip('OK', 'ok')}</td></tr>
  </table>
</div>
```
- **Pin tip:** Pin the `.tblwrap` for table-wide commentary, or wrap a specific cell's contents in `<span class="pr">${P(3)}...</span>` (avoid putting `position: relative` directly on `<td>`/`<tr>`).

### `.drop` (Upload Dropzone)
Dashed-border `--soft2` drop area for CSV, PDF, or image uploads.

```html
<div class="drop pr">${P(2)}Drop invoices here or browse<br><span class="mono">PDF, JPG, CSV</span></div>
```

### `.kan` & `.kan .c` (Kanban Board)
4-column status board (`grid-template-columns: repeat(4, 1fr)` on desktop; collapses to 1 column on narrow screens) with `<h5>` column headers and clickable `.c` cards.

```html
<div class="kan pr">${P(1)}
  <div><h5>Draft</h5><div class="c" data-go="draft">Case #104<br>$1,180</div></div>
  <div><h5>Sent</h5><div class="c">Case #102<br>$240 · 2d ago</div></div>
  <div><h5>Won</h5><div class="c">Case #098<br>$380</div></div>
  <div><h5>Lost</h5></div>
</div>
```

### `.letter` (Editable Document / Draft Preview)
Warm off-white (`#fffefb`) bordered document card for AI-drafted letters, emails, or formal notices before human approval.

### `.banner` (`.ok` / `.warn` / `.bad` / `.inf`)
Full-width status callout strip for alerts, offline warnings, audit summaries, or AI-generated notices. `.banner.inf` renders a dashed border with a 45deg light hatched background.

```html
<div class="banner bad">${P(1)}<b>1 charge flagged</b> — $240 at stake. 1 ok. 1 needs review.</div>
<div class="banner inf">Estimated from partial feed. Verify before sending.</div>
```

### `.empty` (Centered Empty State)
Dashed-border `--soft2` centered empty-state panel with built-in styling for `<h4>` and `<p>` (use for first visit, zero search results, or offline retry).

```html
<div class="empty">${P(1)}
  <h4>No cases yet</h4>
  <p>Upload an invoice to check for disputable charges.</p>
  ${btn('Upload first invoice', 'upload', 'pri')}
</div>
```

---

## 7. Pin & Hotspot Cheat Sheet

- **Elements already positioned (`position: relative`):** `.box`, `.card`, `.btn`, `.input`, `.drop`, `.nav`, `.hdr`, `.stat`, `.chip`, `.tbl`, `.sec`, `.row`, `.tl`, `.ev`, `.modal`, `.sheet`, `.note`, `.kan`, `.toast`, `.ph`, `.side a`, `.step`, `.tabs`, `.empty`, `.banner`, `.m-bar`, `.m-tabs`, `.m-tabs a`.
- **Elements needing `.pr`:** plain `<div>`, `<p>`, `<span>`, `.grid2`/`.grid3`/`.grid4`, `.split`, `.flex`, `.tblwrap`, `.stepper`, `.letter`.
- **Non-blocking & interactive:** `.pin` uses `pointer-events: none` so pins never intercept clicks on underlying `[data-go]` controls, and clicking an anatomy item in the right panel pulses its matching `.pin` (`.pin.pulse`).
- **Clickable wiring:** Any element with `data-go="targetId"` becomes clickable and gets a dashed orange outline when "Show clickable areas" (`body.hot`) is toggled on. Always ensure every `data-go` target exists in `SCREENS`.
