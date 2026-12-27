/* El amer · مولد صفحات الظهور على جوجل (صفحات HTML حقيقية بدون #) */
const fs = require('fs');
const path = require('path');
const { examMath } = require('./mathfmt.js');

const ROOT = path.resolve(__dirname, '..');
const BASE = 'https://amermath.github.io/el-amer';
global.window = {};
eval(fs.readFileSync(path.join(ROOT, 'data/content.js'), 'utf8'));
const D = window.ELAMER_CONTENT;
const EX = JSON.parse(fs.readFileSync(path.join(ROOT, 'exams/index.json'), 'utf8'));

/* --only <id,id,...> | --only auto : توليد صفحات الامتحانات دي بس (بيستخدمه tools/publish-exams.sh) */
const ONLY = (() => {
  const i = process.argv.indexOf('--only');
  if (i < 0) return null;
  let v = process.argv[i + 1] || 'auto';
  if (v === 'auto') {
    const out = require('child_process').execSync('git status --porcelain exams', { cwd: ROOT }).toString();
    v = out.split('\n').map(l => l.slice(3).trim())
      .filter(f => /^exams\/.+\.json$/.test(f))
      .map(f => f.replace(/^exams\//, '').replace(/\.json$/, '')).join(',');
  }
  const ids = v.split(',').map(x => x.trim()).filter(Boolean);
  return ids.length ? new Set(ids) : null;
})();
const ONLY_PATHS = new Set();
let LESSONS = {};
try { LESSONS = JSON.parse(fs.readFileSync(path.join(__dirname, 'lessons/manifest.json'), 'utf8')); } catch (e) { LESSONS = {}; }
function lessonsBlock(grade) {
  const ls = LESSONS[grade] || [];
  if (!ls.length) return secLessonsBlock(grade);
  const units = {};
  ls.forEach(l => { const u = l.unit || 'دروس'; (units[u] = units[u] || []).push(l); });
  let h = '<h2>شرح الدروس (' + ls.length + ' درس)</h2>';
  Object.keys(units).forEach(u => {
    h += '<div class="card"><p style="margin:0 0 8px;font-weight:800">' + esc(u) + '</p><ul class="files" style="margin:0">' +
      units[u].map(l => '<li><a href="/el-amer' + l.path + '">شرح درس ' + esc(l.title) + '</a></li>').join('') + '</ul></div>';
  });
  return h;
}

const SECTIONS = [
  { id: 'reviews', hint: 'مراجعة قبل الامتحان', name: 'مراجعات', title: 'المراجعات', lead: 'مراجعات نهائية وأسئلة متوقعة على منهج الترم الأول كله.' },
  { id: 'sharh', hint: 'شرح الدروس خطوة بخطوة', name: 'شرح العامر', title: 'شرح العامر', lead: 'شرح الدروس خطوة بخطوة بأمثلة محلولة وتمارين متدرجة وواجب على كل درس.' },
  { id: 'questions', hint: 'أسئلة على كل درس', name: 'مذكرات الأسئلة', title: 'مذكرات الأسئلة', lead: 'أسئلة على كل درس بنفس ترتيب المنهج، ومعاها مساحة للحل.' },
  { id: 'exams', hint: 'امتحان على كل درس بدرجة فورية', name: 'امتحانات تفاعلية', title: 'امتحانات تفاعلية', lead: 'امتحان على كل درس، بتحله على الموقع وتعرف درجتك والإجابة الصح على طول.' },
  { id: 'answers', hint: 'إجابة كل سؤال مع سبب الحل', name: 'مفاتيح الإجابات', title: 'مفاتيح الإجابات', lead: 'إجابة كل سؤال في الامتحانات التفاعلية مع سبب الحل، في ملف واحد لكل صف.' },
  { id: 'models', hint: 'نماذج الإدارات والاسترشادية', name: 'نماذج امتحانات', title: 'نماذج امتحانات', lead: 'نماذج امتحانات الإدارات والاسترشادية على نظام الترم الأول.' },
  { id: 'ministry', hint: 'كتب الوزارة الرسمية', name: 'كتب الوزارة', title: 'كتب الوزارة', lead: 'كتاب الوزارة الرسمي للرياضيات، بينفتح من موقع الوزارة.' },
  { id: 'assessments', hint: 'الأداءات والتقييمات', name: 'كتب التقييمات', title: 'كتب التقييمات', lead: 'كتاب الأداءات والتقييمات الرسمي، والتقييمات الأسبوعية.' },
  { id: 'baccalaureate', hint: 'منهج البكالوريا', name: 'كتب البكالوريا', title: 'كتب البكالوريا', lead: 'كتب منهج البكالوريا للنظام الجديد.' }
];
const SEC = {};
SECTIONS.forEach(s => SEC[s.id] = s);

const STAGE = { primary: 'المرحلة الابتدائية', prep: 'المرحلة الإعدادية', secondary: 'المرحلة الثانوية' };
const ALIAS = { p4: 'رابعة ابتدائي', p5: 'خامسة ابتدائي', p6: 'سادسة ابتدائي', p1: 'أولى إعدادي', p2: 'تانية إعدادي', p3: 'تالتة إعدادي', s1: 'أولى ثانوي', s2: 'تانية ثانوي', s3: 'تالتة ثانوي' };
const aliasOf = g => ALIAS[g.id] || g.name;
/* v398: صفحات تجميع «مراجعة ليلة الامتحان» للثانوي ممنوعة من غير موافقة المستر */
const NR_OK = ['p1', 'p2', 'p3', 'p4', 'p5', 'p6'];
/* v396: عنوان الصف بصيغة الطالب «الثالث الاعدادي» (من غير همزات) */
const gradeLong = g => String(g.name).replace(/[إأآ]/g, 'ا').replace(/ى/g, 'ي');
/* v396: السنة في العناوين «2026» لوحدها، مش «2026 / 2027» */
const titleYear = () => '2026'; /* أرقام عربية غربية في العنوان دايماً — ده اللي الطالب بيكتبه في جوجل */
const HUB_SEO = {
  p4: 'رياضيات رابعة ابتدائي الترم الأول 2026 · مذكرة وشرح وامتحانات',
  p5: 'رياضيات خامسة ابتدائي الترم الأول 2026 · مذكرة وشرح وامتحانات',
  s1: 'رياضة أولى ثانوي الترم الأول 2026 · مذكرة وشرح وامتحانات'
};
const YEAR = '2026 / 2027';
const docs = D.docs.filter(Boolean);
const examsByGrade = {};
EX.exams.forEach(e => { (examsByGrade[e.grade] = examsByGrade[e.grade] || []).push(e); });

const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  // Format math runs as LTR, with Arabic symbols isolated individually.
/* Unified math formatter: Arabic-symbol / Hindi-digit runs render right-to-left. */
var AR_MATH = 'سبصكلمنحأتθ';
var FUNCS = ['جتا', 'جا', 'ظا', 'لو', 'نها', 'قا', 'قتا'];
var OPS = '+−-=×÷<>≤≥±≠≈|';

function mEsc(s) {
  return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function tokenize(s) {
  var toks = [], i = 0, n = s.length;
  while (i < n) {
    var c = s[i];
    if (/\s/.test(c)) { i++; continue; }
    if (c === '(') {
      var depth = 1, j = i + 1;
      while (j < n && depth) { if (s[j] === '(') depth++; else if (s[j] === ')') depth--; j++; }
      toks.push({ k: 'group', inner: s.slice(i + 1, j - 1) }); i = j; continue;
    }
    if (OPS.indexOf(c) >= 0) { toks.push({ k: 'op', v: c }); i++; continue; }
    var buf = '';
    while (i < n && !/\s/.test(s[i]) && OPS.indexOf(s[i]) < 0 && s[i] !== '(' && s[i] !== ')') { buf += s[i]; i++; }
    if (!buf) { buf = s[i]; i++; }
    toks.push({ k: 'atom', v: buf });
  }
  var out = [], pending = '';
  for (var x = 0; x < toks.length; x++) {
    var t = toks[x];
    if (t.k === 'op' && (t.v === '-' || t.v === '−') && (!out.length || out[out.length - 1].k === 'op')) { pending += '−'; continue; }
    if (t.k === 'atom' && pending) { t = { k: 'atom', v: pending + t.v }; pending = ''; }
    else if (t.k === 'group' && pending) { t = { k: 'group', inner: t.inner, sign: pending }; pending = ''; }
    out.push(t);
  }
  if (pending) out.push({ k: 'atom', v: pending });
  var merged = [];
  for (var y = 0; y < out.length; y++) {
    var u = out[y];
    if (u.k === 'atom' && FUNCS.indexOf(u.v) >= 0 && out[y + 1] && out[y + 1].k === 'atom') {
      merged.push({ k: 'func', f: u.v, a: out[y + 1].v }); y++; continue;
    }
    if (u.k === 'atom' && (u.v === '√' || u.v === '∛') && out[y + 1]) {
      merged.push({ k: 'sqrt', sym: u.v, arg: out[y + 1] }); y++; continue;
    }
    merged.push(u);
  }
  return merged;
}

function wrapSeg(seg) {
  return seg
    .replace(/[\u0621-\u064a]+/g, '<bdi dir="rtl">$&</bdi>')
    .replace(/([−-]?)([0-9٠-٩]+(?:[.٬٫,][0-9٠-٩]+)*)/g, function (m0, sign, num) {
      return '<bdi dir="ltr" class="math-digits">' + (sign || '') + num + '</bdi>';
    });
}

function symbols(t) {
  var s = mEsc(t)
    .replace(/[⁰¹²³⁴-⁹]/g, function (c) {
      var m2 = {'⁰':'0','¹':'1','²':'2','³':'3','⁴':'4','⁵':'5','⁶':'6','⁷':'7','⁸':'8','⁹':'9'};
      var d2 = m2[c]; var arabic2 = DIGIT_HINDI || /[٠-٩]/.test(t);
      return '<sup>' + (arabic2 ? '٠١٢٣٤٥٦٧٨٩'[+d2] : d2) + '</sup>';
    })
    .replace(/_([0-9٠-٩]+|[ء-ي]{1,3})(?![ء-ي])/g, '<sub>$1</sub>')
    .replace(/\^([0-9٠-٩]+)|(\^)([ء-ي]{1,3})(?![ء-ي])|([²³])/g, function (_, p, c2, ar, g) {
      if (ar) return '<sup>' + ar + '</sup>';
      if (p) return '<sup>' + (/[٠-٩]/.test(t) ? toHindi(p) : p) + '</sup>';
      var arabic = DIGIT_HINDI || /[٠-٩]/.test(t);
      return '<sup>' + (arabic ? (g === '²' ? '٢' : '٣') : (g === '²' ? '2' : '3')) + '</sup>';
    });
  return s.split(/(<sup>[\s\S]*?<\/sup>|<sub>[\s\S]*?<\/sub>)/).map(function (part) {
    return /^<(sup|sub)>/.test(part) ? part : wrapSeg(part);
  }).join('');
}

var UNIT = '(?:(?:√(?:\\([^()]+\\)|[0-9٠-٩]+)|[0-9٠-٩]*√(?:\\([^()]+\\)|[0-9٠-٩]+)|(?:[0-9٠-٩]+π?|π|[' + AR_MATH + 'θ])|\\((?:[^()]|\\([^()]*\\))*\\))(?:\\^[−-]?[0-9٠-٩]+)?)';
var FRAC = new RegExp('([−-]?)(' + UNIT + ')\\s*/\\s*(' + UNIT + ')', 'g');

function body(t) {
  var out = '', i = 0, m;
  FRAC.lastIndex = 0;
  while ((m = FRAC.exec(t))) {
    var sign = m[1], before = t.slice(i, m.index);
    var bare = /^[\u0621-\u064a]$/;
    if (bare.test(m[2]) && bare.test(m[3])) { continue; }
    if (/\^\s*$/.test(before)) { continue; }
    if (sign && /[0-9٠-٩πθ)²³سبصكلمنحأت]\s*$/.test(t.slice(0, m.index))) { before += sign; sign = ''; }
    out += symbols(before) + '<span class="frac"><span class="num">' + symbols(sign + m[2]) + '</span><span class="den">' + symbols(m[3]) + '</span></span>';
    i = FRAC.lastIndex;
  }
  return out + symbols(t.slice(i));
}

function mergeFracs(toks) {
  var out = [];
  for (var i = 0; i < toks.length; i++) {
    var t = toks[i];
    if (t.k === 'atom' && t.v.length > 1 && t.v.charAt(t.v.length - 1) === '/' && toks[i + 1]) {
      var numE = { k: 'atom', v: t.v.slice(0, -1) };
      var denE = toks[i + 1];
      if (denE.k === 'atom' || denE.k === 'group') {
        out.push({ k: 'frac', num: numE, den: denE, lead: null }); i += 1; continue;
      }
    }
    if (t.k === 'atom' && t.v === '/' && out.length && toks[i + 1] && (toks[i + 1].k === 'atom' || toks[i + 1].k === 'group')) {
      out.push({ k: 'frac', num: out.pop(), den: toks[i + 1], lead: null }); i += 1; continue;
    }
    if (t.k === 'atom' && t.v.indexOf('/') > 0 && t.v.indexOf('/') < t.v.length - 1) {
      var parts = t.v.split('/');
      var Lp = parts[0], Rp = parts.slice(1).join('/');
      var unitRate = /^[\u0621-\u064a]$/.test(Lp) && /^[\u0621-\u064a]/.test(Rp);
      var hasMath = /[0-9\u0660-\u0669\u221a^]/.test(t.v);
      if (!unitRate && hasMath) {
        out.push({ k: 'frac', num: { k: 'atom', v: Lp }, den: { k: 'atom', v: Rp }, lead: null });
        continue;
      }
    }
    if (t.k === 'atom' && t.v.charAt(0) === '/' && t.v.length > 1 && out.length) {
      var den = { k: 'atom', v: t.v.slice(1) };
      var num = out.pop();
      var lead = null;
      if (num.k === 'group' && out.length && out[out.length - 1].k === 'atom' &&
          /^[0-9٠-٩]*(جذر|√)$/.test(out[out.length - 1].v)) {
        lead = out.pop();
      }
      out.push({ k: 'frac', num: num, den: den, lead: lead });
      continue;
    }
    out.push(t);
  }
  return out;
}

function mergeScripts(toks) {
  var out = [];
  function argAfter(i) {
    var nx = toks[i + 1], neg = '', arg = null, used = 0;
    if (nx && nx.k === 'op' && (nx.v === '−' || nx.v === '-') && toks[i + 2]) { neg = '−'; arg = toks[i + 2]; used = 2; }
    else if (nx && (nx.k === 'atom' || nx.k === 'group' || nx.k === 'frac')) { arg = nx; used = 1; }
    return { arg: arg, neg: neg, used: used };
  }
  for (var i = 0; i < toks.length; i++) {
    var t = toks[i];
    if (t.k === 'atom' && /[\^_]$/.test(t.v) && t.v.length > 1) {
      var markA = t.v.slice(-1), baseA = t.v.slice(0, -1), a = argAfter(i);
      if (a.arg) { out.push({ k: 'script', mark: markA, base: { k: 'atom', v: baseA }, arg: a.arg, neg: a.neg }); i += a.used; continue; }
    }
    if (t.k === 'atom' && /^[\^_]/.test(t.v) && out.length) {
      var markB = t.v.charAt(0), restB = t.v.slice(1), baseB = out.pop(), b = null;
      if (restB) b = { arg: { k: 'atom', v: restB }, neg: '', used: 0 };
      else b = argAfter(i);
      if (b && b.arg) { out.push({ k: 'script', mark: markB, base: baseB, arg: b.arg, neg: b.neg }); i += b.used; continue; }
      out.push(baseB);
    }
    out.push(t);
  }
  return out;
}

function renderInline(s, rtl, keepOrder) {
  var toks = mergeScripts(mergeFracs(tokenize(s)));
  var ordered = (rtl && !keepOrder) ? toks.slice().reverse() : toks;
  return ordered.map(function (t) { return renderToken(t, rtl); }).join(' ');
}

function renderToken(t, rtl) {
  if (t.k === 'op') return '<bdi dir="ltr" class="mtok">' + mEsc(t.v) + '</bdi>';
  if (t.k === 'group') return '<bdi dir="rtl" class="mtok">' + mEsc(t.sign || '') + '(' + renderInline(t.inner, true, true) + ')</bdi>';
  var termDir = rtl ? 'rtl' : 'ltr';
  if (t.k === 'script') {
    function partHtml(tok, isArg) {
      if (!tok) return '';
      if (tok.k === 'group') return isArg ? renderInline(tok.inner, true, true) : '(' + renderInline(tok.inner, true, true) + ')';
      if (tok.k === 'frac' || tok.k === 'script') return renderToken(tok, rtl).replace(/^<bdi[^>]*>|<\/bdi>$/g, '');
      return body(tok.v);
    }
    var tag = t.mark === '^' ? 'sup' : 'sub';
    return '<bdi dir="' + termDir + '" class="mtok">' + partHtml(t.base, false) + '<' + tag + '>' + t.neg + partHtml(t.arg, true) + '</' + tag + '></bdi>';
  }
  if (t.k === 'sqrt') return '<bdi dir="' + termDir + '" class="mtok">' + mEsc(t.sym) + renderToken(t.arg, rtl) + '</bdi>';
  if (t.k === 'func') return '<bdi dir="' + termDir + '" class="mtok">' + symbols(t.f) + ' ' + symbols(t.a) + '</bdi>';
  if (t.k === 'frac') {
    var numHtml = t.num.k === 'group'
      ? mEsc(t.num.sign || '') + '(' + renderInline(t.num.inner, true, true) + ')'
      : renderToken(t.num, rtl).replace(/^<bdi[^>]*>|<\/bdi>$/g, '');
    if (t.lead) numHtml = symbols(t.lead.v) + numHtml;
    var denHtml = renderToken(t.den, rtl).replace(/^<bdi[^>]*>|<\/bdi>$/g, '');
    return '<bdi dir="rtl" class="mtok"><span class="frac"><span class="num">' + numHtml +
      '</span><span class="den">' + denHtml + '</span></span></bdi>';
  }
  return '<bdi dir="' + termDir + '" class="mtok">' + body(t.v) + '</bdi>';
}


var DIGIT_HINDI = false;
function normDigits(s, hindi) {
  DIGIT_HINDI = !!hindi;
  s = String(s == null ? '' : s);
  if (hindi) return s.replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; });
  return s.replace(/[٠-٩]/g, function (d) { return String(d.charCodeAt(0) - 0x0660); });
}

