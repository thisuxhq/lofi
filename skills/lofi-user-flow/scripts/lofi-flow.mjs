#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const TEMPLATES_DIR = path.resolve(__dirname, '../templates');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.htm': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8'
};

function printHelp() {
  console.log(`lofi-flow — zero-dependency CLI for interactive lo-fi user flows

Usage:
  lofi-flow init <target-dir> [--title "Product Name"] [--subtitle "lo-fi user flow"] [--frame web|mobile] [--force]
  lofi-flow validate <target-dir> [--strict]
  lofi-flow bundle <target-dir> [--out <file.html>]
  lofi-flow serve <target-dir> [--port 4173]

Options:
  --help, -h       Show this help message`);
}

function parseArgs(argv) {
  const positionals = [];
  const flags = {};
  for (let i = 0; i < argv.length; i++) {
    const token = argv[i];
    if (token === '--help' || token === '-h') {
      flags.help = true;
    } else if (token.startsWith('--')) {
      const eq = token.indexOf('=');
      if (eq !== -1) {
        flags[token.slice(2, eq)] = token.slice(eq + 1);
      } else {
        const key = token.slice(2);
        const next = argv[i + 1];
        if (key === 'force' || key === 'strict') {
          flags[key] = true;
        } else if (next !== undefined && !next.startsWith('--')) {
          flags[key] = next;
          i++;
        } else {
          flags[key] = true;
        }
      }
    } else {
      positionals.push(token);
    }
  }
  return { positionals, flags };
}

function escapeHtmlText(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function cmdInit(positionals, flags) {
  const targetDirArg = positionals[0];
  if (!targetDirArg) {
    console.error('Error: init requires <target-dir>.');
    process.exit(1);
  }

  const title = typeof flags.title === 'string' && flags.title.trim() ? flags.title.trim() : 'Product Flow';
  const subtitle = typeof flags.subtitle === 'string' && flags.subtitle.trim() ? flags.subtitle.trim() : 'lo-fi user flow';
  const frame = typeof flags.frame === 'string' ? flags.frame.trim() : 'web';
  const force = Boolean(flags.force);

  if (frame !== 'web' && frame !== 'mobile') {
    console.error(`Error: --frame must be "web" or "mobile" (got "${frame}").`);
    process.exit(1);
  }

  const targetDir = path.resolve(targetDirArg);
  const filesToCopy = [
    ['index.html', 'index.html'],
    ['style.css', 'style.css'],
    ['app.js', 'app.js'],
    ['screens.starter.js', 'screens.js']
  ];

  const existing = filesToCopy
    .map(([, destName]) => path.join(targetDir, destName))
    .filter(p => fs.existsSync(p));

  if (existing.length > 0 && !force) {
    console.error('Error: refusing to overwrite existing file(s) without --force:');
    for (const p of existing) console.error(`  - ${p}`);
    process.exit(1);
  }

  fs.mkdirSync(targetDir, { recursive: true });

  for (const [srcName, destName] of filesToCopy) {
    const srcPath = path.join(TEMPLATES_DIR, srcName);
    const destPath = path.join(targetDir, destName);
    let content = fs.readFileSync(srcPath, 'utf8');

    if (destName === 'index.html') {
      content = content
        .replace(/<title>[\s\S]*?<\/title>/, () => `<title>${escapeHtmlText(title)} — ${escapeHtmlText(subtitle)}</title>`)
        .replace(/<b id="brandName">[\s\S]*?<\/b>/, () => `<b id="brandName">${escapeHtmlText(title)}</b>`)
        .replace(/<span id="brandSub">[\s\S]*?<\/span>/, () => `<span id="brandSub">${escapeHtmlText(subtitle)}</span>`);
    } else if (destName === 'screens.js') {
      content = content
        .replace(/brand:\s*'Product Flow'/, () => `brand: ${JSON.stringify(title)}`)
        .replace(/subtitle:\s*'lo-fi user flow'/, () => `subtitle: ${JSON.stringify(subtitle)}`)
        .replace(/defaultFrame:\s*'web'/, () => `defaultFrame: ${JSON.stringify(frame)}`);
    }

    fs.writeFileSync(destPath, content, 'utf8');
  }

  console.log(`Initialized lo-fi user flow in ${targetDir}`);
  console.log(`  title:    ${title}`);
  console.log(`  subtitle: ${subtitle}`);
  console.log(`  frame:    ${frame}`);
  console.log(`  files:    index.html, style.css, app.js, screens.js`);
}

function extractPins(html) {
  const pins = [];
  const iTagRe = /<i\b([^>]*)>([\s\S]*?)<\/i>/gi;
  let match;
  while ((match = iTagRe.exec(html)) !== null) {
    const attrs = match[1] || '';
    const inner = (match[2] || '').trim();
    const classMatch = attrs.match(/\bclass\s*=\s*(?:"([^"]*)"|'([^']*)')/i);
    if (!classMatch) continue;
    const classes = (classMatch[1] ?? classMatch[2] ?? '').split(/\s+/).filter(Boolean);
    if (!classes.includes('pin')) continue;

    const dataPinMatch = attrs.match(/\bdata-pin\s*=\s*(?:"([^"]*)"|'([^']*)')/i);
    const dataPinRaw = dataPinMatch ? (dataPinMatch[1] ?? dataPinMatch[2] ?? '').trim() : null;
    const textNum = /^\d+$/.test(inner) ? Number(inner) : NaN;
    const dataNum = dataPinRaw !== null ? (/^\d+$/.test(dataPinRaw) ? Number(dataPinRaw) : NaN) : null;

    pins.push({ inner, textNum, dataPinRaw, dataNum });
  }
  return pins;
}

function extractDataGoTargets(html) {
  const targets = [];
  const goRe = /\bdata-go\s*=\s*(?:"([^"]*)"|'([^']*)')/gi;
  let match;
  while ((match = goRe.exec(html)) !== null) {
    const val = (match[1] ?? match[2] ?? '').trim();
    if (val) targets.push(val);
  }
  return targets;
}

