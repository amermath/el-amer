/* صفحات أقسام قديمة (مجلدات summaries) بقت مكررة مع مجلدات reviews.
   بنعلّمها noindex + canonical على النسخة الصح بدل ما نمسحها. آمن لو اشتغل أكتر من مرة. */
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const BASE = 'https://amermath.github.io/el-amer';
const LEGACY = ['summaries'];
let n = 0;
for (const g of fs.readdirSync(ROOT)) {
  if (!/^[ps]\d$/.test(g)) continue;
  for (const sec of LEGACY) {
    const dir = path.join(ROOT, g, sec);
    if (!fs.existsSync(dir)) continue;
    const walk = d => {
      for (const f of fs.readdirSync(d)) {
        const p = path.join(d, f);
        if (fs.statSync(p).isDirectory()) { walk(p); continue; }
        if (f !== 'index.html') continue;
        let html = fs.readFileSync(p, 'utf8');
        const rel = path.relative(ROOT, path.dirname(p)).split(path.sep).join('/');
        const target = rel.replace(/^([ps]\d)\/summaries/, '$1/reviews');
        const canon = BASE + '/' + target + '/';
        if (/name="robots" content="noindex/.test(html)) continue;
        html = html.replace(/<meta name="robots" content="[^"]*">/, '<meta name="robots" content="noindex,follow">');
        if (/<link rel="canonical"/.test(html)) html = html.replace(/<link rel="canonical" href="[^"]*">/, '<link rel="canonical" href="' + canon + '">');
        else html = html.replace('</head>', '<link rel="canonical" href="' + canon + '">\n</head>');
        fs.writeFileSync(p, html, 'utf8');
        n++;
        console.log('noindex+canonical:', rel, '->', canon);
      }
    };
    walk(dir);
  }
}
console.log('pages updated:', n);
