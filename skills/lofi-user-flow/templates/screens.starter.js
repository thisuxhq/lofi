const FLOW_META = {
  brand: 'Product Flow',
  subtitle: 'lo-fi user flow',
  defaultFrame: 'web',
  footerNote: 'All names, numbers and dates are placeholder data. Click anywhere highlighted to move through the flow.'
};

// Wireframe helpers (keep signatures aligned with lofi-wireframe-kit)
const P = n => `<i class="pin" data-pin="${n}">${n}</i>`;
const bars = (n = 3, w = [100, 88, 64]) =>
  Array.from({ length: n }, (_, i) => `<span class="bar" style="width:${w[i % w.length]}%"></span>`).join('');
const btn = (t, go = '', c = '') =>
  `<button type="button" class="btn ${c}"${go ? ` data-go="${go}"` : ''}>${t}</button>`;
const fld = (l, v = '', c = '') =>
  `<label class="fld"><span>${l}</span><div class="input ${c}">${v}</div></label>`;
const chip = (t, k = '') => `<span class="chip ${k}">${t}</span>`;
const ph = (h, t = 'image') => `<div class="ph" style="height:${h}px"><span>${t}</span></div>`;
const head = (t, right = '') => `<div class="pagehead"><h2>${t}</h2><div class="flex">${right}</div></div>`;
const pubnav = (brand, links = [], ctaHtml = '') =>
  `<div class="pub-nav"><span class="logo">${brand}</span><div class="links">${links.map(l => typeof l === 'string' ? `<span>${l}</span>` : `<a data-go="${l[1]}">${l[0]}</a>`).join('')}${ctaHtml}</div></div>`;
const app = (brand, navItems, active, body) =>
  `<div class="app"><aside class="side"><div class="logo">${brand}</div>${navItems.map(([t, g]) => `<a class="${t === active ? 'on' : ''}"${g ? ` data-go="${g}"` : ''}>${t}</a>`).join('')}</aside><main class="main">${body}</main></div>`;
const mobileApp = (title, body, tabs = [], active = '', right = '') =>
  `<div class="m-app"><header class="m-bar"><h2>${title}</h2><div class="flex">${right}</div></header><main class="m-body">${body}</main>${tabs.length ? `<nav class="m-tabs">${tabs.map(([t, g]) => `<a class="${t === active ? 'on' : ''}"${g ? ` data-go="${g}"` : ''}>${t}</a>`).join('')}</nav>` : ''}</div>`;
const modal = (title, body, backdropHtml = '') =>
  `<div style="opacity:.32;pointer-events:none">${backdropHtml || `<div class="pad">${bars(7)}</div>`}</div><div class="modalwrap"><div class="modal"><h3>${title}</h3>${body}</div></div>`;
const sheet = (title, body, backdropHtml = '') =>
  `<div style="opacity:.32;pointer-events:none;flex:1">${backdropHtml || `<div class="pad">${bars(7)}</div>`}</div><div class="sheetwrap"><div class="sheet"><h3>${title}</h3>${body}</div></div>`;
const toast = text => `<div class="toast">${text}</div>`;
const note = text => `<div class="note">${text}</div>`;
const cb = (checked = false, label = '') =>
  `<span><span class="cb${checked ? ' on' : ''}"></span>${label}</span>`;
const tgl = (on = false, label = '') =>
  `<span><span class="tgl${on ? ' on' : ''}"></span>${label ? ' ' + label : ''}</span>`;

const NAV = [
  ['Dashboard', 'dashboard'],
  ['Mobile check-in', 'mobile-checkin'],
  ['Public page', 'landing']
];

