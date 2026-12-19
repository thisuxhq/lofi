# Review Questions & Critique Report Guide

Anatomy `notes` explain what the flow assumes; `ask` questions ("Check while reviewing") force reviewers to confirm or falsify those assumptions. A great review question turns a polite walkthrough ("looks nice!") into a product decision that saves weeks of rework.

---

## 1. Rules for Writing `ask` Questions

- **1–2 questions per screen** (3 max on a pivotal decision screen). Fewer, sharper questions get real answers; 5+ questions get skipped.
- **Make every question falsifiable.** A reviewer should be able to answer "yes", "no", or name the exact point of failure.
- **Anchor to a concrete behavior or threshold:** five-second comprehension, willingness to act without calling support, abandonment trigger, trust threshold, or approval readiness.
- **Target the riskiest bet on *that* screen.** Do not ask generic polish questions—ask the question whose "no" answer would force you to redesign the screen.

---

## 2. Five Falsifiable Question Patterns

### Pattern A: Comprehension & 5-Second Probes
Test whether the user grasps the offer, terminology, or next step without a narrator explaining the screen.
- *"Is the audit offer clear within five seconds?"*
- *"Is step 1 obviously the next click?"*
- *"Is the start-event choice understandable to a non-expert?"*
- *"Can a first-time user tell what happens in the next 48 hours without emailing support?"*

### Pattern B: Abandonment & Friction Probes
Expose hidden drop-off triggers, contradictory field rules, or forms that ask too much too soon.
- *"Is anything here a reason to abandon the form?"*
- *"Is 'optional upload' a mistake? Audits cannot start without it."*
- *"Can you reach the dashboard in under a minute?"*
- *"Is it clear what to do with a row that needs a carrier?"*
- *"Would a field user fill out all 4 inputs on a phone while standing at the dock?"*

### Pattern C: Trust, Provenance & AI-Honesty Probes
Challenge whether users believe calculated outputs, inferred states, or AI-generated content—and whether honesty builds trust or creates annoyance.
- *"Does the calculator feel believable without real data?"*
- *"Is the headline number honest enough to trust?"*
- *"Is the difference between reported and inferred obvious?"*
- *"Would you trust extracted numbers without checking them?"*
- *"Is 'needs review' trustworthy or annoying?"*

### Pattern D: Decision & Actionability Probes
Verify that the screen gives enough context for the user to actually act without leaving the product or opening another tool.
- *"Can you spot the one container that needs action today?"*
- *"Would you act on this row without calling us?"*
- *"Would you send this letter with only a light edit?"*
- *"Can you tell in seconds which case needs a follow-up?"*

### Pattern E: Safety, Governance & Stakeholder Probes
Test approval gates, external accountability, notification fatigue, and handoffs to secondary stakeholders (finance, legal, managers).
- *"Does this feel like a safe last check?"*
- *"Could finance approve this invoice without asking you anything?"*
- *"Would you turn any of these alerts off?"*
- *"Would you show this timeline to a carrier?"*

---

## 3. Bad vs. Good `ask` Questions

| Weak `ask` (too vague — invites "looks fine") | Strong `ask` (falsifiable — forces a decision) | Why it works |
| :--- | :--- | :--- |
| "Does the landing page look good?" | "Is the audit offer clear within five seconds?" | Sets an explicit time-to-comprehension bar. |
| "Is the form easy to use?" | "Is 'optional upload' a mistake? Audits cannot start without it." | Calls out a real product contradiction directly. |
| "What do you think of the AI extraction?" | "Would you trust extracted numbers without checking them?" | Tests the automation vs. human-in-the-loop boundary. |
| "Are the alerts helpful?" | "Would you turn any of these alerts off?" | Surfaces noise/fatigue faster than asking what is helpful. |
| "Does the billing page make sense?" | "Could finance approve this invoice without asking you anything?" | Anchors to the real downstream approver and zero-back-and-forth bar. |
| "Is the confirmation modal okay?" | "Does this feel like a safe last check?" | Probes emotional & operational safety before an irreversible send. |
| "Is the table clear?" | "Can you spot the one item that needs action today?" | Tests visual hierarchy against the screen's actual daily job. |

---

