const fs = require('node:fs');
const path = require('node:path');
const { array, background, esc, executable, readJson, readOptions, run, write } = require('../lib/build.cjs');

const iconPaths = {
  home: 'M3 11l9-8 9 8v10H3z', flow: 'M7 4v16l13-8z', people: 'M9 11a4 4 0 100-8 4 4 0 000 8zM2 21a7 7 0 0114 0M17 4a4 4 0 010 7',
  chart: 'M3 20h18M6 16l4-5 4 3 5-8', book: 'M4 4h7a3 3 0 013 3v13a3 3 0 00-3-3H4zM20 4h-3a3 3 0 00-3 3',
  mail: 'M3 6h18v12H3zM3 7l9 7 9-7', star: 'M12 3l2.6 6 6.4.6-4.8 4.3 1.4 6.3-5.6-3.4-5.6 3.4 1.4-6.3-4.8-4.3 6.4-.6z',
};
const icon = value => '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + (Object.hasOwn(iconPaths, value) ? iconPaths[value] : iconPaths.star) + '"/></svg>';

function sparkline(trend) {
  if (!Array.isArray(trend) || trend.length < 2 || !trend.every(v => Number.isFinite(v))) return '';
  const min = Math.min(...trend), range = Math.max(...trend) - min || 1;
  const points = trend.map((value, i) => (i * 150 / (trend.length - 1)).toFixed(1) + ',' + (34 - (value - min) * 30 / range).toFixed(1)).join(' ');
  return '<svg width="150" height="38" viewBox="0 0 150 38" aria-label="Verlauf"><polyline points="' + points + '" fill="none" stroke="#E3D084" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
}

run(() => {
  const { input, output, flags } = readOptions(process.argv.slice(2), ['--mit-bildern', '--ohne-bilder']);
  const dashboard = readJson(input);
  const items = array(dashboard.tiles, 'tiles');
  const browser = flags.has('--mit-bildern') ? executable() : null;
  const tiles = items.map((tile, i) => {
    const img = background(browser, dashboard, tile, tile.seed ?? (dashboard.seed ?? 5) + i * 11);
    const kpis = (tile.kpis || []).map(kpi => {
      const delta = kpi.delta ? '<span class="kd ' + (String(kpi.delta).trim().startsWith('-') ? 'down' : 'up') + '">' + esc(kpi.delta) + '</span>' : '';
      return '<div class="kpi"><span class="kl">' + esc(kpi.label) + '</span><span class="kv">' + esc(kpi.value) + '</span>' + delta + sparkline(kpi.trend) + '</div>';
    }).join('');
    const tasks = (tile.items || []).map(item => {
      const text = typeof item === 'string' ? item : item.text;
      return '<li><button type="button" class="task" aria-pressed="false"><span>' + esc(text) + '</span>'
        + (item.meta ? '<small>' + esc(item.meta) + '</small>' : '') + '</button></li>';
    }).join('');
    const label = esc(tile.label || tile.title);
    return {
      card: '<section class="tile"><div class="bg"' + img + '></div><div class="scrim"></div><div class="pill">' + icon(tile.icon) + label
        + '</div><div class="body"><div class="kick">' + esc(tile.kicker) + '</div><h1>' + esc(tile.title) + '</h1>'
        + (tile.sub ? '<div class="sub">' + esc(tile.sub) + '</div>' : '') + '<div class="kpis">' + kpis + '</div></div>'
        + '<button class="open">' + esc(tile.button || 'Liste öffnen') + ' →</button><aside class="drawer"><button class="close" aria-label="Schließen">×</button><h2>'
        + esc(tile.drawerTitle || tile.label || 'Aufgaben') + '</h2><div class="prog" aria-live="polite"></div><div class="pbar"><i></i></div><ul class="items">' + tasks + '</ul></aside></section>',
      dock: '<button class="dk">' + icon(tile.icon) + label + (tasks ? '<span class="badge"></span>' : '') + '</button>',
    };
  });
  const css = fs.readFileSync(path.join(__dirname, 'dash.css'), 'utf8');
  const js = fs.readFileSync(path.join(__dirname, 'dash.js'), 'utf8');
  write(output, '<!doctype html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
    + '<title>' + esc(dashboard.title || 'Dashboard') + '</title><style>' + css + '</style></head><body><div class="stage">'
    + '<header class="top"><div class="clock"><b id="time"></b><span id="date"></span></div></header>'
    + '<main class="tiles">' + tiles.map(x => x.card).join('') + '</main><nav class="dock" aria-label="Dashboard-Kacheln">'
    + tiles.map(x => x.dock).join('') + '</nav></div><div class="hint">Pfeiltasten wechseln die Kachel. Enter öffnet die Aufgaben.</div>'
    + '<script>' + js + '</script></body></html>');
  console.log('Dashboard:', output);
});
