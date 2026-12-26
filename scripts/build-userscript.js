const fs = require('fs');
const path = require('path');

const PLACEHOLDER = '/* __TOOL_CODE__ */';

const root = path.resolve(__dirname, '..');
const launcher = fs.readFileSync(path.join(root, 'userscript', 'launcher.user.js'), 'utf8');
const tool = fs.readFileSync(path.join(root, 'dist', 'dist.js'), 'utf8');
const target = path.join(root, 'dist', 'instagram-unfollowers.user.js');

if (!launcher.includes(PLACEHOLDER)) {
  throw new Error(`${PLACEHOLDER} not found in the launcher`);
}
// A function, because the tool's code contains "$" sequences replace() would expand.
fs.writeFileSync(target, launcher.replace(PLACEHOLDER, () => tool));

console.log(`Userscript ready: ${target}`);
