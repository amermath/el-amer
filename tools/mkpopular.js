/* يبني data/popular.js: أحدث الدروس (من تاريخ آخر كوميت لكل صفحة درس) + الأكثر فتحًا (من Umami) */
const fs = require('fs'), path = require('path'), cp = require('child_process');
const ROOT = path.resolve(__dirname, '..');
const LESSONS = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/lessons.js'), 'utf8')
  .replace(/^window\.ELAMER_LESSONS\s*=\s*/, '').replace(/;\s*$/, ''));
const out = cp.execSync('git log --format=@%cs --name-only', { cwd: ROOT, maxBuffer: 128 * 1024 * 1024 }).toString();
const dates = {}; let cur = null;
out.split('\n').forEach(l => { const t = l.trim(); if (!t) return; if (t[0] === '@') { cur = t.slice(1); return; } if (cur && !dates[t]) dates[t] = cur; });
/* أحدث درس اتضاف في كل صف (مش ٦ دروس من نفس الصف) */
const sorted = LESSONS.map(l => Object.assign({}, l, { d: dates[l.path.replace(/^\//, '') + 'index.html'] || '' }))
  .filter(x => x.d).sort((a, b) => b.d.localeCompare(a.d));
const seenG = {};
const latest = [];
for (const l of sorted) { if (seenG[l.grade]) continue; seenG[l.grade] = 1; latest.push(l); if (latest.length >= 6) break; }
latest.forEach(l => { l.date = l.d; delete l.d; });
/* الأكثر فتحًا: عدد فتحات الملفات في Umami من ٢٥ نوفمبر ل٢٥ ديسمبر ٢٠٢٦ */
const TOP = [
  { id: 'p3-notes-term1-full', n: 4 }, { id: 's3-models-al-amer-applied-models', n: 3 },
  { id: 'p4-questions-1', n: 3 }, { id: 'p1-notes-amthanat-2027-20-models', n: 2 },
  { id: 'p1-models-adarat-1', n: 2 }, { id: 'p3-answers-1', n: 2 },
  { id: 'p5-models-adarat-1', n: 2 }, { id: 'p3-questions-1', n: 2 }
];
fs.writeFileSync(path.join(ROOT, 'data/popular.js'),
  'window.ELAMER_POPULAR = ' + JSON.stringify({ latest, top: TOP, startGrade: 'p3', built: new Date().toISOString().slice(0, 10) }) + ';\n', 'utf8');
console.log('latest:', latest.length, '| top:', TOP.length);
latest.forEach(l => console.log(' ', l.date, l.grade, l.title));