function runHasArabic(t) { return /[\u0621-\u064a٠-٩]/.test(t); }

function fmtRun(t) {
  // المعادلات فيها = أو مقارنة بتتقرا شمال-يمين
  var rtl = !/[=≠≤≥<>]/.test(t) && runHasArabic(t);
  return '<bdi dir="' + (rtl ? 'rtl' : 'ltr') + '" class="mth">' + renderInline(t, rtl) + '</bdi>';
}

var RUN = /(?:(?<![\u0621-\u064a])(?:جتا|جذر|جا|ظا|لو|نها|هـ|[سبصعأبجدكلمنفرطتحهو]{1,4})(?![\u0621-\u064a])|[0-9٠-٩A-Za-zπθ√°^/+−\-=<>≤≥²³⁰⁴-⁹_()\[\]{}،,.٫٬×÷½|±≠⇒∞!…]| +)+/g;

function mathifyCore(s) {
  s = String(s == null ? '' : s).replace(/[\u061c\u200e\u200f\u202a-\u202e\u2066-\u2069]/g, '');
  var out = '', pos = 0, m;
  RUN.lastIndex = 0;
  while ((m = RUN.exec(s))) {
    var whole = m[0], t = whole.trim(), start = m.index + whole.indexOf(t), end = start + t.length;
    while (t && (/^[،,.٫٬]/.test(t) || (t[0] === ')' && t.lastIndexOf('(') === -1))) { start++; t = t.slice(1).trimStart(); start = end - t.length; }
    while (t && (/[،,.٫٬]$/.test(t) || (t.endsWith('(') && (t.match(/\(/g) || []).length > (t.match(/\)/g) || []).length))) { t = t.slice(0, -1).trimEnd(); end = start + t.length; }
    if (t && /[0-9٠-٩πθ√^²³=<>≤≥±∞]/.test(t)) {
      out += mEsc(s.slice(pos, start)) + fmtRun(t);
      pos = end;
    }
  }
  return (out + mEsc(s.slice(pos))).replace(/_([0-9٠-٩]+|[ء-ي]{1,3})(?![ء-ي])/g, '<sub>$1</sub>');
}

/* أس/رمز سفلي بين قوسين فيه كلام عربي: ^(لوغاريتم الأساس ٢ للعدد ٥) — يترفع كوحدة واحدة */
function mathify(s) {
  var str = String(s == null ? '' : s);
  var RX = /(\^|_)\(([^()]*)\)/g, out = '', pos = 0, m;
  while ((m = RX.exec(str))) {
    out += mathifyCore(str.slice(pos, m.index));
    var tag = m[1] === '^' ? 'sup' : 'sub';
    out += '<' + tag + '>' + mathifyCore(m[2]) + '</' + tag + '>';
    pos = RX.lastIndex;
  }
  return (out + mathifyCore(str.slice(pos))).replace(/([\u0621-\u064a])\^([0-9\u0660-\u0669]+)/g, '$1<sup>$2</sup>');
}

if (typeof module !== 'undefined' && module.exports) module.exports = { mathify: mathify, tokenize: tokenize, fmtRun: fmtRun, normDigits: normDigits };
if (typeof window !== 'undefined') window.mathify = mathify;

  function mth(str) { return mathify(str); }

let HI = false; // هل الصفحة الحالية بأرقام هندية؟
const isHiGrade = g => !!g && (g.id === 's1' || g.id === 's2' || g.id === 's3');
const num = n => HI ? toHindi(n) : String(n);
const sizeLbl = b => HI ? toHindi(sizeLabel(b)) : sizeLabel(b);
const yearTxt = () => HI ? toHindi(YEAR) : YEAR;
const TXT = t => HI ? toHindi(String(t == null ? '' : t)) : String(t == null ? '' : t);
const toHindi = v => String(v).replace(/[0-9]/g, d => '٠١٢٣٤٥٦٧٨٩'[+d]);
const url = p => BASE + p;
const sizeLabel = b => !b ? '' : (b >= 1048576 ? (b / 1048576).toFixed(1) + ' م.ب' : Math.max(1, Math.round(b / 1024)) + ' ك.ب');
const docSlug = d => d.id.replace(new RegExp('^' + d.grade + '-'), '');
const docPath = d => `/${d.grade}/${d.section}/${docSlug(d)}/`;
const examSlug = e => e.id.replace(new RegExp('^' + e.grade + '-'), '');
const examPath = e => `/${e.grade}/exams/${examSlug(e)}/`;
const docHref = d => '/el-amer' + docPath(d);
const examHref = e => '/el-amer' + examPath(e);

