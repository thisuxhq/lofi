# User Flow Patterns & Hidden-State Discovery

Most product specs only describe the happy path. A great lo-fi user flow maps the full lifecycle and exposes the operational friction, trust boundaries, and edge states where real users stall.

Use these five domain blueprints to structure `SCREENS[]` groups and spot missing screens before prototyping.

---

## 1. B2B SaaS Operational Workflow (`web`)

Best for workflow software, financial/ops tools, compliance platforms, and analytics workspaces.

| Phase (`group`) | Typical Screens | Friction / Risk to Expose |
| --- | --- | --- |
| **Public** | Landing + concrete value calculator → Low-friction request/demo-free intake → Receipt/expectation screen → Sample or delivered value report | Can a buyer see concrete value before creating an account? Are pricing/caveats honest? |
| **Onboarding** | Minimal workspace creation → First-visit empty dashboard with 3-step setup checklist | Does a new user know the exact first click without a product tour? |
| **Setup** | Single + bulk CSV intake with per-row validation → Daily working list with priority/stale indicators | What happens when 2 rows succeed, 1 needs manual mapping, and 1 is invalid? |
| **Core Record** | Detail timeline/record with source provenance → Rules/config modal (save as template) | Can a user audit *where* a number came from and adjust underlying rules? |
| **Action / Gate** | Review/diff screen → Draft output → Explicit confirmation gate | Is there a hard stop before anything leaves the system externally? |
| **Operate** | Status tracker (Kanban/queue) → Alerts & thresholds with message preview → Transparent billing | What brings the user back tomorrow, and can finance approve the bill without asking questions? |

---

## 2. Consumer Mobile App (`mobile`)

Best for habit apps, social/utility apps, booking/delivery, personal finance, and field tools.

| Phase (`group`) | Typical Screens | Friction / Risk to Expose |
| --- | --- | --- |
| **First Open** | Value promise + immediate guest/try-it path → Lightweight sign-in (only when saving state) | Does the app force account creation before proving utility? |
| **Empty Home** | Mobile tab-bar home (zero state with one primary thumb-zone CTA) | Is the empty state actionable rather than a blank screen? |
| **Core Capture** | Bottom sheet (`sheet()`) for quick creation or filter → Detail screen with push-style top bar | Can the primary action be completed one-handed without nested modals? |
| **Edge & Recovery** | Offline/sync-pending banner + retry → Permission denied / fallback screen | What happens on flaky cell networks or when the user taps "Don't Allow"? |
| **Habit Loop** | Notification preferences with push preview → History / progress summary | Are notifications rare, specific, and worth keeping enabled? |

---

## 3. Two-Sided Marketplace / Onboarding (`web` or mixed `mobile` + `web`)

Best for booking platforms, freelance networks, B2B supply exchanges, and peer-to-peer commerce.

| Phase (`group`) | Typical Screens | Friction / Risk to Expose |
| --- | --- | --- |
| **Discovery** | Search/browse with real filters → Listing detail with trust signals & fees upfront | Are hidden fees or availability caveats revealed before checkout? |
| **Supply Intake** | Guided listing draft → Verification / KYC partial state ("2 of 3 docs approved") | Can a seller save a draft and see exactly why verification is pending? |
| **Transaction** | Checkout / booking review → Explicit cancellation & policy confirmation → Booking confirmed | Does the buyer understand refund windows before paying? |
| **Fulfillment** | Active order status tracker (buyer mobile + seller web if mixed) → Issue / dispute intake | What happens when a delivery is late, damaged, or disputed? |
| **Settlement** | Payout breakdown showing gross, platform fee, holds, and net | Can a seller reconcile every payout line without contacting support? |

---

## 4. AI Human-in-the-Loop Approval Flow (`web` or `mobile`)

Best for document extraction, coding/writing assistants, support triage, claims review, and automated outreach.

