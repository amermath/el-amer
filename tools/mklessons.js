/* El amer · مولد صفحة HTML لكل درس (شرح مختصر + أمثلة محلولة + لينك الامتحان) */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const BASE = 'https://amermath.github.io/el-amer';
const MATH_CSS = fs.readFileSync(path.join(__dirname, '..', 'styles.css'), 'utf8').split('/* ---- التعبيرات الرياضية')[1].split('*/')[1];
global.window = {};
eval(fs.readFileSync(path.join(ROOT, 'data/content.js'), 'utf8'));
const D = window.ELAMER_CONTENT;
const IDX = JSON.parse(fs.readFileSync(path.join(ROOT, 'exams/index.json'), 'utf8'));

const GRADES = {};
D.grades.forEach(g => GRADES[g.id] = g);
const ALIAS = { p4: 'رابعة ابتدائي', p5: 'خامسة ابتدائي', p6: 'سادسة ابتدائي', p1: 'أولى إعدادي', p2: 'تانية إعدادي', p3: 'تالتة إعدادي', s1: 'أولى ثانوي', s2: 'تانية ثانوي', s3: 'تالتة ثانوي' };
const aliasOf = g => ALIAS[g.id] || g.name;
const YEAR = '2026 / 2027';

const CSS = `
*{box-sizing:border-box}
body{margin:0;background:#F7F3E9;color:#14213d;font-family:'Cairo','Segoe UI',Tahoma,system-ui,sans-serif;line-height:1.9}
.wrap{max-width:760px;margin:0 auto;padding:18px 16px 40px}
a{color:#14213d}
.top{padding:14px 0 8px;border-bottom:2px solid #c9a227;margin-bottom:14px}
.top a{font-weight:800;font-size:19px;text-decoration:none}
.crumbs{font-size:13px;color:#5a6272;margin:0 0 10px}
.crumbs a{color:#5a6272;text-decoration:none}
h1{font-size:23px;line-height:1.55;margin:6px 0 12px}
h2{font-size:17px;margin:24px 0 10px;padding-inline-start:10px;border-inline-start:4px solid #c9a227}
.lead{color:#3d4657;font-size:15.5px;margin:0 0 8px}
.card{background:#fff;border-radius:14px;padding:14px 16px;margin:10px 0;box-shadow:0 4px 14px rgba(14,30,58,.07)}
p.rule{margin:8px 0;font-size:15px;line-height:1.9}

.ex{background:#fff;border-radius:14px;padding:14px 16px;margin:10px 0;box-shadow:0 4px 14px rgba(14,30,58,.07)}
.ex .q{color:#c0392b;font-weight:700;margin:0 0 8px;font-size:15px}
.ex .a{color:#14213d;margin:0 0 6px;font-size:15px}
.ex .s{color:#1b7a3e;margin:0;font-size:14.5px}
.prac{background:#fff;border-radius:14px;padding:14px 16px;margin:10px 0;box-shadow:0 4px 14px rgba(14,30,58,.07)}
.prac p{margin:6px 0;font-size:15px}
.cta{display:flex;gap:10px;flex-wrap:wrap;margin:22px 0 6px}
.btn{display:inline-block;background:#14213d;color:#fff;text-decoration:none;padding:11px 18px;border-radius:12px;font-weight:700;font-size:15px}
.btn.ghost{background:#fff;color:#14213d;border:1.5px solid #14213d}
.nav{display:flex;gap:10px;flex-wrap:wrap;margin:18px 0 0;font-size:14px}
.nav a{background:#fff;border-radius:10px;padding:8px 12px;text-decoration:none;box-shadow:0 3px 10px rgba(14,30,58,.06)}
footer{margin-top:30px;border-top:1px solid #e3ddcd;padding-top:14px;font-size:13px;color:#5a6272}
footer a{color:#14213d}
`;

const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const fmt0 = t => esc(t)
  .replace(/([0-9٠-٩]+)\s*\/\s*\(([^()]+)\)/g, '<bdi dir="ltr"><span class="frac"><span class="num">$1</span><span class="den">($2)</span></span></bdi>')
  .replace(/([0-9٠-٩]+|[ء-ي]{1,3})\s*\/\s*([0-9٠-٩]+|[ء-ي]{1,3})(?![ء-ي])/g, '<bdi dir="ltr"><span class="frac"><span class="num">$1</span><span class="den">$2</span></span></bdi>')
  .replace(/\^([0-9٠-٩]+)/g, '<sup>$1</sup>');
/* $...$ = تعبير رياضي لاتيني. كل مقطع عنصر لوحده، واتجاه السطر بيتبع أول مقطع:
   لو السطر يبدأ برياضة يبقى LTR (زي سطور الحل)، لو يبدأ بعربي يبقى RTL. */
