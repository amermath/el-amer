#!/usr/bin/env node
/* El amer · يبني فهرس كلام الشرح للبحث
   بيقرأ صفحات الدروس الثابتة (مجلد l جوه كل صف) ويطلّع لكل درس
   نص مختصر من الشرح نفسه (القواعد والأمثلة والغلطة الشائعة) في data/lsearch.js،
   عشان البحث في التطبيق يلاقي الدرس بكلامه مش باسمه بس.

   الاستخدام: node tools/mksearch.js
*/
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const LIMIT = 500;

function decode(s) {
  return s
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#x27;/g, "'");
}

function textOf(html) {
  const m = html.match(/<main>([\s\S]*?)<\/main>/i);
  let body = m ? m[1] : html;
  body = body.replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ');
  body = decode(body).replace(/[\u200b-\u200f\u202a-\u202e]/g, '');
  body = body.replace(/\s+/g, ' ').trim();
  return body.length > LIMIT ? body.slice(0, LIMIT) : body;
}

const out = {};
const grades = fs.readdirSync(ROOT).filter((d) => /^p\d$|^s\d$/.test(d));
for (const g of grades) {
  const dir = path.join(ROOT, g, 'l');
  if (!fs.existsSync(dir)) continue;
  for (const id of fs.readdirSync(dir)) {
    const file = path.join(dir, id, 'index.html');
    if (!fs.existsSync(file)) continue;
    const t = textOf(fs.readFileSync(file, 'utf8'));
    if (t) out[id] = t;
  }
}

const dest = path.join(ROOT, 'data', 'lsearch.js');
fs.writeFileSync(
  dest,
  '/* El amer · فهرس كلام الشرح للبحث — مولد بـ tools/mksearch.js، متعدلش بإيدك */\n' +
    'window.ELAMER_LSEARCH = ' + JSON.stringify(out) + ';\n'
);
const kb = Math.round(fs.statSync(dest).size / 1024);
console.log('lessons indexed: ' + Object.keys(out).length + ' · ' + kb + ' KB → data/lsearch.js');
