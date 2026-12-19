# Web & Mobile Layout Blueprints

12 desktop web blueprints (`frame: 'web'`) and 6 mobile blueprints (`frame: 'mobile'`) ready to adapt to any product domain. Replace the sample domain copy with real copy for your product, and pair every `P(n)` with a matching `notes` entry.

---

## Part 1: Web Screen Blueprints (`frame: 'web'`)

### 1. Landing Page + Value Calculator
**Job:** Name the pain, prove the math interactively, and drive one primary CTA.

```js
html: () => `${pubnav('Product', ['How it works', 'Pricing', 'FAQ'], btn('Get free audit', 'intake', 'pri sm'))}
<div class="pad">
  <div class="grid2">
    <div class="pr">${P(1)}
      <div class="huge">Stop overpaying on fees you don't owe.</div>
      <p class="muted">We monitor every record, preserve timestamped proof, and draft disputes for your approval.</p>
      <div class="flex pr">${P(2)}${btn('Get your free audit', 'intake', 'pri')}${btn('See how it works', '', 'ghost')}</div>
      <p class="muted mt">No recovery, no success fee.</p>
    </div>
    <div class="card">${P(3)}
      <h4>What would you pay?</h4>
      ${fld('Annual fees paid', '$ 24,000')}
      <div class="flex sp"><span>25% agency fee</span><b>$6,000</b></div>
      <span class="bar d" style="width:100%"></span>
      <div class="flex sp"><span>This product (plan + 15%)</span><b>$3,600</b></div>
      <span class="bar d" style="width:60%"></span>
      <p class="muted">Sample numbers.</p>
    </div>
  </div>
  <div class="grid3 mt2 pr">${P(4)}
    <div class="box"><h4>1. Connect records</h4>${bars(2)}</div>
    <div class="box"><h4>2. We keep the proof</h4>${bars(2)}</div>
    <div class="box"><h4>3. You approve action</h4>${bars(2)}</div>
  </div>
</div>`
```

### 2. Low-Friction Intake Form
**Job:** Collect only what is required to deliver initial value — no premature billing or account wall.

```js
html: () => `${pubnav('Product', ['How it works', 'Pricing'], '')}
<div class="pad" style="max-width:640px;margin:auto">
  <h2 style="margin:0 0 6px;font-size:26px">Request your free audit</h2>
  <p class="muted">Send last quarter's statements. We show which items look disputable.</p>
  <div class="pr">${P(1)}
    <div class="grid2">
      ${fld('Name')}${fld('Work email')}
      ${fld('Company')}${fld('Primary region', 'Select region', 'sel')}
    </div>
    ${fld('Monthly volume', '10–50 items', 'sel')}
  </div>
  <div class="drop pr">${P(2)}Drop statements here or browse<br><span class="mono">PDF, JPG, CSV</span></div>
  <p class="mt pr">${P(3)}${cb(true, 'My files are used only for this audit and nothing is sent externally.')}</p>
  <div class="flex mt pr">${P(4)}${btn('Request audit', 'confirm', 'pri')}</div>
</div>`
```

### 3. Empty Onboarding Dashboard
**Job:** Turn a blank first visit into an unmistakable 1-2-3 setup sequence while anchoring persistent navigation.

```js
html: () => app('Product', NAV, 'Dashboard', `${head('Welcome to Product')}
  <div class="pr" style="margin-bottom:14px">${P(1)}
    <div class="grid3">
      <div class="step" data-go="bulk"><span class="nn">1</span><div><b>Add items</b><br><span class="muted">Single entry or CSV</span></div></div>
      <div class="step" data-go="terms"><span class="nn">2</span><div><b>Set rules</b><br><span class="muted">Thresholds &amp; rates</span></div></div>
      <div class="step" data-go="review"><span class="nn">3</span><div><b>Upload first bill</b><br><span class="muted">We check every line</span></div></div>
    </div>
  </div>
  <div class="grid4 pr">${P(2)}
    <div class="stat">Tracked<div class="v">0</div></div>
    <div class="stat">At risk<div class="v">0</div></div>
    <div class="stat">Open cases<div class="v">0</div></div>
    <div class="stat">Recovered<div class="v">$0</div></div>
  </div>
  <div class="empty mt">${P(3)}
    <h4>Nothing tracked yet</h4>
    <p>Start with step 1 above — your daily queue will appear here.</p>
  </div>`)
```

