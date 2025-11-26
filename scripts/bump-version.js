// Generates a semver-compatible prerelease version using current timestamp
const fs = require('fs');
const path = require('path');

const pkgPath = path.join(__dirname, '..', 'package.json');
const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));

const now = new Date();
const pad = (value) => String(value).padStart(2, '0');
const formatter = new Intl.DateTimeFormat('en-US', {
  timeZone: 'America/Los_Angeles',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
});
const parts = Object.fromEntries(formatter.formatToParts(now).map(({ type, value }) => [type, value]));
const stamp = `${parts.year}-${parts.month}-${parts.day}-${parts.hour}-${parts.minute}`; // yyyy-mm-dd-hh-mm in PST
pkg.version = `${stamp}`;

fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + '\n');

const lockPath = path.join(__dirname, '..', 'package-lock.json');
if (fs.existsSync(lockPath)) {
  const lock = JSON.parse(fs.readFileSync(lockPath, 'utf8'));
  lock.version = pkg.version;
  if (lock.packages && lock.packages['']) {
    lock.packages[''].version = pkg.version;
  }
  fs.writeFileSync(lockPath, JSON.stringify(lock, null, 2) + '\n');
}

const versionFilePath = path.join(__dirname, '..', 'src', 'version.ts');
const versionFile = `// Auto-generated during build. Do not edit manually.\nexport const APP_VERSION = '${pkg.version}';\n`;
fs.writeFileSync(versionFilePath, versionFile);