/* ---------- دروس الثانوي: من امتحانات الدروس (الثانوي ملهوش صفحات شرح) ---------- */
function secUnits(gradeId) {
  const ls = (examsByGrade[gradeId] || []).filter(e => e.group);
  const units = [];
  ls.forEach(e => {
    const u = e.groupLabel || 'دروس';
    let f = units.find(x => x.name === u);
    if (!f) { f = { name: u, items: [] }; units.push(f); }
    let t = String(e.title || '').replace(/^امتحان\s+(درس|مفهوم)\s*[:：]\s*/, '');
    t = t.replace(/\s*·\s*[^·]*$/, '').trim();
    f.items.push({ title: t, href: examPath(e) });
  });
  return units;
}
function secLessonsBlock(grade) {
  const units = secUnits(grade);
  if (!units.length) return '';
  const n = units.reduce((a, u) => a + u.items.length, 0);
  let h = '<h2>امتحانات الدروس (' + num(n) + ' درس)</h2>';
  units.forEach(u => {
    h += '<div class="card"><p style="margin:0 0 8px;font-weight:800">' + esc(u.name) + '</p><ul class="files" style="margin:0">' +
      u.items.map(l => '<li><a href="/el-amer' + l.href + '">امتحان درس ' + esc(l.title) + '</a></li>').join('') + '</ul></div>';
  });
  return h;
}

const CSS = `
*{box-sizing:border-box}
body{margin:0;background:#F7F3E9;color:#14213d;font-family:'Cairo','Segoe UI',Tahoma,system-ui,sans-serif;line-height:1.85}
.wrap{max-width:760px;margin:0 auto;padding:18px 16px 40px}
a{color:#14213d}
.top{padding:14px 0 8px;border-bottom:2px solid #c9a227;margin-bottom:14px}
.top a{font-weight:800;font-size:19px;text-decoration:none}
.crumbs{font-size:13px;color:#5a6272;margin:0 0 10px}
.crumbs a{color:#5a6272;text-decoration:none}
h1{font-size:24px;line-height:1.5;margin:6px 0 10px}
h2{font-size:18px;margin:26px 0 10px;padding-inline-start:10px;border-inline-start:4px solid #c9a227}
.lead{color:#3d4657;font-size:15px;margin:0 0 6px}
.card{background:#fff;border-radius:14px;padding:14px 16px;margin:10px 0;box-shadow:0 4px 14px rgba(14,30,58,.07)}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}
@media(max-width:520px){.grid{grid-template-columns:1fr}}
.s{display:block;background:#fff;border-radius:14px;padding:12px 14px;text-decoration:none;box-shadow:0 4px 14px rgba(14,30,58,.07)}
.s b{display:block;font-size:16px}
.s span{font-size:13px;color:#5a6272}
ul.files{list-style:none;padding:0;margin:0}
ul.files li{background:#fff;border-radius:12px;padding:10px 12px;margin:8px 0;box-shadow:0 3px 10px rgba(14,30,58,.06);font-size:14px}
ul.files li a{text-decoration:none;font-weight:700}
ul.files li em{font-style:normal;color:#5a6272;font-size:12.5px;display:block}
.cta{display:flex;gap:10px;flex-wrap:wrap;margin:22px 0 6px}
.btn{display:inline-block;background:#14213d;color:#fff;text-decoration:none;padding:11px 18px;border-radius:12px;font-weight:700;font-size:15px}
.btn.ghost{background:#fff;color:#14213d;border:1.5px solid #14213d}
footer{margin-top:30px;border-top:1px solid #e3ddcd;padding-top:14px;font-size:13px;color:#5a6272}
footer a{color:#14213d}
.tags{font-size:13px;color:#5a6272;margin:8px 0 0}
.q{background:#fff;border-radius:14px;padding:14px 16px;margin:12px 0;box-shadow:0 4px 14px rgba(14,30,58,.07)}
.q p{margin:0 0 8px;font-size:16px}
.q .qh{font-size:12.5px;color:#5a6272;margin:0 0 6px;font-weight:700}
.opts{list-style:none;padding:0;margin:0;display:grid;gap:6px}
.opts li{background:#F7F3E9;border-radius:10px;padding:8px 12px;font-size:15px}
.note{background:#FBF6E7;border:1px solid #EADFB9;border-radius:12px;padding:10px 14px;font-size:14px;color:#5a4b1d;margin:14px 0}
`;

const MATH_CSS = (() => {
  const css = fs.readFileSync(path.join(ROOT, 'styles.css'), 'utf8');
  const start = css.indexOf('/* ---- التعبيرات الرياضية');
  if (start < 0) return '';
  const bodyStart = css.indexOf('\n', start) + 1;
  const end = css.indexOf('/*', bodyStart);
  return css.slice(bodyStart, end < 0 ? undefined : end);
})();

function page(opts) {
  const { title, desc, path: p, crumbs, h1, lead, body, jsonld } = opts;
  const profileFooter = '<a href="/el-amer/about/">عن المستر</a>';
  const contact = opts.noContact ? '' : ' · <a href="https://wa.me/201100245303">' +
    (HI || opts.digits === 'hi' ? toHindi('01100245303') : '01100245303') + '</a>';
  const cta = opts.cta || `<a class="btn" href="/el-amer/#/g/${opts.grade || ''}${opts.section ? '/' + opts.section : ''}">افتح التطبيق</a>
<a class="btn ghost" href="https://wa.me/201100245303">كلّم مستر عامر</a>`;
  return `<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url(p)}">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta name="theme-color" content="#0E1E3A">
<meta property="og:type" content="website">
<meta property="og:site_name" content="مستر عامر · سلسلة العامر">
<meta property="og:locale" content="ar_EG">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url(p)}">
<meta property="og:image" content="${BASE}/icons/og-1200x630.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/el-amer/icons/icon-192.png">
<link rel="apple-touch-icon" href="/el-amer/icons/apple-touch-icon-180.png">
<style>${CSS}${opts.math ? MATH_CSS : ''}</style>
<script type="application/ld+json">${JSON.stringify(jsonld)}</script>
</head>
<body>
<div class="wrap">
<div class="top"><a href="/el-amer/">مستر عامر · سلسلة العامر · رياضيات</a></div>
<div class="crumbs">${crumbs}</div>
<main>
<h1>${esc(h1)}</h1>
<p class="lead">${esc(lead)}</p>
${body}
<div class="cta">
${cta}
</div>
</main>
<footer>
<p>سلسلة العامر · رياضيات · إعداد الأستاذ عامر عبدالناصر${contact} · ${profileFooter}</p>
<p>${opts.footLinks || ''}</p>
</footer>
</div>
</body>
</html>
`;
}

function breadcrumbs(list) {
  return list.map((x, i) => (x.href ? `<a href="${x.href}">${esc(x.label)}</a>` : esc(x.label))).join(' › ');
}

function orgLd() {
  return {
    '@type': 'EducationalOrganization',
    name: 'مستر عامر للرياضيات',
    alternateName: 'سلسلة العامر',
    url: BASE + '/',
    logo: BASE + '/icons/icon-512.png',
    telephone: '+201100245303',
    areaServed: 'EG',
    founder: { '@type': 'Person', name: 'عامر عبدالناصر' }
  };
}

const written = [];
const PAGE_META = {};
function writePage(p, html) {
  if (ONLY && !ONLY_PATHS.has(p)) return;   // وضع --only: اكتب صفحات الامتحانات المطلوبة بس
  const dir = path.join(ROOT, p);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), html, 'utf8');
  const mh = /<h1>([^<]*)<\/h1>/.exec(html);
  PAGE_META[p] = { h1: mh ? mh[1] : p };
  written.push(p);
}

/* ---------- صفحة كل الصفوف ---------- */
const gradesLinks = D.grades.map(g => {
  const gd = docs.filter(x => x.grade === g.id);
  const ex = (examsByGrade[g.id] || []).length;
  const ln = (LESSONS[g.id] || []).length;
  const parts = [num(gd.length) + ' ملف'];
  if (ex) parts.push(num(ex) + ' امتحان تفاعلي');
  if (ln) parts.push(num(ln) + ' شرح درس');
  return `<a class="s" href="/el-amer/${g.id}/"><b>${esc(g.name)}</b><span>${parts.join(' · ')}</span></a>`;
}).join('\n');

const SEC_CHAPTERS = {};
EX.exams.forEach(e => {
  if (!e.group || !/^s[123]$/.test(e.grade)) return;
  const sl = String(e.group).replace(/^.*-c/, 'c');
  const key = e.grade + '/' + sl;
  if (!SEC_CHAPTERS[key]) SEC_CHAPTERS[key] = { grade: e.grade, sl, label: e.groupLabel || '', n: 0 };
  SEC_CHAPTERS[key].n++;
});
const secChapHtml = Object.values(SEC_CHAPTERS).length
  ? `<h2>فصول الثانوي — امتحان على كل درس</h2><ul class="files">${Object.values(SEC_CHAPTERS).map(c => {
      const gname = (D.grades.find(x => x.id === c.grade) || {}).name || c.grade;
      return `<li><a href="/el-amer/${c.grade}/ch/${c.sl}/">${esc(String(c.label).replace(/^البكالوريا\s*·\s*/, ''))}</a><em>${esc(gname)} · ${c.n} امتحان</em></li>`;
    }).join('\n')}</ul>`
  : '';
writePage('grades', page({
  title: `رياضيات لكل الصفوف ${titleYear()} · مذكرات وامتحانات`,
  desc: 'مكتبة رياضيات كاملة من الرابع الابتدائي للثالث الثانوي: مذكرات شرح وأسئلة، مراجعات، امتحانات تفاعلية، نماذج إدارات، وكتب الوزارة. إعداد مستر عامر عبدالناصر.',
  path: '/grades/',
  crumbs: breadcrumbs([{ label: 'الرئيسية', href: '/el-amer/' }, { label: 'كل الصفوف' }]),
  h1: 'رياضيات لكل الصفوف · من الرابع الابتدائي للثالث الثانوي',
  lead: 'اختار صفك تلاقي مذكرات الشرح والأسئلة، المراجعات، الامتحانات التفاعلية، نماذج الإدارات، وكتب الوزارة والتقييمات. كل المحتوى للترم الأول.',
  body: `<h2>الصفوف</h2><div class="grid">${gradesLinks}</div>
${secChapHtml}
<h2>إيه اللي موجود في كل صف</h2>
<div class="card"><p>شرح العامر: شرح الدروس خطوة بخطوة بأمثلة محلولة وتمارين وواجب على كل درس.<br>
مذكرات الأسئلة: أسئلة على كل درس بنفس ترتيب المنهج.<br>
امتحانات تفاعلية: امتحان على كل درس بدرجة فورية وإجابة مصححة.<br>
مفاتيح الإجابات: إجابة كل سؤال مع سبب الحل.<br>
نماذج امتحانات الإدارات، وكتب الوزارة والتقييمات الرسمية.</p></div>`,
  footLinks: D.grades.map(g => `<a href="/el-amer/${g.id}/">${esc(g.name)}</a>`).join(' · '),
  jsonld: {
    '@context': 'https://schema.org',
    '@graph': [
      orgLd(),
      { '@type': 'CollectionPage', name: 'كل صفوف الرياضيات · مستر عامر', url: url('/grades/'), inLanguage: 'ar',
        isPartOf: { '@type': 'WebSite', name: 'مستر عامر · سلسلة العامر', url: BASE + '/' } },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: BASE + '/' },
        { '@type': 'ListItem', position: 2, name: 'كل الصفوف', item: url('/grades/') }] }
    ]
  }
}));

