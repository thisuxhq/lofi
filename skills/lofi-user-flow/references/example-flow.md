# Case Study: The 17-Screen DaysDue Flow

This reference dissects the original 17-screen **DaysDue** prototype (a container demurrage & detention dispute product) to show *why* each screen exists, how anatomy pins and falsifiable questions uncover product risks, and how to adapt its 7-phase spine to any domain.

## Complete Flow Map (7 Phases, 17 Screens)

| # | `id` | `group` | Title | Single-Sentence `why` | Leads To (`go`) | Risk / Friction Surfaced |
| --- | --- | --- | --- | --- | --- | --- |
| 01 | `landing` | Public | Landing page | First impression. One job: get an importer to request the free audit. | `audit` | Value clarity in 5s; believable cost comparison without fake proof. |
| 02 | `audit` | Public | Free audit request | Collect just enough to run a manual audit. Low friction, no payment details. | `confirm` | Abandonment fields; tension between "optional upload" and audit utility. |
| 03 | `confirm` | Public | Audit request received | Set expectations. Do not push signup yet; the audit is the value. | `report`, `signup` | Post-submit timing anxiety; avoiding premature signup pressure. |
| 04 | `report` | Public | Audit report (delivered) | The moment of proof. A customer sees money at stake and a path to act on it. | `signup` | Honest caveats on headline savings; evidence-backed conversion trigger. |
| 05 | `signup` | Onboarding | Create account and workspace | Get to a workspace fast. Ask only what is needed to configure tracking. | `dash` | Deferring teammate invites until after first value; sub-minute setup. |
| 06 | `dash` | Onboarding | Dashboard: first visit | Empty state that tells a new user exactly what to do next. | `add` | Cold-start paralysis solved by a 3-step ordered checklist + zeroed stats. |
| 07 | `add` | Setup | Add containers | Fast intake. Single entry for one-offs, CSV for spreadsheets importers already have. | `list` | Partial CSV recovery (`Ready` / `Needs carrier` inline picker / `Invalid`). |
| 08 | `list` | Setup | Containers list | Daily view. Surfaces what needs attention first: free days running out and stale data. | `detail`, `add` | Urgent triage via countdown chips and explicit `Stale 52h` warning. |
| 09 | `detail` | Evidence | Container detail: evidence timeline | Core of the product. Every event shows who reported it and when, so it can be defended. | `terms`, `invoice` | Separating verified `Reported` events from dashed `Inferred` events; auditable math. |
| 10 | `terms` | Evidence | Contract terms | The calculator needs the contract. Entered once and saved as a reusable template. | `detail` | Exposing the dispute-critical "clock starts at" rule in plain language. |
| 11 | `invoice` | Check | Upload invoice | Get charges into the system. Extraction is assisted; a person reviews every field. | `check` | Highlighting low-confidence extraction (`Check: $55?`) instead of guessing. |
| 12 | `check` | Check | Invoice check results | The value moment: which charges are wrong, why, and what evidence supports it. | `dispute`, `detail` | Explicit billed-vs-calculated delta + honest `Review` state for missing tariffs. |
| 13 | `dispute` | Dispute | Dispute package (draft) | Ready-to-send package. AI drafts the text; user edits and approves. | `sendconfirm` | Clear `AI draft, editable` boundary + auto-attached evidence list. |
| 14 | `sendconfirm` | Dispute | Confirm before sending | The explicit approval gate. The exact version sent is stored. | `cases` | Hard safety stop with checklist before emailing an external carrier. |
| 15 | `cases` | Dispute | Case tracker | Know where every dispute stands and what was recovered. Also drives billing. | `alerts`, `billing` | Lightweight Kanban + inline outcome entry that ties directly to revenue. |
| 16 | `alerts` | Operate | Alerts and settings | Alerts are the daily habit. Keep them few and tied to money or deadlines. | `billing` | Preventing alert fatigue via per-carrier stale thresholds + email preview. |
| 17 | `billing` | Operate | Billing | Trust. Every recovery fee line points back to a won case with its evidence. | `dash` | Itemized proof links + explicit "Not charged" box for non-disputed refunds. |

---

## Five Craft Patterns Worth Copying

### 1. Value Before Signup (`01` → `04` → `05`)
Instead of gating the landing page behind "Sign up" or "Book a demo", DaysDue models an async manual audit (`audit` → `confirm` → `report`). Notice screen `03` (`confirm`) explicitly resists pushing account creation — it sets delivery expectations and offers signup only as a soft text link. Screen `04` (`report`) earns the signup by showing real money at stake with an evidence link on every row.

