const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { execFileSync, spawnSync } = require('node:child_process');

const root = path.join(__dirname, '..');
const impossibleBrowser = { ...process.env, PAPERCUT_BROWSER: path.join(root, 'browser-does-not-exist') };
const command = (file, args) => execFileSync(process.execPath, [path.join(root, file), ...args], { encoding: 'utf8', env: impossibleBrowser });
const example = name => path.join(root, 'beispiele', name + '.json');

test('portable presentation, quiz and speaker notes build without Chromium', t => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'papercut-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const out = path.join(dir, 'ein ordner', 'folien.html');
  command('papercut-ui/bauen-ui.js', [example('praesentation'), out]);
  const html = fs.readFileSync(out, 'utf8');
  assert.equal((html.match(/<section class="slide"/g) || []).length, 5);
  assert.match(html, /data-ok="1"/);
  assert.doesNotMatch(html, /data:image/);
  assert.match(fs.readFileSync(path.join(dir, 'ein ordner', 'folien-sprechzettel.md'), 'utf8'), /Folie 4/);
});

test('dashboard builds a local checklist and all three tiles', t => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'papercut-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const out = path.join(dir, 'dashboard.html');
  command('papercut-ui/bauen-dash.js', [example('dashboard'), out]);
  const html = fs.readFileSync(out, 'utf8');
  assert.equal((html.match(/<section class="tile"/g) || []).length, 3);
  assert.match(html, /class="task" aria-pressed="false"/);
  assert.doesNotMatch(html, /<script[^>]+src=|https?:\/\/|data:image/);
});

test('speaker notes do not create an attribute and invalid quiz indices fail', t => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'papercut-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const input = path.join(dir, 'test.json');
  const output = path.join(dir, 'folien.html');
  fs.writeFileSync(input, JSON.stringify({ slides: [{ type: 'title', title: '<Test>', notes: '" onfocus="debug()' }] }));
  command('papercut-ui/bauen-ui.js', [input, output]);
  const html = fs.readFileSync(output, 'utf8');
  assert.match(html, /&lt;Test&gt;/);
  assert.match(html, /data-notes="&quot; onfocus=&quot;debug\(\)"/);
  fs.writeFileSync(input, JSON.stringify({ slides: [{ type: 'quiz', title: 'Test', antworten: ['A', 'B'], richtig: 9 }] }));
  const result = spawnSync(process.execPath, [path.join(root, 'papercut-ui', 'bauen-ui.js'), input, output], { encoding: 'utf8', env: impossibleBrowser });
  assert.equal(result.status, 1);
  assert.match(result.stderr, /gültiger Antwortindex/);
});

test('public generator omits bundled brand assets and has local export entry points', () => {
  const source = fs.readFileSync(path.join(root, 'papercut-generator', 'papercut-generator.html'), 'utf8');
  assert.doesNotMatch(source, /data:image\/png;base64|logo-quelle\.png|fonts\.googleapis\.com|C:\\Users\\/);
  assert.match(source, /toDataURL\('image\/jpeg'/);
  assert.match(source, /PNG speichern/);
});