## 4. Matching Questions to the Reviewer

Tailor `ask` questions to whoever will walk through the flow:
- **Founders & PMs:** Value clarity, scope deferrals, pricing/conversion hypotheses, optional-vs-required contradictions.
- **Target End Users / Domain Experts:** Jargon check, realistic data fidelity, willingness to act without calling support, alert fatigue, mobile field usability.
- **Approvers (Finance / Legal / Ops):** Auditability ("show the math"), external shareability, approval gate completeness, billing transparency.
- **Engineering:** Data provenance boundaries (reported vs. inferred), stale-data thresholds, partial-failure handling, immutable sent snapshots.

---

## 5. Standalone Flow & Friction Critique Report Template (Mode B)

Use this Markdown structure when critiquing a product idea, PRD, wireframe deck, or existing app without generating `screens.js` yet:

```markdown
# Flow & Friction Critique: <Product / Feature Name>

**Scope:** <Idea / PRD / Existing Flow> · **Platform:** <Web / Mobile / Mixed> · **Primary User:** <Role>
**Core Spine:** <Entry> → <Intake/Setup> → <Core Value Moment> → <Action/Commit> → <Operating Loop>

## 1. Executive Verdict
- **Strongest part of the flow:** <1 sentence>
- **Top 3 risks before engineering:**
  1. **[Blocker / High Friction]** <Risk + concrete consequence>
  2. **[Blocker / High Friction]** <Risk + concrete consequence>
  3. **[Missing State / Hypothesis]** <Risk + concrete consequence>

## 2. Facts, Assumptions & Open Hypotheses
- **Verified / Specified Facts:** <What the PRD or observed product explicitly guarantees>
- **Product Assumptions:** <Unstated behaviors the flow relies on (e.g., users have CSVs ready, carrier APIs update every 24h)>
- **Hypotheses to Test:** <Pricing tiers, ROI calculators, automation trust levels — label explicitly>

## 3. Flow Map & Missing Hidden Screens
| # | Group | Screen / State | Status | Job (`why`) |
| :--- | :--- | :--- | :--- | :--- |
| 01 | Public | Landing page | Existing (Revise) | Get visitor to request the free audit. |
| 02 | Public | Audit request received | **Missing — Add** | Set turnaround expectations without forcing signup. |
| 03 | Onboarding | Dashboard: first visit | **Missing — Add** | Empty state with 3-step setup checklist. |

*(Flag any uncovered PRD requirements or orphan screens here.)*

## 4. Findings by Severity

### Blockers (Must Fix Before Building)
1. **<Short Finding Title>** — *Lens <#>: <Lens Name>* · *Screen: `<id>`*
   - **What fails:** <Exact friction, contradiction, or safety gap>
   - **Fix:** <Concrete screen revision, gate, or state change>

### High Friction (Fix in This Revision)
1. **<Short Finding Title>** — *Lens <#>: <Lens Name>* · *Screen: `<id>`*
   - **What fails:** ...
   - **Fix:** ...

### Missing States (Add to Make Prototype Honest)
1. **<Short Finding Title>** — *Lens <#>: <Lens Name>* · *Insert between `<idA>` → `<idB>`*
   - **Why it happens in reality:** ...
   - **Proposed screen:** `id`, `why`, key zones, and exit `go`.

### Hypotheses to Test (Convert to `ask` Questions)
1. **<Hypothesis>** — *Screen: `<id>`* → **Review question:** *"<Falsifiable question>"*

## 5. Proposed Screen Anatomy Upgrades (Highest-Leverage Screens)
For each of the 2–4 riskiest screens:

### `<screen-id>` — <Screen Title>
- **Why:** <1 plain sentence>
- **Anatomy (in visual scan order):**
  1. **<Zone>** — <Product intent, boundary, or what breaks without it>
  2. **<Zone>** — ...
  3. **<Zone>** — ...
- **Check while reviewing (`ask`):**
  - <Falsifiable question 1>
  - <Falsifiable question 2>

## 6. Stakeholder Review Agenda
The 5–8 sharpest questions to answer before writing production UI:
1. [Founder/PM] ...
2. [Domain User] ...
3. [Finance/Ops] ...
```
