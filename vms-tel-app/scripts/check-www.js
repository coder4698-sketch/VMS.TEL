// Fails the build early if the web app is missing, so you never get a 20 KB empty APK.
const fs = require('fs'), path = require('path');
const f = path.join(__dirname, '..', 'www', 'index.html');
if (!fs.existsSync(f)) { console.error('ERROR: www/index.html is missing'); process.exit(1); }
const size = fs.statSync(f).size;
if (size < 5000) { console.error('ERROR: www/index.html is too small (' + size + ' bytes)'); process.exit(1); }
console.log('OK: www/index.html found (' + size + ' bytes)');