### 2. Graceful Partial Intake (`06` → `07` → `08`)
Real users bring messy spreadsheets. Screen `07` (`add`) refuses to treat bulk CSV upload as all-or-nothing: valid rows show `Ready`, ambiguous rows get an inline `Pick carrier` dropdown (`Needs carrier`), malformed rows show `Invalid`, and the primary button lets the user immediately click **`Start tracking 2 containers`** without being blocked.

### 3. Verifiable Provenance (`09` → `10`)
Screen `09` (`detail`) is the product's trust engine. Rather than merging events into a single opaque timeline, it pairs solid `Reported` dots (with timestamp, received time, and feed source) against a dashed `.ev.inf` `Inferred` dot (`chip('Inferred', 'inf')`). The adjacent Free Time card includes a `"Show steps"` audit link and an `Edit terms` trigger to the modal (`10`).

### 4. AI Honesty & Explicit Approval Gate (`11` → `14`)
Across four screens, the flow draws a sharp boundary around automation:
- `invoice` marks uncertain OCR numbers (`Check: $55?`) instead of pretending certainty.
- `check` adds a `Review` row when a tariff is missing rather than fabricating a calculation.
- `dispute` tags the letter `AI draft, editable` and pairs it with attached evidence chips.
- `sendconfirm` inserts a dedicated modal gate with three checkboxes and a summary of recipient, subject, and attachment count before anything leaves the company.

### 5. Habit Loop & Self-Auditing Billing (`15` → `17`)
Many prototypes stop at the core action (`14`). DaysDue finishes the business loop: tracking outcomes (`cases`), staying alert to deadlines (`alerts` with an inline email preview), and closing trust at invoice time (`billing`, where every recovery fee links back to its case and uncharged carrier refunds are explicitly listed).

---

## Anatomy of One High-Signal Screen

Notice how `why`, `notes` (1-to-1 with `P(1)..P(3)`), `ask`, and `data-go` reinforce each other on `sendconfirm`:

```js
{
  id: 'sendconfirm',
  group: 'Dispute',
  title: 'Confirm before sending',
  url: 'app.daysdue.com/cases/new/confirm',
  refs: ['F7'],
  why: 'The explicit approval gate. The exact version sent is stored.',
  notes: [
    ['Checklist', 'Evidence attached, amount correct, recipient correct. All must be ticked.'],
    ['Summary of what leaves', 'Recipient, subject, attachments, amount.'],
    ['Send', 'Stores this exact version and creates the case.']
  ],
  ask: [
    'Does this feel like a safe last check?'
  ],
  go: ['cases'],
  html: () => modal(
    'Send dispute to the carrier?',
    `<div class="pr">${P(1)}
       <p>${cb(true, 'Evidence attached')}</p>
       <p>${cb(true, 'Amount is $240')}</p>
       <p>${cb(true, 'Recipient is correct')}</p>
     </div>
     <div class="box pr">${P(2)}
       To: demurrage@carrier.example<br>
       Subject: Dispute INV-1042<br>
       Attachments: 3
     </div>
     <div class="flex mt">
       ${btn('Send now', 'cases', 'pri')}
       ${btn('Back to edit', 'dispute', 'ghost')}
       <span class="pr">${P(3)}</span>
     </div>`,
    `<div class="pad">${bars(8)}</div>`
  )
}
```

Why this works:
- **`why`** explains the architectural rule (*exact version sent is stored*), not just "Confirmation modal."
- **`notes`** explain the *constraint* behind each UI piece (*All must be ticked*, *Stores this exact version*), never echoing the button text.
- **`ask`** tests an emotional/behavioral threshold (*Does this feel like a safe last check?*) that stakeholders can debate immediately.
- **Both exits work**: `Send now` advances to `cases`; `Back to edit` returns safely to `dispute`.

---

## Adapting This Spine to Any Idea

Map your own product idea onto the same 7 questions to draft a complete screen list in 5 minutes:

1. **Public**: How can a stranger see concrete value in 5 seconds without signing up?
2. **Onboarding**: What is the absolute minimum setup to reach an actionable empty state?
3. **Intake / Setup**: How do real users bring messy existing data in (single + bulk/partial)?
4. **Core Record**: What is the atomic unit of truth, and how do you prove where its data came from?
5. **Check / Value Moment**: Where does the product catch a problem, answer a question, or save time/money?
6. **Action / Gate**: What irreversible action follows, and what confirmation makes it safe?
7. **Operate / Trust**: What brings the user back weekly, and how do they audit outcomes or charges?
