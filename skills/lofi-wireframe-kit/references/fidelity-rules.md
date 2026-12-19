# Fidelity Rules & Lo-Fi Craft Discipline

The goal of a lo-fi wireframe is **decision clarity**, not visual beauty. Apply **selective fidelity**: high fidelity where users read, judge, trust, or commit; low fidelity where decoration distracts.

---

## 1. Selective Fidelity: What Must Be Real vs. What Stays Sketchy

| Element | Fidelity | Good Example | Bad Example (Avoid) |
|---|---|---|---|
| **Page headline & promise** | **Real** | `"Stop paying demurrage you don't owe."` | `"Hero Headline Goes Here"` |
| **Primary & secondary CTAs** | **Real** | `Start tracking 2 containers`, `Back to edit` | `Submit`, `Next`, `Button 1` |
| **Form labels & sample values** | **Real** | `Clock starts at: [Available for pickup v]` | `Field 1`, `Select option` |
| **Status & error badges** | **Real** | `Stale 52h`, `Needs carrier`, `Tariff not on file` | `Warning`, `Error`, `Status` |
| **Decision numbers & dates** | **Real** | `$240 at stake`, `2 days left`, `$136.00` | `$XX.XX`, `N days`, `00/00/00` |
| **Consent & approval copy** | **Real** | `"Nothing is sent to carriers without your approval."` | `bars(2)` next to a checkbox |
| **Secondary marketing blurbs** | **Sketchy** | `bars(2)` under a real `<h4>` subhead | 60-word paragraphs or Lorem Ipsum |
| **Photos, maps, avatars** | **Sketchy** | `ph(140, 'Terminal map')` | Stock photos, SVG art, emojis as UI icons |
| **Dimmed modal/sheet backdrops** | **Sketchy** | `<div class="pad">${bars(8)}</div>` | Re-rendering an entire complex screen twice |

**Rule of thumb:** If changing the text could change a user's trust, comprehension, or click decision, write real domain copy. If it is only showing visual weight or rhythm, use `bars()` or `ph()`.

---

## 2. Provenance & AI Honesty (`.inf` Hatched Convention)

Never visually merge verified facts with guesses, estimates, or AI-generated outputs. In this kit, **uncertainty has its own texture**:

- **Verified / reported data:** solid `.chip.ok` (`Reported`, `Verified`, `Matched`), solid timeline dot (`.tl .ev`), plain white `.box`/`.card`.
- **Inferred / AI-drafted / uncertain data:** diagonal-hatched `.chip.inf` (`Inferred`, `AI draft, editable`, `Estimated`), dashed timeline dot (`.tl .ev.inf`), `.banner.inf`, and explicit caveat text (`"Outcomes depend on carrier response"`, `"Editable before sending"`).
- **Low-confidence extraction:** use `.chip.warn` (`Check: $55?`, `Review`) rather than silently auto-filling a guessed number.

### Before vs. After (AI & Provenance)

- **Bad (hides uncertainty):**
  `Available for pickup — 05 Nov 11:00` (looks identical to carrier-reported events) and `Send AI dispute` button that fires immediately.
- **Good (makes provenance explicit):**
  `Available for pickup` + `chip('Inferred', 'inf')` on `.ev.inf` explaining `"no hold flag after discharge"`, paired with `chip('AI draft, editable', 'inf')` on the editable `.letter` and an explicit `modal()` approval checklist before sending.

---

## 3. Color Discipline

Color in a lo-fi wireframe carries meaning — never decoration:

1. **Orange (`--hi: #e8590c`, `--hi-bg: #fff0e6`) is strictly meta-layer.**
   It belongs exclusively to numbered annotation pins (`P(n)`), clickable hotspot outlines (`body.hot`), row hover highlights (`tr[data-go]:hover`), and viewer navigation chrome. Never style a brand header, hero button, or decorative badge with `--hi`.
