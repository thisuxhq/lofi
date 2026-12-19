# 7-Lens Flow Discovery & Friction Rubric

Most product specs only draw the happy path. Real drop-off, support tickets, and distrust happen in the gaps between happy-path screens. Walk every user flow—whether a `screens.js` prototype or a raw PRD—through all seven lenses below.

---

## Lens 1: First-5-Seconds & Value Clarity

**Core Question:** Does the entry screen communicate the user's pain, the concrete promise, and the single next action within five seconds without jargon?

**Failure Signals**
- Abstract marketing slogans ("AI-powered synergy platform") instead of naming the specific pain and mechanism.
- Competing primary CTAs ("Book demo", "Start trial", "Watch video", "Contact sales") with no clear winner.
- Unexplained domain jargon or acronyms on a public or first-visit screen.
- Fake social proof or suspiciously clean calculator/ROI numbers with no honesty caveat ("Sample numbers", "Outcomes vary").

**Fixes & Screen Additions**
- Pair one concrete pain headline with one primary CTA and one low-commitment secondary link ("See how it works").
- Label illustrative numbers and tentative pricing explicitly as sample/hypothesis in both copy and anatomy `notes`.
- Show a concrete preview of the end deliverable (e.g., a sample report or result) before asking for account creation.

**Example Catch:** *Before:* Hero asks visitors to "Book a discovery call" and shows "$14,200 guaranteed savings". *After:* Primary CTA is "Get your free audit", secondary explains how it works, and the estimator explicitly says "Sample numbers" with a caveat that outcomes depend on external response.

---

## Lens 2: Intake Friction & Abandonment Traps

**Core Question:** Are we asking for anything the user doesn't have right now, doesn't trust us with yet, or shouldn't have to enter twice?

**Failure Signals**
- Premature signup or credit-card wall before proving value.
- Long onboarding forms asking for team invites, billing info, or edge settings before first value.
- **Optional-vs-required contradictions:** Marking a field or upload "optional" when the workflow cannot actually proceed without it.
- Single-item entry only when real users already have spreadsheets or batches (or CSV-only when users want to test 1 item first).
- **All-or-nothing import failure:** Rejecting an entire uploaded batch because one row is missing a field or has a typo.
- Missing consent/privacy line next to sensitive document uploads ("What happens to my files?").

**Fixes & Screen Additions**
- Defer secondary setup (inviting teammates, fine-grained preferences) until after the first value moment; document the deferral with an anatomy pin.
- Support both single entry and bulk CSV with a downloadable template, plus a **per-row validation table** (`Ready` / `Needs field` / `Invalid`) that lets users fix missing fields inline and proceed with valid rows.
- Add a plain-English consent line right above sensitive uploads stating exactly who sees the files and what will *not* happen automatically.
- Add a post-submission confirmation screen that sets turnaround expectations and lets users append forgotten files without starting over.

---

## Lens 3: Missing Lifecycle & Edge States

**Core Question:** What does the user see on day 0, while waiting, when data goes stale, when search returns nothing, or when something half-works?

**Failure Signals**
- Dashboard assumes populated data; no first-visit empty state.
- Async processes (audits, imports, verification, AI jobs) jump straight from "Submit" to "Result" with no pending/turnaround screen.
- External data feeds or synced records have no freshness indicator—users act on 3-day-old data thinking it is live.
- Search/filter views ignore the zero-results state and leave users stranded.
- Multi-role flows (operator vs. finance approver, requester vs. admin) ignore permission boundaries or handoff states.
- Mobile or field workflows assume constant connectivity with no offline draft or retry path.

**Fixes & Screen Additions**
- **First-visit empty state:** Show an ordered 3-step setup checklist (in the exact order that produces value) above zeroed summary stats, with each step clickable via `data-go`.
- **Stale-data badge:** Flag synced records whose source has not updated beyond a configurable threshold (e.g., `Stale 52h`) and let users configure the threshold in alerts/settings.
- **Pending/confirmation screen:** Name the expected turnaround window, summarize what was received, and offer a safe way to explore a sample output while waiting.
- **Partial success & retry:** Show counts (`12 imported, 2 need attention, 1 failed`) with an inline retry or edit path.

