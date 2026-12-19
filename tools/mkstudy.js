const fs = require('fs');
const manifest = require('./lessons/manifest.json');
const exams = require('../exams/index.json').exams;
const byId = new Map(exams.map(x => [x.id, x]));
const grades = {};
for (const [grade, lessons] of Object.entries(manifest)) {
  grades[grade] = lessons.map(x => {
    if (!byId.has(x.id) || !/^\/[\w/-]+\/$/.test(x.path) || !fs.existsSync('.' + x.path + 'index.html')) throw Error(x.id);
    return { id: x.id, title: x.title, unit: x.unit, path: x.path };
  });
}
function fromExams(grade, re) {
  return exams.filter(x => x.grade === grade && re.test(x.id)).map(x => ({
    id: x.id,
    title: x.title.replace(/^امتحان (?:درس|مفهوم): /, '').split(' · ')[0],
    unit: x.groupLabel || ''
  }));
}
/* الدروس في الثانوي بتتبني من امتحانات الدرس نفسها.
   s2 عنده عيلتين: امتحان درس (s2-bac-chN-lN) وامتحان مفهوم (s2-bac-N-N)؛
   خطة المذاكرة المفروض تمشي على الدروس، فبناخد عيلة الدرس الأول وبعدين المفهوم كبديل. */
function firstFamily(grade, regexes) {
  for (const re of regexes) {
    const list = fromExams(grade, re);
    if (list.length) return list;
  }
  return [];
}
grades.s1 = firstFamily('s1', [/^s1-u\d+-l\d+$/]);
grades.s2 = firstFamily('s2', [/^s2-bac-ch\d+-l\d+$/, /^s2-bac-\d+-\d+$/]);
grades.s3 = firstFamily('s3', [/^s3-(?:pure|app)-u\d+-l\d+$/, /^s3-/]);
for (const g of ['s1', 's2', 's3']) if (!grades[g].length) throw Error('Empty study list: ' + g);
const titles = Object.fromEntries(exams.map(x => [x.id, { grade:x.grade, title:x.title }]));
fs.writeFileSync('data/study.js', 'window.ELAMER_STUDY = ' + JSON.stringify({grades, titles}) + ';\n');