### 4. Bulk Upload + Per-Row Validation
**Job:** Support both spreadsheet power users and one-off entries, resolving partial/invalid rows inline instead of rejecting the whole file.

```js
html: () => app('Product', NAV, 'Items', `${head('Add items')}
  <div class="tabs pr" style="margin-bottom:12px">${P(1)}<span>Single</span><span class="on">Bulk CSV</span></div>
  <div class="split">
    <div>
      <div class="drop">Drop CSV here <span class="mono">id, type, provider, limit</span><br>${btn('Download template', '', 'sm ghost')}</div>
      <div class="tblwrap mt pr">${P(2)}
        <table class="tbl">
          <tr><th>ID</th><th>Provider</th><th>Result</th></tr>
          <tr><td class="mono">MSKU4812297</td><td>Maersk</td><td>${chip('Ready', 'ok')}</td></tr>
          <tr><td class="mono">BL88421-X</td><td><span class="pr">${P(3)}<span class="input sel" style="display:inline-block;padding:2px 24px 2px 8px;min-height:0">Pick provider</span></span></td><td>${chip('Needs provider', 'warn')}</td></tr>
          <tr class="flag"><td class="mono">CAIU77654</td><td>-</td><td>${chip('Invalid ID', 'bad')}</td></tr>
        </table>
      </div>
    </div>
    <div class="box"><h4>Or add one</h4>${fld('ID type', 'Reference #', 'sel')}${fld('Number')}${fld('Provider', 'Auto-detect', 'sel')}</div>
  </div>
  <div class="flex mt pr">${P(4)}${btn('Start tracking 2 valid rows', 'list', 'pri')}${btn('Cancel', 'list', 'ghost')}</div>`)
```

### 5. Filterable Work-Queue Table
**Job:** Surface urgent deadlines and stale-data warnings so operators spot what needs action today in under 5 seconds.

```js
html: () => app('Product', NAV, 'Items', `${head('Items', btn('Add items', 'bulk', 'pri sm'))}
  <div class="flex pr" style="margin-bottom:10px">${P(1)}
    <div class="input" style="min-width:160px">Search ID</div>
    <div class="input sel" style="min-width:110px">Provider</div>
    <div class="input sel" style="min-width:110px">Status</div>
  </div>
  <div class="tblwrap">
    <table class="tbl">
      <tr><th>ID</th><th>Provider</th><th>Status</th><th>Last update</th><th>Deadline</th><th></th></tr>
      <tr data-go="detail"><td class="mono">MSKU4812297</td><td>Maersk</td><td><span class="pr">${P(2)}${chip('Completed')}</span></td><td>09 Nov 16:20</td><td>${chip('Ended')}</td><td></td></tr>
      <tr data-go="detail" class="flag"><td class="mono">TGHU0098123</td><td>MSC</td><td>${chip('Active')}</td><td>12 Nov 08:05</td><td><span class="pr">${P(3)}${chip('2 days left', 'warn')}</span></td><td><span class="pr">${P(4)}${chip('Stale 52h', 'bad')}</span></td></tr>
    </table>
  </div>`)
```

### 6. Evidence / Activity Timeline + Detail Card
**Job:** Prove *who reported what and when*, separating verified facts from inferred events beside an auditable calculation.

