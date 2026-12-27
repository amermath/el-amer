/* El amer · صفحات قديمة (مجلدات summaries) بقت تحت /reviews/.
   GitHub Pages مابيدعمش 301 من السيرفر، فأقرب حاجة: صفحة تحويل
   (canonical + meta refresh + JS) + noindex,follow — اللينك القديم يفضل شغال
   والجوجل يجمع الإشارة على الصفحة الجديدة. آمن لو اشتغل أكتر من مرة. */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const BASE = 'https://amermath.github.io/el-amer';
const LEGACY = 'summaries';
const TARGET = 'reviews';
let n = 0;

const stub = (target, label) => `<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${label} — الصفحة دي اتنقلت</title>
<meta name="robots" content="noindex,follow">
<link rel="canonical" href="${target}">
<meta http-equiv="refresh" content="0;url=${target}">
<script>location.replace(${JSON.stringify(target)});</script>
<style>body{font-family:system-ui,-apple-system,"Segoe UI",Tahoma,sans-serif;background:#FAF7EF;color:#14213d;margin:0;padding:40px 18px;text-align:center;line-height:1.8}
a{color:#0E1E3A;font-weight:800}</style>
</head>
<body>
<p>الصفحة دي اتنقلت لمكان جديد.</p>
<p><a href="${target}">اضغط هنا لو ماانتقلتش لوحدها</a></p>
</body>
</html>
`;

for (const g of fs.readdirSync(ROOT)) {
  if (!/^[ps]\d$/.test(g)) continue;
  const dir = path.join(ROOT, g, LEGACY);
  if (!fs.existsSync(dir)) continue;
  const walk = d => {
    for (const f of fs.readdirSync(d)) {
      const p = path.join(d, f);
      if (fs.statSync(p).isDirectory()) { walk(p); continue; }
      if (f !== 'index.html') continue;
      const rel = path.relative(ROOT, path.dirname(p)).split(path.sep).join('/');
      let targetRel = rel.replace(/^([ps]\d)\/summaries/, '$1/reviews');
      if (!fs.existsSync(path.join(ROOT, targetRel, 'index.html'))) targetRel = `${g}/${TARGET}`;
      const target = `${BASE}/${targetRel}/`;
      const label = rel === `${g}/${LEGACY}` ? 'المراجعات' : 'الملف';
      fs.writeFileSync(p, stub(target, label), 'utf8');
      n++;
      console.log('redirect:', rel, '->', targetRel);
    }
  };
  walk(dir);
}
console.log('redirect pages:', n);
