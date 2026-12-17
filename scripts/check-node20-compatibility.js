const fs = require('node:fs');
const path = require('node:path');
const semver = require('semver');

const project = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'package.json'), 'utf8'));
const lock = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'package-lock.json'), 'utf8'));
const runtime = process.version;

if (!semver.satisfies(runtime, '>=20.19.0 <21.0.0')) {
  throw new Error(`Expected Node >=20.19.0 <21.0.0; running ${runtime}`);
}

console.log(`Runtime: ${runtime}`);
const packages = Object.entries(lock.packages || {}).filter(([key]) => key.startsWith('node_modules/'));
const failures = [];
let checked = 0;

for (const [key, locked] of packages) {
  const manifestPath = path.join(process.cwd(), key, 'package.json');
  if (!fs.existsSync(manifestPath)) {
    failures.push(`${key}: package directory or manifest missing after npm ci`);
    continue;
  }
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  if (manifest.version !== locked.version) {
    failures.push(`${key}: lockfile version ${locked.version}, installed ${manifest.version}`);
    continue;
  }
  const range = manifest.engines && manifest.engines.node;
  if (range && !semver.satisfies(runtime, range, { includePrerelease: true })) {
    failures.push(`${key}@${manifest.version}: Node ${runtime} does not satisfy engines.node ${range}`);
  } else {
    checked++;
  }
}

for (const [name, expectedVersion] of Object.entries(project.dependencies || {})) {
  const manifestPath = path.join(process.cwd(), 'node_modules', name, 'package.json');
  if (!fs.existsSync(manifestPath)) {
    failures.push(`Missing direct dependency: ${name}`);
    continue;
  }
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  if (manifest.version !== expectedVersion) {
    failures.push(`${name}: expected pinned ${expectedVersion}, installed ${manifest.version}`);
  }
}

console.log(`Checked ${checked} installed packages against their declared Node engine ranges.`);
if (failures.length) {
  console.error(failures.join('\n'));
  process.exitCode = 1;
} else {
  console.log('PASS: all installed lockfile packages and direct pins satisfy Node 20.');
}
