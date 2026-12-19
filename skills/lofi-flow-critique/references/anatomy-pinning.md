# Anatomy Pinning Guide

In a lo-fi user flow, the wireframe shows *what* is on screen; the right-hand anatomy panel explains *why each decision exists*. Good anatomy turns a static mockup into a product spec reviewers can challenge in seconds.

This guide aligns with the `lofi-user-flow` screen schema (`why`, `notes`, `P(1)..P(k)`, `go`, `refs`) and also applies when annotating standalone wireframes or PRDs.

---

## 1. Writing a Surgical `why` Statement

Every screen gets one `why` sentence: **one screen, one job**.

### Rules
- Keep it to **1–2 short plain sentences** (ideally ≤ 22 words).
- Name the **user's decision or operational moment**, not the UI components.
- State the **constraint or restraint** when relevant ("Low friction, no payment details", "Nothing leaves without approval").
- **Split test:** If `why` requires "and also" to connect two unrelated goals (e.g., "Configure billing and invite team and upload first file"), the screen is overloaded—split it into two screens.

### Weak vs. Strong `why` Examples

| Screen | Weak `why` (describes layout) | Strong `why` (states job & boundary) |
| :--- | :--- | :--- |
| Landing page | Shows hero text, a calculator widget, how-it-works boxes, and pricing cards. | First impression. One job: get a visitor to request the free audit. |
| Intake form | Form with 5 fields, a file dropzone, a checkbox, and a submit button. | Collect just enough to run a manual audit. Low friction, no payment details. |
| First-visit dashboard | Displays onboarding steps, 4 stat cards at zero, and the left sidebar. | Empty state that tells a new user exactly what to do next. |
| Detail timeline | Shows a stepper, a vertical event list, and a card on the right. | The core of the product. Every event shows who reported it and when, so it can be defended later. |
| Confirmation modal | Popup modal asking the user to confirm sending the email. | The explicit approval gate. The exact version sent is stored. |
| Billing screen | Table of monthly charges, total amount, and a download PDF button. | Trust. Every usage fee line points back to the verified outcome with its evidence. |

---

## 2. Writing Anatomy `notes` (Product Intent, Not Label Echoes)

Each entry in `notes` is a `[title, detail]` pair rendered alongside its numbered badge in the panel:

```js
notes: [
  ['Short zone title', 'Product intent, boundary, tradeoff, or what breaks without it.'],
]
```

### Pin Density Budget
- **Target 3–6 pins per screen.**
- **2 pins** is acceptable only for tiny single-purpose modals or transitional confirmation screens.
- **7+ pins** is a smell: either the screen is doing too much (split it) or you are pinning trivial chrome (cut redundant pins).
- **Never re-pin static chrome.** Pin persistent navigation once (typically on the first logged-in app screen: `"Main navigation: same set everywhere"`), then spend your pins on what is unique to each subsequent screen.

### What Belongs in a Note
Every note should answer at least one of these four questions:
1. **Why is this here?** What user question, anxiety, or business requirement does it resolve?
2. **What is the boundary or rule?** What is auto-detected vs. manual, required vs. optional, verified vs. inferred?
3. **What is intentionally omitted?** Deferring a step (like inviting teammates or picking a plan) is a deliberate anti-friction choice—document it so reviewers don't "fix" it back in.
4. **What is an unvalidated hypothesis?** Flag sample numbers, tentative pricing, or unproven defaults plainly so nobody mistakes a sketch for a commitment.

### Before & After: Weak vs. Strong `notes`