```js
html: () => app('Product', NAV, 'Items', `${head(`MSKU4812297 ${chip('Maersk')}`, btn('Upload bill', 'review', 'pri sm'))}
  <div class="stepper pr" style="margin-bottom:14px">${P(1)}<div class="done">Arrived</div><div class="done">Processed</div><div class="done">Available</div><div class="cur">Completed</div><div>Closed</div></div>
  <div class="split">
    <div class="box"><h4>Evidence timeline</h4>
      <div class="tl">
        <div class="ev pr">${P(2)}<b>Discharged</b> ${chip('Reported', 'ok')}<br><span class="muted">04 Nov 09:30 · received 09:41 · Carrier API</span></div>
        <div class="ev inf pr">${P(3)}<b>Available for pickup</b> ${chip('Inferred', 'inf')}<br><span class="muted">05 Nov 11:00 · No hold flag after discharge</span></div>
        <div class="ev"><b>Completed</b> ${chip('Reported', 'ok')}<br><span class="muted">09 Nov 16:20 · Terminal feed</span></div>
      </div>
    </div>
    <div class="card pr">${P(4)}<h4>Calculation</h4>
      <span class="muted">5 free days, calendar, from Available</span>
      <div class="big mt">Deadline: 10 Nov</div>
      <p>Expected charge: <b>$0</b></p>
      <a class="muted" style="text-decoration:underline">Show calculation steps</a>
      <div class="flex mt">${btn('Edit rules', 'terms', 'sm')}</div>
    </div>
  </div>`)
```

### 7. Modal Form (With Template Reuse)
**Job:** Capture structured configuration without losing context on the underlying record, and save repeat setup as a template.

```js
html: () => modal(
  'Contract rules',
  `<div class="grid2 pr">${P(1)}${fld('Provider', 'Maersk', 'sel')}${fld('Location', 'Chennai', 'sel')}</div>
   <div class="grid2 pr">${P(2)}${fld('Allowance', '5 days')}${fld('Counting', 'Calendar days', 'sel')}</div>
   <div class="pr">${P(3)}<table class="tbl"><tr><th>Tier</th><th>Days</th><th>Rate / day</th></tr><tr><td>1</td><td>1–4</td><td>$60</td></tr><tr><td>2</td><td>5+</td><td>$90</td></tr></table></div>
   <p class="mt pr">${P(4)}${cb(true, 'Save as reusable template for Maersk at Chennai')}</p>
   <div class="flex mt">${btn('Save and recalculate', 'detail', 'pri')}${btn('Cancel', 'detail', 'ghost')}</div>`,
  `<div class="pad">${bars(8)}</div>`
)
```

### 8. Diff / Comparison Review
**Job:** Make discrepancies undeniable by placing claimed vs. calculated values side-by-side with a one-sentence reason and explicit uncertainty handling.

```js
html: () => app('Product', NAV, 'Bills', `${head('Bill INV-1042', chip('Maersk'))}
  <div class="banner bad pr">${P(1)}<b>1 line flagged</b> ($240 at stake) · 1 verified OK · 1 needs manual review.</div>
  <div class="tblwrap mt">
    <table class="tbl">
      <tr><th></th><th>Item</th><th>Billed</th><th>Calculated</th><th>Reason</th><th></th></tr>
      <tr class="flag"><td>${cb(true)}</td><td>Fee A</td><td><span class="pr">${P(2)}4 days</span></td><td>0 days</td><td><span class="pr">${P(3)}Clock started before item was available on 05 Nov.</span></td><td>${chip('Flag', 'bad')}</td></tr>
      <tr><td>${cb(false)}</td><td>Fee B</td><td>2 days</td><td>2 days</td><td>Matches recorded timestamps.</td><td>${chip('OK', 'ok')}</td></tr>
      <tr><td>${cb(false)}</td><td>Handling</td><td>-</td><td>-</td><td><span class="pr">${P(4)}Rate card not on file.</span></td><td>${chip('Review', 'warn')}</td></tr>
    </table>
  </div>
  <div class="flex mt pr">${P(5)}${btn('Build dispute for selected', 'draft', 'pri')}${btn('View timeline', 'detail', 'ghost')}</div>`)
```

### 9. AI-Draft + Human Approval Gate
**Job:** Clearly badge AI-drafted text as editable (`.inf`), bind supporting evidence, and route through an explicit pre-send checklist modal.

