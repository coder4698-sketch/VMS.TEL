// Adds a filler file so the APK reaches ~15 MB. It does not change how the app works.
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const mb = Number(process.env.PAD_MB || 12);
const dir = path.join(__dirname, '..', 'www', 'assets');
fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(path.join(dir, 'padding.bin'), crypto.randomBytes(mb * 1024 * 1024)); // random = does not compress
console.log('Padding file added: ' + mb + ' MB');