| Zone | Weak Note (label echo — avoid) | Strong Note (product reasoning — aim for this) |
| :--- | :--- | :--- |
| Primary CTA | `['Submit button', 'Clicks through to the confirmation page.']` | `['Primary action', 'Free audit. Secondary action explains how it works. No demo request.']` |
| File upload | `['Dropzone', 'Lets users upload PDF, JPG, or CSV files.']` | `['Invoice upload', 'Last quarter\'s invoices (PDF, image, or CSV). Marked optional today, though audits cannot start without them.']` |
| Bulk table | `['Results table', 'Shows uploaded rows with green, yellow, and red badges.']` | `['Per-row result', 'Each row shows ready, needs carrier, or invalid. Failed detection asks inline instead of rejecting the whole file.']` |
| AI extraction | `['Warning chip', 'Yellow badge saying Check: $55?.']` | `['Confidence marker', 'Low-confidence fields are highlighted and asked about, never silently guessed.']` |
| Timeline event | `['Inferred item', 'Dashed border event for Available for pickup.']` | `['Reported vs inferred', 'Dashed marker for events the system inferred rather than received. Never merged into one unlabeled status.']` |
| Pricing section | `['Pricing cards', 'Three columns: Starter, Growth, and Enterprise.']` | `['Pricing tiers', 'Hypothesis only. Could be replaced by "talk to us" until five paid deals close.']` |
| Deferred feature | *(Unpinned, so stakeholders ask "where is team invite?")* | `['Invite teammates (later)', 'Skipped during signup so first-time users reach the dashboard in under a minute. Invite approvers on first case.']` |
| Mobile sheet | `['Bottom sheet', 'Popup sheet with confirm and cancel buttons.']` | `['Thumb-zone confirm', 'Replaces a desktop modal so field users can review summary and confirm one-handed without losing scroll position.']` |

---

## 3. Pin-Ordering Discipline (Visual Scan Order)

Number pins in the order a reviewer's eye naturally scans and evaluates the screen—never in arbitrary DOM or authoring order:

1. **Pin 1 — Primary intent / value framing:** Headline, summary banner, status header, or the main object under inspection.
2. **Pin 2 — Primary action or intake control:** The main CTA, form group, upload control, or decision trigger.
3. **Pins 3–4 — Supporting proof, calculation, or risk handling:** Cost calculator, evidence table, confidence flags, per-row validation, or reported-vs-inferred markers.
4. **Pins 5–6 — Secondary controls, boundaries, or escape hatches:** Edit terms, save-as-template toggle, recipient override, deferred actions, or approval-gate handoff.

### Placement Hygiene in `html()`
- Always place `${P(n)}` inside a `position: relative` wrapper (`.pr`) directly on the element or zone it annotates.
- **Avoid dangling pins.** Do not dump `<span class="pr">${P(3)}</span>` at the very bottom of `html()` disconnected from its UI zone. Attach `${P(3)}` to the exact badge, header, or container it explains so clicking Note 3 in the side panel highlights the right spot on the canvas.
- When pinning an intentional omission (e.g., "Invite teammates (later)"), place the pin right next to the primary completion button (e.g., `Create workspace`) where the omitted step would otherwise have sat.

---

## 4. Strict Pin Parity & Link Contract

The viewer and `lofi-flow.mjs validate` enforce a strict 1-to-1 contract between pins in `html()` and entries in `notes`:

1. **Exact set `1..k`:** If `notes.length === 5`, `html()` must render `P(1)`, `P(2)`, `P(3)`, `P(4)`, and `P(5)`—each **exactly once**.
2. **No gaps:** Never render `P(1), P(2), P(4)` after deleting note 3. Renumber both `notes` and `P(n)` cleanly.
3. **No duplicates:** Two zones sharing one note breaks the highlight pulse (`[data-pin="n"]`). Split into two notes or pin the parent wrapper once.
4. **No orphan `go` targets:** Every ID listed in `go: [...]` and every `data-go="..."` attribute in `html()` must exist in `SCREENS`.
5. **Action-to-exit alignment:** Every screen's primary CTA should carry `data-go="<next-id>"`, and `<next-id>` should appear in `go: [...]` so both clicking the wireframe and clicking the right-hand "Leads to" chips lead to the same logical exits.

---

## 5. Requirement Traceability (`refs`)

`refs` is a short array of feature, story, or PRD IDs rendered as mono badges in the stage header (e.g., `refs: ['F3', 'F4', 'F5']` or `['PRD-2.1', 'AUTH-1']`).

### How to Use `refs` During Critique
- **Trace every screen back to a requirement or user goal.** When critiquing a spec, assign lightweight IDs (`F1..Fn` or existing Jira/PRD IDs) and attach them to every screen that fulfills them.
- **Inspect orphan screens (`refs: []`):** If a screen has no `refs`, ask two questions:
  1. *Is this screen unnecessary scope creep?* Cut it.
  2. *Did the PRD forget an essential operational state (empty state, confirmation gate, recovery)?* Keep the screen and flag the missing requirement in the spec!
- **Inspect uncovered requirements:** After mapping all screens, list every requirement ID in the spec that appears in zero `refs` arrays. Those are either missing screens or hidden backend rules that need a UI touchpoint (e.g., an alert or audit log).