```js
// Screen A: Editable draft
html: () => app('Product', NAV, 'Cases', `${head('Dispute draft', `<span class="pr">${P(1)}${chip('AI draft, editable', 'inf')}</span>`)}
  <div class="split">
    <div class="letter pr">${P(2)}
      <p><b>Re: Bill INV-1042, ID MSKU4812297</b></p>
      <p>We dispute 4 days billed on this item. Per the attached timeline, availability began 05 Nov 11:00 and completion occurred 09 Nov — within the 5-day allowance.</p>
      <p>We request a credit of <b>$240</b>.</p>${bars(2)}
    </div>
    <div>
      <div class="box pr">${P(3)}<h4>Attached proof</h4>${chip('Timeline PDF')} ${chip('Math steps')} ${chip('Bill')}</div>
      <div class="box mt pr">${P(4)}<h4>Recipient</h4>${fld('To', 'disputes@provider.example')}</div>
    </div>
  </div>
  <div class="flex mt">${btn('Review and send', 'confirm_send', 'pri')}${btn('Save draft', 'cases', 'ghost')}</div>`)
```
Pair with a `modal()` confirmation screen (`confirm_send`) containing a 3-item `cb(true, ...)` checklist, exact recipient/attachment summary box, and `Send now` vs. `Back to edit`.

### 10. Kanban Tracker + Inline Outcome Recorder
**Job:** Track open work by lifecycle stage and capture final outcomes (including partial wins) right where the operator checks status.

```js
html: () => app('Product', NAV, 'Cases', `${head('Cases', `<span class="pr">${P(4)}${chip('Recovered $380', 'ok')}</span>`)}
  <div class="kan pr">${P(1)}
    <div><h5>Draft</h5><div class="c" data-go="draft">Case #104<br>$1,180</div></div>
    <div><h5>Sent</h5><div class="c pr">${P(2)}Case #102<br>$240 · 2d ago</div></div>
    <div><h5>Won / partial</h5><div class="c">Case #098<br>$380 of $420</div></div>
    <div><h5>Lost</h5></div>
  </div>
  <div class="box mt pr">${P(3)}<h4>Case #102: record outcome</h4>
    <div class="flex">${chip('Won')}${chip('Partial')}${chip('Lost')}<div class="input" style="min-width:130px">Recovered $</div>${btn('Save', '', 'sm pri')}</div>
    <p class="muted mt">Provider replied 14 Nov: "under review." Add note or attachment.</p>
  </div>`)
```

### 11. Alerts & Settings With Live Preview
**Job:** Keep alerts few and tied to real stakes, letting users preview the exact message they will receive before enabling it.

```js
html: () => app('Product', NAV, 'Alerts', `${head('Alerts')}
  <div class="split">
    <div class="box pr">${P(1)}<h4>Notify me when</h4>
      <p>${tgl(true, 'Deadline is 2 days away')}</p>
      <p>${tgl(true, 'Provider feed is stale')}</p>
      <p>${tgl(true, 'A new charge is flagged')}</p>
      <p>${tgl(false, 'Case status changes')}</p>
      <div class="pr mt">${P(2)}<table class="tbl"><tr><th>Provider</th><th>Stale after</th></tr><tr><td>Maersk</td><td>48h</td></tr><tr><td>MSC</td><td>48h</td></tr></table></div>
    </div>
    <div class="box pr">${P(3)}<h4>Email preview</h4>
      <b>Deadline in 2 days</b><br>
      <span class="muted">TGHU0098123 · MSC · Chennai</span>
      ${bars(3)}
      ${btn('Open record', 'detail', 'sm')}
    </div>
  </div>`)
```

### 12. Transparent Billing / Itemized Statement
**Job:** Earn finance approval without a support email by linking every variable fee back to its underlying won case and explicitly listing non-billed items.

