const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const source = path.join(root, 'extension');
const target = path.join(root, 'dist', 'extension');

fs.mkdirSync(target, { recursive: true });
for (const file of fs.readdirSync(source)) {
  fs.copyFileSync(path.join(source, file), path.join(target, file));
}
fs.copyFileSync(path.join(root, 'dist', 'dist.js'), path.join(target, 'dist.js'));

console.log(`Extension ready: ${target}`);
