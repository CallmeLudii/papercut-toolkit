const { execFileSync } = require('node:child_process');
const path = require('node:path');

for (const [script, stem] of [['bauen-ui.js','praesentation'], ['bauen-dash.js','dashboard']]) {
  execFileSync(process.execPath, [
    path.join(__dirname, '..', 'papercut-ui', script),
    path.join(__dirname, stem + '.json'),
    path.join(__dirname, stem + '.html'),
    '--ohne-bilder',
  ], { stdio: 'inherit' });
}
