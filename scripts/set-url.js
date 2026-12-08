/* Point the Android app at your live server:  npm run set-url -- https://your-app.onrender.com */
const fs = require('fs'), path = require('path');
const url = (process.argv[2] || '').replace(/\/+$/, '');
if (!/^https:\/\/[^/]+/.test(url)) { console.error('Usage: npm run set-url -- https://your-app.onrender.com'); process.exit(1); }
const f = path.join(__dirname, '..', 'capacitor.config.json');
const c = JSON.parse(fs.readFileSync(f, 'utf8'));
c.server.url = url;
fs.writeFileSync(f, JSON.stringify(c, null, 2) + '\n');
console.log('Android app now opens ' + url + '. Run: npx cap sync android');