2. **Primary actions inside screens use ink (`--ink: #26241f`).**
   Use `.btn.pri` (one per screen or clear focal zone) so primary hierarchy is unmistakable in monochrome.
3. **Semantic tints (`--ok`, `--warn`, `--bad`) are reserved for state.**
   Use them on `.chip`, `.banner`, and `tr.flag` so a reviewer can scan a dense screen and instantly locate risk, blockers, or verification status.
4. **Sticky yellow (`.note`) is for author/reviewer context.**
   Use `note(...)` sparingly to flag an open product assumption directly on canvas.

---

## 4. Ten Hi-Fi Creep Anti-Patterns (And How to Fix Them)

| Anti-Pattern | Why It Hurts the Critique | Lo-Fi Fix |
|---|---|---|
| **1. Lorem Ipsum** | Masks broken information hierarchy and hides awkward copy lengths. | Real copy for headings/labels/warnings; `bars()` for body rhythm. |
| **2. Custom brand colors & gradients** | Shifts stakeholder review from flow friction to visual taste. | Stick strictly to `--paper`, `--ink`, `--soft`, and semantic status chips. |
| **3. Using `--hi` orange inside the product UI** | Collides with annotation pins and hotspot outlines, breaking scanability. | Use `.btn.pri` (`--ink`) for primary buttons and `.chip.warn`/`.bad` for alerts. |
| **4. Stock photos & decorative SVG icons** | Wastes time and creates false polish. | Use `ph(h, 'Descriptive label')` and crisp text labels. |
| **5. Generic CTA labels (`Submit`, `Save`, `Next`)** | Hides whether an action is reversible or external (e.g., sends an email vs. saves a draft). | Name the exact consequence: `Start tracking 2 rows`, `Send dispute ($240)`, `Save draft`. |
| **6. Perfect happy-path tables only** | Hides how the UI behaves when data is stale, partial, invalid, or missing. | Include at least one `.warn`, `.bad`, `.flag`, or `.inf` row in realistic tables. |
| **7. Shrinking desktop layouts into mobile** | Produces unusable multi-column tables and cramped sidebars on 390px viewports. | Switch to `mobileApp()`, stacked `.card` rows, `.btn.pri.full`, and `sheet()`. |
| **8. Dark mode or glassmorphism CSS overrides** | Violates paper-and-ink unity and reduces contrast for print/review. | Never override `:root` tokens or add `backdrop-filter` / soft blur shadows. |
| **9. Over-pinning (> 7 pins per screen)** | Turns the screen into visual noise and buries the 3–5 decisions that matter. | Cap at **3–6 pins per screen**; group related controls under one `.pr` wrapper. |
| **10. Inline CSS layout hacks** | Fragile across viewport widths and inconsistent with other screens. | Use kit primitives (`.grid2`, `.grid3`, `.split`, `.flex`, `.sp`, `.pad`, `.mt`, `.mt2`). |

---

## 5. Quick Pre-Delivery Visual Restraint Check

Before marking any wireframe screen done, verify:
- [ ] Every headline, button label, field label, status chip, and warning uses real domain copy (zero Lorem Ipsum).
- [ ] Non-critical paragraphs use `bars()` and images/media use `ph(h, 'label')`.
- [ ] `--hi` (`#e8590c`) appears **nowhere** in custom inline styles inside screen HTML.
- [ ] Any AI-generated, estimated, or inferred item is marked with `.inf` (`.chip.inf`, `.ev.inf`, or `.banner.inf`).
- [ ] Every screen has one clear visual hierarchy (one `.btn.pri` focal action, consistent shell).
- [ ] Mobile screens (`frame: 'mobile'`) use `mobileApp()` / `sheet()`, single-column stacks, and `.btn.pri.full` — no desktop tables or sidebars.
- [ ] Pins `P(1)..P(k)` sit cleanly on `.pr` or positioned primitives without overlapping text or colliding corners.
- [ ] Every `data-go` attribute points to a real screen `id`.