/* ---------- صفحة كل صف + صفحات الأقسام ---------- */
D.grades.forEach(g => {
  HI = isHiGrade(g);
  const gd = docs.filter(x => x.grade === g.id);
  const exs = examsByGrade[g.id] || [];
  const qTotal = exs.reduce((a, e) => a + e.count, 0);
  const secs = SECTIONS.filter(s => s.id === 'exams' ? exs.length : gd.some(x => x.section === s.id));

  const secCards = secs.map(s => {
    const n = s.id === 'exams' ? exs.length : gd.filter(x => x.section === s.id).length;
    const lc = (LESSONS[g.id] || []).length;
    const sub = s.id === 'exams' ? `${num(n)} امتحان · ${num(qTotal)} سؤال` : `${num(n)} ملف${s.id === 'sharh' && lc ? ` · ${num(lc)} درس` : ''}`;
    return `<a class="s" href="/el-amer/${g.id}/${s.id}/"><b>${esc(s.id === 'exams' ? `امتحان رياضيات ${aliasOf(g)} ترم أول` : s.title)}</b><span>${sub} · ${esc(s.hint)}</span></a>`;
  }).join('\n');

  const fileRows = gd.map(d => {
    const direct = d.file ? `${BASE}/${d.file}` : (d.src || '#');
    const kind = d.file ? 'ملف' : 'لينك موقع الوزارة';
    return `<li><a href="${esc(docHref(d))}">${esc(TXT(d.title))}</a><em>${esc(SEC[d.section] ? SEC[d.section].title : d.section)} · ${d.pages ? num(d.pages) + ' صفحة · ' : ''}${kind} · <a href="${esc(direct)}" rel="noopener">فتح مباشر</a></em></li>`;
  }).join('\n');

  const otherGrades = D.grades.filter(x => x.id !== g.id).map(x => `<a href="/el-amer/${x.id}/">${esc(x.name)}</a>`).join(' · ');

  writePage(g.id, page({
    grade: g.id,
    title: HUB_SEO[g.id] || `مذكرات وامتحانات رياضيات ${aliasOf(g)} الترم الأول ${titleYear()}`,
    desc: HUB_SEO[g.id]
      ? `${g.id === 's1' ? 'مذكرة رياضة أولى ثانوي الترم الأول 2026 و' : ''}كل رياضيات ${aliasOf(g)} ترم أول: ${num(exs.length)} امتحان تفاعلي (${num(qTotal)} سؤال) و${num(gd.length)} ملف شرح وتلخيص ومراجعة ونماذج امتحانات. احل على الموقع واعرف درجتك على طول. إعداد مستر عامر عبدالناصر.`
      : `كل رياضيات ${aliasOf(g)} (${g.name}) الترم الأول ${yearTxt()} في مكان واحد: ${secs.map(s => s.id === 'exams' ? num(exs.length) + ' امتحان تفاعلي' : s.title).join('، ')}. إعداد مستر عامر عبدالناصر.`,
    path: `/${g.id}/`,
    crumbs: breadcrumbs([{ label: 'الرئيسية', href: '/el-amer/' }, { label: 'كل الصفوف', href: '/el-amer/grades/' }, { label: g.name }]),
    h1: HUB_SEO[g.id] ? `رياضيات ${aliasOf(g)} ترم أول` : `رياضيات ${g.name} · الترم الأول`,
    lead: `${num(gd.length)} ملف${exs.length ? ` و${num(exs.length)} امتحان تفاعلي (${num(qTotal)} سؤال)` : ''} في الرياضيات للصف ${g.name} الترم الأول، إعداد مستر عامر عبدالناصر.`,
    body: `${g.id === 's1' ? '<h2>مذكرة رياضة أولى ثانوي الترم الأول 2026</h2>' : ''}<h2>الأقسام</h2><div class="grid">${secCards}</div>
${((LESSONS[g.id] || []).length || secUnits(g.id).length) ? `<p class="tags"><a href="/el-amer/${g.id}/curriculum/">منهج ${esc(g.name)} بالترتيب — الدروس والوحدات ←</a></p>` : ''}
<h2>الملفات</h2><ul class="files">${fileRows}</ul>
${lessonsBlock(g.id)}
<p class="tags">${esc(STAGE[g.stage] || '')} · المنهج: الترم الأول · ${esc(g.note || '')}</p>`,
    footLinks: `باقي الصفوف: ${otherGrades}`,
    jsonld: {
      '@context': 'https://schema.org',
      '@graph': [
        orgLd(),
        { '@type': 'CollectionPage', name: `رياضيات ${g.name} الترم الأول`, url: url(`/${g.id}/`), inLanguage: 'ar',
          description: `مذكرات وشرح وامتحانات رياضيات ${g.name} الترم الأول`,
          isPartOf: { '@type': 'WebSite', name: 'مستر عامر · سلسلة العامر', url: BASE + '/' },
          hasPart: secs.map(s => ({ '@type': 'WebPage', name: `${s.title} · ${g.name}`, url: url(`/${g.id}/${s.id}/`) })) },
        { '@type': 'BreadcrumbList', itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: BASE + '/' },
          { '@type': 'ListItem', position: 2, name: 'كل الصفوف', item: url('/grades/') },
          { '@type': 'ListItem', position: 3, name: g.name, item: url(`/${g.id}/`) }] }
      ]
    }
  }));

  secs.forEach(s => {
    const list = gd.filter(x => x.section === s.id);
    let body = '';
    if (s.id === 'exams') {
      const chMap = {};
      exs.forEach(e => {
        if (!e.group) return;
        const sl = String(e.group).replace(/^.*-c/, 'c');
        if (!chMap[sl]) chMap[sl] = { sl, label: e.groupLabel || '', n: 0, q: 0 };
        chMap[sl].n++; chMap[sl].q += (e.count || 0);
      });
      const chList = Object.values(chMap);
      const chHtml = chList.length ? `<h2>الفصول (${num(chList.length)})</h2><ul class="files">${chList.map(c => `<li><a href="/el-amer/${g.id}/ch/${c.sl}/">${esc(String(c.label).replace(/^البكالوريا\s*·\s*/, ''))}</a><em>${num(c.n)} امتحان · ${num(c.q)} سؤال</em></li>`).join('\n')}</ul>` : '';
      const ansDoc = docs.filter(d => d.grade === g.id && d.section === 'answers' && d.file)[0];
      const dlBlock = ansDoc
        ? `<div class="cta"><a class="btn" href="${BASE}/${esc(ansDoc.file)}">تحميل مفاتيح إجابات امتحانات ${esc(aliasOf(g))} PDF${ansDoc.pages ? ' · ' + num(ansDoc.pages) + ' صفحة' : ''}</a></div><p class="note">الملف فيه إجابة كل سؤال مع سبب الحل — نزّله وذاكر منه، والامتحانات التفاعلية تحت بتتصحح لوحدها وبتحط درجتك على طول.</p>`
        : '';
      const shortExam = t => String(t)
        .replace(/^امتحان درس:\s*/, '').replace(/^امتحان\s+/, '')
        .replace(/\s*—\s*\d+\s*سؤال(ًا|ا)?\s*$/, '')
        .replace(/\s*·\s*[^·]{0,18}(ابتدائي|إعدادي|ثانوي)\s*/g, ' ')
        .replace(/\s+/g, ' ').trim();
      const modelRows = exs.map((e, i) => `<li><a href="${esc(examHref(e))}">نموذج ${num(i + 1)} — ${esc(shortExam(TXT(e.title)))}</a><em>${num(e.count)} سؤال · تصحيح فوري · <a href="/el-amer/#/x/${esc(e.id)}">احلن دلوقتي</a></em></li>`).join('\n');
      body = dlBlock + `<h2>نماذج الامتحانات (${num(exs.length)} · ${num(qTotal)} سؤال)</h2><ul class="files">${modelRows}</ul>` + chHtml;
    } else {
      const rows = list.map(d => {
        const direct = d.file ? `${BASE}/${d.file}` : (d.src || '#');
        const rowMeta = [d.pages ? num(d.pages) + ' صفحة' : '', d.file ? (HI ? 'ملف' : 'ملف PDF') : (d.sourceLabel || 'بينفتح من موقع الوزارة')].filter(Boolean).join(' · ');
        return `<li><a href="${esc(docHref(d))}">${esc(TXT(d.title))}</a><em>${esc(rowMeta)} · <a href="${esc(direct)}" rel="noopener">فتح مباشر</a></em></li>`;
      }).join('\n');
      body = `<h2>الملفات (${num(list.length)})</h2><ul class="files">${rows}</ul>`;
      if (s.id === 'sharh') body += lessonsBlock(g.id);
      if (s.id === 'models') {
        const hasAns = docs.some(x => x.grade === g.id && x.section === 'answers');
        body += `<p class="tags"><a href="/el-amer/${g.id}/adarat/">نماذج الإدارات${hasAns ? ' بالإجابات' : ''} في صفحة واحدة ←</a></p>`;
      }
      if (s.id === 'reviews' && list.length && NR_OK.includes(g.id)) {
        body += `<p class="tags"><a href="/el-amer/${g.id}/reviews/night-review/">مراجعة ليلة الامتحان — ${esc(g.name)} في صفحة واحدة ←</a></p>`;
      }
    }
    const desc = s.id === 'exams'
      ? `امتحان رياضيات ${aliasOf(g)} ترم أول أونلاين: ${num(exs.length)} امتحان تفاعلي (${num(qTotal)} سؤال) بدرجة فورية وحل كل سؤال مع السبب. احل على الموقع واعرف مستواك من غير تحميل. إعداد مستر عامر عبدالناصر.`
      : `${s.lead} رياضيات ${aliasOf(g)} (${g.name}) الترم الأول ${yearTxt()}، إعداد مستر عامر عبدالناصر.`;

    writePage(`${g.id}/${s.id}`, page({
      grade: g.id, section: s.id,
      title: s.id === 'exams'
        ? (g.stage === 'primary' ? `امتحانات رياضيات للصف ${gradeLong(g)} الترم الاول ${titleYear()} بالإجابات` : `امتحان رياضيات ${aliasOf(g)} ترم اول ${titleYear()}`)
        : (s.id === 'reviews' ? `مراجعات رياضيات ${aliasOf(g)} الترم الاول ${titleYear()}`
          : (s.id === 'sharh' && g.id === 's2' ? `مذكرات رياضيات تانية ثانوي بكالوريا الترم الاول ${titleYear()}`
            : `${s.title} · رياضيات ${aliasOf(g)} الترم الأول ${titleYear()}`)),
      desc,
      path: `/${g.id}/${s.id}/`,
      crumbs: breadcrumbs([{ label: 'الرئيسية', href: '/el-amer/' }, { label: 'كل الصفوف', href: '/el-amer/grades/' }, { label: g.name, href: `/el-amer/${g.id}/` }, { label: s.title }]),
      h1: s.id === 'exams'
        ? (g.stage === 'primary' ? `امتحانات رياضيات للصف ${g.name} الترم الأول ${titleYear()} بالإجابات` : `امتحان رياضيات ${aliasOf(g)} ترم أول ${titleYear()}`)
        : (s.id === 'sharh' && g.id === 's2' ? `مذكرات رياضيات تانية ثانوي بكالوريا — الترم الأول ${titleYear()}`
          : `${s.title} · رياضيات ${g.name} · الترم الأول`),
      lead: s.lead,
      body,
      footLinks: `<a href="/el-amer/${g.id}/">كل ملفات ${esc(g.name)}</a> · ${otherGrades}`,
      jsonld: {
        '@context': 'https://schema.org',
        '@graph': [
          orgLd(),
          { '@type': 'CollectionPage', name: `${s.title} · ${g.name}`, url: url(`/${g.id}/${s.id}/`), inLanguage: 'ar', description: TXT(desc),
            isPartOf: { '@type': 'WebSite', name: 'مستر عامر · سلسلة العامر', url: BASE + '/' } },
          { '@type': 'BreadcrumbList', itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: BASE + '/' },
            { '@type': 'ListItem', position: 2, name: g.name, item: url(`/${g.id}/`) },
            { '@type': 'ListItem', position: 3, name: s.title, item: url(`/${g.id}/${s.id}/`) }] }
        ]
      }
    }));
  });

  /* ---------- صفحة تجميع: مراجعة ليلة الامتحان (لكل صف عنده ملفات في قسم المراجعات) ---------- */
  const revDocs = gd.filter(x => x.section === 'reviews');
  if (revDocs.length && NR_OK.includes(g.id)) {
    const rows = revDocs.map(d => {
      const direct = d.file ? `${BASE}/${d.file}` : (d.src || '#');
      return `<li><a href="${esc(docHref(d))}">${esc(TXT(d.title))}</a><em>${d.pages ? num(d.pages) + ' صفحة · ' : ''}${d.file ? 'ملف PDF' : esc(d.sourceLabel || 'بينفتح من الموقع الرسمي')} · <a href="${esc(direct)}" rel="noopener">فتح مباشر</a></em></li>`;
    }).join('\n');
    const totPages = revDocs.reduce((a, d) => a + (+d.pages || 0), 0);
    /* v396: نفضّل ملف اسمه «مراجعة» على «تلخيصات» في زرار التحميل، وبعدها الأكبر */
    const revRank = d => (/مراجعة/.test(TXT(d.title)) ? 1e6 : 0) + (+d.pages || 0);
    const mainRev = revDocs.slice().sort((a, b) => revRank(b) - revRank(a))[0];
    const nrDl = mainRev && mainRev.file
      ? `<div class="cta"><a class="btn" href="${BASE}/${esc(mainRev.file)}">تحميل مراجعة ${esc(aliasOf(g))} PDF${mainRev.pages ? ' · ' + num(mainRev.pages) + ' صفحة' : ''}</a></div><p class="note">الملف الكبير من مراجعة ليلة الامتحان — نزّله واطبعه، وباقي ملفات المراجعة والشرح التفاعلي تحت.</p>`
      : '';
    const nrBody = nrDl + `<h2>ملفات المراجعة (${num(revDocs.length)})</h2><ul class="files">${rows}</ul>` +
      (totPages ? `<p class="note">${num(revDocs.length)} ملف · ${num(totPages)} صفحة في المجموع — من إعداد مستر عامر عبدالناصر، ومتاحة كمان جوه التطبيق.</p>` : '') +
      `<p class="tags"><a href="/el-amer/${g.id}/reviews/">كل المراجعات · ${esc(g.name)} ←</a> · <a href="/el-amer/${g.id}/models/">نماذج امتحانات · ${esc(g.name)} ←</a> · <a href="/el-amer/${g.id}/">كل ملفات ${esc(g.name)} ←</a></p>`;
    const nrDesc = `مراجعة رياضيات الصف ${gradeLong(g)} الترم الاول ${titleYear()}: ${num(revDocs.length)} ملف مراجعة (${num(totPages)} صفحة) — مراجعة ليلة الامتحان وتلخيصات نهائية، إعداد مستر عامر عبدالناصر.`;
    writePage(`${g.id}/reviews/night-review`, page({
      grade: g.id, section: 'reviews',
      title: `مراجعة رياضيات الصف ${gradeLong(g)} الترم الاول ${titleYear()}`,
      desc: nrDesc,
      path: `/${g.id}/reviews/night-review/`,
      crumbs: breadcrumbs([{ label: 'الرئيسية', href: '/el-amer/' }, { label: 'كل الصفوف', href: '/el-amer/grades/' }, { label: g.name, href: `/el-amer/${g.id}/` }, { label: 'المراجعات', href: `/el-amer/${g.id}/reviews/` }, { label: 'مراجعة ليلة الامتحان' }]),
      h1: `مراجعة رياضيات الصف ${gradeLong(g)} الترم الاول ${titleYear()}`,
      lead: `مراجعة ليلة الامتحان رياضيات ${aliasOf(g)} الترم الأول ${titleYear()} — كل ملفات المراجعة في صفحة واحدة، جاهزة تفتح على الموبايل قبل الامتحان.`,
      body: nrBody,
      cta: `<a class="btn" href="/el-amer/#/g/${g.id}/reviews">افتح المراجعات في التطبيق</a>
<a class="btn ghost" href="/el-amer/${g.id}/reviews/">كل المراجعات · ${esc(g.name)}</a>`,
      footLinks: `<a href="/el-amer/${g.id}/">كل ملفات ${esc(g.name)}</a> · ${otherGrades}`,
      jsonld: {
        '@context': 'https://schema.org',
        '@graph': [
          orgLd(),
          { '@type': 'CollectionPage', name: `مراجعة ليلة الامتحان · ${g.name}`, url: url(`/${g.id}/reviews/night-review/`), inLanguage: 'ar', description: TXT(nrDesc),
            isPartOf: { '@type': 'WebSite', name: 'مستر عامر · سلسلة العامر', url: BASE + '/' },
            hasPart: revDocs.map(d => ({ '@type': 'WebPage', name: TXT(d.title), url: url(docHref(d).replace('/el-amer', '')) })) },
          { '@type': 'BreadcrumbList', itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: BASE + '/' },
            { '@type': 'ListItem', position: 2, name: g.name, item: url(`/${g.id}/`) },
            { '@type': 'ListItem', position: 3, name: 'المراجعات', item: url(`/${g.id}/reviews/`) },
            { '@type': 'ListItem', position: 4, name: 'مراجعة ليلة الامتحان', item: url(`/${g.id}/reviews/night-review/`) }] }
        ]
      }
    }));
  }
});