---

## Lens 4: Trust, Provenance & AI Honesty

**Core Question:** Can a skeptical user verify where every number, status, or AI suggestion came from—and tell facts apart from guesses?

**Failure Signals**
- System-inferred statuses or AI-extracted fields look identical to verified/reported facts.
- AI silently guesses on low-confidence OCR/extraction fields instead of asking the user to check them.
- Calculated outputs (fees, scores, deadlines, eligibility) show a final number with no "Show steps" or calculation audit trail.
- Ambiguous cases are forced into a binary "Pass / Fail" bucket instead of an honest "Needs review" state.
- Billing or fee statements show a lump sum without tying each charge back to the underlying verified case or usage record.

**Fixes & Screen Additions**
- Visually separate **Reported** (source + event timestamp + received timestamp) from **Inferred** (dashed marker + explicit reason) and **AI draft** (editable badge). Never merge them into one unlabeled status.
- Add a **human-review step** between raw extraction/AI output and action, highlighting low-confidence fields (`Check: $55?`) for inline editing.
- Provide a **"Show steps" / evidence link** on every calculated figure and every line item on an invoice/billing screen.
- Include an explicit **`Needs review`** state for missing tariffs, ambiguous rules, or low-confidence matches—and show a **"Not charged"** section on billing when no fee applies.

---

## Lens 5: Irreversible Action & Approval Gates

**Core Question:** Before money moves, an external message leaves, a record is deleted, or a binding submission fires, is there an explicit human gate?

**Failure Signals**
- Clicking "Send", "Charge", "Submit dispute", or "Delete" fires immediately from a crowded edit screen.
- Users cannot see the exact outgoing payload (recipient, subject, attachments, final dollar amount) before committing.
- AI-drafted communications are auto-sent without an editable draft + approval step.
- No record is kept of the exact snapshot that was approved and sent.

**Fixes & Screen Additions**
- Insert a dedicated **Confirm before sending / committing** modal or bottom sheet (`.modal` on web, `.sheet` on mobile) with:
  1. A short verification checklist (all items verified: evidence attached, amount correct, recipient correct).
  2. A compact summary of exactly what leaves (recipient, subject, attachments, amount).
  3. A clear primary commit button (`Send now`) and safe retreat (`Back to edit` / `Save draft`).
- State in anatomy `notes` that the exact approved snapshot is stored immutably for auditability.

---

## Lens 6: Navigation Continuity & Dead Ends

**Core Question:** Can the user move forward, step back, escape safely, and return to the product's daily habit from every single screen?

**Failure Signals**
- Screens with no `go` exits or clickable `[data-go]` triggers (dead-end leaf screens).
- Unreachable orphan screens that nothing in the flow links to.
- Inconsistent sidebar/tab navigation across logged-in app screens.
- End of a core workflow drops the user nowhere instead of routing to a tracker, dashboard, or alert loop.
- No recurring trigger (alerts, digest, status update) that brings the user back when action is actually needed.

**Fixes & Screen Additions**
- Keep persistent navigation identical across every logged-in screen (sidebar on web, 3–5 bottom tabs on mobile).
- Give every modal, wizard, and sub-flow a clear primary next step *and* an escape path (`Cancel`, `Save draft`, `Back`).
- Close the operational loop: connect final workflow screens to a **tracker/history screen**, an **alerts/settings screen** (with a concrete notification/email preview that deep-links back to the relevant detail screen), and back to the dashboard.

---

## Lens 7: Mobile & Context-of-Use Ergonomics

**Core Question:** Does the layout match where and how the user actually operates—especially on small screens, one-handed, or mid-task?

