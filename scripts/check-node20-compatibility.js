const fs = require('node:fs');
const path = require('node:path');

const project = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'package.json'), 'utf8'));
const [major, minor, patch] = process.versions.node.split('.').map(Number);

if (major !== 20 || minor < 19) {
  throw new Error(`Expected Node >=20.19.0 <21.0.0; running ${process.version}`);
}

console.log(`Runtime: Node ${process.version}`);
for (const [name, expectedVersion] of Object.entries(project.dependencies || {})) {
  const manifestPath = path.join(process.cwd(), 'node_modules', name, 'package.json');
  if (!fs.existsSync(manifestPath)) {
    throw new Error(`Missing installed direct dependency: ${name}`);
  }
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  const engine = manifest.engines && manifest.engines.node ? manifest.engines.node : '(not declared)';
  if (manifest.version !== expectedVersion) {
    throw new Error(`${name}: expected pinned ${expectedVersion}, installed ${manifest.version}`);
  }
  const min = engine.match(/>=\s*(\d+)(?:\.(\d+))?(?:\.(\d+))?/);
  if (min) {
    const required = [Number(min[1]), Number(min[2] || 0), Number(min[3] || 0)];
    const actual = [major, minor, patch];
    const tooOld = required.some((n, i) => {
      for (let j = 0; j < i; j++) if (actual[j] !== required[j]) return false;
      return actual[i] < n;
    });
    if (tooOld) {
      throw new Error(`${name}@${manifest.version} requires Node ${engine}; current is ${process.version}`);
    }
  }
  if (/>=\s*(2[1-9]|[3-9]\d)\./.test(engine)) {
    throw new Error(`${name}@${manifest.version} excludes Node 20: engines.node=${engine}`);
  }
  console.log(`PASS ${name}@${manifest.version} | engines.node: ${engine}`);
}
console.log('Direct dependency engine checks passed. Puppeteer browser launch is tested by sample:puppeteer.');
