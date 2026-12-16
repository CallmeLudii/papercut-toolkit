const fs = require('node:fs');
const path = require('node:path');
const { array, background, esc, executable, printPdf, readJson, readOptions, rich, run, write } = require('../lib/build.cjs');

const types = new Set(['title', 'punkte', 'zahlen', 'quiz', 'abschluss']);
function slideMarkup(slide, index, image, deck) {
  if (!slide || !types.has(slide.type)) throw Error('Folie ' + (index + 1) + ': unbekannter Folientyp.');
  const kicker = slide.kicker ?? (index === 0 ? deck.kicker : '');
  const heading = rich(slide.title);
  const optionalKicker = kicker ? '<div class="kicker rv" style="--i:1">' + esc(kicker) + '</div>' : '';
  let content = '';
  let extra = '';
  if (slide.type === 'title' || slide.type === 'abschluss') {
    const subtitle = slide.type === 'title' ? slide.subtitle : slide.text;
    content = '<h1 class="rv" style="--i:2">' + heading + '</h1><div class="rule rv" style="--i:3"></div>'
      + (subtitle ? '<div class="sub rv" style="--i:4">' + rich(subtitle) + '</div>' : '');
    if (slide.type === 'title' && deck.siegel) extra = '<div class="hanko rv">' + esc(deck.siegel) + '</div>';
  } else if (slide.type === 'punkte') {
    content = '<h2 class="rv" style="--i:1">' + heading + '</h2><ul class="pts">'
      + array(slide.points, 'Punkte der Folie').map((point, i) => '<li class="rv" style="--i:' + (i + 2) + '">' + rich(point) + '</li>').join('') + '</ul>';
  } else if (slide.type === 'zahlen') {
    content = '<h2 class="rv" style="--i:1">' + heading + '</h2><div class="cards">' + array(slide.items, 'Zahlenkarten').map((item, i) => {
      const printed = String(item.value ?? '');
      const input = typeof item.value === 'number' ? item.value : Number(printed.replace(/\./g, '').replace(',', '.'));
      const decimals = Math.min(8, (printed.split(typeof item.value === 'number' ? '.' : ',')[1] || '').length);
      const value = Number.isFinite(input) && printed.trim() !== ''
        ? '<span class="num" data-v="' + input + '" data-dec="' + decimals + '">' + esc(printed) + '</span>'
        : '<span class="num">' + esc(printed) + '</span>';
      return '<div class="card rv" style="--i:' + (i + 2) + '"><div class="big">' + value
        + (item.unit ? '<span class="unit">' + esc(item.unit) + '</span>' : '')
        + '</div><div class="lab">' + rich(item.label) + '</div><div class="vgl">' + rich(item.vergleich) + '</div></div>';
    }).join('') + '</div>';
  } else {
    const answers = array(slide.antworten, 'Quiz-Antworten');
    if (!Number.isInteger(slide.richtig) || slide.richtig < 0 || slide.richtig >= answers.length) throw Error('Quiz: richtig muss ein gültiger Antwortindex ab 0 sein.');
    content = '<h2 class="rv" style="--i:1">' + heading + '</h2><div class="sub">' + rich(slide.frage) + '</div>'
      + '<div class="quiz opts" data-ok="' + slide.richtig + '">' + answers.map(answer => '<button class="opt rv">' + rich(answer) + '</button>').join('')
      + '<div class="erk">' + rich(slide.erklaerung) + '</div></div>';
  }
  return '<section class="slide" data-notes="' + esc(slide.notes) + '"><div class="bg"' + image + '></div><div class="panel">' + optionalKicker + content + '</div>' + extra + '</section>';
}

run(() => {
  const { input, output, flags } = readOptions(process.argv.slice(2), ['--pdf', '--mit-bildern', '--ohne-bilder']);
  const deck = readJson(input);
  const slides = array(deck.slides, 'slides');
  const browser = flags.has('--mit-bildern') || flags.has('--pdf') ? executable() : null;
  const visual = flags.has('--mit-bildern') ? browser : null;
  const built = slides.map((slide, i) => slideMarkup(slide, i, background(visual, deck, slide, slide.seed ?? (deck.seed ?? 7) + i * 7), deck));
  const css = fs.readFileSync(path.join(__dirname, 'kit.css'), 'utf8');
  const js = fs.readFileSync(path.join(__dirname, 'kit.js'), 'utf8');
  write(output, '<!doctype html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
    + '<title>' + esc(deck.title || 'Präsentation') + '</title><style>' + css + '</style></head><body><main class="stage">' + built.join('')
    + '</main><div class="hud"><div class="bar"></div><button class="nav l" aria-label="Zurück">‹</button><button class="nav r" aria-label="Weiter">›</button>'
    + '<span class="cnt" aria-live="polite"></span></div><aside id="notes" aria-label="Sprechzettel"></aside><script>' + js + '</script></body></html>');
  const stem = output.replace(/\.html?$/i, '');
  write(stem + '-sprechzettel.md', '# Sprechzettel: ' + (deck.title || 'Präsentation') + '\n\n' + slides.map((slide, i) =>
    '## Folie ' + (i + 1) + ': ' + slide.title + '\n\n' + (slide.notes || '(keine Notiz)')).join('\n\n') + '\n');
  if (flags.has('--pdf')) printPdf(browser, output, stem + '.pdf');
  console.log('Präsentation und Sprechzettel:', output);
});