const ital = h => h;
const fmt = (t, force) => {
  const parts = String(t == null ? '' : t).split(/\$([^$]+)\$/);
  const arWords = (String(t == null ? '' : t).replace(/\$[^$]*\$/g, ' ').match(/[\u0621-\u064A]+/g) || []).length;
  const forceLtr = force === 'ltr' && arWords <= 1;
  const firstIsMath = forceLtr ? true : parts[0].trim() === '';
  const segs = parts.map((p, i) => i % 2
    ? '<bdi dir="ltr" class="mth">' + ital(fmt0(p)) + '</bdi>'
    : fmt0(p).replace(/\n/g, '<br>').replace(/[\u0621-\u064A\u064B-\u0652\u0670\u0640]+(?:[\s]+[\u0621-\u064A\u064B-\u0652\u0670\u0640]+)*/g, '<bdi dir="rtl">$&</bdi>'));
  var dir = firstIsMath ? 'ltr' : 'rtl';
  var inner = segs.join('');
  // علامة آخر الجملة تفضل في آخر السطر: RLM في العربي، LRM في الرياضة
  if (/[.!؟]$/.test(inner)) inner += (dir === 'rtl' ? '\u200F' : '\u200E');
  return '<span dir="' + dir + '" class="ln">' + inner + '</span>';
};
const url = p => BASE + p;

function lessonTitle(exTitle) {
  return exTitle.replace(/^امتحان درس:\s*/, '').replace(/\s*·\s*.+$/, '').trim();
}

const manifest = {};
const contentDir = path.join(__dirname, 'lessons');
const specs = {};
fs.readdirSync(contentDir).filter(f => f.endsWith('.json')).forEach(f => {
  specs[f.replace(/\.json$/, '')] = JSON.parse(fs.readFileSync(path.join(contentDir, f), 'utf8'));
});

