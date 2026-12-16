const path = require('node:path');
const fs = require('node:fs');
const { dimensions, executable, generatorUrl, launch, requireFile, run } = require('../lib/build.cjs');

run(() => {
  const [target, ...options] = process.argv.slice(2);
  if (!target || !target.endsWith('.png')) throw Error('Aufruf: node papercut-generator/erstellen.js bild.png format=folie seed=5 theme=morgen');
  const params = new URLSearchParams();
  for (const option of options) {
    const equals = option.indexOf('=');
    if (equals < 1) throw Error('Optionen als schluessel=wert angeben: ' + option);
    params.set(option.slice(0, equals), option.slice(equals + 1));
  }
  const format = params.get('format') || 'folie';
  if (!Object.hasOwn(dimensions, format)) throw Error('Unbekanntes Format: ' + format);
  params.delete('format');
  params.delete('dump');
  params.set('fmt', format);
  params.set('clean', '1');
  params.set('logo', '0');
  let [width, height] = dimensions[format];
  if (params.has('sheet')) {
    const seeds = params.get('sheet').split(',');
    if (seeds.length < 2 || seeds.length > 12 || seeds.some(seed => !/^\d+$/.test(seed))) throw Error('sheet erwartet 2 bis 12 durch Kommas getrennte Seeds.');
    const tile = Math.round(600 * height / width) + 30;
    width = 1230;
    height = Math.ceil(seeds.length / 2) * (tile + 10) + 20;
  }
  fs.mkdirSync(path.dirname(path.resolve(target)), { recursive: true });
  launch(executable(), ['--hide-scrollbars', '--force-device-scale-factor=1', '--virtual-time-budget=5000',
    '--window-size=' + width + ',' + height, '--screenshot=' + path.resolve(target), generatorUrl(params)]);
  requireFile(target, 'PNG');
  console.log('Papercut-Bild:', target);
});
