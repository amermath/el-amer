#!/usr/bin/env node
/* El amer · بطاقات القوانين: بيطلّع قواعد كل درس من صفحات الشرح في data/cards.js */
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');

function decode(s) {
  return s.replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&#x27;/g, "'").replace(/&rlm;|&lrm;/g, '');
}
function textOf(html) {
  return decode(html.replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, ' '))
    .replace(/[\u200b-\u200f\u202a-\u202e]/g, '').replace(/\s+/g, ' ').trim();
}

const out = {};
let total = 0;
for (const g of fs.readdirSync(ROOT).filter(d => /^p\d$|^s\d$/.test(d))) {
  const ldir = path.join(ROOT, g, 'l');
  if (!fs.existsSync(ldir)) continue;
  for (const id of fs.readdirSync(ldir)) {
    const f = path.join(ldir, id, 'index.html');
    if (!fs.existsSync(f)) continue;
    const html = fs.readFileSync(f, 'utf8');
    const i = html.indexOf('القواعد اللي محتاجها في الدرس');
    if (i < 0) continue;
    const seg = html.slice(i);
    const end = seg.indexOf('<h2', 10);
    const block = end > 0 ? seg.slice(0, end) : seg;
    const rules = [];
    const re = /<p class="rule">([\s\S]*?)<\/p>/g;
    let m;
    while ((m = re.exec(block))) {
      const t = textOf(m[1]).replace(/^\d+\.\s*/, '');
      if (t) rules.push(t);
    }
    if (!rules.length) continue;
    const hm = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/);
    const title = (hm ? textOf(hm[1]) : id).split('—')[0].replace(/^امتحان على درس\s*/, '').replace(/\s*وشرحه\s*$/, '').trim();
    out[id] = { g: g, t: title, p: '/' + g + '/l/' + id + '/', r: rules };
    total += rules.length;
  }
}
fs.writeFileSync(path.join(ROOT, 'data/cards.js'), 'window.ELAMER_CARDS = ' + JSON.stringify(out) + ';\n');
console.log('cards: ' + Object.keys(out).length + ' lessons · ' + total + ' rules');