/* ---------- صفحة مستقلة لكل ملف ---------- */
/* نفس الملف بيظهر في أكتر من قسم (زي المراجعات والتلخيصات) — بنميّز العنوان باسم القسم */
const DOC_TITLE_COUNT = {};
docs.forEach(d => { const k = d.grade + '|' + TXT(d.title); DOC_TITLE_COUNT[k] = (DOC_TITLE_COUNT[k] || 0) + 1; });
docs.forEach(d => {
  const g = D.grades.find(x => x.id === d.grade) || { id: d.grade, name: d.grade };
  const sec = SEC[d.section] || { id: d.section, title: d.section, lead: '' };
  HI = (d.grade === 's1' || d.grade === 's2' || d.grade === 's3');
  const isLocal = !!d.file;
  const direct = isLocal ? `${BASE}/${d.file}` : (d.src || '#');
  const p = docPath(d);
  const docHi = HI || /bac|بكالوريا/i.test(String(d.id) + ' ' + String(d.title || '') + ' ' + String(d.section || ''));
  const dnum = n => docHi ? toHindi(n) : String(n);
  const facts = [];
  if (d.pages) facts.push(dnum(d.pages) + ' صفحة');
  if (d.size) facts.push(sizeLbl(d.size));
  facts.push(isLocal ? (HI ? 'ملف محفوظ في التطبيق وبيفتح من غير نت' : 'ملف PDF محفوظ في التطبيق وبيفتح من غير نت') : (d.sourceShort ? 'بينفتح من ' + d.sourceShort : 'بينفتح من موقع الوزارة الرسمي'));
  if (d.notice) facts.push(docHi ? toHindi(d.notice) : d.notice);
  if (d.added) facts.push('أضيف في <span style="white-space:nowrap">' + esc(docHi ? toHindi(d.added) : d.added) + '</span>');
  const siblings = docs.filter(x => x.grade === d.grade && x.section === d.section && x.id !== d.id).slice(0, 10);
  const sibBlock = siblings.length
    ? `<h2>ملفات تانية من ${esc(sec.title)} · ${esc(g.name)}</h2><ul class="files">${siblings.map(x => `<li><a href="${esc(docHref(x))}">${esc(TXT(x.title))}</a><em>${x.pages ? dnum(x.pages) + ' صفحة' : ''}${x.file ? (HI ? ' · ملف' : ' · ملف PDF') : ' · موقع الوزارة'}</em></li>`).join('')}</ul>`
    : '';
  const desc = d.seoDesc ? String(d.seoDesc) : `${TXT(d.title)} · رياضيات ${aliasOf(g)} (${g.name})${d.pages ? ' · ' + dnum(d.pages) + ' صفحة' : ''}. ${sec.hint} — ${d.author ? 'إعداد ' + d.author + ' · مرجع خارجي.' : 'إعداد مستر عامر عبدالناصر.'}`;
  const ldDoc = {
    '@type': isLocal ? 'DigitalDocument' : 'WebPage',
    name: TXT(d.title),
    description: TXT(desc),
    url: url(p),
    inLanguage: 'ar',
    about: { '@type': 'Thing', name: 'رياضيات' },
    educationalLevel: g.name,
    isPartOf: { '@type': 'CollectionPage', name: `${sec.title} · ${g.name}`, url: url(`/${g.id}/${sec.id}/`) }
  };
  if (isLocal) { ldDoc.encodingFormat = 'application/pdf'; if (d.pages) ldDoc.numberOfPages = d.pages; }

  writePage(`${d.grade}/${d.section}/${docSlug(d)}`, page({
    grade: d.grade, section: d.section, digits: docHi ? 'hi' : 'we',
    title: d.seoTitle ? String(d.seoTitle) : `${TXT(d.title)}${DOC_TITLE_COUNT[d.grade + '|' + TXT(d.title)] > 1 ? ' — ' + sec.title : ''} — رياضيات ${aliasOf(g)}${/الترم الأول/.test(d.title) ? ' ' + titleYear() : ' الترم الأول ' + titleYear()}`,
    desc,
    path: p,
    crumbs: breadcrumbs([{ label: 'الرئيسية', href: '/el-amer/' }, { label: 'كل الصفوف', href: '/el-amer/grades/' }, { label: g.name, href: `/el-amer/${g.id}/` }, { label: sec.title, href: `/el-amer/${g.id}/${sec.id}/` }, { label: TXT(d.title) }]),
    h1: TXT(d.title) + (DOC_TITLE_COUNT[d.grade + '|' + TXT(d.title)] > 1 ? ' — ' + sec.title : ''),
    lead: `رياضيات ${g.name} · الترم الأول · ${sec.title}`,
    body: `<div class="card"><p style="margin:0">${facts.map(f => f.indexOf('<span') !== -1 ? f : esc(f)).join(' · ')}</p></div>
<h2>إيه اللي في الملف</h2>
<p>${d.sourceShort
  ? esc('رابط رسمي على ' + d.sourceShort + ' لصفحة ' + TXT(d.title) + '. بيتفتح في تاب جديد، ومش ملف محفوظ في التطبيق.')
  : esc(sec.lead) + ' الملف ده ' + esc(TXT(d.title)) + ' لمادة الرياضيات للصف ' + esc(g.name) + ' الترم الأول، ' + (d.author ? 'من إعداد ' + esc(d.author) + ' — مرجع خارجي، مش ضمن سلسلة العامر.' : 'من إعداد مستر عامر عبدالناصر.')}</p>
${sibBlock}`,
    cta: `<a class="btn" href="/el-amer/#/v/${esc(d.id)}">افتح الملف في التطبيق</a>
<a class="btn ghost" href="${esc(direct)}" rel="noopener">${isLocal ? (HI ? 'حمّل الملف' : 'حمّل PDF') : (d.sourceShort ? 'افتح من ' + esc(d.sourceShort) : 'افتح من موقع الوزارة')}</a>`,
    footLinks: `<a href="/el-amer/${g.id}/${sec.id}/">كل ${esc(sec.title)} · ${esc(g.name)}</a> · <a href="/el-amer/${g.id}/">كل ملفات ${esc(g.name)}</a>`,
    jsonld: {
      '@context': 'https://schema.org',
      '@graph': [
        orgLd(),
        ldDoc,
        { '@type': 'BreadcrumbList', itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: BASE + '/' },
          { '@type': 'ListItem', position: 2, name: g.name, item: url(`/${g.id}/`) },
          { '@type': 'ListItem', position: 3, name: sec.title, item: url(`/${g.id}/${sec.id}/`) },
          { '@type': 'ListItem', position: 4, name: TXT(d.title), item: url(p) }] }
      ]
    }
  }));
});