let written = 0;
Object.keys(specs).forEach(grade => {
  const g = GRADES[grade];
  if (!g) return;
  const spec = specs[grade];
  const lessons = IDX.exams.filter(e => e.grade === grade && /u\d+-l\d+/.test(e.id));
  manifest[grade] = [];
  lessons.forEach((e, i) => {
    const c = spec[e.id];
    if (!c) return; // صفحة الدرس بتتعمل لما يكون فيه محتوى معتمد
    const ex = JSON.parse(fs.readFileSync(path.join(ROOT, 'exams', e.id + '.json'), 'utf8'));
    const title = lessonTitle(e.title);
    const unit = e.groupLabel || '';
    const qs = ex.questions;
    const examples = qs.slice(0, 6).map(q => ({
      q: q.q, a: q.options[q.answer], s: q.explain
    }));
    const practice = qs.slice(6, 10).map(q => q.q);
    const prev = lessons[i - 1], next = lessons[i + 1];
    const p = `/${grade}/l/${e.id}/`;
    const pageUrl = url(p);
    const desc = `امتحان على درس ${title} — امتحان تفاعلي بتصحيح فوري ودرجة تظهر على طول، ومعاه شرح مختصر وأمثلة محلولة وقواعد الدرس، في رياضيات ${aliasOf(g)} الترم الأول ${YEAR}. إعداد مستر عامر عبدالناصر.`;

    const html = `<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>امتحان على درس ${esc(title)} وشرحه · رياضيات ${esc(aliasOf(g))} الترم الأول ${esc(YEAR)} · مستر عامر</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${pageUrl}">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta name="theme-color" content="#0E1E3A">
<meta property="og:type" content="article">
<meta property="og:site_name" content="مستر عامر · سلسلة العامر">
<meta property="og:locale" content="ar_EG">
<meta property="og:title" content="${esc('امتحان على درس ' + title + ' وشرحه · رياضيات ' + aliasOf(g) + ' الترم الأول ' + YEAR)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${pageUrl}">
<meta property="og:image" content="${BASE}/icons/og-1200x630.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/el-amer/icons/icon-192.png">
<link rel="apple-touch-icon" href="/el-amer/icons/apple-touch-icon-180.png">
<style>${CSS}
.ex sup{font-size:.65em;vertical-align:0.42em;line-height:0}
.frac{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.08;margin:0 .18em;font-size:.95em}
.frac>.num,.frac>.den{white-space:nowrap}
.frac>.num{padding:0 .22em .02em;border-bottom:1px solid currentColor}
.frac>.den{padding:.02em .22em 0}
</style>
<script type="application/ld+json">${JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        { '@type': 'EducationalOrganization', name: 'مستر عامر للرياضيات', alternateName: 'سلسلة العامر', url: BASE + '/', logo: BASE + '/icons/icon-512.png', telephone: '+201100245303', areaServed: 'EG', founder: { '@type': 'Person', name: 'عامر عبدالناصر' } },
        { '@type': 'LearningResource', name: 'شرح درس ' + title + ' — ' + g.name, description: desc, url: pageUrl, inLanguage: 'ar', learningResourceType: 'شرح درس', educationalLevel: g.name, teaches: c.rules.map(r => String(r).replace(/\$/g, '')), isPartOf: { '@type': 'Course', name: 'رياضيات ' + g.name + ' — الترم الأول', provider: { '@type': 'EducationalOrganization', name: 'مستر عامر للرياضيات', url: BASE + '/' } } },
        { '@type': 'BreadcrumbList', itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: BASE + '/' },
          { '@type': 'ListItem', position: 2, name: g.name, item: url(`/${grade}/`) },
          { '@type': 'ListItem', position: 3, name: 'شرح درس ' + title, item: pageUrl }] }
      ]
    })}</script>
</head>
<body>
<div class="wrap">
<div class="top"><a href="/el-amer/">مستر عامر · سلسلة العامر · رياضيات</a></div>
<div class="crumbs"><a href="/el-amer/">الرئيسية</a> › <a href="/el-amer/${grade}/">${esc(g.name)}</a> › <a href="/el-amer/${grade}/sharh/">شرح العامر</a> › ${esc(title)}</div>
<main>
<h1>امتحان على درس ${esc(title)} وشرحه — رياضيات ${esc(g.name)} — الترم الأول</h1>
<p class="lead">${fmt(c.idea)}</p>
<p class="lead">${esc(unit)} · الدرس ${esc(String(i + 1))} من ${esc(String(lessons.length))} في شرح ${esc(g.name)} الترم الأول.</p>

<h2>القواعد اللي محتاجها في الدرس</h2>
<div class="card">${c.rules.map((r, i) => `<p class="rule">${fmt(esc(String(i + 1)) + '. ' + r)}</p>`).join('')}</div>

<h2>أمثلة محلولة</h2>
${examples.map((x, k) => `<div class="ex"><p class="q">مثال ${esc(String(k + 1))}: ${fmt(x.q)}</p><p class="a">الإجابة: <b>${fmt(x.a, 'ltr')}</b></p><p class="s">${fmt(x.s, 'ltr')}</p></div>`).join('\n')}

${c.trap ? `<h2>غلطة شائعة</h2><div class="card"><p>${fmt(c.trap)}</p></div>` : ''}

<h2>جرّب بنفسك</h2>
<div class="prac">${practice.map((q, k) => `<p>${fmt(esc(String(k + 1)) + '. ' + q)}</p>`).join('')}</div>

<div class="cta">
<a class="btn" href="/el-amer/#/x/${esc(e.id)}">حل الامتحان التفاعلي على الدرس</a>
<a class="btn ghost" href="/el-amer/${grade}/sharh/">كل دروس ${esc(g.name)}</a>
</div>

<div class="nav">
${prev && spec[prev.id] ? `<a href="/el-amer/${grade}/l/${prev.id}/">→ الدرس السابق: ${esc(lessonTitle(prev.title))}</a>` : ''}
<a href="/el-amer/${grade}/">صفحة ${esc(g.name)}</a>
${next && spec[next.id] ? `<a href="/el-amer/${grade}/l/${next.id}/">الدرس التالي: ${esc(lessonTitle(next.title))} ←</a>` : ''}
</div>
</main>
<footer>
<p>سلسلة العامر · رياضيات · إعداد الأستاذ عامر عبدالناصر · <a href="https://wa.me/201100245303">01100245303</a></p>
<p><a href="/el-amer/about/">عن المستر</a></p>
</footer>
</div>
</body>
</html>
`;
    const dir = path.join(ROOT, grade, 'l', e.id);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'index.html'), html, 'utf8');
    manifest[grade].push({ id: e.id, title, unit, path: p });
    written++;
  });
});

fs.writeFileSync(path.join(contentDir, 'manifest.json'), JSON.stringify(manifest, null, 1), 'utf8');

const LESSON_INDEX = [];
Object.keys(manifest).forEach(g => manifest[g].forEach(l => LESSON_INDEX.push({ id: l.id, grade: g, title: l.title, unit: l.unit, path: l.path })));
fs.writeFileSync(path.join(ROOT, 'data', 'lessons.js'), 'window.ELAMER_LESSONS = ' + JSON.stringify(LESSON_INDEX) + ';\n', 'utf8');
console.log('lessons index:', LESSON_INDEX.length);
console.log('lesson pages:', written);
Object.keys(manifest).forEach(g => console.log('  ', g, manifest[g].length));
