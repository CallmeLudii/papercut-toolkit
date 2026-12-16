const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const { pathToFileURL } = require('node:url');

const generator = path.join(__dirname, '..', 'papercut-generator', 'papercut-generator.html');
const dimensions = { folie: [1920, 1080], banner: [1800, 600], linkedin: [1584, 396], quadrat: [1080, 1080], hochkant: [1080, 1920] };
const visualKeys = new Set(['theme', 'seed', 'road', 'layers', 'clouds', 'sun', 'fuji', 'torii', 'pagoda', 'pines', 'birds', 'mist', 'dust', 'moon', 'sakura', 'lantern', 'bamboo', 'island']);
const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const rich = value => esc(value).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
const array = (value, label) => {
  if (!Array.isArray(value) || !value.length) throw Error(label + ' muss eine nicht leere Liste sein.');
  return value;
};

function readOptions(argv, allowed) {
  const values = argv.filter(arg => !arg.startsWith('--'));
  const flags = new Set(argv.filter(arg => arg.startsWith('--')));
  for (const flag of flags) {
    if (!allowed.includes(flag)) throw Error('Unbekannte Option: ' + flag);
  }
  if (values.length !== 2 || !/\.html?$/i.test(values[1])) {
    throw Error('Gib eine Inhalts-JSON und einen Ausgabepfad mit der Endung .html an.');
  }
  if (flags.has('--mit-bildern') && flags.has('--ohne-bilder')) throw Error('Wähle höchstens eine Option für Hintergründe.');
  return { input: values[0], output: values[1], flags };
}

function readJson(file) {
  return JSON.parse(fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, ''));
}

function write(file, contents) {
  fs.mkdirSync(path.dirname(path.resolve(file)), { recursive: true });
  fs.writeFileSync(file, contents);
}

function run(task) {
  try {
    task();
  } catch (error) {
    console.error('Papercut:', error.message);
    process.exitCode = 1;
  }
}

function executable() {
  if (process.env.PAPERCUT_BROWSER) return process.env.PAPERCUT_BROWSER;
  const windows = [
    path.join(process.env.ProgramFiles || 'C:/Program Files', 'Google/Chrome/Application/chrome.exe'),
    path.join(process.env['ProgramFiles(x86)'] || 'C:/Program Files (x86)', 'Microsoft/Edge/Application/msedge.exe'),
    ...(process.env.LOCALAPPDATA ? [path.join(process.env.LOCALAPPDATA, 'Google/Chrome/Application/chrome.exe')] : []),
  ];
  const mac = [
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
  ];
  const linux = ['/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser', '/usr/bin/microsoft-edge'];
  const candidates = process.platform === 'win32' ? windows : process.platform === 'darwin' ? mac : linux;
  const browser = candidates.find(file => fs.existsSync(file));
  if (!browser) throw Error('Chrome, Edge oder Chromium fehlt. Setze PAPERCUT_BROWSER auf die ausführbare Datei.');
  return browser;
}

function launch(browser, args) {
  try {
    return execFileSync(browser, ['--headless=new', '--disable-gpu', ...args], {
      encoding: 'utf8', windowsHide: true, maxBuffer: 32 * 1024 * 1024, timeout: 30000,
      stdio: ['ignore', 'pipe', 'pipe'],
    });
  } catch (error) {
    throw Error('Der Browser konnte den Export nicht abschließen. Prüfe PAPERCUT_BROWSER und die Browser-Ausgabe. ' + (error.stderr?.trim().split(/\r?\n/).at(-1) || error.message));
  }
}

function generatorUrl(params) {
  const url = pathToFileURL(generator);
  url.hash = params.toString();
  return url.href;
}

function background(browser, deck, item, seed) {
  if (!browser) return '';
  const params = new URLSearchParams({
    clean: '1', dump: '1', fmt: 'folie', scale: String(Number(deck.bildbreite || 1280) / 1920),
    seed: String(seed), theme: deck.theme || 'daemmerung', logo: '0',
  });
  const appearance = { ...deck.look, ...item.bild };
  for (const [key, value] of Object.entries(appearance)) {
    if (visualKeys.has(key)) params.set(key, String(value));
  }
  const dom = launch(browser, ['--virtual-time-budget=5000', '--dump-dom', generatorUrl(params)]);
  const image = dom.match(/<pre id="dump">(data:image\/jpeg;base64,[a-z0-9+/=]+)<\/pre>/i)?.[1];
  if (!image) throw Error('Für Seed ' + seed + ' wurde kein Hintergrund erzeugt.');
  return ' style="background-image:url(' + image + ')"';
}

function printPdf(browser, htmlFile, target) {
  const url = pathToFileURL(path.resolve(htmlFile));
  url.hash = 'print';
  launch(browser, ['--no-pdf-header-footer', '--virtual-time-budget=8000', '--print-to-pdf=' + path.resolve(target), url.href]);
  requireFile(target, 'PDF');
}

function requireFile(target, label) {
  if (!fs.existsSync(target) || fs.statSync(target).size === 0) throw Error(label + ' wurde nicht erstellt: ' + target);
}

module.exports = { array, background, dimensions, esc, executable, generatorUrl, launch, printPdf, readJson, readOptions, requireFile, rich, run, write };