function cmdValidate(positionals, flags) {
  const targetArg = positionals[0];
  if (!targetArg) {
    console.error('Error: validate requires <target-dir>.');
    process.exit(1);
  }

  const strict = Boolean(flags.strict);
  const resolved = path.resolve(targetArg);
  let screensPath = resolved;
  if (fs.existsSync(resolved) && fs.statSync(resolved).isDirectory()) {
    screensPath = path.join(resolved, 'screens.js');
  }

  if (!fs.existsSync(screensPath)) {
    console.error(`Error: screens.js not found at ${screensPath}`);
    process.exit(1);
  }

  const source = fs.readFileSync(screensPath, 'utf8');
  const errors = [];
  const warnings = [];

  let result;
  try {
    const sandbox = Object.create(null);
    const context = vm.createContext(sandbox);
    const wrapped = `${source}\n;({ SCREENS: typeof SCREENS !== 'undefined' ? SCREENS : undefined, FLOW_META: typeof FLOW_META !== 'undefined' ? FLOW_META : undefined });`;
    result = vm.runInContext(wrapped, context, {
      filename: screensPath,
      timeout: 2000
    });
  } catch (err) {
    console.error(`FAIL: Could not execute ${screensPath}`);
    console.error(`  ${err.message}`);
    process.exit(1);
  }

  const { SCREENS, FLOW_META } = result || {};

  if (FLOW_META !== undefined) {
    if (!FLOW_META || typeof FLOW_META !== 'object' || Array.isArray(FLOW_META)) {
      errors.push('FLOW_META must be a plain object when defined.');
    } else if (FLOW_META.defaultFrame !== undefined && FLOW_META.defaultFrame !== 'web' && FLOW_META.defaultFrame !== 'mobile') {
      errors.push(`FLOW_META.defaultFrame must be "web" or "mobile" (got ${JSON.stringify(FLOW_META.defaultFrame)}).`);
    }
  }

  if (!Array.isArray(SCREENS) || SCREENS.length === 0) {
    errors.push('SCREENS must be a non-empty array.');
  }

  const idToIndex = new Map();
  const renderedHtml = new Map();
  const adjacency = new Map();
  let totalPins = 0;
  let totalLinks = 0;
  let webCount = 0;
  let mobileCount = 0;
  const defaultFrame = (FLOW_META && FLOW_META.defaultFrame === 'mobile') ? 'mobile' : 'web';

  if (Array.isArray(SCREENS)) {
    // Pass 1: schema & uniqueness & render
    SCREENS.forEach((s, i) => {
      const label = (s && typeof s === 'object' && typeof s.id === 'string' && s.id.trim())
        ? `screen[${i}] (${s.id})`
        : `screen[${i}]`;

      if (!s || typeof s !== 'object' || Array.isArray(s)) {
        errors.push(`${label}: must be an object.`);
        return;
      }

      if (typeof s.id !== 'string' || !s.id.trim()) {
        errors.push(`${label}: missing or empty string "id".`);
      } else if (idToIndex.has(s.id)) {
        errors.push(`${label}: duplicate screen id "${s.id}" (first seen at index ${idToIndex.get(s.id)}).`);
      } else {
        idToIndex.set(s.id, i);
      }

      if (typeof s.group !== 'string' || !s.group.trim()) {
        errors.push(`${label}: missing or empty string "group".`);
      }
      if (typeof s.title !== 'string' || !s.title.trim()) {
        errors.push(`${label}: missing or empty string "title".`);
      }
      if (typeof s.why !== 'string' || !s.why.trim()) {
        errors.push(`${label}: missing or empty string "why".`);
      }
      if (!Array.isArray(s.notes)) {
        errors.push(`${label}: "notes" must be an array.`);
      } else {
        s.notes.forEach((n, ni) => {
          if (!Array.isArray(n) || n.length < 2 || typeof n[0] !== 'string' || !n[0].trim() || typeof n[1] !== 'string' || !n[1].trim()) {
            errors.push(`${label}: notes[${ni}] must be a [title, detail] pair of non-empty strings.`);
          }
        });
      }
      if (!Array.isArray(s.ask)) {
        errors.push(`${label}: "ask" must be an array.`);
      } else if (s.ask.length === 0) {
        warnings.push(`${label}: "ask" is empty (add at least one falsifiable review question).`);
      }
      if (!Array.isArray(s.go)) {
        errors.push(`${label}: "go" must be an array.`);
      }
      if (s.refs !== undefined && !Array.isArray(s.refs)) {
        errors.push(`${label}: "refs" must be an array when provided.`);
      }
      if (s.frame !== undefined && s.frame !== null && s.frame !== '') {
        if (s.frame !== 'web' && s.frame !== 'mobile') {
          errors.push(`${label}: "frame" must be "web" or "mobile" (got ${JSON.stringify(s.frame)}).`);
        }
      }
      const effectiveFrame = (s.frame === 'mobile' || s.frame === 'web') ? s.frame : defaultFrame;
      if (effectiveFrame === 'mobile') mobileCount++;
      else webCount++;

      if (typeof s.url !== 'string' || !s.url.trim()) {
        warnings.push(`${label}: missing or empty "url".`);
      }

      if (typeof s.html !== 'function') {
        errors.push(`${label}: "html" must be a function.`);
      } else {
        try {
          const out = s.html();
          if (typeof out !== 'string') {
            errors.push(`${label}: html() must return a string.`);
          } else {
            renderedHtml.set(i, out);
          }
        } catch (err) {
          errors.push(`${label}: html() threw an error: ${err.message}`);
        }
      }
    });

    // Pass 2: target links & pin parity
    SCREENS.forEach((s, i) => {
      if (!s || typeof s !== 'object') return;
      const label = (typeof s.id === 'string' && s.id.trim()) ? `screen[${i}] (${s.id})` : `screen[${i}]`;
      const neighbors = new Set();

      if (Array.isArray(s.go)) {
        for (const target of s.go) {
          if (typeof target !== 'string' || !target.trim()) {
            errors.push(`${label}: "go" contains an invalid target (${JSON.stringify(target)}).`);
          } else if (!idToIndex.has(target)) {
            errors.push(`${label}: go target "${target}" does not match any screen id.`);
          } else {
            neighbors.add(idToIndex.get(target));
            totalLinks++;
          }
        }
      }

      const html = renderedHtml.get(i);
      if (typeof html === 'string') {
        const dataGoTargets = extractDataGoTargets(html);
        for (const target of dataGoTargets) {
          if (!idToIndex.has(target)) {
            errors.push(`${label}: data-go="${target}" in html() does not match any screen id.`);
          } else {
            neighbors.add(idToIndex.get(target));
            totalLinks++;
          }
        }

        const pins = extractPins(html);
        totalPins += pins.length;
        if (Array.isArray(s.notes)) {
          const expectedCount = s.notes.length;
          const counts = new Map();

          for (const pin of pins) {
            if (Number.isNaN(pin.textNum)) {
              errors.push(`${label}: invalid non-numeric pin <i class="pin">${pin.inner}</i>.`);
              continue;
            }
            if (pin.dataNum !== null && pin.dataNum !== pin.textNum) {
              errors.push(`${label}: pin ${pin.textNum} has mismatched data-pin="${pin.dataPinRaw}".`);
            }
            counts.set(pin.textNum, (counts.get(pin.textNum) || 0) + 1);
          }

          for (const [num, count] of counts.entries()) {
            if (count > 1) {
              errors.push(`${label}: duplicate pin P(${num}) rendered ${count} times.`);
            }
            if (num < 1 || num > expectedCount) {
              errors.push(`${label}: extra pin P(${num}) has no matching entry in notes (expected 1..${expectedCount}).`);
            }
          }

          for (let n = 1; n <= expectedCount; n++) {
            if (!counts.has(n)) {
              errors.push(`${label}: missing pin P(${n}) in html() for notes[${n - 1}] ("${s.notes[n - 1]?.[0] || ''}").`);
            }
          }
        }
      }

      adjacency.set(i, neighbors);
    });

    // Pass 3: reachability from index 0
    if (SCREENS.length > 0) {
      const visited = new Set([0]);
      const queue = [0];
      while (queue.length > 0) {
        const curr = queue.shift();
        const nexts = adjacency.get(curr) || new Set();
        for (const nxt of nexts) {
          if (!visited.has(nxt)) {
            visited.add(nxt);
            queue.push(nxt);
          }
        }
      }
      SCREENS.forEach((s, i) => {
        if (!visited.has(i)) {
          const id = (s && typeof s === 'object' && s.id) ? s.id : `index ${i}`;
          warnings.push(`screen[${i}] (${id}): unreachable from entry screen[0] (${SCREENS[0]?.id || '0'}).`);
        }
      });
    }
  }

  const brand = (FLOW_META && FLOW_META.brand) ? FLOW_META.brand : 'Untitled flow';
  console.log(`Validated: ${screensPath}`);
  console.log(`  Brand:   ${brand}`);
  console.log(`  Screens: ${Array.isArray(SCREENS) ? SCREENS.length : 0} (${webCount} web, ${mobileCount} mobile)`);
  console.log(`  Pins:    ${totalPins} | Links: ${totalLinks}`);

  if (errors.length > 0) {
    console.log(`\nErrors (${errors.length}):`);
    for (const e of errors) console.log(`  [ERROR] ${e}`);
  }
  if (warnings.length > 0) {
    console.log(`\nWarnings (${warnings.length}):`);
    for (const w of warnings) console.log(`  [WARN]  ${w}`);
  }

  const failed = errors.length > 0 || (strict && warnings.length > 0);
  if (failed) {
    console.log(`\nFAIL${strict && errors.length === 0 ? ' (--strict mode treats warnings as errors)' : ''}`);
    process.exit(1);
  }
  console.log('\nPASS');
}

