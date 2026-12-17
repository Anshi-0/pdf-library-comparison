const fs = require('node:fs');
const lock = JSON.parse(fs.readFileSync('package-lock.json', 'utf8'));
const rows = Object.entries(lock.packages || {}).filter(([key]) => key.startsWith('node_modules/')).map(([key, p]) => ({
  name: key.slice('node_modules/'.length), version: p.version || '', license: p.license || 'UNDECLARED',
  resolved: p.resolved || '', optional: Boolean(p.optional)
})).sort((a,b) => a.name.localeCompare(b.name));
const counts = {};
for (const row of rows) counts[row.license] = (counts[row.license] || 0) + 1;
fs.mkdirSync('outputs/audits', { recursive: true });
fs.writeFileSync('outputs/audits/dependency-licenses.json', JSON.stringify({ generatedAt: new Date().toISOString(), packageCount: rows.length, counts, packages: rows }, null, 2) + '\n');
console.log(JSON.stringify({ packageCount: rows.length, counts, output: 'outputs/audits/dependency-licenses.json' }, null, 2));
if (rows.some(row => row.license === 'UNDECLARED')) { console.error('Some packages have no lockfile licence metadata; manual review required.'); process.exitCode = 2; }