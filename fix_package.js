const fs = require('fs');

const pkgPath = 'package.json';
const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));

// Hostinger tries to run npm install or yarn.
// Nextjs apps on Hostinger need a clean start command
pkg.scripts['start'] = 'yarn workspace @calcom/web start';
pkg.scripts['build:hostinger'] = 'yarn install && yarn workspace @calcom/web build';

// Relax engine restrictions which breaks Hostinger automated builds
delete pkg.engines.yarn;
delete pkg.engines.node;

fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2), 'utf8');