**Failure Signals**
- Wide 5–6 column desktop tables crammed into a 390px phone viewport.
- Modal stacked on top of a modal on mobile.
- Primary CTA buried at the top-right corner or below three screens of scrolling instead of in the thumb zone.
- Long multi-section desktop forms copied verbatim onto mobile without progressive steps.
- Dense admin/reconciliation tasks forced onto mobile when the real user does them at a desk (or field capture forced onto desktop).

**Fixes & Screen Additions**
- Pick the right `frame` (`web`, `mobile`, or mixed) per screen based on real context of use (e.g., field check-in on `mobile`, bulk reconciliation on `web`).
- Convert desktop tables to scannable stacked cards on mobile, and desktop confirmation modals to **bottom sheets** (`.sheet`).
- Keep mobile bottom tab bars to 3–5 destinations, place primary actions in thumb reach (sticky footer or bottom sheet), and keep mobile forms to ≤ 4 fields per step.

---

## Severity Rubric

Tag every finding in a critique with exactly one severity level so teams know what to fix before engineering versus what to test with users:

| Severity | Definition | Required Action |
| :--- | :--- | :--- |
| **Blocker** | Flow contradicts itself, hits a dead end, exposes an unguarded irreversible action, or breaks core trust/provenance. | **Must fix now** before building or reviewing externally. |
| **High Friction** | Likely causes abandonment, rework, or support calls (premature signup wall, unrecoverable bulk upload, confusing intake, cramped mobile form). | **Fix in this revision** of the flow. |
| **Missing State** | Happy path is coherent, but an inevitable operational reality is absent (empty state, stale data, partial failure, low-confidence check, zero results). | **Add screen or inline state** to make the prototype honest. |
| **Hypothesis to Test** | Plausible product bet that inspection alone cannot settle (pricing model, calculator credibility, review tolerance, alert frequency). | **Keep, label as hypothesis in `notes`, and probe in `ask`.** |

---

## Discovery Checklist: Hidden Screens Almost Everyone Forgets

Scan any product idea or flow against this checklist. Most real-world apps need **3 to 6** of these screens even though first-draft specs omit them:

### Entry & Onboarding
- [ ] **Post-submit confirmation / waiting state** — sets turnaround expectations and lets users add missed info without restarting.
- [ ] **Sample output / proof preview** — lets skeptical visitors see the deliverable *before* creating an account.
- [ ] **First-visit empty state** — ordered setup checklist replacing blank tables/charts on day 0.

### Intake & Setup
- [ ] **Partial / invalid bulk import recovery** — per-row status (`Ready`, `Needs info`, `Invalid`) with inline fixes instead of full-file rejection.
- [ ] **Rules / configuration template** — enter recurring domain rules once (tariffs, policies, schedules) and save as a reusable template.

### Core Loop & AI / Automation
- [ ] **AI extraction / low-confidence review step** — human verification of uncertain fields before calculations or actions run.
- [ ] **Evidence / calculation audit trail** — shows sources, timestamps, reported-vs-inferred markers, and "show the math".
- [ ] **Ambiguous / "Needs review" triage state** — honest fallback when automation cannot safely decide.

### Irreversible Actions & Tracking
- [ ] **Explicit approval gate before sending/charging/deleting** — tickable checklist + exact outgoing summary + immutable snapshot.
- [ ] **Outcome tracker / status board** — tracks sent items through pending, partial, won/completed, or failed states with external reply logs.

### Operations, Retention & Trust
- [ ] **Alerts & thresholds configuration (with preview)** — defines the daily return habit and deep-links straight back to the item needing action.
- [ ] **Stale-data / sync-failure warning** — alerts users when upstream integrations stop updating.
- [ ] **Itemized billing / trust ledger** — ties every fee or credit back to a clickable underlying case and explicitly lists non-billed items.
- [ ] **Role handoff / approval inbox** — when the person who prepares an action is not the person who approves or pays for it.