```js
html: () => app('Product', NAV, 'Billing', `${head('Invoice: November', btn('Download PDF', '', 'sm ghost'))}
  <div class="box">
    <table class="tbl">
      <tr><th>Line item</th><th>Basis</th><th>Amount</th></tr>
      <tr><td><span class="pr">${P(1)}Starter plan</span></td><td>Monthly</td><td>$79.00</td></tr>
      <tr><td><span class="pr">${P(2)}Case #098 recovery fee</span></td><td>15% of $380 <span class="chip" data-go="cases">view case</span></td><td>$57.00</td></tr>
      <tr><td><b>Total</b></td><td></td><td><b>$136.00</b></td></tr>
    </table>
  </div>
  <div class="box mt pr">${P(3)}<h4>Not charged</h4><span class="muted">$95 refunded automatically without our dispute. $0 fee taken.</span></div>`)
```

---

## Part 2: Mobile Screen Blueprints (`frame: 'mobile'`)

Set `frame: 'mobile'` on each screen (or `defaultFrame: 'mobile'` in `FLOW_META`). Keep copy tight, stack vertically, and keep primary actions full-width in the thumb zone.

### 1. Tab-Bar Home
**Job:** Surface the one urgent count and top 2–3 priority cards above a 4-tab bar.

```js
const MTABS = [['Home', 'm_home'], ['Queue', 'm_list'], ['Alerts', 'm_alerts'], ['Account', 'm_acct']];

html: () => mobileApp('Today', `
  <div class="grid2 pr">${P(1)}
    <div class="stat">At risk<div class="v">2</div></div>
    <div class="stat">Recovered<div class="v">$380</div></div>
  </div>
  <div class="banner warn mt pr">${P(2)}<b>1 feed stale > 48h</b> — check TGHU0098123 before deadline.</div>
  <h4 class="mt">Needs action</h4>
  <div class="card pr" data-go="m_detail">${P(3)}
    <div class="flex sp"><b class="mono">TGHU0098123</b>${chip('2d left', 'warn')}</div>
    <span class="muted">MSC · Discharged · Last update 52h ago</span>
  </div>
  <div class="card mt" data-go="m_detail">
    <div class="flex sp"><b class="mono">MSKU4812297</b>${chip('Flagged $240', 'bad')}</div>
    <span class="muted">Maersk · Ready to draft dispute</span>
  </div>`, MTABS, 'Home', btn('Filter', 'm_filter', 'sm ghost'))
```

### 2. List-to-Detail Push
**Job:** Replace the tab bar with a back link and put the next action at the bottom thumb zone.

```js
html: () => mobileApp(`<a data-go="m_home">&larr;</a> TGHU0098123`, `
  <div class="card pr">${P(1)}
    <div class="flex sp"><b>Deadline: 14 Nov</b>${chip('2d left', 'warn')}</div>
    <span class="muted">MSC · 5 free days · Expected $0</span>
  </div>
  <div class="box mt pr">${P(2)}<h4>Timeline</h4>
    <div class="tl">
      <div class="ev"><b>Discharged</b> ${chip('Reported', 'ok')}<br><span class="muted">12 Nov 08:05 · Terminal feed</span></div>
      <div class="ev inf"><b>Available</b> ${chip('Inferred', 'inf')}<br><span class="muted">Est. 13 Nov · Awaiting confirmation</span></div>
    </div>
  </div>
  <div class="mt pr">${P(3)}${btn('Upload bill to check', 'm_confirm', 'pri full')}</div>
  <div class="mt">${btn('Edit contract rules', 'm_filter', 'ghost full')}</div>`)
```

### 3. Bottom-Sheet Action / Filter
**Job:** Present quick filters or secondary actions without navigating away from the list context.

```js
html: () => sheet(
  'Filter queue',
  `<div class="pr">${P(1)}
     ${fld('Status', 'Needs action', 'sel')}
     ${fld('Provider', 'All providers', 'sel')}
   </div>
   <div class="pr mt">${P(2)}
     <p>${tgl(true, 'Only stale feeds (> 48h)')}</p>
     <p>${tgl(false, 'Include closed items')}</p>
   </div>
   <div class="mt pr">${P(3)}${btn('Show 2 matching items', 'm_home', 'pri full')}</div>
   <div class="mt">${btn('Reset', 'm_home', 'ghost full')}</div>`,
  `<div class="pad">${bars(7)}</div>`
)
```