/* ---------- صفحة نماذج الإدارات بالإجابات ---------- */
D.grades.forEach(g => {
  HI = isHiGrade(g);
  const models = docs.filter(x => x.grade === g.id && x.section === 'models');
  if (!models.length) return;
  const ans = docs.filter(x => x.grade === g.id && x.section === 'answers');
  const exs = examsByGrade[g.id] || [];
  const p = `/${g.id}/adarat/`;
  const modelRows = models.map(d => `<li><a href="${esc(docHref(d))}">${esc(TXT(d.title))}</a><em>${d.pages ? num(d.pages) + ' صفحة · ' : ''}${sizeLbl(d.size)}${d.file ? (HI ? ' · ملف' : ' · ملف PDF') : ' · موقع الوزارة'}</em></li>`).join('');
  const ansRows = ans.map(d => `<li><a href="${esc(docHref(d))}">${esc(TXT(d.title))}</a><em>${d.pages ? num(d.pages) + ' صفحة · ' : ''}${sizeLabel(d.size)} · إجابة كل سؤال مع سبب الحل</em></li>`).join('');
  /* v397: «بالإجابات» في العنوان لازم يقابلها ملف إجابات بيتحمّل من نفس الصفحة */
  const ansFile = ans.filter(d => d.file)[0];
  const adaratDl = ansFile
    ? `<div class="cta"><a class="btn" href="${BASE}/${esc(ansFile.file)}">تحميل مفتاح الإجابة PDF${ansFile.pages ? ' · ' + num(ansFile.pages) + ' صفحة' : ''}</a></div><p class="note">مفتاح إجابة كل سؤال مع سبب الحل — حل النموذج الأول في وقت محدد، وبعدين صحّح من المفتاح.</p>`
    : '';
  const desc = ans.length
    ? `نماذج امتحانات الإدارات والاسترشادية في رياضيات ${aliasOf(g)} الترم الأول ${yearTxt()} بالإجابات: ${num(models.length)} ${models.length === 1 ? 'نموذج' : 'نماذج'} ومفتاح إجابة كامل، وإزاي تحلها صح قبل الامتحان.`
    : `نماذج امتحانات الإدارات في رياضيات ${aliasOf(g)} الترم الأول ${yearTxt()}: ${num(models.length)} ${models.length === 1 ? 'نموذج' : 'نماذج'}، وإزاي تحلها صح قبل الامتحان.`;
  writePage(`${g.id}/adarat`, page({
    grade: g.id,
    title: `نماذج امتحانات الإدارات ${aliasOf(g)} الترم الاول ${titleYear()}${ans.length ? ' بالإجابات' : ''}`,
    desc,
    path: p,
    crumbs: breadcrumbs([{ label: 'الرئيسية', href: '/el-amer/' }, { label: 'كل الصفوف', href: '/el-amer/grades/' }, { label: g.name, href: `/el-amer/${g.id}/` }, { label: 'نماذج الإدارات بالإجابات' }]),
    h1: `نماذج امتحانات الإدارات · ${g.name} · الترم الأول ${yearTxt()}`,
    lead: ans.length
      ? `${num(models.length)} ${models.length === 1 ? 'نموذج امتحان' : 'نماذج امتحان'} بالإجابات — حل الأول، وبعدين صحّح من مفتاح الإجابة.`
      : `${num(models.length)} ${models.length === 1 ? 'نموذج امتحان' : 'نماذج امتحان'} — حل كل نموذج في وقت محدد، وصحّح مع مدرسك.`,
    body: adaratDl + `<div class="card"><p style="margin:0 0 8px;font-weight:800">إزاي تستخدم النماذج صح؟</p>
<p style="margin:0">${num(1)}) حل النموذج كامل في وقت محدد من غير ما تبص على الإجابة.<br>
${ans.length ? num(2) + ') صحّح من مفتاح الإجابة وعلّم كل غلطة بسببها.<br>' : num(2) + ') صحّح مع مدرسك، وعلّم كل غلطة بسببها.<br>'}
${exs.length ? num(3) + ') ارجع لشرح الدرس اللي غلطت فيه، وبعدها حل امتحان الدرس التفاعلي عشان تتأكد إنك فهمت.' : num(3) + ') ارجع لشرح الدرس اللي غلطت فيه من صفحة الصف، وحل تاني بعد ما تراجع.'}</p></div>
<h2>النماذج (${num(models.length)})</h2><ul class="files">${modelRows}</ul>
${ansRows ? `<h2>مفتاح الإجابة</h2><ul class="files">${ansRows}</ul>` : ''}
${exs.length ? `<h2>امتحانات تفاعلية للتدريب</h2><p class="tags"><a href="/el-amer/${g.id}/exams/">${num(exs.length)} امتحان على الدروس — تصحيح فوري ←</a></p>` : ''}`,
    cta: `<a class="btn" href="/el-amer/${g.id}/models/">كل نماذج ${esc(g.name)}</a>
<a class="btn ghost" href="/el-amer/${g.id}/">صفحة ${esc(g.name)}</a>`,
    footLinks: `<a href="/el-amer/${g.id}/">كل ملفات ${esc(g.name)}</a>${((LESSONS[g.id] || []).length || secUnits(g.id).length) ? ` · <a href="/el-amer/${g.id}/curriculum/">منهج ${esc(g.name)}</a>` : ''}`,
    jsonld: {
      '@context': 'https://schema.org',
      '@graph': [
        orgLd(),
        { '@type': 'CollectionPage', name: `نماذج امتحانات الإدارات · ${g.name}`, description: TXT(desc), url: url(p), inLanguage: 'ar',
          isPartOf: { '@type': 'WebSite', name: 'مستر عامر · سلسلة العامر', url: BASE + '/' } },
        { '@type': 'BreadcrumbList', itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: BASE + '/' },
          { '@type': 'ListItem', position: 2, name: g.name, item: url(`/${g.id}/`) },
          { '@type': 'ListItem', position: 3, name: 'نماذج الإدارات بالإجابات', item: url(p) }] }
      ]
    }
  }));
});

/* ---------- صفحة المنهج: الدروس بالترتيب ---------- */
D.grades.forEach(g => {
  HI = isHiGrade(g);
  const ls = LESSONS[g.id] || [];
  const secU = ls.length ? [] : secUnits(g.id);
  if (!ls.length && !secU.length) return;
  const secMode = !ls.length;
  const units = [];
  ls.forEach(l => {
    const u = l.unit || 'دروس';
    let f = units.find(x => x.name === u);
    if (!f) { f = { name: u, items: [] }; units.push(f); }
    f.items.push(l);
  });
  secU.forEach(u => units.push(u));
  const lessonCount = secMode ? units.reduce((a, u) => a + u.items.length, 0) : ls.length;
  const unitHtml = units.map((u, i) => `<h2>${esc(u.name)}</h2><ul class="files">${u.items.map(l => {
    if (l.href) return `<li><a href="/el-amer${esc(l.href)}">امتحان درس ${esc(l.title)}</a><em>${num(10)} أسئلة · تصحيح فوري</em></li>`;
    const exSlug = l.id.replace(new RegExp('^' + g.id + '-'), '');
    return `<li><a href="/el-amer${esc(l.path)}">${esc(l.title)}</a><em>شرح الدرس · <a href="/el-amer/${g.id}/exams/${esc(exSlug)}/">امتحان الدرس</a></em></li>`;
  }).join('')}</ul>`).join('\n');
  const p = `/${g.id}/curriculum/`;
  const desc = secMode
    ? `منهج رياضيات ${aliasOf(g)} الترم الأول ${yearTxt()} بالترتيب: ${num(units.length)} وحدة و${num(lessonCount)} درس، ولكل درس امتحان تفاعلي بدرجة فورية وحل كل سؤال مع السبب. إعداد مستر عامر عبدالناصر.`
    : `منهج رياضيات ${aliasOf(g)} الترم الأول ${yearTxt()} بالترتيب: ${num(units.length)} وحدة و${num(ls.length)} درس، ولكل درس شرح وامتحان تفاعلي. إعداد مستر عامر عبدالناصر.`;
  writePage(`${g.id}/curriculum`, page({
    grade: g.id,
    title: `منهج رياضيات ${aliasOf(g)} الترم الأول ${titleYear()} — الدروس بالترتيب`,
    desc,
    path: p,
    crumbs: breadcrumbs([{ label: 'الرئيسية', href: '/el-amer/' }, { label: 'كل الصفوف', href: '/el-amer/grades/' }, { label: g.name, href: `/el-amer/${g.id}/` }, { label: 'المنهج' }]),
    h1: `منهج رياضيات ${aliasOf(g)} · الترم الأول ${yearTxt()}`,
    lead: `${num(units.length)} وحدة و${num(lessonCount)} درس بالترتيب — ${secMode ? 'كل درس وراه امتحانه التفاعلي' : 'كل درس وراه شرحه وامتحانه'}.`,
    body: `<div class="card"><p style="margin:0">${secMode ? 'المنهج مقسّم على الوحدات زي ما هو في كتاب الوزارة. اضغط على اسم الدرس تحل امتحان الدرس التفاعلي (10 أسئلة) وتشوف درجتك والإجابة الصح على طول.' : 'المنهج مقسّم على الوحدات زي ما هو في كتاب الوزارة. اضغط على اسم الدرس تفتح شرحه، أو على «امتحان الدرس» تحل 10 أسئلة وتشوف درجتك على طول.'}</p></div>
${unitHtml}`,
    cta: `<a class="btn" href="/el-amer/${g.id}/">صفحة ${esc(g.name)}</a>
<a class="btn ghost" href="/el-amer/${g.id}/exams/">كل الامتحانات</a>`,
    footLinks: `<a href="/el-amer/${g.id}/">كل ملفات ${esc(g.name)}</a> · <a href="/el-amer/grades/">باقي الصفوف</a>`,
    jsonld: {
      '@context': 'https://schema.org',
      '@graph': [
        orgLd(),
        { '@type': 'Course', name: `رياضيات ${g.name} — الترم الأول ${yearTxt()}`, description: TXT(desc), url: url(p), inLanguage: 'ar',
          educationalLevel: g.name, provider: { '@type': 'EducationalOrganization', name: 'مستر عامر للرياضيات', url: BASE + '/' },
          hasPart: units.map(u => ({ '@type': 'CreativeWork', name: u.name })) },
        { '@type': 'BreadcrumbList', itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: BASE + '/' },
          { '@type': 'ListItem', position: 2, name: g.name, item: url(`/${g.id}/`) },
          { '@type': 'ListItem', position: 3, name: 'المنهج', item: url(p) }] }
      ]
    }
  }));
});