function cmdBundle(positionals, flags) {
  const targetArg = positionals[0];
  if (!targetArg) {
    console.error('Error: bundle requires <target-dir>.');
    process.exit(1);
  }

  const targetDir = path.resolve(targetArg);
  const indexPath = path.join(targetDir, 'index.html');
  const stylePath = path.join(targetDir, 'style.css');
  const screensPath = path.join(targetDir, 'screens.js');
  const appPath = path.join(targetDir, 'app.js');

  for (const p of [indexPath, stylePath, screensPath, appPath]) {
    if (!fs.existsSync(p)) {
      console.error(`Error: required file not found: ${p}`);
      process.exit(1);
    }
  }

  let html = fs.readFileSync(indexPath, 'utf8');
  const css = fs.readFileSync(stylePath, 'utf8').replace(/<\/style/gi, '<\\/style');
  const screensJs = fs.readFileSync(screensPath, 'utf8').replace(/<\/script/gi, '<\\/script');
  const appJs = fs.readFileSync(appPath, 'utf8').replace(/<\/script/gi, '<\\/script');

  const styleLinkRe = /<link\b[^>]*rel=["']stylesheet["'][^>]*href=["'](?:\.\/)?style\.css["'][^>]*>/i;
  const screensScriptRe = /<script\b[^>]*src=["'](?:\.\/)?screens\.js["'][^>]*><\/script>/i;
  const appScriptRe = /<script\b[^>]*src=["'](?:\.\/)?app\.js["'][^>]*><\/script>/i;

  if (!styleLinkRe.test(html)) {
    console.error('Error: could not find <link rel="stylesheet" href="style.css"> in index.html');
    process.exit(1);
  }
  if (!screensScriptRe.test(html)) {
    console.error('Error: could not find <script src="screens.js"></script> in index.html');
    process.exit(1);
  }
  if (!appScriptRe.test(html)) {
    console.error('Error: could not find <script src="app.js"></script> in index.html');
    process.exit(1);
  }

  html = html.replace(styleLinkRe, () => `<style>\n${css}\n</style>`);
  html = html.replace(screensScriptRe, () => `<script>\n${screensJs}\n</script>`);
  html = html.replace(appScriptRe, () => `<script>\n${appJs}\n</script>`);

  const outPath = typeof flags.out === 'string' && flags.out.trim()
    ? path.resolve(flags.out.trim())
    : path.join(targetDir, 'flow.bundle.html');

  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, html, 'utf8');

  const bytes = Buffer.byteLength(html, 'utf8');
  console.log(`Bundled single-file flow -> ${outPath} (${(bytes / 1024).toFixed(1)} KB)`);
}

function cmdServe(positionals, flags) {
  const targetArg = positionals[0];
  if (!targetArg) {
    console.error('Error: serve requires <target-dir>.');
    process.exit(1);
  }

  const targetDir = path.resolve(targetArg);
  if (!fs.existsSync(targetDir) || !fs.statSync(targetDir).isDirectory()) {
    console.error(`Error: directory not found: ${targetDir}`);
    process.exit(1);
  }

  const port = flags.port !== undefined ? Number(flags.port) : 4173;
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    console.error(`Error: --port must be an integer between 1 and 65535 (got "${flags.port}").`);
    process.exit(1);
  }

  const server = http.createServer((req, res) => {
    const reqUrl = new URL(req.url || '/', `http://127.0.0.1:${port}`);
    let pathname;
    try {
      pathname = decodeURIComponent(reqUrl.pathname);
    } catch (_) {
      res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Bad Request');
      return;
    }

    if (pathname === '/' || pathname === '') pathname = '/index.html';
    const relativePath = pathname.replace(/^\/+/, '');
    const filePath = path.resolve(targetDir, relativePath);

    if (filePath !== targetDir && !filePath.startsWith(targetDir + path.sep)) {
      res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Forbidden');
      return;
    }

    if (!fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not Found');
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    res.writeHead(200, {
      'Content-Type': contentType,
      'Cache-Control': 'no-store'
    });
    fs.createReadStream(filePath).pipe(res);
  });

  server.listen(port, '127.0.0.1', () => {
    console.log(`Serving ${targetDir}`);
    console.log(`Preview: http://127.0.0.1:${port}/`);
    console.log('Press Ctrl+C to stop.');
  });

  const shutdown = () => {
    server.close(() => process.exit(0));
  };
  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}

const [command, ...rest] = process.argv.slice(2);
if (!command || command === '--help' || command === '-h') {
  printHelp();
  process.exit(0);
}

const { positionals, flags } = parseArgs(rest);
if (flags.help) {
  printHelp();
  process.exit(0);
}

switch (command) {
  case 'init':
    cmdInit(positionals, flags);
    break;
  case 'validate':
    cmdValidate(positionals, flags);
    break;
  case 'bundle':
    cmdBundle(positionals, flags);
    break;
  case 'serve':
    cmdServe(positionals, flags);
    break;
  default:
    console.error(`Error: unknown command "${command}".`);
    printHelp();
    process.exit(1);
}