### 4. Mobile Onboarding / Signup
**Job:** Get to first value in under 60 seconds with a single-column form and clear step indicator.

```js
html: () => mobileApp('Step 1 of 2', `
  <div class="pr">${P(1)}
    <div class="big">Track your first item</div>
    <p class="muted">No credit card needed. Add an ID or skip to explore sample data.</p>
  </div>
  <div class="pr mt">${P(2)}
    ${fld('Work email', 'you@company.com')}
    ${fld('Primary region', 'Select region', 'sel')}
  </div>
  <div class="mt pr">${P(3)}${btn('Continue', 'm_home', 'pri full')}</div>
  <p class="muted mt" style="text-align:center"><a data-go="m_home" style="text-decoration:underline">Explore with sample data</a></p>`)
```

### 5. Mobile Empty / Offline / Retry State
**Job:** Preserve user trust when offline or empty — explain what is cached, what failed, and how to recover.

```js
html: () => mobileApp('Queue', `
  <div class="banner bad pr">${P(1)}<b>Offline</b> — Showing last synced list from 10:14 AM.</div>
  <div class="empty mt">${P(2)}
    <h4>Couldn't refresh feed</h4>
    <p>Check your connection or retry now. Pending drafts stay saved on this device.</p>
    <div class="mt pr">${P(3)}${btn('Retry sync', 'm_home', 'pri full')}</div>
    <div class="mt">${btn('View 1 saved draft', 'm_detail', 'ghost full')}</div>
  </div>`, MTABS, 'Queue')
```

### 6. Mobile Confirmation / Checkout Gate
**Job:** Prevent accidental irreversible actions on small screens with an explicit checklist and unmistakable final CTA.

```js
html: () => mobileApp(`<a data-go="m_detail">&larr;</a> Confirm send`, `
  <div class="card pr">${P(1)}
    <h4>Summary</h4>
    <div class="flex sp"><span class="muted">Recipient</span><b>disputes@msc.example</b></div>
    <div class="flex sp"><span class="muted">Amount disputed</span><b>$240</b></div>
    <div class="flex sp"><span class="muted">Attachments</span><b>3 files</b></div>
  </div>
  <div class="box mt pr">${P(2)}
    <p>${cb(true, 'Evidence timeline attached')}</p>
    <p>${cb(true, 'Amount matches invoice INV-1042')}</p>
    <p>${cb(true, 'Recipient address verified')}</p>
  </div>
  <div class="mt pr">${P(3)}${btn('Send dispute ($240)', 'm_home', 'pri full')}</div>
  <div class="mt">${btn('Back to edit', 'm_detail', 'ghost full')}</div>`)
```

---

## Web-to-Mobile Adaptation Matrix

When adapting a desktop flow to mobile (or building a mixed flow), transform components deliberately rather than squeezing them:

| Desktop Web Pattern | Mobile Equivalent | Why |
|---|---|---|
| `app()` 170px sidebar | `mobileApp()` + 3–5 bottom `.m-tabs` | Sidebars eat viewport width; bottom tabs sit in thumb reach |
| `.tblwrap` multi-column table | Stacked clickable `.card` rows (`data-go`) | Tables hide key status columns off-screen on 390px viewports |
| `.grid3` / `.grid4` / `.split` | Single-column stack (or `.grid2` for compact stats) | Preserves readable line length and tap targets |
| `modal()` centered dialog | `sheet()` bottom drawer | Bottom sheets respect thumb reach and mobile back conventions |
| Inline `.btn.pri` in header/footer | `.btn.pri.full` at bottom of `.m-body` | Prevents accidental taps near the top bar |
| Multi-step side-by-side form | 2–3 short vertical screens (`Step 1 of 2`) | Reduces scroll fatigue and mobile keyboard clipping |
