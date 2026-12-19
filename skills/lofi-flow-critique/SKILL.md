---
name: lofi-flow-critique
description: Audit product ideas, specs, and lo-fi user flows by building screen anatomy pins, exposing missing flows and edge states, reducing user friction, and writing falsifiable review questions. Use when critiquing a user flow, discovering missing screens or dead ends, annotating wireframes, reducing onboarding or conversion friction, or reviewing a prototype before engineering.
license: MIT
metadata:
  author: thisuxhq
  version: "1.0.0"
---

# Lo-Fi Flow Critique

Stress-test a product idea, PRD, or lo-fi user flow before writing production UI. Expose hidden operational screens, strip away user friction, pin the product reasoning behind every key UI zone, and turn open bets into falsifiable review questions.

## Choose a Mode

- **Mode A — Annotate & Stress-Test a Lo-Fi Flow**: Use when a `screens.js` prototype (from `lofi-user-flow`) exists or is being authored. Audit the flow, add missing screens/states, sharpen `why`, `notes` + `P(1)..P(k)`, `refs`, `go`, and `ask`, and validate strict pin and link parity.
- **Mode B — Standalone Flow & Friction Critique**: Use when reviewing a raw product idea, PRD, wireframe deck, user journey, or live app without generating HTML yet. Run the 7-Lens Friction Rubric and deliver a structured Gap & Friction Report with concrete screen additions, revisions, and stakeholder questions.

## Mode A: Annotate & Stress-Test a Lo-Fi Flow

1. **Walk the flow end to end.** Read `screens.js` (plus any PRD or notes) from index `0` to the final operating screen. Trace every `go` exit, `[data-go]` click target, group transition, and requirement `refs`.
2. **Audit with the 7-Lens Rubric.** Read [references/friction-rubric.md](references/friction-rubric.md) and scan for missing states, intake contradictions, trust/provenance gaps, unguarded irreversible actions, dead ends, and mobile ergonomics problems.
3. **Add missing screens before polishing copy.** When the flow skips an inevitable real-world state—first-visit empty state, partial/invalid bulk import recovery, low-confidence extraction check, explicit approval gate, stale-data warning, or transparent billing—insert or split screens in `screens.js` and wire `[data-go]` and `go`.
4. **Sharpen every screen's anatomy.** Read [references/anatomy-pinning.md](references/anatomy-pinning.md) and ensure every entry in `SCREENS` satisfies the exact contract:

```js
{
  id: 'check',
  group: 'Check',
  title: 'Invoice check results',
  url: 'app.example.com/invoices/INV-1042',
  refs: ['F6', 'F3'], // PRD / story IDs covered by this screen
  why: 'The value moment: which charges are wrong, why, and what evidence supports it.',
  notes: [
    ['Summary banner', 'How many items flagged and total at stake so users triage immediately.'],
    ['Reported vs calculated', 'Side-by-side delta makes the discrepancy auditable without spreadsheets.'],
    ['Needs review', 'Unclear cases are flagged honestly rather than silently guessed.'],
  ],
  ask: [
    'Would you act on this row without calling support?',
    'Is "needs review" trustworthy or annoying?',
  ],
  go: ['dispute', 'detail'],
  html: () => `...` // renders P(1)..P(notes.length) inside .pr wrappers
}
```

5. **Write falsifiable `ask` questions.** Read [references/review-questions.md](references/review-questions.md) and give each screen 1–2 pointed questions ("Check while reviewing") that force a concrete yes/no or behavioral decision.
6. **Validate structure and graph integrity.** Verify strict 1-to-1 parity between rendered `P(1)..P(k)` and `notes[0..k-1]`, valid `go` / `[data-go]` targets, and zero unreachable screens. When `lofi-user-flow`'s CLI is installed, run:

```sh
node "<lofi-user-flow-dir>/scripts/lofi-flow.mjs" validate <flow-dir> --strict
```

## Mode B: Standalone Flow & Friction Critique

1. **Map the journey spine.** Identify the entry trigger, primary user, platform(s) (`web`, `mobile`, or mixed), and shortest path from first impression to recurring habit.
2. **Evaluate across all 7 Lenses.** Read [references/friction-rubric.md](references/friction-rubric.md) and inspect every step through:

| # | Lens | Core Check |
| :--- | :--- | :--- |
| 1 | **First-5-Seconds & Value Clarity** | Are pain, promise, and the single next action obvious without jargon? |
| 2 | **Intake Friction & Abandonment Traps** | Any premature signup wall, redundant field, optional/required contradiction, or all-or-nothing upload? |
| 3 | **Missing Lifecycle & Edge States** | Are empty, pending, partial, stale-data, zero-result, role-handoff, and offline/retry states covered? |
| 4 | **Trust, Provenance & AI Honesty** | Are verified facts separated from inferred/AI guesses, with low-confidence flags and "show the math"? |
| 5 | **Irreversible Action & Approval Gates** | Do external sends, charges, deletions, or disputes require an explicit checklist + stored snapshot? |
| 6 | **Navigation Continuity & Dead Ends** | Does every screen have a clear exit, consistent nav, escape hatch, and return-habit loop? |
| 7 | **Mobile & Context-of-Use Ergonomics** | Do thumb zones, cards/sheets, and short forms fit real small-screen or field usage? |

3. **Surface hidden screens.** Run the "Hidden Screens Almost Everyone Forgets" checklist in [references/friction-rubric.md](references/friction-rubric.md). Recommend concrete new screens (with `id`, `group`, `why`, and entry/exit triggers) instead of generic advice.
4. **Classify every finding by severity:**
   - **Blocker** — Contradiction, dead end, unguarded irreversible action, or broken provenance. Fix before building.
   - **High Friction** — Drop-off trap, premature wall, or unrecoverable intake error. Fix in this revision.
   - **Missing State** — Inevitable real-world state absent from the happy path. Add screen or inline state.
   - **Hypothesis to Test** — Unproven product bet (pricing, calculator trust, review tolerance). Convert into a falsifiable `ask` question.
5. **Deliver the Gap & Friction Report.** Follow the template in [references/review-questions.md](references/review-questions.md), including anatomy upgrades (`why`, 3–6 product-reasoning pins, `ask` questions) for the highest-risk screens. If the user wants to click through the revised flow, hand off to `lofi-user-flow` (and `lofi-wireframe-kit` for sketch primitives).

## Non-Negotiable Critique Rules

- **3–6 pins per screen, product reasoning only.** Every pin must explain *why* a zone exists, its boundary/tradeoff, or *what breaks without it*. Never echo button labels ("Submit: goes next") or re-pin persistent navigation already explained on the first app screen. Pin intentional omissions when deferring a step reduces friction (e.g., `"Invite teammates (later)"`).
- **Strict pin parity and scan order.** Order pins in visual scan sequence (primary intent → action → proof/context → secondary/escape). Render `P(1)..P(k)` inside `.pr` wrappers adjacent to their exact UI zones—no gaps, duplicates, or dangling pins.
- **Separate facts, assumptions, and hypotheses.** Keep verified spec/observed facts distinct from unstated assumptions and open hypotheses (sample numbers, tentative pricing, AI accuracy). Label hypotheses plainly in `notes` and test them in `ask`.
- **High-impact friction over cosmetic nitpicks.** Ignore colors, fonts, alignment, and visual polish during lo-fi review. Spend 100% of critique budget on comprehension, abandonment, missing states, trust, approval safety, navigation, and mobile ergonomics.
- **Falsifiable questions only.** Replace vague prompts ("Does this look good?") with pointed behavioral tests ("Is 'optional upload' a mistake? Audits cannot start without it.").

## Pre-Delivery Self-Check

- [ ] Every screen has a single-job `why` sentence (split overloaded screens).
- [ ] Every screen has 3–6 product-reasoning `notes` matching `P(1)..P(k)` strictly (Mode A) or concrete anatomy upgrades (Mode B).
- [ ] Hidden operational states (empty, partial/invalid intake, stale/uncertain data, approval gate) have been checked and either added or explicitly noted as out of scope.
- [ ] Facts, assumptions, and hypotheses are clearly separated; no placeholder proof is presented as real data.
- [ ] Every `ask` question is falsifiable and tied to a concrete user or stakeholder decision.

## Reference Guides

- [references/anatomy-pinning.md](references/anatomy-pinning.md) — Surgical `why` statements, weak-vs-strong `notes` rewrites, visual scan pin ordering, strict `P(n)` parity, and `refs` traceability.
- [references/friction-rubric.md](references/friction-rubric.md) — Full 7-Lens Flow Discovery & Friction Rubric, severity rubric, and "Hidden Screens Almost Everyone Forgets" checklist.
- [references/review-questions.md](references/review-questions.md) — Five falsifiable `ask` patterns, bad-vs-good rewrites, stakeholder targeting, and the Mode B standalone Critique Report template.
