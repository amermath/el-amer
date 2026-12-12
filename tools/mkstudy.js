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
grades.s1 = exams.filter(x => /^s1-u\d+-l\d+$/.test(x.id)).map(x => ({
  id: x.id, title: x.title.replace(/^امتحان درس: /, '').split(' · ')[0], unit: x.groupLabel
}));
if (grades.s1.length !== 18) throw Error('Review first-secondary coverage');
const titles = Object.fromEntries(exams.map(x => [x.id, { grade:x.grade, title:x.title }]));
fs.writeFileSync('data/study.js', 'window.ELAMER_STUDY = ' + JSON.stringify({grades, titles}) + ';\n');