const SCREENS = [
  {
    id: 'landing',
    group: 'Public',
    title: 'Landing page',
    url: 'example.com',
    refs: ['F1'],
    why: 'First impression. Explain the core problem and invite the visitor to try the workflow in one click.',
    notes: [
      ['Value proposition', 'States the user pain and concrete outcome in plain words rather than slogan copy.'],
      ['Single primary CTA', 'Moves straight into the interactive workspace without forcing a demo call.'],
      ['Interactive proof preview', 'Shows a concrete sample artifact instead of abstract feature bullets.']
    ],
    ask: [
      'Does a first-time visitor understand what this does in under five seconds?',
      'Is anything above the fold competing with the primary CTA?'
    ],
    go: ['dashboard'],
    html: () => `${pubnav(FLOW_META.brand, ['How it works', 'Pricing'], btn('Open workspace', 'dashboard', 'pri sm'))}
<div class="pad">
  <div class="grid2">
    <div class="pr">${P(1)}
      <div class="huge">Map the workflow before writing a line of UI code.</div>
      <p class="muted">Turn a rough idea into clickable screens with numbered anatomy notes and sharp review questions.</p>
      <div class="flex pr mt">${P(2)}${btn('Open workspace', 'dashboard', 'pri')}${btn('See mobile companion', 'mobile-checkin', 'ghost')}</div>
    </div>
    <div class="card pr">${P(3)}
      <h4>Live sample snapshot</h4>
      ${ph(120, 'workflow preview')}
      ${bars(2, [92, 68])}
    </div>
  </div>
</div>`
  },

  {
    id: 'dashboard',
    group: 'Workspace',
    title: 'Workspace dashboard',
    url: 'app.example.com/dashboard',
    refs: ['F2'],
    why: 'Daily home screen that guides new users to their first action and surfaces items needing attention.',
    notes: [
      ['First-run checklist', 'Two ordered steps so an empty workspace immediately tells the user what to do next.'],
      ['Attention summary', 'Highlights active items and warnings without burying them inside sub-pages.'],
      ['Mobile handoff row', 'Clicking an active task jumps to the field mobile check-in flow.']
    ],
    ask: [
      'Is the next required action obvious when the workspace has zero or few records?',
      'Which single metric here actually drives a decision today?'
    ],
    go: ['mobile-checkin', 'landing'],
    html: () => app(FLOW_META.brand, NAV, 'Dashboard', `${head('Dashboard', btn('Open mobile check-in', 'mobile-checkin', 'pri sm'))}
<div class="grid2 pr">${P(1)}
  <div class="step" data-go="mobile-checkin"><span class="nn">1</span><div><b>Run first check-in</b><br><span class="muted">Capture a quick status from mobile</span></div></div>
  <div class="step" data-go="landing"><span class="nn">2</span><div><b>Review public entry</b><br><span class="muted">Verify promise matches app state</span></div></div>
</div>
<div class="grid3 mt pr">${P(2)}
  <div class="stat">Active items<div class="v">4</div></div>
  <div class="stat">Needs review<div class="v">1</div></div>
  <div class="stat">Completed<div class="v">12</div></div>
</div>
<div class="box mt pr">${P(3)}
  <h4>Recent activity</h4>
  <div class="tblwrap">
    <table class="tbl">
      <tr><th>Item</th><th>Status</th><th>Updated</th></tr>
      <tr data-go="mobile-checkin"><td>Site check-in #104</td><td>${chip('Needs review', 'warn')}</td><td>12m ago</td></tr>
      <tr data-go="mobile-checkin"><td>Site check-in #103</td><td>${chip('Verified', 'ok')}</td><td>2h ago</td></tr>
    </table>
  </div>
</div>`)
  },

  {
    id: 'mobile-checkin',
    group: 'Mobile',
    frame: 'mobile',
    title: 'Mobile quick check-in',
    url: 'm.example.com/checkin',
    refs: ['F3'],
    why: 'One-handed mobile capture screen for completing a status check-in with minimal typing.',
    notes: [
      ['Sync & provenance banner', 'Makes offline/online sync state explicit so field users know whether data is saved.'],
      ['Minimal form fields', 'Limits input to status pick + short note to avoid abandonment on a small screen.'],
      ['Thumb-zone primary action', 'Full-width submit button sits at the bottom and returns cleanly to the dashboard.']
    ],
    ask: [
      'Can this screen be completed with one thumb in under 15 seconds?',
      'What happens if the connection drops mid-submission?'
    ],
    go: ['dashboard', 'landing'],
    html: () => mobileApp(
      'Check-in #104',
      `<div class="banner inf pr">${P(1)}<b>Draft saved locally.</b> Will sync immediately on submit.</div>
<div class="mt pr">${P(2)}
  ${fld('Condition', 'Ready for handoff', 'sel')}
  ${fld('Quick note (optional)', 'Checked seals and timestamp.', 'ta')}
  <p>${cb(true, 'Attach current location timestamp')}</p>
</div>
<div class="mt pr">${P(3)}${btn('Submit check-in', 'dashboard', 'pri full')}</div>`,
      [['Check-in', 'mobile-checkin'], ['Dashboard', 'dashboard'], ['Public', 'landing']],
      'Check-in',
      chip('Online', 'ok')
    )
  }
];