/* ---------- صفحة مستقلة لكل امتحان ---------- */
const OPT_LABELS = ['أ)', 'ب)', 'ج)', 'د)'];
EX.exams.forEach(e => {
  if (ONLY && !ONLY.has(e.id)) return;
  const g = D.grades.find(x => x.id === e.grade) || { id: e.grade, name: e.grade };
  let data = null;
  try { data = JSON.parse(fs.readFileSync(path.join(ROOT, e.file), 'utf8')); } catch (err) { data = null; }
  const qs = (data && data.questions) || [];
  const p = examPath(e);
  if (ONLY) ONLY_PATHS.add(p.replace(/^\/+|\/+$/g, ''));
  const lesson = (LESSONS[e.grade] || []).find(l => l.id === e.id);
  const sibs = EX.exams.filter(x => x.grade === e.grade && x.id !== e.id).slice(0, 10);
  const gradeSecs = new Set(docs.filter(d => d.grade === e.grade).map(d => d.section));
  const cross = [
    ['answers', `مفاتيح إجابات امتحانات ${aliasOf(g)}`],
    ['models', `نماذج امتحانات ${aliasOf(g)}`],
    ['sharh', `شرح رياضيات ${aliasOf(g)}`]
  ].filter(([id]) => gradeSecs.has(id));
  const math = true; // كل صفحات الامتحانات فيها رياضيات — لازم CSS الكسور والأسس
  const hiDigits = isHiGrade(g) || /bac|بكالوريا/i.test(String(e.id) + ' ' + String(e.title || ''));
  HI = hiDigits;
  const qnum = n => hiDigits ? toHindi(n) : String(n);
  const fmt = (t) => examMath(e, t);
  const qHtml = qs.map((q, i) => `<div class="q">
<p class="qh">سؤال ${qnum(i + 1)}</p>
<p>${fmt(q.q)}</p>
${(q.options || []).length ? `<ul class="opts">${q.options.map((o, k) => `<li>${OPT_LABELS[k] || (k + 1) + ')'} ${fmt(o)}</li>`).join('')}</ul>` : ''}
</div>`).join('\n');
  let lessonName = String(e.title || '').replace(/^امتحان درس:\s*/, '').replace(/\s*·\s*الثاني بكالوريا$/, '').trim();
  /* v396: نشيل اسم الصف من آخر اسم الدرس — بيتكرر في العنوان */
  lessonName = lessonName.replace(/^امتحان\s+/, '').trim();
  lessonName = lessonName.replace(new RegExp('\\s*·\\s*(' + aliasOf(g).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '|' + String(g.name).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')\\s*$'), '').trim();
  const chapLabel = String(e.groupLabel || '').trim();
  const chapShort = String(chapLabel).replace(/^البكالوريا\s*·\s*/, '').trim();
  const chapSlug = String(e.group || '').replace(/^.*-c/, 'c');
  const chapHref = e.group ? `/el-amer/${e.grade}/ch/${chapSlug}/` : '';
  const desc = `امتحان ${lessonName}${chapShort ? ' — ' + chapShort : ''} في رياضيات ${aliasOf(g)} الترم الأول ${titleYear()}: ${qnum(qs.length || e.count)} سؤال اختيار من متعدد بدرجة فورية وحل كل سؤال مع السبب. تحله أونلاين على سلسلة العامر من غير تحميل.`;
  writePage(`${e.grade}/exams/${examSlug(e)}`, page({
    grade: e.grade, section: 'exams', math, digits: hiDigits ? 'hi' : 'we',
    title: `امتحان ${lessonName} · رياضيات ${aliasOf(g)} ترم اول ${titleYear()}`,
    desc,
    path: p,
    crumbs: breadcrumbs([{ label: 'الرئيسية', href: '/el-amer/' }, { label: 'كل الصفوف', href: '/el-amer/grades/' }, { label: g.name, href: `/el-amer/${g.id}/` }, chapShort && chapHref ? { label: chapShort, href: chapHref } : { label: 'امتحانات تفاعلية', href: `/el-amer/${g.id}/exams/` }, { label: `امتحان الدرس: ${lessonName}` }].filter(Boolean)),
    h1: `امتحان ${lessonName}${chapShort ? ' — ' + chapShort : ''}`,
    lead: `رياضيات ${aliasOf(g)} · الترم الأول ${hiDigits ? toHindi(YEAR) : YEAR} · ${qnum(qs.length || e.count)} سؤال · تصحيح فوري`,
    body: `${e.source ? `<p class="note">${esc(e.source)}</p>` : ''}
<div class="cta"><a class="btn" href="/el-amer/#/x/${esc(e.id)}">احلن الامتحان دلوقتي</a></div>
<p class="note">الإجابة الصح وسبب الحل بيظهروا بعد ما تختار الاختيار — الامتحان بيتصحح لوحده في الآخر. الأسئلة تحت زي ما هي:</p>
${e.id === 's3-pure-u5-l3' ? '<p class="note"><b>ملاحظة:</b> «لو» في الدرس ده هي اللوغاريتم الطبيعي، أساسه هـ.</p>' : ''}
${qHtml}
${sibs.length ? `<h2>امتحانات تانية · ${esc(g.name)}</h2><ul class="files">${sibs.map(x => `<li><a href="${esc(examHref(x))}">${esc(TXT(x.title))}</a><em>${qnum(x.count)} سؤال</em></li>`).join('')}</ul>` : ''}
${cross.length ? `<h2>بعد ما تحل</h2><p class="tags">${cross.map(([id, label]) => `<a href="/el-amer/${e.grade}/${id}/">${esc(label)}</a>`).join(' · ')}</p>` : ''}`,
    cta: `<a class="btn" href="/el-amer/#/x/${esc(e.id)}">احلن الامتحان دلوقتي</a>
${lesson ? `<a class="btn ghost" href="/el-amer${lesson.path}">شرح الدرس</a>` : `<a class="btn ghost" href="/el-amer/${g.id}/exams/">كل امتحانات ${esc(g.name)}</a>`}`,
    footLinks: `<a href="/el-amer/${g.id}/exams/">كل الامتحانات · ${esc(g.name)}</a> · <a href="/el-amer/${g.id}/">كل ملفات ${esc(g.name)}</a>`,
    jsonld: {
      '@context': 'https://schema.org',
      '@graph': [
        orgLd(),
        { '@type': 'Quiz', name: e.title, description: TXT(desc), url: url(p), inLanguage: 'ar',
          educationalLevel: g.name, numberOfQuestions: qs.length || e.count,
          about: { '@type': 'Thing', name: 'رياضيات' },
          isPartOf: { '@type': 'CollectionPage', name: `امتحانات تفاعلية · ${g.name}`, url: url(`/${g.id}/exams/`) } },
        { '@type': 'BreadcrumbList', itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: BASE + '/' },
          { '@type': 'ListItem', position: 2, name: g.name, item: url(`/${g.id}/`) },
          { '@type': 'ListItem', position: 3, name: 'امتحانات تفاعلية', item: url(`/${g.id}/exams/`) },
          { '@type': 'ListItem', position: 4, name: e.title, item: url(p) }] }
      ]
    }
  }));
});

/* ---------- صفحة مستقلة لكل فصل ---------- */
const CHAP = {};
EX.exams.forEach(e => {
  if (!e.group) return;
  const slug = String(e.group).replace(/^.*-c/, 'c');
  const key = e.grade + '/' + slug;
  if (!CHAP[key]) CHAP[key] = { grade: e.grade, slug, label: e.groupLabel || '', exams: [] };
  CHAP[key].exams.push(e);
});
const chapterLinksByGrade = {};
const chapLabelCount = {};
Object.keys(CHAP).forEach(k => { const c0 = CHAP[k]; const kk = c0.grade + '|' + c0.label; chapLabelCount[kk] = (chapLabelCount[kk] || 0) + 1; });
Object.keys(CHAP).forEach(k => {
  const ch = CHAP[k];
  const g = D.grades.find(x => x.id === ch.grade) || { id: ch.grade, name: ch.grade };
  const hiDigits = isHiGrade(g) || /bac|بكالوريا/i.test(ch.label);
  HI = hiDigits;
  const n2 = n => hiDigits ? toHindi(n) : String(n);
  let label = String(ch.label).replace(/^البكالوريا\s*·\s*/, '');
  if (chapLabelCount[ch.grade + '|' + ch.label] > 1) {
    const mu = String(ch.slug).match(/u(\d+)$/);
    if (mu) label += ' — الوحدة ' + (hiDigits ? toHindi(+mu[1]) : String(+mu[1]));
  }
  const total = ch.exams.reduce((s, e) => s + (e.count || 0), 0);
  const rows = ch.exams.map(e => {
    const name = String(e.title).replace(/^امتحان درس:\s*/, '').replace(/\s*·\s*الثاني بكالوريا$/, '');
    return `<li><a href="${esc(examHref(e))}">${esc(name)}</a><em>${n2(e.count)} سؤال · تصحيح فوري · <a href="/el-amer/#/x/${esc(e.id)}">احلن دلوقتي</a></em></li>`;
  }).join('\n');
  const p = `/${ch.grade}/ch/${ch.slug}/`;
  (chapterLinksByGrade[ch.grade] = chapterLinksByGrade[ch.grade] || []).push({ label, href: p, count: ch.exams.length });
  const desc = `امتحانات تفاعلية على كل درس في ${label} — رياضيات ${aliasOf(g)} الترم الأول ${yearTxt()}: ${n2(ch.exams.length)} امتحان و${n2(total)} سؤال بدرجة فورية وحل كل سؤال مع السبب.`;
  writePage(`${ch.grade}/ch/${ch.slug}`, page({
    grade: ch.grade, section: 'exams', math: true, digits: hiDigits ? 'hi' : 'we',
    title: `${label} — امتحانات كل درس · رياضيات ${aliasOf(g)}`,
    desc,
    path: p,
    crumbs: breadcrumbs([{ label: 'الرئيسية', href: '/el-amer/' }, { label: 'كل الصفوف', href: '/el-amer/grades/' }, { label: g.name, href: `/el-amer/${g.id}/` }, { label: 'امتحانات تفاعلية', href: `/el-amer/${g.id}/exams/` }, { label }]),
    h1: label,
    lead: `رياضيات ${aliasOf(g)} · الترم الأول ${hiDigits ? toHindi(YEAR) : YEAR} · ${n2(ch.exams.length)} امتحان · ${n2(total)} سؤال`,
    body: `<h2>امتحانات الدروس (${n2(ch.exams.length)})</h2><ul class="files">${rows}</ul>`,
    footLinks: `<a href="/el-amer/${g.id}/exams/">كل امتحانات ${esc(g.name)}</a> · <a href="/el-amer/${g.id}/">كل ملفات ${esc(g.name)}</a>`,
    jsonld: {
      '@context': 'https://schema.org',
      '@graph': [
        orgLd(),
        { '@type': 'CollectionPage', name: label, description: TXT(desc), url: url(p), inLanguage: 'ar',
          isPartOf: { '@type': 'CollectionPage', name: `امتحانات تفاعلية · ${g.name}`, url: url(`/${g.id}/exams/`) },
          hasPart: ch.exams.map(e => ({ '@type': 'WebPage', name: e.title, url: url(examPath(e)) })) },
        { '@type': 'BreadcrumbList', itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: BASE + '/' },
          { '@type': 'ListItem', position: 2, name: g.name, item: url(`/${g.id}/`) },
          { '@type': 'ListItem', position: 3, name: label, item: url(p) }] }
      ]
    }
  }));
});