| Phase (`group`) | Typical Screens | Friction / Risk to Expose |
| --- | --- | --- |
| **Input** | Upload / trigger screen with manual fallback | Can a user proceed manually if upload or auto-ingest fails? |
| **Extraction Review** | Structured review table highlighting low-confidence fields (`chip('Check: $55?', 'warn')`) | Does the UI flag uncertainty instead of silently guessing? |
| **Comparison / Proof** | Side-by-side diff or calculated-vs-claimed table with plain-language reason + `"Needs review"` bucket | Can a reviewer verify the AI's reasoning against source evidence in one click? |
| **Editable Draft** | AI-generated output clearly tagged (`chip('AI draft, editable', 'inf')`) + attached sources | Is it obvious what the AI wrote vs. what came from verified records? |
| **Approval Gate** | Explicit confirmation modal/sheet with required checklist + exact recipient/payload preview | Does the system guarantee nothing is sent or executed without human sign-off? |
| **Outcome Loop** | Case/run tracker capturing real-world outcome (accepted, edited, rejected) | How does the user record outcomes and feed corrections back? |

---

## 5. Admin / Ops Triage Workflow (`web`)

Best for internal tools, moderation queues, incident response, and support consoles.

| Phase (`group`) | Typical Screens | Friction / Risk to Expose |
| --- | --- | --- |
| **Queue** | Filterable triage table with SLA countdown and stale/assigned badges | Can an operator spot the single most urgent item in under 3 seconds? |
| **Investigation** | Record detail with chronological audit timeline + raw source links | Are automated actions and human overrides visually distinct? |
| **Remediation** | Action modal with blast-radius preview (affected users/records) + reason code | Can an operator tell *how many* records will change before confirming? |
| **Escalation** | Role/permission boundary screen ("Requires Finance Approver") + handoff link | What happens when the current operator lacks permission to finish? |
| **Configuration** | Alert thresholds / routing rules with live example preview | Do rule changes clearly show who will be notified and how often? |

---

## The Hidden-Screens Discovery Matrix

Before finalizing your `SCREENS[]` list, scan this checklist. Most specs omit at least 3 of these — adding them in lo-fi prevents expensive rework later.

| Hidden State | What Breaks Without It | How to Model in Lo-Fi |
| --- | --- | --- |
| **First-visit empty state** | New users land on blank tables or fake sample data they confuse for real records. | Dashboard with `0` stats + numbered `.step` checklist wired via `data-go`. |
| **Partial / invalid bulk input** | One bad row aborts a 50-row CSV upload and forces users to start over. | Table showing `Ready` (`ok`), inline fix (`Needs carrier`, `warn`), and `Invalid` (`bad`), plus a CTA that proceeds with valid rows (`Start tracking 2 items`). |
| **Reported vs. inferred provenance** | Users lose trust when guesses or AI inferences look identical to verified source events. | Use `chip('Reported', 'ok')` alongside dashed `.ev.inf` and hatched `chip('Inferred', 'inf')` or `chip('AI draft, editable', 'inf')`. |
| **Low-confidence / needs review** | Silently guessing creates costly downstream errors; hiding uncertainty erodes credibility. | Highlight uncertain cells with `chip('Check: ...', 'warn')` and explicit `Review` status rows. |
| **Irreversible approval gate** | Users hesitate to click primary buttons if they fear accidental sends or charges. | Dedicated `modal()` or `sheet()` screen with `cb(true, ...)` checklist and exact summary of what leaves. |
| **Stale / delayed upstream data** | Users assume "no alerts" means "everything is fine" when an integration actually stopped syncing. | `chip('Stale 52h', 'bad')` on list rows + configurable threshold table in Settings/Alerts. |
| **Offline / failed retry (mobile)** | Taps silently vanish or lose form input on weak mobile networks. | `.banner.warn` showing queued/offline state, retained draft preview, and explicit `Retry now` button. |
| **Trust & billing transparency** | Finance blocks renewals or users distrust success-fee/usage charges. | Itemized invoice table linking each charge (`data-go`) back to its underlying record, plus an explicit *"Not charged"* box. |

## Right-Sizing Guide

- **Focused feature (3–6 screens)**: Entry trigger → Happy path → Edge/empty/validation state → Confirmation/result.
- **Core MVP (8–12 screens)**: Value entry → Onboarding/empty → Core input → Core view → Action/gate → Status tracker.
- **Full product lifecycle (12–20 screens)**: Add public acquisition/proof, rules/templates, alerts/habit loop, and billing/admin trust screens.

Keep every screen focused on **one decision or state transition**. If a screen has more than 6 anatomy pins, it is almost always two screens crammed together — split it.