/* ---------- صفحة تعريف بالمؤلف ---------- */
const personName = 'عامر عبدالناصر الناصر حسانين';
const personDisplayName = 'مستر عامر عبدالناصر';
const personRole = 'معلم رياضيات بالأزهر الشريف';
const personBio = 'يُدرّس الرياضيات للمرحلة الابتدائية والإعدادية والثانوية، ويقدّم مذكرات وامتحانات تفاعلية للطلاب على تطبيق سلسلة العامر.';
const youtube = 'https://www.youtube.com/channel/UCz0VaiJCUHt8Maq_DvsPZdg';
const profileURL = url('/about/');
const personId = profileURL + '#amer';
const orgId = BASE + '/#organization';
const siteId = BASE + '/#website';
const siteOrganization = orgLd();
delete siteOrganization.telephone;
writePage('about', page({
  title: `${personDisplayName} | ${personRole} · سلسلة العامر`,
  desc: `${personDisplayName}، ${personRole}. ${personBio}`,
  path: '/about/',
  crumbs: breadcrumbs([{ label: 'الرئيسية', href: '/el-amer/' }, { label: 'عن المستر' }]),
  h1: personDisplayName,
  lead: personRole,
  body: `<div class="card" style="display:flex;gap:16px;flex-wrap:wrap;align-items:center">
<div aria-hidden="true" style="width:72px;height:72px;flex:0 0 72px;display:grid;place-items:center;background:#0e1e3a;color:#f0d17b;border-radius:50%;font-size:30px;font-weight:800">ع</div>
<div style="flex:1 1 220px"><h2 style="margin:0 0 4px">عن المستر</h2><p style="margin:0">${esc(personBio)}</p></div></div>`,
  cta: `<a class="btn" href="/el-amer/">افتح تطبيق سلسلة العامر</a>
<a class="btn ghost" href="${esc(youtube)}">قناة مستر عامر للرياضيات على يوتيوب</a>`,
  footLinks: '<a href="/el-amer/grades/">صفحات كل الصفوف</a> · <a href="/el-amer/all/">فهرس كل الصفحات</a>',
  noContact: true,
  jsonld: { '@context': 'https://schema.org', '@graph': [
    { '@type': 'ProfilePage', '@id': profileURL + '#profile', url: profileURL, inLanguage: 'ar', mainEntity: { '@id': personId }, isPartOf: { '@id': siteId } },
    { '@type': 'Person', '@id': personId, name: personName, alternateName: personDisplayName, jobTitle: personRole, description: personBio, url: profileURL, sameAs: [youtube] },
    { ...siteOrganization, '@id': orgId, founder: { '@id': personId } },
    { '@type': 'WebSite', '@id': siteId, name: 'سلسلة العامر', url: BASE + '/', inLanguage: 'ar', publisher: { '@id': orgId } }
  ] }
}));

/* ---------- sitemap + robots ---------- */
const today = new Date().toISOString().slice(0, 10);
/* lastmod حقيقي: تاريخ آخر كوميت لكل صفحة (مش تاريخ البناء) */
const GIT_DATES = (() => {
  const map = {};
  try {
    const out = require('child_process').execSync('git log --format=@%cs --name-only', { cwd: ROOT, maxBuffer: 128 * 1024 * 1024 }).toString();
    let cur = null;
    out.split('\n').forEach(line => {
      const t = line.trim();
      if (!t) return;
      if (t.charAt(0) === '@') { cur = t.slice(1); return; }
      if (cur && !map[t]) map[t] = cur;
    });
  } catch (e) {}
  return map;
})();
const lastmodOf = p => {
  const rel = String(p).replace(/^\//, '');
  return GIT_DATES[(rel ? rel + '/' : '') + 'index.html'] || GIT_DATES[rel] || today;
};
/* ---------- صفحة الفهرس الكامل /all/ : لينكات مباشرة لكل صفحة على الموقع ---------- */
(function buildAllIndex() {
  const perGrade = {};
  D.grades.forEach(g => { perGrade[g.id] = { grade: g, pages: [], lessons: [] }; });
  written.forEach(p => {
    const parts = p.split('/').filter(Boolean);
    if (parts.length >= 1 && perGrade[parts[0]]) perGrade[parts[0]].pages.push(p);
  });
  Object.keys(LESSONS).forEach(gid => {
    if (perGrade[gid]) perGrade[gid].lessons = (LESSONS[gid] || []).slice();
  });
  let total = 3; /* الرئيسية + كل الصفوف + عن المستر */
  const blocks = [];
  const nav = [];
  D.grades.forEach(g => {
    const b = perGrade[g.id];
    const groups = {};
    b.pages.forEach(p => {
      const parts = p.split('/').filter(Boolean);
      const key = parts.length > 1 ? parts[1] : '_grade';
      (groups[key] = groups[key] || []).push(p);
    });
    total += b.pages.length + b.lessons.length;
    nav.push(`<a href="#g-${g.id}">${esc(g.name)}</a>`);
    let h = `<section id="g-${g.id}"><h2>رياضيات ${esc(g.name)} — الترم الأول</h2>`;
    h += `<p class="lead">${esc(g.name)}: ${num(b.pages.length)} صفحة ملفات وامتحانات، ${num(b.lessons.length)} صفحة شرح درس.</p>`;
    const order = ['_grade'].concat(SECTIONS.map(x => x.id)).concat(Object.keys(groups).filter(k => k !== '_grade' && !SEC[k]));
    order.forEach(key => {
      const list = groups[key];
      if (!list || !list.length) return;
      const sec = SEC[key];
      const head = key === '_grade' ? `كل ملفات ${g.name}` : (sec ? `${sec.title} · ${g.name}` : key);
      h += `<h3>${esc(head)} (${num(list.length)})</h3>`;
      if (sec && sec.lead) h += `<p class="note">${esc(sec.lead)}</p>`;
      h += '<ul class="files">' + list.sort().map(p => {
        const meta = PAGE_META[p] || { h1: p };
        return `<li><a href="/el-amer/${p}/">${esc(meta.h1)}</a><em>${esc(g.name)}${sec ? ' · ' + esc(sec.title) : ''}</em></li>`;
      }).join('') + '</ul>';
    });
    if (b.lessons.length) {
      h += `<h3>شرح الدروس · ${esc(g.name)} (${num(b.lessons.length)})</h3><ul class="files">` +
        b.lessons.map(l => `<li><a href="/el-amer${esc(l.path)}">شرح درس ${esc(l.title)}</a><em>${esc(l.unit || 'شرح خطوة بخطوة')}</em></li>`).join('') + '</ul>';
    }
    h += '</section>';
    blocks.push(h);
  });
  const body = `<nav class="tags" style="margin:0 0 18px">${nav.join(' · ')}</nav>` +
    `<p class="note">${num(total)} صفحة على الموقع: كل صف وفيه أقسامه (مراجعات، شرح، أسئلة، امتحانات، مفاتيح إجابات، نماذج، كتب الوزارة، تقييمات)، وصفحة لكل ملف، وصفحة لكل درس شرح، وصفحة لكل امتحان تفاعلي. كل اللينكات دي صفحات حقيقية بتفتح على طول من غير جافاسكريبت.</p>` +
    blocks.join('\n');
  writePage('all', page({
    grade: '', section: '', digits: 'we',
    title: 'فهرس كل صفحات سلسلة العامر · رياضيات من رابع ابتدائي لتالتة ثانوي',
    desc: `فهرس كامل لكل صفحات موقع سلسلة العامر (${num(total)} صفحة): كل صفوف الرياضيات من رابع ابتدائي لتالتة ثانوي، مع المراجعات والشرح والأسئلة والامتحانات التفاعلية ومفاتيح الإجابات ونماذج الامتحانات وكتب الوزارة والتقييمات. إعداد مستر عامر عبدالناصر.`,
    path: '/all/',
    crumbs: breadcrumbs([{ label: 'الرئيسية', href: '/el-amer/' }, { label: 'كل الصفحات' }]),
    h1: 'فهرس كل صفحات سلسلة العامر',
    lead: `كل صفحة على الموقع في مكان واحد — ${num(total)} صفحة، مرتبة بالصف وبالقسم.`,
    body,
    cta: `<a class="btn" href="/el-amer/">افتح تطبيق سلسلة العامر</a>
<a class="btn ghost" href="/el-amer/grades/">كل الصفوف</a>`,
    footLinks: '<a href="/el-amer/grades/">صفحات كل الصفوف</a> · <a href="/el-amer/about/">عن المستر</a>',
    jsonld: { '@context': 'https://schema.org', '@graph': [
      orgLd(),
      { '@type': 'CollectionPage', name: 'فهرس كل صفحات سلسلة العامر', url: url('/all/'), inLanguage: 'ar',
        isPartOf: { '@type': 'WebSite', name: 'سلسلة العامر', url: BASE + '/' },
        hasPart: D.grades.map(g => ({ '@type': 'WebPage', name: 'رياضيات ' + g.name, url: url('/' + g.id + '/') })) }
    ] }
  }));
  console.log('all/ index links:', total);
})();
if (ONLY) { console.log('pages:', written.length); console.log(written.join('\n')); process.exit(0); }
const sm = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'];
sm.push(`  <url><loc>${BASE}/</loc><lastmod>${lastmodOf('')}</lastmod><changefreq>weekly</changefreq><priority>1.0</priority></url>`);
written.forEach(p => {
  const pr = p.split('/').filter(Boolean).length === 1 ? '0.9' : '0.8';
  sm.push(`  <url><loc>${url('/' + p + '/')}</loc><lastmod>${lastmodOf(p)}</lastmod><changefreq>weekly</changefreq><priority>${pr}</priority></url>`);
});
Object.keys(LESSONS).forEach(g => {
  (LESSONS[g] || []).forEach(l => {
    sm.push(`  <url><loc>${url(l.path)}</loc><lastmod>${lastmodOf(l.path)}</lastmod><changefreq>monthly</changefreq><priority>0.7</priority></url>`);
  });
});
sm.push('</urlset>');
/* sitemap index: نقسّم الروابط على ملفات أصغر (~٢٠٠ لكل ملف) */
const SM_HEAD = '<?xml version="1.0" encoding="UTF-8"?>';
const smUrls = sm.slice(2, sm.length - 1);
const SM_CHUNK = 200;
const smParts = [];
for (let i = 0; i < smUrls.length; i += SM_CHUNK) smParts.push(smUrls.slice(i, i + SM_CHUNK));
for (let i = 1; i <= smParts.length; i++) {
  fs.writeFileSync(path.join(ROOT, `sitemap-${i}.xml`),
    SM_HEAD + '\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + smParts[i - 1].join('\n') + '\n</urlset>\n', 'utf8');
}
for (let i = smParts.length + 1; i <= smParts.length + 6; i++) {
  const f = path.join(ROOT, `sitemap-${i}.xml`);
  if (fs.existsSync(f)) fs.unlinkSync(f);
}
const smIdx = [SM_HEAD, '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'];
smParts.forEach((part, i) => smIdx.push(`  <sitemap><loc>${BASE}/sitemap-${i + 1}.xml</loc><lastmod>${today}</lastmod></sitemap>`));
smIdx.push('</sitemapindex>');
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), smIdx.join('\n') + '\n', 'utf8');
console.log('sitemap children:', smParts.length, 'urls:', smUrls.length);

fs.writeFileSync(path.join(ROOT, 'robots.txt'),
`User-agent: *
Allow: /

Sitemap: ${BASE}/sitemap.xml
`, 'utf8');

console.log('pages:', written.length + 1);
console.log(written.join('\n'));
