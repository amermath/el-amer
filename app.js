/* El amer · تطبيق مكتبة الرياضيات (RTL / PWA) */
(function () {
  'use strict';

  var D = window.ELAMER_CONTENT || { grades: [], docs: [] };
  var AR = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];

  var SECTIONS = [
    { id: 'reviews', name: 'المراجعات', short: 'المراجعات', tone: 'rose', icon: 'note',
      hint: 'مراجعة قبل الامتحان' },
    { id: 'sharh', name: 'شرح العامر', short: 'الشرح', tone: 'cyan', icon: 'book',
      hint: 'شرح الدروس خطوة بخطوة' },
    { id: 'questions', name: 'مذكرات الأسئلة', short: 'الأسئلة', tone: 'amber', icon: 'note',
      hint: 'أسئلة على كل درس' },
    { id: 'exams', name: 'امتحانات تفاعلية', short: 'امتحانات', tone: 'teal', icon: 'exam',
      hint: 'حل واعرف درجتك على طول' },
    { id: 'answers', name: 'مفاتيح الإجابات', short: 'المفاتيح', tone: 'slate', icon: 'note',
      hint: 'إجابة كل سؤال مع سبب الحل' },
    { id: 'models', name: 'نماذج امتحانات', short: 'نماذج', tone: 'slate', icon: 'note',
      hint: 'نماذج الإدارات والاسترشادية' },
    { id: 'ministry', name: 'كتب الوزارة', short: 'كتب الوزارة', tone: 'green', icon: 'book',
      hint: 'كتب الوزارة الرسمية' },
    { id: 'assessments', name: 'كتب التقييمات', short: 'التقييمات', tone: 'blue', icon: 'chart',
      hint: 'الأداءات والتقييمات' },
    { id: 'baccalaureate', name: 'كتب البكالوريا', short: 'البكالوريا', tone: 'plum', icon: 'star',
      hint: 'منهج البكالوريا · نظام جديد' }
  ];

  var STAGES = [
    { id: 'primary', name: 'المرحلة الابتدائية' },
    { id: 'prep', name: 'المرحلة الإعدادية' },
    { id: 'secondary', name: 'المرحلة الثانوية' }
  ];

  var EMPTY_COPY = {
    answers: 'مفاتيح إجابات الصف ده لسه ما نزلتش. أول ما مستر عامر يرفعها هتظهر هنا.',
    models: 'نماذج امتحانات الصف ده لسه ما نزلتش. أول ما مستر عامر يرفعها هتظهر هنا.',
    exams: 'امتحانات الصف ده لسه ما نزلتش. أول ما مستر عامر يضيف امتحان هيظهر هنا على طول.',
    reviews: 'مراجعات الصف ده لسه ما نزلتش. أول ما مستر عامر يرفعها هتظهر هنا.',
    sharh: 'شرح الصف ده لسه ما نزلش. أول ما مستر عامر يرفعه هيتحط هنا على طول.',
    questions: 'مذكرات أسئلة الصف ده لسه ما نزلتش. أول ما مستر عامر يرفعها هتظهر هنا.',
    summaries: 'تلخيصات الصف ده لسه ما نزلتش. أول ما مستر عامر يرفعها هتظهر هنا لكل الدروس.',
    ministry: 'كتب الوزارة للصف ده لسه ما اتحمّلتش. هتظهر هنا أوتوماتيك أول ما تتضاف.',
    assessments: 'كتب التقييمات للصف ده لسه ما اتحمّلتش. هتظهر هنا أوتوماتيك أول ما تتضاف.',
    baccalaureate: 'كتب البكالوريا لسه ما اتحمّلتش.'
  };

  var ICONS = {
    search: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/></svg>',
    chev: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m14 6-6 6 6 6"/></svg>',
    back: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m10 6 6 6-6 6"/></svg>',
    note: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4"/><path d="M9 12h7M9 16h5"/></svg>',
    book: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H19v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5V5.5"/><path d="M19 18v3H6.5"/></svg>',
    chart: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V4"/><path d="M4 20h16"/><rect x="7" y="12" width="3.4" height="5"/><rect x="13" y="8" width="3.4" height="9"/></svg>',
    star: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3.5 2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1L3.2 10l6.1-.9z"/></svg>',
    folder: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7a2 2 0 0 1 2-2h4l2 2.5h6a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>',
    open: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6"/><path d="M20 4 10 14"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>',
    exam: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6a1 1 0 0 1 1 1v2H8V4a1 1 0 0 1 1-1z"/><path d="M8 5H6a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1h-2"/><path d="m9 14 2 2 4-4"/></svg>',
    summary: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M4 5h16"/><path d="M4 10h11"/><path d="M4 15h16"/><path d="M4 20h8"/></svg>',
    share: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 16V4"/><path d="m7 9 5-5 5 5"/><path d="M5 15v4a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-4"/></svg>'
  };

  /* ---------------- analytics (اختياري: بيشتغل بس لو السكربت اتحمّل) ---------------- */
  function track(name, data) {
    if (typeof window.elamerTrack === 'function') window.elamerTrack(name, data);
  }

  /* ---------------- helpers ---------------- */
  var digitHindi = false;
  function toHindi(v) { return String(v).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }); }
  function ar(n) { return digitHindi ? toHindi(n) : String(n); }
  function isHiGradeId(id) { return id === 's1' || id === 's2' || id === 's3'; }
  function hindiDigitsFor(ex) { return !!ex && (isHiGradeId(ex.grade) || /bac|بكالوريا/i.test(String(ex.id) + ' ' + String(ex.title || ''))); }

  /* الأرقام والتعبيرات الرياضية لازم تتقري من الشمال لليمين جوه النص العربي */
  /* ---------------- أوفلاين: تخزين الملفات اللي الطالب بيحمّلها ---------------- */
  var OFF = { cache: 'elamer-files', busy: false };

  function fileUrl(d) { return new URL(d.file + (d.v ? '?v=' + d.v : ''), location.href).href; }

  function offCache() { return caches.open(OFF.cache); }

  function isSaved(d) {
    if (!('caches' in window)) return Promise.resolve(false);
    return offCache().then(function (c) { return c.match(fileUrl(d)); }).then(function (r) { return !!r; })
      .catch(function () { return false; });
  }

  function saveForOffline(d, onProgress) {
    var url = fileUrl(d);
    return offCache().then(function (cache) {
      return fetch(url, { cache: 'no-store' }).then(function (res) {
        if (!res.ok) throw new Error('http ' + res.status);
        var total = Number(res.headers.get('content-length') || d.size || 0);
        if (!res.body || !res.body.getReader) {
          return res.clone().blob().then(function (b) { return cache.put(url, new Response(b)); });
        }
        var reader = res.body.getReader();
        var chunks = [];
        var got = 0;
        function pump() {
          return reader.read().then(function (r) {
            if (r.done) return;
            chunks.push(r.value);
            got += r.value.length;
            if (onProgress && total) onProgress(Math.min(100, Math.round(got / total * 100)));
            return pump();
          });
        }
        return pump().then(function () {
          var blob = new Blob(chunks, { type: 'application/pdf' });
          return cache.put(url, new Response(blob, { headers: { 'content-type': 'application/pdf' } }));
        });
      });
    });
  }

  function dropSaved(d) {
    return offCache().then(function (c) { return c.delete(fileUrl(d)); });
  }

  function fmtSize2(n) { return fmtSize(n); }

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
      if (p) return '<sup>' + p + '</sup>';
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
  var rtl = runHasArabic(t);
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

  function legacyMath(str) { return mathify(str); }

  // Prep and upper primary use English notation in the interactive exam only.
  // A formula is isolated from the Arabic sentence; the sentence itself stays RTL.
  var WEST_SYMBOL = {س:'x', ص:'y', ع:'z', أ:'a', ب:'b', ج:'c', د:'d', ك:'k', ل:'l', م:'m', ن:'n', ف:'f', ر:'r', ط:'t', هـ:'h', ه:'h', و:'w', ت:'p', ح:'ℝ', جا:'sin', جتا:'cos', ظا:'tan'};
  var WEST_NAME = 'جتا|جا|ظا|هـ|[سصعأبجدهكلمنفرطتح]';
  // An ordinary و before a number is Arabic prose; render w only in algebraic context.
  var WEST_W = '(?:(?<=[0-9])و(?![0-9ء-ي])|(?<=[=+−*×÷/<>≤≥-] *)و(?![ء-ي0-9])|و(?= *[=+−*×÷/<>≤≥-]))';
  var WEST_RUN = new RegExp('(?:(?<![ء-ي\\u064B-\\u065F\\u0670])(?:' + WEST_NAME + ')(?![ء-ي\\u064B-\\u065F\\u0670])|(?<![ء-ي])' + WEST_W + '|[0-9A-Za-zπθℝ√∛°^/+−\\-=<>≤≥⁰¹²³⁴-⁹_()\\[\\]{}،,.×÷½|±≠≈⇒∞%]| +)+', 'g');
  var WEST_SINGLE = new RegExp('^(?:' + WEST_NAME + '|[A-Za-zπθℝ])$');
  var WEST_WORD = /[ء-ي]+/g;
  function westSymbols(t) {
    // Keep a negative or multi-digit exponent together. Preserve whitespace and delimiters.
    return mEsc(t).split(/(\^\([^)]*\)|\^[A-Za-z]|\^[−-]?[0-9]+|[⁰¹²³⁴-⁹]+)/).map(function (part) {
      if (part.charAt(0) === '^') {
        var pv = part.slice(1);
        if (pv.charAt(0) === '(' && pv.charAt(pv.length - 1) === ')') pv = pv.slice(1, -1);
        return '<sup>' + wrapSeg(pv) + '</sup>';
      }
      if (/^[⁰¹²³⁴-⁹]+$/.test(part)) return '<sup>' + part.replace(/./g, function (d) { return '⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(d); }) + '</sup>';
      return wrapSeg(part);
    }).join('');
  }
  function westStack(t) {
    // Only unambiguous operands are stacked. Ambiguous or chained divisions retain their slash.
    var unit = '(?:\\((?:[^()/]|\\([^()/]*\\))*\\)|√[0-9A-Za-zθ]+|[0-9]*√[0-9A-Za-zθ]+|[0-9]+(?:\\.[0-9]+)?[A-Za-z]?|[A-Za-zπθ])(?:\\^[0-9]+)?';
    var rx = new RegExp('(?<![A-Za-z0-9.√^/])(' + unit + ')\\s*/\\s*(' + unit + ')(?![A-Za-z0-9.^/])', 'g');
    var body = '', pos = 0, frac;
    while ((frac = rx.exec(t))) {
      if (/\/\s*$/.test(t.slice(0,frac.index)) || /^\s*\//.test(t.slice(rx.lastIndex))) continue;
      body += westSymbols(t.slice(pos,frac.index)) + '<span class="frac frac--western"><span class="num">' + westSymbols(frac[1]) + '</span><span class="den">' + westSymbols(frac[2]) + '</span></span>';
      pos = rx.lastIndex;
    }
    return body + westSymbols(t.slice(pos));
  }
  function westFormula(t) {
    t = t.replace(WEST_WORD, function (w) { return WEST_SYMBOL[w] || w; });
    // an exponent written ^(...) or ^x is taken out before fractions so it is never split
    var parts = t.split(/(\^\([^)]*\)|\^[A-Za-z])/);
    var body = parts.map(function (p) {
      if (/^\^/.test(p)) {
        var inner = p.slice(1);
        if (inner.charAt(0) === '(' && inner.charAt(inner.length - 1) === ')') inner = inner.slice(1, -1);
        return '<sup>' + westStack(inner) + '</sup>';
      }
      return westStack(p);
    }).join('');
    return '<bdi dir="ltr" class="mth">' + body + '</bdi>';
  }
  function westExamMath(s) {
    if (s.trim() === 'و') return westFormula('و');
    var out = '', pos = 0, m;
    WEST_RUN.lastIndex = 0;
    while ((m = WEST_RUN.exec(s))) {
      var t = m[0].trim(), start = m.index + m[0].indexOf(t), end = start + t.length;
      // Detached punctuation belongs to the prose, not the formula.
      while (t && /^[،,.]/.test(t)) { t = t.slice(1).trimStart(); start = end - t.length; }
      while (t && /[،,.]$/.test(t)) { t = t.slice(0, -1).trimEnd(); end = start + t.length; }
      if (t.startsWith(')') && !t.includes('(')) { t = t.slice(1).trimStart(); start = end - t.length; }
      if (t.endsWith('(')) { t = t.slice(0, -1).trimEnd(); end = start + t.length; }
      var math = /[0-9A-Za-zπθℝ√∛^⁰¹²³⁴-⁹=<>≤≥±∞×÷/]/.test(t) || WEST_SINGLE.test(t);
      if (math && (!/^(?:و|ب|أ|م|ت)$/.test(t) || t === s.trim())) {
        out += mEsc(s.slice(pos, start)) + westFormula(t);
        pos = end;
      }
    }
    return out + mEsc(s.slice(pos));
  }
  /* بعض الأسئلة جاية من المذكرات بعلامات $...$ حوالين المعادلة — دي علامات حجز
     مش جزء من السؤال، فبنشيلها قبل العرض عشان الطالب يشوف المعادلة نفسها */
  function cleanMathDelims(s) {
    return String(s == null ? '' : s).replace(/\\\(|\\\)|\\\[|\\\]/g, '').replace(/\$/g, '');
  }
  function examMath(ex, s) {
    var text = normDigits(cleanMathDelims(s), hindiDigitsFor(ex));
    return ex && /^p[1-6]$/.test(ex.grade) ? westExamMath(text) : mathify(text);
  }

  function mth(str) { return mathify(str); }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function fmtSize(b) {
    if (!b) return '';
    if (b < 1024 * 1024) return ar(Math.max(1, Math.round(b / 1024))) + ' ك.ب';
    return ar((b / (1024 * 1024)).toFixed(1)).replace('.', '.') + ' م.ب';
  }

  var gradeById = {}, sectionById = {}, docById = {}, docsByGrade = {};
  D.grades.forEach(function (g) { gradeById[g.id] = g; });
  SECTIONS.forEach(function (s) { sectionById[s.id] = s; });
  D.docs.forEach(function (d) {
    docById[d.id] = d;
    (docsByGrade[d.grade] = docsByGrade[d.grade] || []).push(d);
  });

  function docsIn(gradeId, sectionId) {
    return (docsByGrade[gradeId] || []).filter(function (d) {
      return !sectionId || d.section === sectionId;
    });
  }

  var store = {
    get: function (k, def) {
      try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : def; } catch (e) { return def; }
    },
    set: function (k, v) {
      try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {}
    }
  };

  var app = document.getElementById('app');

  /* ---------------- drop folder (ملفات مستر عامر اللي بيرفعها بنفسه) ---------------- */
  var DROP = { repo: 'amermath/el-amer', key: 'elamer.drop.v1', items: [], at: 0, busy: false };

  function dropTitle(n) {
    return String(n).replace(/\.pdf$/i, '').replace(/[_-]+/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function dropIsPdf(n) { return /\.pdf$/i.test(n); }

  DROP.load = function () {
    var saved = store.get(DROP.key, null);
    if (saved && saved.items && saved.items.length) {
      DROP.items = saved.items.filter(function (it) { return it && it.name && it.url; });
      DROP.at = saved.at || 0;
    }
  };

  DROP.paint = function () {
    var box = document.getElementById('dropBox');
    if (!box) return;
    if (!DROP.items.length) { box.innerHTML = ''; return; }
    box.innerHTML = '<div class="grouphead">اللي أنا ضافه · ' + ar(DROP.items.length) + '</div><div class="list">' +
      DROP.items.map(function (it) {
        var pdf = dropIsPdf(it.name);
        var meta = [];
        if (it.size) meta.push(fmtSize(it.size));
        meta.push(pdf ? 'يتفتح جوه التطبيق' : 'ملف');
        return '<a class="doc" href="' + esc(pdf ? '#/d/' + it.id : it.url) + '"' +
          (pdf ? '' : ' target="_blank" rel="noopener"') + '>' +
          '<span class="doc__icon">' + (pdf ? 'PDF' : esc(String(it.name.split('.').pop() || 'ملف').toUpperCase().slice(0, 4))) + '</span>' +
          '<span class="doc__text"><strong>' + esc(dropTitle(it.name)) + '</strong>' +
          '<small>' + esc(meta.join(' · ')) + '</small></span>' +
          (pdf ? '<span class="chev">' + ICONS.chev + '</span>' : '<span class="pill">فتح</span>') +
          '</a>';
      }).join('') + '</div>';
  };

  DROP.refresh = function (force) {
    if (DROP.busy) return;
    if (!force && DROP.at && Date.now() - DROP.at < 60000) return;
    DROP.busy = true;
    var url = 'https://api.github.com/repos/' + DROP.repo + '/contents/drop?ref=main&t=' + Date.now();
    fetch(url, { cache: 'no-store', headers: { Accept: 'application/vnd.github+json' } })
      .then(function (r) { if (!r.ok) throw new Error('http ' + r.status); return r.json(); })
      .then(function (list) {
        if (!Array.isArray(list)) throw new Error('bad payload');
        var items = list.filter(function (e) {
          return e && e.type === 'file' && !/^readme\.md$/i.test(e.name) && !/^\./.test(e.name);
        }).map(function (e) {
          return {
            id: String(e.sha || e.name).replace(/[^\w-]/g, '').slice(0, 12) || ('x' + e.name.length),
            name: e.name,
            size: e.size || 0,
            url: './drop/' + encodeURIComponent(e.name)
          };
        }).sort(function (a, b) { return a.name.localeCompare(b.name, 'ar'); });
        DROP.items = items;
        DROP.at = Date.now();
        store.set(DROP.key, { at: DROP.at, items: items });
        DROP.paint();
      })
      .catch(function () {
        var box = document.getElementById('dropBox');
        if (box && !DROP.items.length) {
          box.innerHTML = '<div class="note note--tight">مش قادر يجيب قايمة «اللي أنا ضافه» دلوقتي · هنجرب تاني أول ما تفتح التطبيق.</div>';
        }
      })
      .then(function () { DROP.busy = false; });
  };

  /* ---------------- interactive exams ---------------- */
  var EXAMS = { list: [], at: 0, ready: false, busy: false, key: 'elamer.exams.index' };

  EXAMS.loadIndex = function (force) {
    var saved = store.get(EXAMS.key, null);
    if (saved && saved.list && !EXAMS.ready) {
      EXAMS.list = saved.list; EXAMS.at = saved.at || 0; EXAMS.ready = true;
    }
    if (EXAMS.busy) return;
    if (!force && EXAMS.at && Date.now() - EXAMS.at < 60000) return;
    EXAMS.busy = true;
    fetch('exams/index.json?t=' + Date.now(), { cache: 'no-store' })
      .then(function (r) { if (!r.ok) throw new Error('http'); return r.json(); })
      .then(function (d) {
        EXAMS.list = (d && d.exams) || [];
        EXAMS.at = Date.now();
        EXAMS.ready = true;
        store.set(EXAMS.key, { at: EXAMS.at, list: EXAMS.list });
        EXAMS.busy = false;
        if (/\/exams$/.test(location.hash) || /^#\/g\/[^/]+$/.test(location.hash)) route();
      })
      .catch(function () { EXAMS.busy = false; EXAMS.ready = true; });
  };

  function examResults() { return store.get('elamer.examresults', {}); }

  function renderExamSection(g) {
    var s = sectionById.exams;
    var html = subbar(s.name, g.name, '#/g/' + g.id);
    var mine = EXAMS.list.filter(function (x) { return x.grade === g.id; });
    if (!EXAMS.ready) {
      html += '<div class="empty" style="margin-top:16px"><div class="empty__icon">' + ICONS.folder + '</div><strong>بيحمّل الامتحانات…</strong></div>';
    } else if (!mine.length) {
      html += '<div class="empty" style="margin-top:16px"><div class="empty__icon">' + ICONS.folder + '</div>' +
        '<strong>لسه مفيش امتحانات</strong><p>' + esc(EMPTY_COPY.exams) + '</p></div>';
    } else {
      var grpKeys = [], grpMap = {};
      mine.forEach(function (x) {
        var k = x.group || '_';
        if (!grpMap[k]) { grpMap[k] = { key: k, label: x.groupLabel || '', items: [] }; grpKeys.push(k); }
        grpMap[k].items.push(x);
      });
      var showHeads = grpKeys.length > 1;
      html += '<div style="padding-top:14px">';
      grpKeys.forEach(function (k) {
        var grp = grpMap[k];
        if (showHeads && grp.label) {
          html += '<div class="subhead">' + esc(grp.label) + ' · ' + ar(grp.items.length) + '</div>';
        }
        html += '<div class="list">';
        grp.items.forEach(function (x) {
          var r = examResults()[x.id];
          html += '<a class="doc" href="#/x/' + esc(x.id) + '">' +
            '<span class="doc__icon doc__icon--exam">' + ICONS.exam + '</span>' +
            '<span class="doc__text"><strong>' + esc(x.title) + '</strong>' +
            '<small>' + esc((x.count ? ar(x.count) + ' أسئلة' : '') + (r ? ' · آخر نتيجة ' + ar(r.score) + ' من ' + ar(r.total) : ' · صحّح لنفسك على طول')) + '</small></span>' +
            '<span class="chev">' + ICONS.chev + '</span></a>';
        });
        html += '</div>';
      });
      html += '</div>';
      html += '<div class="note">بعد كل سؤال بتعرف صح ولا غلط على طول مع سبب الإجابة، وفي الآخر درجة ومراجعة لكل الأسئلة.</div>';
    }
    html += footer();
    app.innerHTML = html;
    document.title = 'امتحانات تفاعلية · رياضيات ' + g.name + ' · الترم الأول · مستر عامر';
  }

  var X = { exam: null, i: 0, picks: [], revealed: false, qs: null };

  function startExam(id) {
    var meta = null;
    for (var i = 0; i < EXAMS.list.length; i++) if (EXAMS.list[i].id === id) { meta = EXAMS.list[i]; break; }
    if (!meta) {
      /* لينك مباشر لامتحان قبل ما القايمة توصل: نستنى التحميل بدل ما نرجع للرئيسية */
      if (!EXAMS.ready) {
        app.innerHTML = '<div class="empty" style="margin-top:24px"><div class="empty__icon">' + ICONS.folder + '</div><strong>بيحمّل الامتحان…</strong></div>';
        EXAMS.loadIndex(true);
        var tries = 0;
        var timer = setInterval(function () {
          tries++;
          if (EXAMS.ready) { clearInterval(timer); startExam(id); }
          else if (tries > 40) { clearInterval(timer); location.hash = '#/'; }
        }, 250);
        return;
      }
      location.hash = '#/';
      return;
    }
    app.innerHTML = '<div class="empty" style="margin-top:24px"><div class="empty__icon">' + ICONS.folder + '</div><strong>بيحمّل الامتحان…</strong></div>';
    fetch(meta.file + '?t=' + Date.now(), { cache: 'no-store' })
      .then(function (r) { if (!r.ok) throw new Error('http'); return r.json(); })
      .then(function (ex) {
        X.exam = ex; X.i = 0; X.picks = []; X.revealed = false; X.qs = null;
        renderExamIntro();
      })
      .catch(function () {
        app.innerHTML = '<div class="empty" style="margin-top:24px"><div class="empty__icon">' + ICONS.folder +
          '</div><strong>مش قادر يفتح الامتحان دلوقتي</strong><p>اتأكد إن النت شغال وجرّب تاني.</p>' +
          '<a class="btn btn--gold btn--block" href="#/g/' + esc(meta.grade) + '/exams">رجوع للامتحانات</a></div>';
      });
  }

  /* ---------------- طباعة الامتحان ---------------- */
  function printExamSheet(ex) {
    digitHindi = hindiDigitsFor(ex);
    var g = gradeById[ex.grade] || {};
    var n = ex.questions.length;
    var html = '<div class="psheet__brand">سلسلة العامر · مستر عامر للرياضيات · ' + esc(g.name || '') + '</div>' +
      '<h1>' + esc(ex.title) + '</h1>' +
      '<div class="psheet__meta">' + 'عدد الأسئلة: ' + ar(n) + (ex.source ? ' · ' + esc(ex.source) : '') + '</div>' +
      '<div class="psheet__who"><span>الاسم: ....................................</span><span>الفصل: ..................</span><span>التاريخ: ..................</span></div>' +
      '<ol>';
    ex.questions.forEach(function (q, qi) {
      html += '<li><div class="psheet__row"><span class="psheet__n">' + ar(qi + 1) + '</span>' +
        '<div class="psheet__q">' + examMath(ex, q.q) + '</div></div>' +
        (q.img ? '<img class="qimg" src="' + esc(q.img) + '" alt="">' : '') +
        '<div class="psheet__opts">' +
        q.options.map(function (op, idx) {
          return '<span>' + ['أ', 'ب', 'ج', 'د'][idx] + ') ' + examMath(ex, op) + '</span>';
        }).join('') +
        '</div></li>';
    });
    html += '</ol><div class="psheet__foot">amermath.github.io/el-amer · سلسلة العامر · مستر عامر</div>';
    var box = document.getElementById('printSheet');
    if (!box) {
      box = document.createElement('div');
      box.id = 'printSheet';
      box.className = 'print-sheet';
      document.body.appendChild(box);
    }
    box.innerHTML = html;
    document.body.classList.add('printing');
    var done = false;
    function cleanup() {
      if (done) return;
      done = true;
      document.body.classList.remove('printing');
      if (box.parentNode) box.parentNode.removeChild(box);
      window.removeEventListener('afterprint', cleanup);
    }
    window.addEventListener('afterprint', cleanup);
    setTimeout(function () { window.print(); }, 80);
    setTimeout(cleanup, 120000);
    track('طبع امتحان', { exam: ex.id });
  }

  function renderExamIntro() {
    digitHindi = hindiDigitsFor(X.exam);
    var ex = X.exam, n = ex.questions.length;
    app.innerHTML = subbar(ex.title, ar(n) + ' أسئلة · تصحيح على طول', '#/g/' + ex.grade + '/exams') +
      '<div class="examintro">' +
        '<div class="examintro__badge">' + ICONS.exam + '</div>' +
        '<h2>' + esc(ex.title) + '</h2>' +
        '<p>' + esc(ex.source || '') + '</p>' +
        '<div class="examintro__meta"><span>' + ar(n) + ' سؤال</span><span>تصحيح فوري</span><span>درجة ومراجعة</span></div>' +
        '<button class="btn btn--gold btn--block" id="xStart" type="button">ابدأ الامتحان</button>' +
        (function(){ var r = resumeInfo(); return (r && r.id === ex.id && r.qi > 0 && r.qi < ex.questions.length) ? '<button class="btn btn--block" id="xResume" type="button">كمّل من سؤال ' + ar(r.qi + 1) + '</button>' : ''; })() +
        '<button class="btn btn--block" id="xPrint" type="button">اطبع الامتحان ورقة</button>' +
        renderBoardsBlock(ex) +
      '<a class="btn btn--block" target="_blank" rel="noopener" href="' + esc(ytUrl((ex.title || '').replace(/^امتحان (درس|مفهوم): /, ''))) + '">شوف شرح الدرس على يوتيوب</a>' +
      askTeacherBtn('درس «' + (ex.title || '').replace(/^امتحان (درس|مفهوم): /, '') + '»', ((gradeById[ex.grade] || {}).name || ''), 'btn--block') +
      '<a class="btn btn--block" href="#/solve">جرّب «حل أي مسألة» خطوة بخطوة</a>' +
      '</div>' +
      '<div class="note">كل سؤال بتختار إجابته، وهتعرف صح ولا غلط على طول مع السبب. في الآخر درجة ومراجعة لكل الأسئلة.</div>';
    document.title = ex.title + ' · مستر عامر';
    wbFillBoards(ex);
    var b = document.getElementById('xStart');
    if (b) b.addEventListener('click', function () { X.i = 0; X.picks = []; X.revealed = false; X.qs = null; renderQuestion(); });
    var rs = document.getElementById('xResume');
    if (rs) rs.addEventListener('click', function () {
      var r = resumeInfo(); if (!r || r.id !== ex.id) return;
      X.i = Math.min(r.qi, ex.questions.length - 1); X.picks = r.picks || []; X.revealed = false; X.qs = null;
      renderQuestion();
    });
    var pr = document.getElementById('xPrint');
    if (pr) pr.addEventListener('click', function () { printExamSheet(ex); });
    bindChrome();
  }

  /* ترتيب الأسئلة اللي الطالب بيحلها دلوقتي: الامتحان كله، أو الغلط بس */
  function xSeq() {
    if (X.qs && X.qs.length) return X.qs;
    var all = [];
    for (var i = 0; i < X.exam.questions.length; i++) all.push(i);
    return all;
  }

  function renderQuestion() {
    digitHindi = hindiDigitsFor(X.exam);
    var ex = X.exam, seq = xSeq(), n = seq.length, qi = seq[X.i], q = ex.questions[qi];
    var pick = X.picks[qi];
    var answered = X.revealed;
    var correct = q.answer;
    var sbX = q.explain ? stepsBlock(ex, q, 'x' + qi) : '';
    var html = subbar(ex.title, 'سؤال ' + ar(X.i + 1) + ' من ' + ar(n) + (X.qs ? ' · الغلط بس' : ''), '#/g/' + ex.grade + '/exams');
    html += '<div class="exam">' +
      '<div class="exam__track"><i style="width:' + Math.round(X.i / n * 100) + '%"></i></div>' +
      '<div class="qcard">' +
        '<span class="qtag">' + (q.type === 'tf' ? 'صح أو غلط' : 'اختيار من متعدد') + '</span>' +
        '<p class="qtext">' + examMath(ex, q.q) + '</p>' +
        (q.img ? '<img class="qimg" src="' + esc(q.img) + '" alt="رسم السؤال">' : '') +
        '<div class="opts">';
    q.options.forEach(function (op, idx) {
      var cls = 'opt';
      if (answered) {
        if (idx === correct) cls += ' opt--ok';
        else if (idx === pick) cls += ' opt--bad';
        else cls += ' opt--dim';
      }
      html += '<button class="' + cls + '" type="button" data-opt="' + idx + '"' + (answered ? ' disabled' : '') + '>' +
        '<span class="opt__k">' + ['أ', 'ب', 'ج', 'د'][idx] + '</span><span class="opt__t">' + examMath(ex, op) + '</span></button>';
    });
    html += '</div>';
    if (answered) {
      var ok = pick === correct;
      html += '<div class="qfeed ' + (ok ? 'qfeed--ok' : 'qfeed--bad') + '">' +
        '<strong>' + (ok ? 'إجابة صح ✓' : 'إجابة غلط') + '</strong>' +
        (ok ? '' : '<span>الإجابة الصح: ' + examMath(ex, q.options[correct]) + '</span>') +
        (sbX || (q.explain ? '<p>' + examMath(ex, q.explain) + '</p>' : '')) +
        '</div>';
    }
    html += '</div><div class="exam__foot">' +
      (answered
        ? '<button class="btn btn--gold btn--block" id="xNext" type="button">' + (X.i === n - 1 ? 'شوف النتيجة' : 'السؤال اللي بعده') + '</button>'
        : '<span class="exam__hint">اختار إجابة عشان تعرف الصح على طول</span>') +
      '</div></div>';
    app.innerHTML = html;
    document.title = ex.title + ' · سؤال ' + ar(X.i + 1) + ' · مستر عامر';
    var opts = app.querySelectorAll('.opt');
    for (var i = 0; i < opts.length; i++) {
      opts[i].addEventListener('click', function () {
        if (X.revealed) return;
        X.picks[qi] = +this.getAttribute('data-opt');
        X.revealed = true;
        recordAnswer(ex, qi, X.picks[qi]);
        saveResume(ex, qi + 1 < ex.questions.length ? qi + 1 : ex.questions.length);
        renderQuestion();
      });
    }
    wireSteps(app);
    var nx = document.getElementById('xNext');
    if (nx) nx.addEventListener('click', function () {
      if (X.i === n - 1) { renderResult(); window.scrollTo(0, 0); return; }
      X.i += 1; X.revealed = false; renderQuestion();
      window.scrollTo(0, 0);
    });
    bindChrome();
  }

  var qrCardImg = null;
  function loadQrCard() {
    if (qrCardImg) return Promise.resolve(qrCardImg);
    var svg = (window.ELAMER_QR && window.ELAMER_QR.app && window.ELAMER_QR.app.svg) || '';
    if (!svg) return Promise.resolve(null);
    return new Promise(function (res) {
      var im = new Image();
      im.onload = function () { qrCardImg = im; res(im); };
      im.onerror = function () { res(null); };
      im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    });
  }

  function resultCardCanvas(o) {
    var W = 1080, H = 1350, c = document.createElement('canvas');
    c.width = W; c.height = H;
    var g = c.getContext('2d');
    g.direction = 'rtl';
    g.fillStyle = '#F7F3E9'; g.fillRect(0, 0, W, H);
    g.fillStyle = '#0E1E3A'; g.fillRect(0, 0, W, 190);
    g.fillStyle = '#C9A227'; g.fillRect(0, 190, W, 10);
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = '#FFFFFF'; g.font = '700 58px Cairo, Tahoma, sans-serif';
    g.fillText('سلسلة العامر', W / 2, 88);
    g.fillStyle = '#C8D2E6'; g.font = '600 34px Cairo, Tahoma, sans-serif';
    g.fillText('رياضيات · ' + o.grade, W / 2, 145);
    g.fillStyle = '#68718A'; g.font = '600 40px Cairo, Tahoma, sans-serif';
    g.fillText('نتيجة امتحان', W / 2, 280);
    g.fillStyle = '#111C33'; g.font = '800 52px Cairo, Tahoma, sans-serif';
    g.fillText(o.lesson, W / 2, 350);
    if (o.name) {
      g.fillStyle = '#0E1E3A'; g.font = '700 44px Cairo, Tahoma, sans-serif';
      g.fillText(o.name, W / 2, 420);
    }
    g.fillStyle = '#C9A227'; g.beginPath(); g.arc(W / 2, 640, 175, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#FFFFFF'; g.font = '800 140px Cairo, Tahoma, sans-serif';
    g.fillText(o.score, W / 2, 625);
    g.font = '700 46px Cairo, Tahoma, sans-serif';
    g.fillText('من ' + o.total, W / 2, 715);
    g.fillStyle = '#0E1E3A'; g.font = '800 60px Cairo, Tahoma, sans-serif';
    g.fillText(o.pct + '%', W / 2, 880);
    g.fillStyle = '#26324A'; g.font = '600 40px Cairo, Tahoma, sans-serif';
    g.fillText(o.msg, W / 2, 950);
    g.fillStyle = '#68718A'; g.font = '600 32px Cairo, Tahoma, sans-serif';
    g.fillText(o.date, W / 2, 1015);
    /* QR + url, bottom band */
    var box = 252, bx = 56, by = H - 56 - box;
    g.fillStyle = '#FFFFFF';
    g.fillRect(bx, by, box, box);
    g.strokeStyle = '#E3D9C2'; g.lineWidth = 3;
    g.strokeRect(bx, by, box, box);
    if (qrCardImg) { g.drawImage(qrCardImg, bx + 16, by + 16, box - 32, box - 32); }
    g.textAlign = 'right';
    g.fillStyle = '#0E1E3A'; g.font = '800 40px Cairo, Tahoma, sans-serif';
    g.fillText('جرّب الامتحان انت كمان', W - 60, by + 40);
    g.fillStyle = '#68718A'; g.font = '600 32px Cairo, Tahoma, sans-serif';
    g.fillText('امسح الكود بالموبايل', W - 60, by + 92);
    g.fillStyle = '#0E1E3A'; g.font = '700 32px Cairo, Tahoma, sans-serif';
    g.fillText('amermath.github.io/el-amer', W - 60, by + 150);
    g.textAlign = 'center';
    return c;
  }

  function renderResult() {
    digitHindi = hindiDigitsFor(X.exam);
    var ex = X.exam, n = ex.questions.length, score = 0;
    ex.questions.forEach(function (q, i) { if (X.picks[i] === q.answer) score++; });
    var wrongs = [];
    ex.questions.forEach(function (q, i) { if (X.picks[i] !== q.answer) wrongs.push(i); });
    var all = examResults();
    all[ex.id] = { score: score, total: n, at: Date.now() };
    store.set('elamer.examresults', all);
    weekSaveResult(ex, score, n);
    var pct = Math.round(score / n * 100);
    var msg = pct >= 90 ? 'ممتاز · جاهز للامتحان'
      : pct >= 75 ? 'كويس جدًا · راجع الغلط بس'
      : pct >= 50 ? 'محتاج مراجعة للدروس اللي غلطت فيها'
      : 'ابدأ من قواعد الدرس وبعدين جرّب تاني';
    var html = subbar(ex.title, 'النتيجة', '#/g/' + ex.grade + '/exams');
    var titleParts = String(ex.title || '').split('·');
    var gName = (titleParts.length > 1 ? titleParts.pop().trim() : '') || (gradeById[ex.grade] && gradeById[ex.grade].name) || ex.grade;
    var lessonName = titleParts.join('·').replace(/^امتحان درس:\s*/, '').trim();
    var shareUrl = 'https://amermath.github.io/el-amer/#/x/' + ex.id;
    html += '<div class="result">' +
      '<div class="ring"><b>' + ar(score) + '</b><span>من ' + ar(n) + '</span></div>' +
      '<p class="result__pct">' + ar(pct) + '%</p>' +
      '<p class="result__msg">' + esc(msg) + '</p>' +
      '<div class="resultcard__meta">' + esc(lessonName) + ' · ' + esc(gName) + ' · ' + ar(n) + ' سؤال</div>' +
      '</div>';
    html += '<div class="result__acts">' +
      (wrongs.length && wrongs.length < n
        ? '<button class="btn btn--gold btn--block" id="xWrongs" type="button">حل الغلط بس · ' + ar(wrongs.length) + (wrongs.length === 1 ? ' سؤال' : ' أسئلة') + '</button>' +
          '<button class="btn btn--block" id="xExplain" type="button">اشرحلي الغلط خطوة بخطوة · ' + ar(wrongs.length) + '</button>'
        : '') +
      '<input class="result__name" id="xName" type="text" maxlength="26" autocomplete="off" placeholder="اسمك (اختياري — يظهر على الكارت)">' +
      '<button class="btn btn--gold btn--block" id="xCard" type="button">شارك نتيجتي</button>' +
      '<button class="btn btn--block" id="xShare" type="button">شارك على واتساب (نص)</button>' +
      '<button class="btn btn--block" id="xDuel" type="button">تحدي صديق ١ ضد ١</button>' +
      '<div id="pubBox" class="note" style="text-align:right">نتيجتك محفوظة على جهازك. لو عايز تنشرها على «نتايج تدريب» العامة اضغط الزرار — مش هيترفع حاجة غير لما توافق.</div>' +
      '<button class="btn btn--block" id="xPub" type="button">انشر نتيجتي على «نتايج تدريب» (اختياري)</button>' +
      '<button class="btn btn--block" id="xSave" type="button">نزّل الصورة</button>' +
      '<button class="btn btn--block" id="xAgain" type="button">أعد الامتحان</button>' +
      '<a class="btn btn--block" href="#/g/' + ex.grade + '/exams">رجوع للامتحانات</a>' +
      '</div>';
    html += duelResultBlock(ex, score, n);
    html += resultClassBlock(ex, score, n);
    html += '<div class="grouphead">مراجعة الإجابات</div><div class="review">';
    ex.questions.forEach(function (q, i) {
      var ok = X.picks[i] === q.answer;
      html += '<div class="rev ' + (ok ? 'rev--ok' : 'rev--bad') + '">' +
        '<div class="rev__head"><span class="rev__n">' + ar(i + 1) + '</span>' +
        '<span class="rev__mark">' + (ok ? '✓' : '✕') + '</span>' +
        '<span class="rev__q">' + examMath(ex, q.q) + '</span></div>' +
        '<div class="rev__a"><span>إجابتك: <b>' + (X.picks[i] == null ? 'ماحلّتش' : examMath(ex, q.options[X.picks[i]])) + '</b></span>' +
        (ok ? '' : '<span>الصح: <b>' + examMath(ex, q.options[q.answer]) + '</b></span>') + '</div>' +
        (q.explain ? '<p class="rev__ex">' + examMath(ex, q.explain) + '</p>' : '') +
        '</div>';
    });
    html += '</div>';
    app.innerHTML = html;
    document.title = 'نتيجة ' + ex.title + ' · مستر عامر';
    bindClassSend(ex, score, n);
    var expBtn = document.getElementById('xExplain');
    if (expBtn) expBtn.addEventListener('click', function () {
      startDrill(wrongs.map(function (i) { return { e: ex.id, q: i }; }), 'explain');
    });
    var wrongsBtn = document.getElementById('xWrongs');
    if (wrongsBtn) wrongsBtn.addEventListener('click', function () {
      X.qs = wrongs.slice(); X.i = 0; X.revealed = false;
      renderQuestion(); window.scrollTo(0, 0);
    });
    var again = document.getElementById('xAgain');
    if (again) again.addEventListener('click', function () { renderExamIntro(); window.scrollTo(0, 0); });
    var pubBtn = document.getElementById('xPub');
    if (pubBtn) pubBtn.addEventListener('click', function () {
      var box = document.getElementById('pubBox');
      if (!box) return;
      box.innerHTML = '<strong>ده اللي هيظهر للناس لو نشرت:</strong><br>' +
        'الاسم الظاهر: <b id="pubName">' + esc(boardAlias()) + '</b> · ' + esc((gradeById[ex.grade] || {}).name || '') +
        ' · <b>' + ar(score) + ' من ' + ar(n) + '</b>' +
        '<div class="study-fields" style="margin-top:8px"><label>الاسم الظاهر (اختياري)<input id="pubLabel" type="text" maxlength="24" placeholder="' + esc(boardAlias()) + '"></label></div>' +
        '<p style="color:#B3261E;font-weight:700;margin:6px 0">متكتبش اسمك الحقيقي — اكتب كود أو اسم مختار.</p>' +
        '<div class="study-shortcuts"><button class="btn btn--gold" type="button" id="pubGo">انشر بالاسم ده</button>' +
        '<button class="btn" type="button" id="pubNo">إلغاء</button></div>';
      var go = document.getElementById('pubGo');
      if (go) go.addEventListener('click', function () {
        var lbl = (document.getElementById('pubLabel') || {}).value || boardAlias();
        syncPublish(ex, score, n, lbl, function (id) {
          if (id) {
            box.innerHTML = '<strong>اتنشرت على «نتايج تدريب» ✓</strong><br>الاسم الظاهر: <b>' + esc(lbl) + '</b> · ' + ar(score) + ' من ' + ar(n) +
              '<div class="study-shortcuts" style="margin-top:8px"><button class="btn" type="button" id="pubDel">امسح نتيجتي من اللوحة</button>' +
              '<a class="btn btn--gold" href="#/board">شوف اللوحة</a></div>';
            var del = document.getElementById('pubDel');
            if (del) del.addEventListener('click', function () {
              syncUnpublish(id, function (ok) {
                box.innerHTML = ok ? '<strong>اتمسحت نتيجتك من اللوحة ✓</strong>' : '<strong>معرفتش أمسحها دلوقتي — جرّب تاني بعد شوية.</strong>';
              });
            });
          } else {
            box.innerHTML = '<strong>مش قادر ينشر دلوقتي</strong> — النتيجة محفوظة على جهازك عادي.';
          }
        });
      });
      var no = document.getElementById('pubNo');
      if (no) no.addEventListener('click', function () { box.innerHTML = 'مفيش حاجة اتنشرت. نتيجتك على جهازك بس.'; });
    });
    var dl = document.getElementById('xDuel');
    if (dl) dl.addEventListener('click', function () {
      var url = duelLink(ex, score, n);
      var txt = 'تحديك: «' + (ex.title || '').replace(/^امتحان (درس|مفهوم): /, '') + '» — أنا جبت ' + ar(score) + ' من ' + ar(n) + '. تقدر تجيب أكتر؟ ' + url;
      if (navigator.share) navigator.share({ title: 'تحدي صديق · سلسلة العامر', text: txt, url: url }).catch(function () {});
      else { if (navigator.clipboard) navigator.clipboard.writeText(txt).then(function () { toast('اللينك اتنسخ — ابعته لصاحبك'); }).catch(function () {}); else toast(url); }
    });
    var da = document.getElementById('duelAgain');
    if (da) da.addEventListener('click', function () {
      var u = this.getAttribute('data-dl');
      if (navigator.share) navigator.share({ title: 'تحدي صديق', text: 'تحديك في سلسلة العامر: ' + u, url: u }).catch(function () {});
      else if (navigator.clipboard) navigator.clipboard.writeText(u).then(function () { toast('اللينك اتنسخ'); }).catch(function () {});
    });
    var shareBtn = document.getElementById('xShare');
    if (shareBtn) shareBtn.addEventListener('click', function () {
      var text = 'حليت «' + lessonName + '» على سلسلة العامر وجبت ' + ar(score) + ' من ' + ar(n) + ' (' + ar(pct) + '%). جرّب انت كمان: ' + shareUrl;
      window.open('https://wa.me/?text=' + encodeURIComponent(text), '_blank');
    });
    var MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
    function cardOpts() {
      var nm = document.getElementById('xName');
      var d = new Date();
      var dateTxt = ar(d.getDate()) + ' ' + MONTHS[d.getMonth()] + ' ' + ar(d.getFullYear());
      return {
        lesson: lessonName, grade: gName, score: ar(score), total: ar(n), pct: ar(pct), msg: msg,
        name: (nm && nm.value.trim()) || '', date: dateTxt
      };
    }
    function makeCard() {
      return loadQrCard().then(function () {
        var cv = resultCardCanvas(cardOpts());
        return new Promise(function (res) {
          if (cv.toBlob) { cv.toBlob(function (b) { res({ cv: cv, blob: b }); }, 'image/png'); }
          else { res({ cv: cv, blob: null }); }
        });
      });
    }
    function downloadCard(cv) {
      var a = document.createElement('a');
      a.href = cv.toDataURL('image/png');
      a.download = 'natiga-' + ex.id + '.png';
      document.body.appendChild(a); a.click(); a.remove();
    }
    var cardBtn = document.getElementById('xCard');
    if (cardBtn) cardBtn.addEventListener('click', function () {
      cardBtn.disabled = true;
      makeCard().then(function (r) {
        cardBtn.disabled = false;
        var file = null;
        try { file = new File([r.blob], 'natiga-' + ex.id + '.png', { type: 'image/png' }); } catch (e) { file = null; }
        if (file && navigator.canShare && navigator.canShare({ files: [file] }) && navigator.share) {
          navigator.share({ files: [file], title: 'نتيجتي في ' + lessonName, text: 'حليت «' + lessonName + '» وجبت ' + ar(score) + ' من ' + ar(n) + ' — ' + shareUrl })
            .catch(function () { /* المستخدم قفل المشاركة */ });
        } else {
          downloadCard(r.cv);
        }
      });
    });
    var saveBtn = document.getElementById('xSave');
    if (saveBtn) saveBtn.addEventListener('click', function () {
      makeCard().then(function (r) { downloadCard(r.cv); });
    });
    bindChrome();
  }

  /* ---------------- chrome ---------------- */
  function topbar() {
    return '' +
      '<header class="topbar">' +
        '<div class="topbar__brand">' +
          '<img class="mark" src="icons/icon-192.png" alt="" width="38" height="38">' +
          '<span class="topbar__name"><strong>El amer</strong><small>سلسلة العامر · رياضيات</small></span>' +
        '</div>' +
        '<button class="install-btn" id="installBtn" type="button" hidden>ثبّت</button>' +
      '</header>';
  }

  function subbar(title, sub, backHash) {
    return '' +
      '<div class="subbar">' +
        '<button class="subbar__back" type="button" data-nav="' + esc(backHash) + '" aria-label="رجوع">' + ICONS.back + '</button>' +
        '<div class="subbar__text"><strong>' + esc(title) + '</strong><small>' + esc(sub) + '</small></div>' +
      '</div>';
  }

  /* ---------------- QR cards for printing ---------------- */
  function renderQr() {
    var data = window.ELAMER_QR || {};
    var order = ['p4', 'p5', 'p6', 'p1', 'p2', 'p3', 's1', 's2', 's3'];
    var html = subbar('كروت QR', 'اطبعها وحطها على المذكرات', '#/');
    html += '<div class="note note--tight">الكود بيفتح التطبيق على طول على صف معيّن. اطبع الصفحة دي والصق الكود على المذكرة المطبوعة أو على السبورة.</div>';
    html += '<div class="qr__actions"><button class="btn btn--gold" id="qrPrint" type="button">اطبع الصفحة</button></div>';
    html += '<div class="qrgrid">';
    if (data.app) {
      html += '<div class="qrcard qrcard--app">' +
        '<div class="qrcard__qr">' + data.app.svg + '</div>' +
        '<div class="qrcard__txt"><strong>' + esc(data.app.title) + '</strong>' +
        '<small>امسح الكود يفتح التطبيق</small></div></div>';
    }
    order.forEach(function (gid) {
      var it = data[gid];
      if (!it) return;
      html += '<div class="qrcard">' +
        '<div class="qrcard__qr">' + it.svg + '</div>' +
        '<div class="qrcard__txt"><strong>' + esc(it.title) + '</strong>' +
        '<small>يفتح صفحة الصف</small></div></div>';
    });
    html += '</div>';
    html += footer();
    app.innerHTML = html;
    document.title = 'كروت QR · مستر عامر';
    var btn = document.getElementById('qrPrint');
    if (btn) btn.addEventListener('click', function () { window.print(); });
  }

  /* ---------------- مشاركة على واتساب ---------------- */
  function shareWhatsApp(text) {
    track('مشاركة', {});
    window.open('https://wa.me/?text=' + encodeURIComponent(text), '_blank');
  }

  function footer() {
    return '' +
      '<div class="foot">' +
        '<strong>سلسلة العامر · مستر عامر للرياضيات</strong>' +
        '<small>من الرابع الابتدائي للثالث الثانوي</small>' +
        '<div class="foot__row">' +
          '<a class="btn" href="https://wa.me/201100245303" target="_blank" rel="noopener">كلّم مستر عامر</a>' +
          '<button class="btn" id="shareBtn" type="button">شارك التطبيق</button>' +
          '<a class="btn" href="#/qr">كروت QR للطبع</a>' +
          '<a class="btn" href="/el-amer/grades/">صفحات كل الصفوف</a>' +
          '<a class="btn" href="/el-amer/about/">عن المستر</a>' +
        '</div>' +
      '</div>';
  }

  /* ---------------- views ---------------- */
  /* ---------------- تنبيه «امتحان النهاردة» (من خطة المذاكرة) ---------------- */
  var REMIND_KEY = 'elamer.remind';
  function remindPref() { return store.get(REMIND_KEY, {}) || {}; }
  function remindOn() { return remindPref().on !== false; }
  function remindOffToday() { return remindPref().off === dayString(new Date()); }

  function todayPlan() {
    var p = store.get(STUDY_PLAN, {}) || {};
    if (!p.grade || !p.start || !p.exam) return null;
    var today = dayString(new Date());
    var t = dayNum(today), s = dayNum(p.start), e = dayNum(p.exam);
    if (!Number.isFinite(t) || !Number.isFinite(s) || !Number.isFinite(e)) return null;
    if (t < s || t > e) return null;
    var lessons = (STUDY.grades || {})[p.grade] || [];
    if (!lessons.length) return null;
    var slots = Math.max(1, e - s), idx = t - s;
    var a = slots >= lessons.length ? Math.ceil(idx * lessons.length / slots) : Math.floor(idx * lessons.length / slots);
    var b = slots >= lessons.length ? Math.ceil((idx + 1) * lessons.length / slots) : Math.floor((idx + 1) * lessons.length / slots);
    return { grade: p.grade, isExamDay: t === e, items: lessons.slice(a, b) };
  }

  function todayTitle(tp) {
    var g = gradeById[tp.grade] || {};
    return tp.isExamDay ? 'الامتحان النهاردة · ' + (g.name || '') : 'النهاردة في خطتك: ' + ar(tp.items.length) + (tp.items.length === 1 ? ' درس' : ' دروس');
  }

  function maybeNotify(tp) {
    try {
      if (!('Notification' in window) || Notification.permission !== 'granted') return;
      var pref = remindPref();
      var today = dayString(new Date());
      if (pref.notified === today) return;
      new Notification('مستر عامر · رياضيات', { body: todayTitle(tp), tag: 'elamer-today', icon: 'icons/icon-192.png' });
      pref.notified = today;
      store.set(REMIND_KEY, pref);
    } catch (e) {}
  }

  function todayBanner() {
    if (!remindOn() || remindOffToday()) return '';
    var tp = todayPlan();
    if (!tp) return '';
    maybeNotify(tp);
    var names = tp.items.slice(0, 3).map(function (l) { return l.title; }).join(' · ');
    return '<div class="today">' +
      '<div class="today__head"><span class="today__dot"></span><strong>' + esc(todayTitle(tp)) + '</strong></div>' +
      '<p class="today__names">' + (names ? esc(names) + (tp.items.length > 3 ? ' …' : '') : 'راجع اللي فات وادخل امتحان، وربنا معاك.') + '</p>' +
      '<div class="today__acts">' +
        '<a class="btn btn--gold" href="#/study">افتح خطة المذاكرة</a>' +
        (tp.isExamDay ? '<a class="btn" href="#/g/' + esc(tp.grade) + '/exams">امتحانات الصف</a>' : '') +
        '<button class="btn" type="button" data-remind-off="1">مش النهاردة</button>' +
      '</div></div>';
  }

  /* ---------------- آخر امتحان (ملخص على الرئيسية) ---------------- */
  function lastExam() {
    var all = examResults(), best = null, bestId = '';
    Object.keys(all || {}).forEach(function (id) {
      var r = all[id];
      if (!r || !r.at || !r.total) return;
      if (!best || r.at > best.at) { best = r; bestId = id; }
    });
    if (!best) return null;
    var ex = examById(bestId);
    var lesson = null;
    (window.ELAMER_LESSONS || []).forEach(function (l) { if (l.id === bestId) lesson = l; });
    return { id: bestId, r: best, ex: ex, lesson: lesson };
  }

  function lastExamCard() {
    var L = lastExam();
    if (!L) return '';
    var title = L.ex ? cleanExamTitle(L.ex.title) : L.id;
    var gid = L.ex ? L.ex.grade : '';
    var g = gradeById[gid] || {};
    var pct = Math.round(L.r.score / L.r.total * 100);
    var msg = pct >= 90 ? 'ممتاز، جاهز للامتحان'
      : pct >= 75 ? 'كويس، راجع الغلط بس'
      : pct >= 50 ? 'محتاج مراجعة للدرس ده'
      : 'ابدأ من شرح الدرس تاني';
    var when = '';
    var d = new Date(L.r.at);
    var days = Math.floor((Date.now() - L.r.at) / 86400000);
    if (days <= 0) when = 'النهاردة';
    else if (days === 1) when = 'امبارح';
    else when = 'من ' + ar(days) + ' يوم';
    return '<div class="lastexam">' +
      '<div class="lastexam__ring">' + ar(L.r.score) + '<small>من ' + ar(L.r.total) + '</small></div>' +
      '<div class="lastexam__txt">' +
        '<strong>آخر امتحان: ' + esc(title) + '</strong>' +
        '<small>' + esc([g.name, ar(pct) + '%', when].filter(Boolean).join(' · ')) + '</small>' +
        '<div class="lastexam__acts">' +
          (L.lesson ? '<a class="btn btn--gold" href="' + esc('.' + L.lesson.path) + '">راجع الشرح</a>' : '') +
          '<a class="btn" href="#/x/' + esc(L.id) + '">حلّه تاني</a>' +
          (L.ex ? '<a class="btn" href="#/g/' + esc(gid) + '/exams">كل امتحانات الصف</a>' : '') +
        '</div>' +
      '</div>' +
      '</div>';
  }

  /* v399: بانر «جديد على التطبيق» — مراجعة أولى ثانوي + مذكرة تانية ثانوي بكالوريا */
  function promoNew(only) {
    var items = [
      { id: 's1', href: '#/v/s1-reviews-al-amer-final-algebra-trig', ico: ICONS.note,
        t: 'مراجعة العامر النهائية — أولى ثانوي',
        s: 'جبر وحساب مثلثات · ٢٥ صفحة · ١٩٣ سؤال محلول' },
      { id: 's2', href: '#/v/s2-sharh-al-amer-bac-medical-memo-t1', ico: ICONS.book,
        t: 'مذكرة العامر الكاملة — تانية ثانوي بكالوريا',
        s: 'المنهج كله · ٢٠٨ صفحة · ٢٤ درس' }
    ].filter(function (x) { return !only || x.id === only; });
    if (!items.length) return '';
    return '<div class="promo">' +
      '<div class="promo__head"><span>جديد على التطبيق</span></div>' +
      items.map(function (i) {
        return '<a class="promo__item" href="' + i.href + '">' +
          '<span class="promo__ico">' + i.ico + '</span>' +
          '<span class="promo__txt"><b>' + i.t + '</b><small>' + i.s + '</small></span>' +
          '<span class="chev">' + ICONS.chev + '</span></a>';
      }).join('') + '</div>';
  }

  function renderHome() {
    digitHindi = false;
    var recents = store.get('elamer.recent', []).filter(function (r) { return docById[r.id]; }).slice(0, 4);
    var POP = window.ELAMER_POPULAR || { latest: [], top: [] };
    var gName = function (id) { var gg = D.grades.filter(function (x) { return x.id === id; })[0]; return gg ? gg.name : id; };
    var startG = store.get('elamer.startGrade', POP.startGrade || 'p3');
    var startLs = (window.ELAMER_LESSONS || []).filter(function (l) { return l.grade === startG; });
    var startFirst = startLs[0];

    var html = topbar();
    /* v381: أول حاجة الطالب بيشوفها: اختار صفك + آخر ملف نزل + امتحان النهاردة */
    var SHORT = { p4: 'رابعة ابتدائي', p5: 'خامسة ابتدائي', p6: 'سادسة ابتدائي', p1: 'أولى إعدادي', p2: 'تانية إعدادي', p3: 'تالتة إعدادي', s1: 'أولى ثانوي', s2: 'تانية ثانوي', s3: 'تالتة ثانوي' };
    var newest = D.docs.filter(function (x) { return x.added; }).sort(function (a, b) { return String(b.added).localeCompare(String(a.added)); })[0];
    var todayExam = null;
    try {
      if (EXAMS && EXAMS.list && EXAMS.list.length) {
        var exG = store.get('elamer.startGrade', 'p3');
        var pool = EXAMS.list.filter(function (x) { return x.grade === exG; });
        if (!pool.length) pool = EXAMS.list;
        var dayNo = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000);
        todayExam = pool[dayNo % pool.length];
      }
    } catch (e) {}
    html += '<div class="homeStart">' +
      '<div class="pickhead">اختار صفك<small>دوس على صفك وهتلاقي المذكرات والشرح والامتحانات</small></div>' +
      '<div class="ggrid">' + D.grades.map(function (g) {
        var nn = docsIn(g.id).length;
        return '<a class="gcard" href="#/g/' + esc(g.id) + '"><b>' + esc(SHORT[g.id] || g.name) + '</b><small>' + (nn ? ar(nn) + ' ملف' : 'لسه فاضي') + '</small></a>';
      }).join('') + '</div>' +
      (newest ? '<a class="bigcard bigcard--file" href="#/v/' + esc(newest.id) + '"><span class="bigcard__tag">آخر ملف نزل</span><b>' + esc(newest.title) + '</b><small>' + esc(gName(newest.grade)) + (newest.pages ? ' · ' + ar(newest.pages) + ' صفحة' : '') + '</small></a>' : '') +
      (todayExam ? '<a class="bigcard bigcard--exam" href="#/x/' + esc(todayExam.id) + '"><span class="bigcard__tag">امتحان النهاردة</span><b>' + esc(String(todayExam.title).replace(/^امتحان (درس|مفهوم):\s*/, '').replace(/\s*·\s*الثاني بكالوريا$/, '')) + '</b><small>' + esc(gName(todayExam.grade)) + (todayExam.groupLabel ? ' · ' + esc(String(todayExam.groupLabel).replace(/^البكالوريا\s*·\s*/, '')) : '') + ' · ' + ar(todayExam.count || 0) + ' سؤال</small></a>' : '') +
    '</div>';

    html += promoNew();

    if (POP.latest && POP.latest.length) {
      html += '<div class="grouphead">أحدث الدروس المضافة</div><div class="list">' +
        POP.latest.map(function (l) {
          return '<a class="lrow" href="' + esc('.' + l.path) + '"><span class="lrow__t"><b>' + esc(l.title) + '</b><small>' + esc(gName(l.grade)) + '</small></span><span class="chev">' + ICONS.chev + '</span></a>';
        }).join('') + '</div>';
    }
    if (POP.top && POP.top.length) {
      var topRows = POP.top.map(function (t) { var dd = docById[t.id]; return dd ? docRow(dd, 'اتفتح ' + ar(t.n) + ' مرة') : ''; }).join('');
      if (topRows) html += '<div class="grouphead">الأكثر فتحاً</div><div class="list">' + topRows + '</div>';
    }

    html += '<div class="searchwrap"><div class="search">' + ICONS.search +
      '<input id="q" type="search" placeholder="دوّر على شرح أو كتاب…" autocomplete="off" enterkeyhint="search">' +
      '<button class="search__clear" id="qClear" type="button" hidden>✕</button></div></div>';

    html += todayBanner();
    html += '<div id="searchResults"></div>';
    html += examSoonBanner();
    html += lastExamCard();
    html += resumeCard();
    html += '<a class="wbhb wbhb--quiz" href="#/minute"><span class="wbhb__ico">⏱️</span><span class="wbhb__txt"><b>امتحن نفسك في دقيقة</b><small>١٠ أسئلة · دقيقة واحدة · شهادة على طول</small></span><span class="chev">' + ICONS.chev + '</span></a>';
    html += '<div class="face2">' +
      '<a class="wbhb" href="#/wb"><span class="wbhb__ico">🖍️</span><span class="wbhb__txt"><b>السبورة</b><small>اكتب واشرح</small></span></a>' +
      '<a class="wbhb wbhb--calc" href="#/calc"><span class="wbhb__ico">🧮</span><span class="wbhb__txt"><b>آلة حاسبة</b><small>علمية</small></span></a>' +
      '</div>';
    html += '<a class="toolsbar" href="#/tools"><span class="toolsbar__ico">🧰</span><span class="toolsbar__txt"><b>أدوات</b><small>كل الامتحانات والتدريبات والأدوات</small></span><span class="chev">' + ICONS.chev + '</span></a>';
    html += '<div id="dropBox"></div>';

    if (recents.length) {
      html += '<div class="grouphead" id="recentHead">آخر اللي فتحته</div><div class="list" id="recentList">';
      recents.forEach(function (r) {
        var d = docById[r.id];
        html += docRow(d, r.page ? 'كمّل من صفحة ' + ar(r.page) : '');
      });
      html += '</div>';
    }

    STAGES.forEach(function (st) {
      var grades = D.grades.filter(function (g) { return g.stage === st.id; });
      if (!grades.length) return;
      html += '<div class="grouphead">' + esc(st.name) + '</div><div class="list">';
      grades.forEach(function (g) {
        var n = docsIn(g.id).length;
        var idx = grades.indexOf(g) + 1;
        html += '<a class="grade" href="#/g/' + g.id + '">' +
          '<span class="grade__badge">' + ar(idx) + '</span>' +
          '<span class="grade__text"><strong>' + esc(g.name) + '</strong>' +
          '<small>' + ar(sectionsFor(g).length) + ' أقسام · ' + (n ? ar(n) + ' ملف' : 'لسه فاضي') + '</small></span>' +
          '<span class="chev">' + ICONS.chev + '</span></a>';
      });
      html += '</div>';
    });

    html += footer();
    app.innerHTML = html;
    document.title = 'مستر عامر · رياضيات · مذكرات وامتحانات من الرابع الابتدائي للثالث الثانوي';
    wireHome();
    DROP.paint();
    DROP.refresh(!DROP.booted);   /* أول فتح للتطبيق بيجيب القايمة على طول */
    DROP.booted = true;
  }

  function hubHead(title, sub, back) {
    return subbar(title, sub, back || '#/');
  }

  function renderLessons() {
    digitHindi = false;
    var recents = store.get('elamer.recent', []).filter(function (r) { return docById[r.id]; }).slice(0, 4);
    var html = hubHead('الدروس', 'اختار صفك وابدأ من أي درس', '#/');
    html += '<div class="searchwrap"><div class="search">' + ICONS.search +
      '<input id="q" type="search" placeholder="دوّر على شرح أو كتاب…" autocomplete="off" enterkeyhint="search">' +
      '<button class="search__clear" id="qClear" type="button" hidden>✕</button></div></div>';
    html += '<div id="searchResults"></div>';
    if (recents.length) {
      html += '<div class="grouphead" id="recentHead">آخر اللي فتحته</div><div class="list" id="recentList">';
      recents.forEach(function (r) { html += docRow(docById[r.id], r.page ? 'كمّل من صفحة ' + ar(r.page) : ''); });
      html += '</div>';
    }
    STAGES.forEach(function (st) {
      var grades = D.grades.filter(function (g) { return g.stage === st.id; });
      if (!grades.length) return;
      html += '<div class="grouphead">' + esc(st.name) + '</div><div class="list">';
      grades.forEach(function (g) {
        var n = docsIn(g.id).length;
        var idx = grades.indexOf(g) + 1;
        html += '<a class="grade" href="#/g/' + g.id + '">' +
          '<span class="grade__badge">' + ar(idx) + '</span>' +
          '<span class="grade__text"><strong>' + esc(g.name) + '</strong>' +
          '<small>' + ar(sectionsFor(g).length) + ' أقسام · ' + (n ? ar(n) + ' ملف' : 'لسه فاضي') + '</small></span>' +
          '<span class="chev">' + ICONS.chev + '</span></a>';
      });
      html += '</div>';
    });
    html += footer();
    app.innerHTML = html;
    document.title = 'الدروس · مستر عامر';
    wireHome();
    bindChrome();
  }

  function renderDocs() {
    digitHindi = false;
    var html = hubHead('المذكرات', 'ملفات الشرح والمراجعات وكتب الوزارة', '#/');
    html += '<div class="grouphead">اختار الصف</div><div class="list">';
    D.grades.forEach(function (g) {
      var n = docsIn(g.id).length;
      html += '<a class="grade" href="#/g/' + g.id + '">' +
        '<span class="grade__badge">' + ar(D.grades.indexOf(g) + 1) + '</span>' +
        '<span class="grade__text"><strong>' + esc(g.name) + '</strong><small>' + (n ? ar(n) + ' ملف' : 'لسه فاضي') + '</small></span>' +
        '<span class="chev">' + ICONS.chev + '</span></a>';
    });
    html += '</div>' + footer();
    app.innerHTML = html;
    document.title = 'المذكرات · مستر عامر';
    bindChrome();
  }

  function renderExamsHub() {
    digitHindi = false;
    EXAMS.loadIndex();
    var g = toolGrade();
    var exs = (EXAMS.list || []).filter(function (x) { return x.grade === g; });
    var html = hubHead('الامتحانات', 'امتحانات الدروس والتدريب', '#/');
    html += '<div class="study-fields">' + toolGradeSelect('exGrade') + '</div>';
    html += '<a class="btn btn--gold btn--block" href="#/g/' + esc(g) + '/exams">امتحانات ' + ar(exs.length) + ' على دروس الصف</a>';
    html += '<div class="grouphead">تدريب ومراجعة</div><div class="study-shortcuts">' +
      '<a class="btn" href="#/minute">اختبر نفسك في دقيقة</a>' +
      '<a class="btn" href="#/review">راجع اللي نسيت</a>' +
      '<a class="btn" href="#/mistakes">دفتر أخطائي</a>' +
      '<a class="btn" href="#/map">خريطة المنهج</a>' +
      '<a class="btn" href="#/five">امتحان في ٥ دقايق</a>' +
      '<a class="btn" href="#/gov">امتحان تدريب بالوقت</a>' +
      '<a class="btn" href="#/wazari">امتحان زي الوزارة</a>' +
      '<a class="btn" href="#/night">مراجعة ليلة الامتحان</a>' +
      '<a class="btn" href="#/paper">امتحان ورقي بالـQR</a>' +
      '<a class="btn" href="#/vs">تحدي فصل ضد فصل</a>' +
      '<a class="btn" href="#/week">تحدي الأسبوع</a>' +
      '<a class="btn" href="#/contest">مسابقة الشهر</a>' +
      '<a class="btn" href="#/cards">بطاقات القوانين</a>' +
      '<a class="btn" href="#/board">لوحة الشرف</a>' +
      '</div>' + footer();
    app.innerHTML = html;
    document.title = 'الامتحانات · مستر عامر';
    var sel = document.getElementById('exGrade');
    if (sel) sel.addEventListener('change', function () { store.set(TOOL.grade, this.value); renderExamsHub(); });
    bindChrome();
  }



  /* ---------------- اسأل المستر + حل أي مسألة ---------------- */
  var TEACHER_WA = '201100245303';
  function askTeacherLink(what, gradeName) {
    var txt = 'السلام عليكم مستر عامر،\nعندي سؤال في ' + (what || 'الرياضيات') + (gradeName ? ' — ' + gradeName : '') + '\n';
    return 'https://wa.me/' + TEACHER_WA + '?text=' + encodeURIComponent(txt);
  }
  function askTeacherBtn(what, gradeName, cls) {
    return '<a class="btn btn--wa ' + (cls || 'btn--block') + '" target="_blank" rel="noopener" href="' + esc(askTeacherLink(what, gradeName)) + '">💬 اسأل المستر على واتساب</a>';
  }

  /* ---- كسور دقيقة ---- */
  function rgcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
  var RA = {
    mk: function (n, d) {
      if (d == null) d = 1;
      if (d === 0) throw new Error('قسمة على صفر');
      if (!isFinite(n) || !isFinite(d)) throw new Error('رقم كبير أوي');
      if (d < 0) { n = -n; d = -d; }
      var g = rgcd(Math.round(n * 1e6), Math.round(d * 1e6));
      n = n * 1e6 / g; d = d * 1e6 / g;
      return { n: Math.round(n), d: Math.round(d) };
    },
    add: function (a, b) { return RA.mk(a.n * b.d + b.n * a.d, a.d * b.d); },
    sub: function (a, b) { return RA.mk(a.n * b.d - b.n * a.d, a.d * b.d); },
    mul: function (a, b) { return RA.mk(a.n * b.n, a.d * b.d); },
    div: function (a, b) { if (!b.n) throw new Error('قسمة على صفر'); return RA.mk(a.n * b.d, a.d * b.n); },
    neg: function (a) { return { n: -a.n, d: a.d }; },
    zero: function () { return { n: 0, d: 1 }; },
    isZero: function (a) { return a.n === 0; },
    num: function (a) { return a.n / a.d; },
    txt: function (a) { return a.d === 1 ? String(a.n) : (a.n + '/' + a.d); }
  };

  /* ---- تحليل التعبير إلى كثيرة حدود في x و y (لحد درجة ٢ في x) ---- */
  function polyZero() { return { k: RA.zero(), x: RA.zero(), y: RA.zero(), x2: RA.zero() }; }
  function polyConst(r) { var p = polyZero(); p.k = r; return p; }
  function polyAdd(a, b) { return { k: RA.add(a.k, b.k), x: RA.add(a.x, b.x), y: RA.add(a.y, b.y), x2: RA.add(a.x2, b.x2) }; }
  function polySub(a, b) { return { k: RA.sub(a.k, b.k), x: RA.sub(a.x, b.x), y: RA.sub(a.y, b.y), x2: RA.sub(a.x2, b.x2) }; }
  function polyMul(a, b) {
    var hasXY = (!RA.isZero(a.x) && !RA.isZero(b.y)) || (!RA.isZero(a.y) && !RA.isZero(b.x)) ||
                (!RA.isZero(a.x) && !RA.isZero(b.x2)) || (!RA.isZero(a.x2) && !RA.isZero(b.x));
    if (hasXY) throw new Error('النوع ده لسه مش مدعوم');
    return {
      k: RA.mul(a.k, b.k),
      x: RA.add(RA.mul(a.k, b.x), RA.mul(a.x, b.k)),
      y: RA.add(RA.mul(a.k, b.y), RA.mul(a.y, b.k)),
      x2: RA.add(RA.add(RA.mul(a.k, b.x2), RA.mul(a.x2, b.k)), RA.mul(a.x, b.x))
    };
  }
  function polyIsConst(p) { return RA.isZero(p.x) && RA.isZero(p.y) && RA.isZero(p.x2); }

  function solveParse(src) {
    var s = String(src)
      .replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); })
      .replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-').replace(/–/g, '-')
      .replace(/[أإآ]/g, 'ا')
      .replace(/²/g, '^2').replace(/³/g, '^3')
      .replace(/\s+/g, ' ');
    var i = 0;
    function ws() { while (i < s.length && s[i] === ' ') i++; }
    function peek() { ws(); return s[i]; }
    function eat(ch) { ws(); if (s[i] === ch) { i++; return true; } return false; }
    function num() {
      ws(); var st = i;
      while (i < s.length && /[0-9.]/.test(s[i])) i++;
      if (st === i) return null;
      var v = parseFloat(s.slice(st, i));
      if (!isFinite(v)) throw new Error('رقم غير مفهوم');
      return RA.mk(v, 1);
    }
    function atom() {
      ws();
      var n = num();
      if (n) return polyConst(n);
      if (eat('(')) { var e = expr(); if (!eat(')')) throw new Error('قوس ناقص'); return e; }
      var c = s[i];
      if (c === 'x' || c === 'X') { i++; var p = polyZero(); p.x = RA.mk(1, 1); return p; }
      if (c === 'y' || c === 'Y') { i++; var q = polyZero(); q.y = RA.mk(1, 1); return q; }
      var m = /^(sqrt|جذر|gcd|lcm|م\.م\.أ|م\.م\.ب)/.exec(s.slice(i));
      if (m) {
        i += m[0].length;
        if (!eat('(')) throw new Error('لازم قوس بعد ' + m[0]);
        var a1 = expr();
        var a2 = null;
        if (eat(',')) a2 = expr();
        if (!eat(')')) throw new Error('قوس ناقص');
        var nm = m[0];
        if (nm === 'sqrt' || nm === 'جذر') {
          if (!polyIsConst(a1) || a1.k.d !== 1) throw new Error('الجذر هنا لازم يكون لعدد صحيح');
          var v = a1.k.n;
          if (v < 0) throw new Error('جذر عدد سالب مش عدد حقيقي');
          var r = Math.sqrt(v);
          if (Math.round(r) !== r) throw new Error('الجذر مش عدد صحيح — ده مش من الأنواع المدعومة');
          return polyConst(RA.mk(r, 1));
        }
        if (!polyIsConst(a1) || !a2 || !polyIsConst(a2)) throw new Error('gcd/lcm بياخدوا رقمين');
        var A = a1.k.n, B = a2.k.n;
        if (A <= 0 || B <= 0) throw new Error('gcd/lcm لأعداد موجبة بس');
        var g = rgcd(A, B);
        return polyConst(RA.mk(nm.indexOf('gcd') === 0 || nm === 'م.م.أ' ? g : (A * B / g), 1));
      }
      throw new Error('مش فاهم الجزء ده: ' + (s.slice(i, i + 8) || '?'));
    }
    function power() {
      var b = atom();
      ws();
      if (s[i] === '^') {
        i++;
        var e2 = atom();
        if (!polyIsConst(e2) || e2.k.d !== 1) throw new Error('الأس لازم يكون عدد صحيح');
        var k = e2.k.n;
        if (polyIsConst(b) && b.k.d === 1) {
          if (k < 0 || k > 12) throw new Error('الأس المدعوم للعدد من ٠ لـ١٢');
          return polyConst(RA.mk(Math.pow(b.k.n, k), 1));
        }
        if (k < 0 || k > 2) throw new Error('أس الـx المدعوم من ٠ لـ٢ بس');
        var out = polyConst(RA.mk(1, 1));
        for (var t = 0; t < k; t++) out = polyMul(out, b);
        return out;
      }
      return b;
    }
    function term() {
      var v = power();
      for (;;) {
        ws();
        if (s[i] === '*') { i++; v = polyMul(v, power()); continue; }
        if (s[i] === '/') {
          i++; var d = power();
          if (!polyIsConst(d)) throw new Error('القسمة على مقدار فيه x أو y مش مدعومة');
          v = { k: RA.div(v.k, d.k), x: RA.div(v.x, d.k), y: RA.div(v.y, d.k), x2: RA.div(v.x2, d.k) };
          continue;
        }
        if (/[0-9xXyY(]/.test(s[i] || '')) { v = polyMul(v, power()); continue; }
        return v;
      }
    }
    function expr() {
      var v = term();
      for (;;) {
        ws();
        if (s[i] === '+') { i++; v = polyAdd(v, term()); continue; }
        if (s[i] === '-') { i++; v = polySub(v, term()); continue; }
        return v;
      }
    }
    var left = expr();
    ws();
    var right = null;
    if (s[i] === '=') { i++; right = expr(); ws(); }
    if (i < s.length) throw new Error('فيه حاجة زيادة في آخر المسألة');
    return { left: left, right: right };
  }

  function solveSteps(src) {
    var parsed = solveParse(src);
    var p = parsed.right ? polySub(parsed.left, parsed.right) : parsed.left;
    var steps = [];
    var hasX = !RA.isZero(p.x);
    var hasY = !RA.isZero(p.y);
    var hasX2 = !RA.isZero(p.x2);
    function coefText(c, v) {
      var t = RA.txt(c);
      if (t === '1') return v;
      if (t === '-1') return '−' + v;
      return t + v;
    }
    function eqText(pp) {
      var parts = [];
      if (!RA.isZero(pp.x2)) parts.push(coefText(pp.x2, 'x²'));
      if (!RA.isZero(pp.x)) parts.push(coefText(pp.x, 'x'));
      if (!RA.isZero(pp.y)) parts.push(coefText(pp.y, 'y'));
      if (!RA.isZero(pp.k) || !parts.length) parts.push(RA.txt(pp.k));
      return parts.join(' + ').replace(/\+ -/g, '− ');
    }
    if (!parsed.right && (hasX || hasX2)) {
      return { ok: true, title: 'تبسيط التعبير', result: eqText(p), steps: ['ده تعبير مش معادلة (مفيش =)، فبنبسّطه بس', eqText(p)] };
    }
    if (!parsed.right && !hasY && !hasX2) {
      var v = p.k;
      return { ok: true, title: 'الناتج', result: RA.txt(v), steps: ['التعبير ده مفيهوش مجهول، فبنحسبه على طول', eqText(p) + ' = ' + RA.txt(v)] };
    }
    if (hasY) return { ok: false, msg: 'المسألة فيها x و y مع بعض، ودي محتاجة معادلتين (نظام) — وده لسه مش مدعوم هنا. ابعت المسألة للمستر وهو يحلها لك.' };
    if (hasX2) {
      var a = RA.num(p.x2), b = RA.num(p.x), c = RA.num(p.k);
      steps.push('نرتب المعادلة على الصورة: ax² + bx + c = 0');
      steps.push(eqText(p) + ' = 0');
      var D = b * b - 4 * a * c;
      steps.push('نحسب المميز:\nΔ = b² − 4ac = (' + b + ')² − 4×(' + a + ')×(' + c + ') = ' + D);
      if (D < 0) {
        steps.push('المميز سالب → مفيش حلول حقيقية');
        return { ok: true, title: 'النتيجة', result: 'مفيش حلول حقيقية', steps: steps };
      }
      if (D === 0) steps.push('المميز = 0 → جذر مكرر');
      var r1 = (-b + Math.sqrt(D)) / (2 * a), r2 = (-b - Math.sqrt(D)) / (2 * a);
      steps.push('x = (−b ± √Δ) ÷ 2a');
      steps.push('x = (' + (-b) + ' ± ' + Math.sqrt(D) + ') ÷ ' + (2 * a));
      var fmt = function (v) { var f = RA.mk(v, 1); return RA.txt(f); };
      var uniq = Math.abs(r1 - r2) < 1e-12;
      var out = uniq ? 'x = ' + fmt(r1) : 'x = ' + fmt(Math.min(r1, r2)) + ' أو x = ' + fmt(Math.max(r1, r2));
      steps.push(out);
      return { ok: true, title: 'حل المعادلة', result: out, steps: steps };
    }
    var bb = RA.num(p.x), cc = RA.num(p.k);
    if (bb === 0 && cc === 0) {
      return { ok: true, title: 'حل المعادلة', result: 'أي قيمة لـx بتحققها (حلول لا نهائية)', steps: ['بعد الترتيب الطرفين اتساووا خالص: 0 = 0', 'يعني المعادلة صحيحة لأي قيمة لـx'] };
    }
    if (bb === 0) {
      return { ok: true, title: 'حل المعادلة', result: 'مفيش حل', steps: ['بعد الترتيب بقى عندنا: ' + RA.txt(p.k) + ' = 0', 'وده مستحيل، فالمعادلة ملهاش حل'] };
    }
    steps.push('ننقل كل حاجة في ناحية واحدة:');
    steps.push(eqText(p) + ' = 0');
    steps.push('ننقل الحد الثابت:\n' + coefText(p.x, 'x') + ' = ' + RA.txt(RA.neg(p.k)));
    var x = RA.div(RA.neg(p.k), p.x);
    steps.push('نقسم الطرفين على ' + RA.txt(p.x) + ':\nx = ' + RA.txt(x));
    return { ok: true, title: 'حل المعادلة', result: 'x = ' + RA.txt(x), steps: steps };
  }

  /* v391: عزل أي مقطع رياضيات (أرقام/حروف لاتينية/رموز) جوه جملة عربية،
     عشان علامة السالب أو يساوي ما تتقلبش مع اتجاه السطر (كانت بتطلع «x = 6-») */
  function isolateMath(str) {
    /* أي مقطع مش عربي وفيه رقم أو حرف لاتيني/يوناني → نعزله LTR
       ونسيب علامات الترقيم (زي «:») بره العزل عشان تفضل لازقة في الكلمة العربية */
    return String(str == null ? '' : str).replace(/[^\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF]+/g, function (m) {
      if (!/[0-9\u0660-\u0669A-Za-z\u0370-\u03FF]/.test(m)) return m;
      var lead = (m.match(/^\s+/) || [''])[0];
      var trail = (m.match(/\s+$/) || [''])[0];
      var core = m.slice(lead.length, m.length - trail.length);
      var pre = (core.match(/^[:\u060c\u061b.;!?\s]+/) || [''])[0];
      core = core.slice(pre.length);
      var post = (core.match(/[:\u060c\u061b.;!?\s]+$/) || [''])[0];
      core = core.slice(0, core.length - post.length);
      if (!core) return m;
      return lead + pre + '\u2066' + core + '\u2069' + post + trail;
    });
  }

  function renderSolve() {
    digitHindi = isHiGradeId(toolGrade());
    var html = subbar('حل أي مسألة', 'اكتب المسألة وهيطلعلك الحل خطوة بخطوة', '#/');
    html += '<div class="study-panel">' +
      '<label class="minres__lbl">اكتب المسألة (استخدم x للمجهول، / للكسر، ^ للأس)</label>' +
      '<textarea id="solveIn" class="solve__in" rows="3" placeholder="مثال: 3(x-2)=x+8"></textarea>' +
      '<button class="btn btn--gold btn--block" id="solveGo" type="button">احسب الحل</button>' +
      '<div class="solve__examples">' +
      ['2x+3=11', 'x^2-5x+6=0', '3(x-2)=x+8', '1/2+1/3', 'sqrt(144)+2^3', 'gcd(12,18)'].map(function (e) {
        return '<button class="solve__ex" type="button" data-ex="' + esc(e) + '">' + esc(e) + '</button>';
      }).join('') + '</div>' +
      '<div id="solveOut"></div>' +
      '</div>' +
      '<div class="note">الأنواع المدعومة دلوقتي: معادلة من الدرجة الأولى، معادلة من الدرجة التانية، حسابات وكسور، الجذر التربيعي للأعداد المربعة، القاسم والمضاعف المشترك، وتبسيط التعبيرات. أي نوع تاني التطبيق بيقول إنه مش قادر عليه بدل ما يخترع حل.</div>' +
      '<div class="solve__photo">صوّر المسألة؟ ابعت الصورة للمستر على واتساب وهو يرد عليك.</div>' + askTeacherBtn('مسألة من صورة', '', '') + footer();
    app.innerHTML = html;
    document.title = 'حل أي مسألة · مستر عامر';
    var go = function () {
      var src = (document.getElementById('solveIn').value || '').trim();
      var out = document.getElementById('solveOut');
      if (!src) { out.innerHTML = ''; return; }
      var r;
      try { r = solveSteps(src); }
      catch (e) {
        var msg = (e && e.message) || '';
        var friendly = /مش فاهم الجزء/.test(msg) ? 'الجزء ده مش من الأنواع اللي التطبيق بيحلها دلوقتي (معادلة من الأولى أو التانية، حسابات وكسور، جذر، gcd/lcm).' : msg;
        out.innerHTML = '<div class="solve__bad"><b>مش قادر أحل النوع ده دلوقتي:</b> ' + esc(friendly) + '</div>' + askTeacherBtn('مسألة: ' + src, '', '');
        return;
      }
      if (!r.ok) { out.innerHTML = '<div class="solve__bad">' + esc(r.msg) + '</div>' + askTeacherBtn('مسألة: ' + src, '', ''); return; }
      out.innerHTML = '<div class="solve__ok"><div class="solve__title">' + esc(r.title) + '</div>' +
        '<div class="solve__reswrap"><span class="solve__reslbl">الإجابة</span>' +
          '<div class="solve__res" dir="ltr">' + esc(ar(r.result)) + '</div></div>' +
        '<div class="solve__steps">' + r.steps.map(function (st, i) {
          return '<div class="solve__step"><span class="solve__n" dir="ltr">' + (i + 1) + '</span>' +
            '<span class="solve__st" dir="auto">' + esc(isolateMath(ar(st))) + '</span></div>';
        }).join('') + '</div></div>';
    };
    document.getElementById('solveGo').addEventListener('click', go);
    app.querySelectorAll('[data-ex]').forEach(function (b) {
      b.addEventListener('click', function () { document.getElementById('solveIn').value = b.getAttribute('data-ex'); go(); });
    });
    bindChrome();
  }

  /* ---------------- آلة حاسبة علمية ---------------- */
  var CALC = { expr: '', res: 0, mem: 0, deg: true, hist: [], err: '' };

  function calcDigitsHindi() {
    var v = store.get('elamer.calc.digits', null);
    if (v === true || v === false) return v;
    return isHiGradeId(store.get('elamer.grade', ''));
  }
  function calcShow(t) { return calcDigitsHindi() ? toHindi(t) : String(t); }
  function calcFmt(v) {
    if (!isFinite(v)) return 'مش معرّف';
    var a = Math.abs(v), r;
    if (a !== 0 && (a >= 1e12 || a < 1e-6)) {
      r = v.toExponential(6).replace('e+', '×10^').replace('e-', '×10^-');
      return r;
    }
    r = String(Math.round(v * 1e10) / 1e10);
    return r;
  }
  function calcFact(n) {
    if (n < 0 || n > 170 || Math.round(n) !== n) return NaN;
    var r = 1;
    for (var i = 2; i <= n; i++) r *= i;
    return r;
  }
  function calcEval(src, deg) {
    var s = String(src)
      .replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); })
      .replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-')
      .replace(/π/g, 'pi').replace(/√/g, 'sqrt').replace(/²/g, '^2').replace(/³/g, '^3');
    var i = 0, D2R = Math.PI / 180, R2D = 180 / Math.PI;
    function ws() { while (i < s.length && /\s/.test(s[i])) i++; }
    function peek() { ws(); return s[i]; }
    function eat(ch) { ws(); if (s[i] === ch) { i++; return true; } return false; }
    function call(name, x) {
      switch (name) {
        case 'sin': return Math.sin(deg ? x * D2R : x);
        case 'cos': return Math.cos(deg ? x * D2R : x);
        case 'tan': return Math.tan(deg ? x * D2R : x);
        case 'asin': return deg ? Math.asin(x) * R2D : Math.asin(x);
        case 'acos': return deg ? Math.acos(x) * R2D : Math.acos(x);
        case 'atan': return deg ? Math.atan(x) * R2D : Math.atan(x);
        case 'ln': return Math.log(x);
        case 'log': return Math.log(x) / Math.LN10;
        case 'sqrt': return Math.sqrt(x);
        case 'cbrt': return Math.cbrt(x);
        case 'abs': return Math.abs(x);
        case 'exp': return Math.exp(x);
      }
      throw new Error('دالة مش معروفة');
    }
    function num() {
      ws();
      var st = i;
      while (i < s.length && /[0-9.]/.test(s[i])) i++;
      if (st === i) return null;
      var v = parseFloat(s.slice(st, i));
      if (!isFinite(v)) throw new Error('رقم غلط');
      return v;
    }
    function postfix(v) {
      for (;;) {
        ws();
        if (s[i] === '!') { i++; v = calcFact(v); continue; }
        if (s[i] === '%') { i++; v = v / 100; continue; }
        return v;
      }
    }
    function primary() {
      ws();
      var v = num();
      if (v !== null) return postfix(v);
      if (eat('(')) { var e = expr(); if (!eat(')')) throw new Error('قوس ناقص'); return postfix(e); }
      var m = /^(pi|sqrt|cbrt|abs|exp|sin|cos|tan|asin|acos|atan|ln|log|e)/.exec(s.slice(i));
      if (m) {
        i += m[0].length;
        if (m[0] === 'pi') return postfix(Math.PI);
        if (m[0] === 'e') return postfix(Math.E);
        if (peek() === '(') { i++; var a = expr(); if (!eat(')')) throw new Error('قوس ناقص'); return postfix(call(m[0], a)); }
        return postfix(call(m[0], unary()));
      }
      throw new Error('تعبير غلط');
    }
    function unary() {
      ws();
      if (s[i] === '-') { i++; return -unary(); }
      if (s[i] === '+') { i++; return unary(); }
      return power();
    }
    function power() {
      var b = primary();
      ws();
      if (s[i] === '^') { i++; return Math.pow(b, unary()); }
      return b;
    }
    function term() {
      var v = unary();
      for (;;) {
        ws();
        if (s[i] === '*' || s[i] === '/') { var op = s[i]; i++; var f = unary(); v = op === '*' ? v * f : v / f; continue; }
        if (/[0-9.(a-zπ√]/.test(s[i] || '')) { v *= unary(); continue; }
        return v;
      }
    }
    function expr() {
      var v = term();
      for (;;) {
        ws();
        if (s[i] === '+') { i++; v += term(); continue; }
        if (s[i] === '-') { i++; v -= term(); continue; }
        return v;
      }
    }
    var out = expr();
    ws();
    if (i < s.length) throw new Error('تعبير غلط');
    return out;
  }
  function calcRun(src) {
    try {
      var v = calcEval(src, CALC.deg);
      if (typeof v !== 'number' || !isFinite(v)) return { ok: false, msg: 'الناتج مش معرّف' };
      return { ok: true, v: v };
    } catch (e) { return { ok: false, msg: (e && e.message) || 'تعبير غلط' }; }
  }
  function calcRefresh() {
    var e = document.getElementById('calcExp'), r = document.getElementById('calcRes');
    if (e) e.textContent = calcShow(CALC.expr || '');
    if (r) { r.textContent = CALC.err ? CALC.err : calcShow(calcFmt(CALC.res)); r.classList.toggle('calc__res--err', !!CALC.err); }
    var m = document.getElementById('calcMem');
    if (m) m.textContent = calcShow(calcFmt(CALC.mem));
    var mo = document.getElementById('calcMode');
    if (mo) mo.textContent = CALC.deg ? 'DEG' : 'RAD';
    var dg = document.getElementById('calcDig');
    if (dg) dg.textContent = calcDigitsHindi() ? '١٢٣' : '123';
  }
  function calcHistRender() {
    var box = document.getElementById('calcHist');
    if (!box) return;
    var h = CALC.hist || [];
    if (!h.length) { box.innerHTML = '<div class="calc__empty">لسه مفيش عمليات</div>'; return; }
    box.innerHTML = h.map(function (it, k) {
      return '<button class="calc__hi" data-chist="' + k + '"><span dir="ltr">' + esc(calcShow(it.e)) + '</span> = <b dir="ltr">' + esc(calcShow(it.r)) + '</b></button>';
    }).join('');
  }
  function calcKey(k) {
    CALC.err = '';
    if (k === 'C') { CALC.expr = ''; CALC.res = 0; calcRefresh(); return; }
    if (k === 'B') { CALC.expr = CALC.expr.slice(0, -1); calcRefresh(); return; }
    if (k === '=') {
      if (!CALC.expr.trim()) return;
      var out = calcRun(CALC.expr);
      if (!out.ok) { CALC.err = out.msg; calcRefresh(); toast(out.msg); return; }
      CALC.res = out.v;
      var line = { e: CALC.expr, r: calcFmt(out.v) };
      CALC.hist = ([line].concat(CALC.hist || [])).slice(0, 20);
      store.set('elamer.calc.hist', CALC.hist);
      calcHistRender();
      calcRefresh();
      return;
    }
    if (k === 'M+') { CALC.mem = CALC.mem + (Number(calcFmt(CALC.res)) || 0); store.set('elamer.calc.mem', CALC.mem); calcRefresh(); toast('اتضاف للذاكرة'); return; }
    if (k === 'M-') { CALC.mem = CALC.mem - (Number(calcFmt(CALC.res)) || 0); store.set('elamer.calc.mem', CALC.mem); calcRefresh(); toast('اتشال من الذاكرة'); return; }
    if (k === 'MR') { CALC.expr += calcFmt(CALC.mem); calcRefresh(); return; }
    if (k === 'MC') { CALC.mem = 0; store.set('elamer.calc.mem', 0); calcRefresh(); toast('الذاكرة اتفضّت'); return; }
    if (k === 'DEG') { CALC.deg = !CALC.deg; store.set('elamer.calc.deg', CALC.deg); calcRefresh(); return; }
    if (k === 'DIG') { var nv = !calcDigitsHindi(); store.set('elamer.calc.digits', nv); digitHindi = nv; renderCalc(); return; }
    if (k === 'COPY') {
      var txt = calcFmt(CALC.res);
      try {
        navigator.clipboard.writeText(txt).then(function () { toast('اتنسخ: ' + txt); }, function () { toast('مش قادر أنسخ'); });
      } catch (e) { toast('مش قادر أنسخ'); }
      return;
    }
    if (k === 'INV') { CALC.expr += '1/('; calcRefresh(); return; }
    CALC.expr += k;
    calcRefresh();
  }

  /* ---------------- آلة حاسبة علمية بشكل الآلة المعروفة (شاشة طبيعية) ---------------- */
  var C2 = { deg: true, shift: false, alpha: false, ans: 0, mem: 0, top: null, cur: null, hist: [], msg: '' };

  function c2C() { return { ch: [] }; }
  function c2Reset() {
    C2.top = c2C();
    C2.cur = { arr: C2.top.ch, i: 0, parent: null, owner: null, node: null };
    C2.msg = '';
  }
  function c2CurArr() { return C2.cur.arr; }
  function c2Insert(node) {
    var a = C2.cur.arr, i = C2.cur.i;
    a.splice(i, 0, node);
    C2.cur.i = i + 1;
  }
  function c2Into(owner, node) {
    C2.cur = { arr: owner.ch, i: 0, parent: C2.cur, owner: owner, node: node || null };
  }
  function c2Exit() {
    if (!C2.cur.parent) return;
    var owner = C2.cur.owner, parent = C2.cur.parent;
    var idx = owner ? parent.arr.indexOf(owner) : -1;
    C2.cur = parent;
    if (idx >= 0) C2.cur.i = idx + 1;
  }
  function c2AutoExit() {
    while (C2.cur.parent && C2.cur.i >= c2CurArr().length) {
      var o = C2.cur.node;
      if (o && o.t === 'g') break;
      if (o && o.t === 'f') {
        var other = (C2.cur.owner === o.n) ? o.d : o.n;
        if (!other.ch.length) break;
      }
      if (o && (o.name === 'ncr' || o.name === 'npr') && C2.cur.owner === o.a && !o.a2.ch.length) break;
      c2Exit();
    }
  }
  function c2Digit(ch) {
    var arr = c2CurArr(), i = C2.cur.i, prev = arr[i - 1];
    if (prev && prev.t === 'd' && i === arr.length) {
      if (ch === '.' && prev.v.indexOf('.') >= 0) return;
      if (prev.v === '0' && ch !== '.') { prev.v = ch; return; }
      prev.v += ch;
    } else {
      if (ch === '.') ch = '0.';
      c2Insert({ t: 'd', v: ch });
    }
  }
  function c2Op(ch) {
    c2AutoExit();
    var arr = c2CurArr(), i = C2.cur.i, prev = arr[i - 1];
    if (i > 0 && prev && prev.t === 'o') { prev.v = ch; return; }
    if (i === 0 && ch !== '-') return;
    c2Insert({ t: 'o', v: ch });
  }
  function c2Del() {
    var arr = c2CurArr();
    if (C2.cur.i > 0) {
      var n = arr[C2.cur.i - 1];
      if (n && n.t === 'd' && n.v.length > 1) n.v = n.v.slice(0, -1);
      else { arr.splice(C2.cur.i - 1, 1); C2.cur.i--; }
      return;
    }
    if (C2.cur.parent) c2Exit();
  }
  function c2Left() {
    if (C2.cur.i > 0) { C2.cur.i--; return; }
    var o = C2.cur.node;
    if (o && C2.cur.owner === o.d) { C2.cur = { arr: o.n.ch, i: o.n.ch.length, parent: C2.cur.parent, owner: o.n, node: o }; return; }
    if (o && C2.cur.owner === o.a2) { C2.cur = { arr: o.a.ch, i: o.a.ch.length, parent: C2.cur.parent, owner: o.a, node: o }; return; }
    if (o && o.t === 'r' && C2.cur.owner === o.a) { C2.cur = { arr: o.idx.ch, i: o.idx.ch.length, parent: C2.cur.parent, owner: o.idx, node: o }; return; }
    if (C2.cur.parent) { c2Exit(); C2.cur.i = Math.max(0, C2.cur.i - 1); }
  }
  function c2Right() {
    var arr = c2CurArr();
    if (C2.cur.i < arr.length) { C2.cur.i++; return; }
    var o = C2.cur.node;
    if (o && o.t === 'f' && C2.cur.owner === o.n) { C2.cur = { arr: o.d.ch, i: 0, parent: C2.cur.parent, owner: o.d, node: o }; return; }
    if (o && o.t === 'r' && C2.cur.owner === o.idx) { C2.cur = { arr: o.a.ch, i: 0, parent: C2.cur.parent, owner: o.a, node: o }; return; }
    if (o && (o.name === 'ncr' || o.name === 'npr') && C2.cur.owner === o.a) { C2.cur = { arr: o.a2.ch, i: 0, parent: C2.cur.parent, owner: o.a2, node: o }; return; }
    if (C2.cur.parent) c2Exit();
  }

  /* ---- تقييم ---- */
  function c2Fact(n) { if (n < 0 || n > 170 || Math.round(n) !== n) return NaN; var r = 1; for (var i = 2; i <= n; i++) r *= i; return r; }
  function c2nCr(n, r) { if (n < 0 || r < 0 || Math.round(n) !== n || Math.round(r) !== r || r > n) return NaN; var v = 1; for (var i = 0; i < r; i++) v = v * (n - i) / (i + 1); return Math.round(v); }
  function c2nPr(n, r) { if (n < 0 || r < 0 || r > n) return NaN; var v = 1; for (var i = 0; i < r; i++) v *= (n - i); return v; }
  function c2Trig(f, x) {
    var D2R = Math.PI / 180, R2D = 180 / Math.PI, d = C2.deg;
    if (f === 'sin') return Math.sin(d ? x * D2R : x);
    if (f === 'cos') return Math.cos(d ? x * D2R : x);
    if (f === 'tan') return Math.tan(d ? x * D2R : x);
    if (f === 'asin') return d ? Math.asin(x) * R2D : Math.asin(x);
    if (f === 'acos') return d ? Math.acos(x) * R2D : Math.acos(x);
    if (f === 'atan') return d ? Math.atan(x) * R2D : Math.atan(x);
    return NaN;
  }
  function c2EvalArr(arr) {
    var i = 0;
    function peek() { return arr[i]; }
    function atom() {
      var n = arr[i];
      if (!n) { var e0 = new Error('syntax'); e0.syntax = true; throw e0; }
      i++;
      if (n.t === 'd') return parseFloat(n.v);
      if (n.t === 'o') { if (n.v === '-') return -atom(); if (n.v === '+') return atom(); return NaN; }
      if (n.t === 'f') { var d = c2EvalArr(n.d.ch); return c2EvalArr(n.n.ch) / d; }
      if (n.t === 'p') return Math.pow(c2EvalArr(n.b.ch), c2EvalArr(n.e.ch));
      if (n.t === 'r') { var a = c2EvalArr(n.a.ch); return n.idx ? (a < 0 ? NaN : Math.pow(a, 1 / c2EvalArr(n.idx.ch))) : Math.sqrt(a); }
      if (n.t === 'g') return c2EvalArr(n.a.ch);
      if (n.t === 'fn') {
        var nm = n.name;
        if (nm === 'pi') return Math.PI;
        if (nm === 'e') return Math.E;
        if (nm === 'ans') return C2.ans;
        if (nm === 'mem') return C2.mem;
        var v = c2EvalArr(n.a.ch);
        if (nm === 'sqrt') return Math.sqrt(v);
        if (nm === 'cbrt') return Math.cbrt(v);
        if (nm === 'log') return Math.log(v) / Math.LN10;
        if (nm === 'ln') return Math.log(v);
        if (nm === 'exp10') return Math.pow(10, v);
        if (nm === 'expe') return Math.exp(v);
        if (nm === 'abs') return Math.abs(v);
        if (nm === 'inv') return 1 / v;
        if (nm === 'sq') return v * v;
        if (nm === 'cube') return v * v * v;
        if (nm === 'fact') return c2Fact(v);
        if (nm === 'pct') return v / 100;
        if (nm === 'ncr') return c2nCr(v, c2EvalArr(n.a2 ? n.a2.ch : []));
        if (nm === 'npr') return c2nPr(v, c2EvalArr(n.a2 ? n.a2.ch : []));
        if (nm === 'ans') return C2.ans;
        if (nm === 'mem') return C2.mem;
        if (nm === 'pi') return Math.PI;
        if (nm === 'e') return Math.E;
        return c2Trig(nm, v);
      }
      return NaN;
    }
    function unary() {
      var n = peek();
      if (n && n.t === 'o' && n.v === '-') { i++; return -unary(); }
      if (n && n.t === 'o' && n.v === '+') { i++; return unary(); }
      return power();
    }
    function power() {
      var b = atom();
      var n = peek();
      if (n && n.t === 'o' && n.v === '^') { i++; return Math.pow(b, unary()); }
      return b;
    }
    function term() {
      var v = unary();
      for (;;) {
        var n = peek();
        if (n && n.t === 'o' && (n.v === '*' || n.v === '/')) { i++; var f = unary(); v = n.v === '*' ? v * f : v / f; continue; }
        if (n && (n.t === 'd' || n.t === 'f' || n.t === 'p' || n.t === 'r' || n.t === 'g' || n.t === 'fn')) { v *= unary(); continue; }
        return v;
      }
    }
    var out = term();
    for (;;) {
      var n2 = peek();
      if (n2 && n2.t === 'o' && (n2.v === '+' || n2.v === '-')) { i++; var t2 = term(); out = n2.v === '+' ? out + t2 : out - t2; continue; }
      break;
    }
    return out;
  }

  function c2Fmt(v) {
    if (typeof v !== 'number' || !isFinite(v)) return 'خطأ';
    var a = Math.abs(v);
    if (a !== 0 && (a >= 1e10 || a < 1e-9)) return v.toExponential(9).replace('e+', '×10^').replace('e-', '×10^-');
    return String(Math.round(v * 1e10) / 1e10);
  }
  function c2Frac(x) {
    if (!isFinite(x)) return null;
    var sign = x < 0 ? -1 : 1; x = Math.abs(x);
    var h1 = 1, h0 = 0, k1 = 0, k0 = 1, b = x;
    for (var i = 0; i < 24; i++) {
      var a = Math.floor(b);
      var h2 = a * h1 + h0, k2 = a * k1 + k0;
      if (k2 > 10000) break;
      h0 = h1; h1 = h2; k0 = k1; k1 = k2;
      if (Math.abs(x - h1 / k1) < 1e-12) break;
      var fr = b - a;
      if (fr < 1e-12) break;
      b = 1 / fr;
    }
    if (k1 > 1 && k1 <= 10000 && Math.abs(x - h1 / k1) < 1e-10) return { n: sign * h1, d: k1 };
    return null;
  }

  /* ---- رسم الشاشة الطبيعية ---- */
  function c2RenderArr(arr, cur, depth) {
    var html = '';
    for (var i = 0; i < arr.length; i++) {
      if (cur && cur.arr === arr && cur.i === i) html += '<span class="c2__cur"></span>';
      html += c2RenderNode(arr[i], cur, depth);
    }
    if (cur && cur.arr === arr && cur.i === arr.length) html += '<span class="c2__cur"></span>';
    return html;
  }
  function c2RenderNode(n, cur, depth) {
    if (n.t === 'd') return '<span class="c2__n">' + esc(n.v.replace('.', '٫')) + '</span>';
    if (n.t === 'o') { var m = { '*': '×', '/': '÷', '-': '−', '+': '+' }; return '<span class="c2__o">' + (m[n.v] || n.v) + '</span>'; }
    if (n.t === 'f') return '<span class="c2__frac"><span class="c2__num">' + c2RenderArr(n.n.ch, cur, depth + 1) + '</span><span class="c2__den">' + c2RenderArr(n.d.ch, cur, depth + 1) + '</span></span>';
    if (n.t === 'p') return '<span class="c2__pw">' + c2RenderArr(n.b.ch, cur, depth + 1) + '<sup class="c2__exp">' + c2RenderArr(n.e.ch, cur, depth + 1) + '</sup></span>';
    if (n.t === 'r') return '<span class="c2__rad">' + (n.idx ? '<sup class="c2__idx">' + c2RenderArr(n.idx.ch, cur, depth + 1) + '</sup>' : '') + '√<span class="c2__vin">' + c2RenderArr(n.a.ch, cur, depth + 1) + '</span></span>';
    if (n.t === 'g') return '<span class="c2__par">(' + c2RenderArr(n.a.ch, cur, depth + 1) + ')</span>';
    if (n.t === 'fn') {
      if (n.name === 'pi') return '<span class="c2__n">π</span>';
      if (n.name === 'e') return '<span class="c2__n">e</span>';
      if (n.name === 'ans') return '<span class="c2__n">Ans</span>';
      if (n.name === 'mem') return '<span class="c2__n">M</span>';
      var inner = c2RenderArr(n.a.ch, cur, depth + 1);
      if (n.name === 'inv') return '<span class="c2__pw">' + inner + '<sup>−1</sup></span>';
      if (n.name === 'sq') return '<span class="c2__pw">' + inner + '<sup>2</sup></span>';
      if (n.name === 'cube') return '<span class="c2__pw">' + inner + '<sup>3</sup></span>';
      if (n.name === 'fact') return '<span class="c2__pw">' + inner + '<sup>!</sup></span>';
      if (n.name === 'pct') return inner + '<span class="c2__o">%</span>';
      if (n.name === 'ncr' || n.name === 'npr') return '<span class="c2__fn">' + (n.name === 'ncr' ? 'C' : 'P') + '</span>(' + inner + ',' + c2RenderArr(n.a2 ? n.a2.ch : [], cur, depth + 1) + ')';
      if (n.name === 'exp10') return '<span class="c2__n">10</span><sup class="c2__exp">' + inner + '</sup>';
      if (n.name === 'expe') return '<span class="c2__n">e</span><sup class="c2__exp">' + inner + '</sup>';
      var lab = { sqrt: '√', cbrt: '∛', log: 'log', ln: 'ln', abs: 'Abs', asin: 'sin⁻¹', acos: 'cos⁻¹', atan: 'tan⁻¹' }[n.name] || n.name;
      return '<span class="c2__fn">' + lab + '</span>(' + inner + ')';
    }
    return '';
  }
  function c2Paint() {
    var box = document.getElementById('c2In');
    if (!box) return;
    box.innerHTML = c2RenderArr(C2.top.ch, C2.cur, 0) || '<span class="c2__cur"></span>';
    var sh = document.getElementById('c2Shift'), al = document.getElementById('c2Alpha');
    if (sh) sh.classList.toggle('c2__st--on', !!C2.shift);
    if (al) al.classList.toggle('c2__st--on', !!C2.alpha);
    var mo = document.getElementById('c2Mode');
    if (mo) mo.textContent = C2.deg ? 'D' : 'R';
    var me = document.getElementById('c2Mem');
    if (me) me.textContent = 'M:' + c2Fmt(C2.mem);
  }

  function c2WrapLast(kind) {
    var arr = c2CurArr(), i = C2.cur.i, prev = arr[i - 1];
    if (!prev) return false;
    var okv = (prev.t === 'd' || prev.t === 'f' || prev.t === 'p' || prev.t === 'r' || prev.t === 'g' || prev.t === 'fn');
    if (!okv) return false;
    if (kind === 'pow') {
      var node = { t: 'p', b: { ch: [prev] }, e: c2C() };
      arr.splice(i - 1, 1, node);
      C2.cur = { arr: node.e.ch, i: 0, parent: C2.cur, owner: node.e, node: node };
      return true;
    }
    var names = { sq: 'sq', cube: 'cube', inv: 'inv', fact: 'fact', pct: 'pct', abs: 'abs' };
    if (names[kind]) { arr.splice(i - 1, 1, { t: 'fn', name: names[kind], a: { ch: [prev] } }); return true; }
    return false;
  }
  function c2FracKey() {
    var arr = c2CurArr(), i = C2.cur.i, prev = arr[i - 1];
    var node = { t: 'f', n: c2C(), d: c2C() };
    if (prev && (prev.t === 'd' || prev.t === 'g' || prev.t === 'fn')) {
      arr.splice(i - 1, 1, node);
      node.n.ch = [prev];
      C2.cur = { arr: node.d.ch, i: 0, parent: C2.cur, owner: node.d, node: node };
    } else {
      c2Insert(node);
      C2.cur = { arr: node.n.ch, i: 0, parent: C2.cur, owner: node.n, node: node };
    }
  }
  function c2RootKey(withIdx) {
    var node = { t: 'r', a: c2C() };
    if (withIdx) node.idx = c2C();
    c2Insert(node);
    C2.cur = withIdx
      ? { arr: node.idx.ch, i: 0, parent: C2.cur, owner: node.idx, node: node }
      : { arr: node.a.ch, i: 0, parent: C2.cur, owner: node.a, node: node };
  }
  function c2PowKey() {
    if (c2WrapLast('pow')) return;
    var node = { t: 'p', b: c2C(), e: c2C() };
    c2Insert(node);
    C2.cur = { arr: node.b.ch, i: 0, parent: C2.cur, owner: node.b, node: node };
  }
  function c2FuncKey(name) {
    if (c2WrapLast(name)) return;
    var node = { t: 'fn', name: name, a: c2C() };
    c2Insert(node);
    C2.cur = { arr: node.a.ch, i: 0, parent: C2.cur, owner: node.a, node: node };
  }
  function c2Equals() {
    var v = null, syn = false;
    try { v = c2EvalArr(C2.top.ch); }
    catch (e) { syn = true; v = NaN; }
    if (syn) { C2.msg = 'Syntax ERROR'; c2ShowRes(null); return; }
    if (typeof v !== 'number' || isNaN(v)) { C2.msg = 'Math ERROR'; c2ShowRes(null); return; }
    if (!isFinite(v)) { C2.msg = 'Math ERROR'; c2ShowRes(null); return; }
    C2.ans = v;
    c2ShowRes(v);
    C2.hist = ([{ h: c2RenderArr(C2.top.ch, null, 0), v: v }].concat(C2.hist || [])).slice(0, 20);
    var box = document.getElementById('c2HistList');
    if (box) box.innerHTML = C2.hist.map(function (it, k) {
      return '<button class="c2__hi" data-c2hist="' + k + '"><span class="c2__hx">' + it.h + '</span><span class="c2__hv">= ' + esc(c2Fmt(it.v)) + '</span></button>';
    }).join('');
  }
  function c2ShowRes(v) {
    var r = document.getElementById('c2Res');
    if (!r) return;
    if (v == null) { r.innerHTML = '<span class="c2__err">' + esc(C2.msg || 'ERROR') + '</span>'; return; }
    var fr = c2Frac(v);
    if (fr && Math.abs(fr.d) !== 1) {
      r.innerHTML = '<span class="c2__frac"><span class="c2__num">' + esc(String(fr.n).replace('-', '−')) + '</span><span class="c2__den">' + esc(String(fr.d)) + '</span></span>';
    } else {
      r.textContent = c2Fmt(v).replace('-', '−');
    }
  }

  var C2_KEYS = [
    ['SHIFT', 'shift', '', '', 'top'],
    ['ALPHA', 'alpha', '', '', 'top'],
    ['◀', 'left', '', '', 'top'],
    ['▶', 'right', '', '', 'top'],
    ['AC', 'ac', '', '', 'top ac'],
    ['MODE', 'mode', '', '', 'top'],
    ['x²', 'sq', 'x³', 'cube', 'fn'],
    ['x□', 'pow', 'ˣ√', 'nroot', 'fn'],
    ['√', 'sqrt', '∛', 'cbrt', 'fn'],
    ['x⁻¹', 'inv', 'x!', 'fact', 'fn'],
    ['log', 'log', '10ˣ', 'exp10', 'fn'],
    ['ln', 'ln', 'eˣ', 'expe', 'fn'],
    ['sin', 'sin', 'sin⁻¹', 'asin', 'fn'],
    ['cos', 'cos', 'cos⁻¹', 'acos', 'fn'],
    ['tan', 'tan', 'tan⁻¹', 'atan', 'fn'],
    ['(', '(', '', '', 'fn'],
    [')', ')', '', '', 'fn'],
    ['a⁄b', 'frac', '', '', 'fn'],
    ['nCr', 'ncr', 'nPr', 'npr', 'fn'],
    ['Abs', 'abs', '%', 'pct', 'fn'],
    ['7', '7', '', '', 'num'],
    ['8', '8', '', '', 'num'],
    ['9', '9', '', '', 'num'],
    ['DEL', 'del', '', '', 'num'],
    ['÷', '/', '', '', 'num op'],
    ['4', '4', '', '', 'num'],
    ['5', '5', '', '', 'num'],
    ['6', '6', '', '', 'num'],
    ['×', '*', '', '', 'num op'],
    ['Ans', 'ans', '', '', 'num'],
    ['1', '1', '', '', 'num'],
    ['2', '2', '', '', 'num'],
    ['3', '3', '', '', 'num'],
    ['−', '-', '', '', 'num op'],
    ['M+', 'mplus', 'M−', 'mminus', 'num'],
    ['0', '0', '', '', 'num'],
    ['.', '.', '', '', 'num'],
    ['×10ˣ', 'e10', '', '', 'num'],
    ['+', '+', '', '', 'num op'],
    ['=', 'eq', '', '', 'num eq'],
    ['π', 'pi', '', '', 'num'],
    ['e', 'e', '', '', 'num'],
    ['M', 'mr', '', '', 'num'],
    ['%', 'pct', '', '', 'num'],
    ['C', 'ac', '', '', 'num']
  ];

  function c2Do(a) {
    var wasShift = C2.shift;
    if (wasShift && a !== 'shift') C2.shift = false;
    switch (a) {
      case 'shift': C2.shift = !C2.shift; break;
      case 'alpha': C2.alpha = !C2.alpha; break;
      case 'ac': c2Reset(); var rr = document.getElementById('c2Res'); if (rr) rr.textContent = ''; break;
      case 'mode': C2.deg = !C2.deg; store.set('elamer.calc2.deg', C2.deg); toast(C2.deg ? 'وضع الدرجات DEG' : 'وضع الراديان RAD'); break;
      case 'left': c2Left(); break;
      case 'right': c2Right(); break;
      case 'del': c2Del(); break;
      case 'eq': c2Equals(); break;
      case 'frac': c2FracKey(); break;
      case 'pow': c2PowKey(); break;
      case 'sqrt': c2RootKey(false); break;
      case 'cbrt': c2FuncKey('cbrt'); break;
      case 'nroot': c2RootKey(true); break;
      case 'sq': case 'cube': case 'inv': case 'fact': case 'pct': case 'abs':
      case 'log': case 'ln': case 'exp10': case 'expe': case 'sin': case 'cos': case 'tan':
      case 'asin': case 'acos': case 'atan':
        c2FuncKey(a); break;
      case 'ncr': case 'npr': {
        var nn = { t: 'fn', name: a, a: c2C(), a2: c2C() };
        c2Insert(nn);
        C2.cur = { arr: nn.a.ch, i: 0, parent: C2.cur, owner: nn.a, node: nn };
        break;
      }
      case 'pi': c2Insert({ t: 'fn', name: 'pi', a: c2C() }); break;
      case 'e': c2Insert({ t: 'fn', name: 'e', a: c2C() }); break;
      case 'ans': c2Insert({ t: 'fn', name: 'ans', a: c2C() }); break;
      case 'mr': c2Insert({ t: 'fn', name: 'mem', a: c2C() }); break;
      case 'mplus': C2.mem += C2.ans || 0; toast('M+'); break;
      case 'mminus': C2.mem -= C2.ans || 0; toast('M−'); break;
      case 'e10': {
        c2Op('*');
        var f = { t: 'fn', name: 'exp10', a: c2C() };
        c2Insert(f);
        C2.cur = { arr: f.a.ch, i: 0, parent: C2.cur, owner: f.a, node: f };
        break;
      }
      case '(': { var g = { t: 'g', a: c2C() }; c2Insert(g); C2.cur = { arr: g.a.ch, i: 0, parent: C2.cur, owner: g.a, node: g }; break; }
      case ')': {
        var o = C2.cur.node;
        if (o && o.t === 'f' && C2.cur.owner === o.n) { C2.cur = { arr: o.d.ch, i: 0, parent: C2.cur.parent, owner: o.d, node: o }; break; }
        if (o && o.t === 'r' && C2.cur.owner === o.idx) { C2.cur = { arr: o.a.ch, i: 0, parent: C2.cur.parent, owner: o.a, node: o }; break; }
        if (o && (o.name === 'ncr' || o.name === 'npr') && C2.cur.owner === o.a) { C2.cur = { arr: o.a2.ch, i: 0, parent: C2.cur.parent, owner: o.a2, node: o }; break; }
        if (C2.cur.parent) c2Exit();
        break;
      }
      case '/': case '*': case '+': case '-': c2Op(a); break;
      case '.': c2Digit('.'); break;
      default: if (/^[0-9]$/.test(a)) c2Digit(a);
    }
    c2Paint();
  }

  function renderCalc2() {
    digitHindi = calcDigitsHindi();
    if (!C2.top) c2Reset();
    C2.hist = store.get('elamer.calc2.hist', []) || [];
    var mv = store.get('elamer.calc2.deg', null);
    if (mv === true || mv === false) C2.deg = mv;
    var keys = C2_KEYS.map(function (k) {
      var cls = 'c2__k' + (k[4] ? ' c2__k--' + k[4].replace(' ', ' c2__k--') : '');
      var sh = k[2] ? '<span class="c2__shiftlbl" data-shiftlbl="' + esc(k[2]) + '">' + esc(k[2]) + '</span>' : '';
      return '<button class="' + cls + '" data-c2="' + esc(k[1]) + '" data-c2s="' + esc(k[3] || '') + '">' + sh + '<span class="c2__lbl">' + esc(k[0]) + '</span></button>';
    }).join('');
    var html = hubHead('آلة حاسبة علمية', 'شاشة طبيعية — كسور وأسس وجذور', '#/');
    html += '<div class="c2">' +
      '<div class="c2__screen">' +
        '<div class="c2__status"><span id="c2Shift" class="c2__st">S</span><span id="c2Alpha" class="c2__st">A</span>' +
          '<span id="c2Mode" class="c2__mode">D</span><span id="c2Mem" class="c2__mem">M:0</span></div>' +
        '<div class="c2__in" id="c2In" dir="ltr"></div>' +
        '<div class="c2__res" id="c2Res" dir="ltr"></div>' +
      '</div>' +
      '<div class="c2__keys">' + keys + '</div>' +
      '<div class="grouphead">آخر العمليات</div><div class="c2__hist" id="c2HistList"></div>' +
      '</div>' + footer();
    app.innerHTML = html;
    document.title = 'آلة حاسبة علمية · مستر عامر';
    c2Paint();
    var box = document.getElementById('c2HistList');
    if (box) box.innerHTML = (C2.hist || []).map(function (it, k) {
      return '<button class="c2__hi" data-c2hist="' + k + '"><span class="c2__hx">' + it.h + '</span><span class="c2__hv">= ' + esc(c2Fmt(it.v)) + '</span></button>';
    }).join('') || '<div class="calc__empty">لسه مفيش عمليات</div>';
    app.querySelectorAll('[data-c2]').forEach(function (b) {
      b.addEventListener('click', function () {
        var shiftAction = b.getAttribute('data-c2s');
        var act = (C2.shift && shiftAction) ? shiftAction : b.getAttribute('data-c2');
        if (act === 'mode') store.set('elamer.calc2.deg', C2.deg);
        c2Do(act);
        store.set('elamer.calc2.deg', C2.deg);
        if (C2.hist && C2.hist.length) store.set('elamer.calc2.hist', C2.hist);
      });
    });
    var hb = document.getElementById('c2HistList');
    if (hb) hb.addEventListener('click', function (ev) {
      var t = ev.target.closest ? ev.target.closest('[data-c2hist]') : null;
      if (!t) return;
      var it = C2.hist[+t.getAttribute('data-c2hist')];
      if (!it) return;
      c2Reset();
      C2.top.ch = [{ t: 'd', v: c2Fmt(it.v) }];
      C2.cur = { arr: C2.top.ch, i: 1, parent: null };
      c2Paint();
    });
    bindChrome();
  }

  function renderCalc() {
    digitHindi = calcDigitsHindi();
    CALC.mem = store.get('elamer.calc.mem', 0) || 0;
    var dv = store.get('elamer.calc.deg', null);
    if (dv === true || dv === false) CALC.deg = dv;
    CALC.hist = store.get('elamer.calc.hist', []) || [];
    var sci = [['sin(', 'sin'], ['cos(', 'cos'], ['tan(', 'tan'], ['ln(', 'ln'], ['log(', 'log'],
      ['asin(', 'sin⁻¹'], ['acos(', 'cos⁻¹'], ['atan(', 'tan⁻¹'], ['sqrt(', '√'], ['^', 'xʸ'],
      ['π', 'π'], ['e', 'e'], ['^2', 'x²'], ['INV', '1/x'], ['%', '%'],
      ['(', '('], [')', ')'], ['!', 'n!'], ['C', 'C'], ['B', 'حذف']];
    var pad = ['7', '8', '9', '÷', '4', '5', '6', '×', '1', '2', '3', '−', '0', '.', '=', '+'];
    var html = hubHead('آلة حاسبة', 'علمية — جذر، أس، لوغاريتم، مثلثات، ذاكرة', '#/');
    html += '<div class="calc">' +
      '<div class="calc__disp"><div class="calc__exp" id="calcExp" dir="ltr"></div>' +
      '<div class="calc__res" id="calcRes" dir="ltr">0</div>' +
      '<div class="calc__meta">M: <b id="calcMem">0</b> · <span id="calcMode">DEG</span></div></div>' +
      '<div class="calc__sci">' + sci.map(function (k) {
        return '<button class="calc__k calc__k--sci" data-ck="' + esc(k[0]) + '">' + esc(k[1]) + '</button>';
      }).join('') + '</div>' +
      '<div class="calc__pad">' + pad.map(function (k) {
        return '<button class="calc__k' + (k === '=' ? ' calc__k--eq' : '') + '" data-ck="' + esc(k) + '">' + esc(k) + '</button>';
      }).join('') + '</div>' +
      '<div class="calc__row">' +
        '<button class="calc__k calc__k--sm" data-ck="M+">M+</button>' +
        '<button class="calc__k calc__k--sm" data-ck="M-">M−</button>' +
        '<button class="calc__k calc__k--sm" data-ck="MR">MR</button>' +
        '<button class="calc__k calc__k--sm" data-ck="MC">MC</button>' +
        '<button class="calc__k calc__k--sm" data-ck="DEG" id="calcModeBtn">DEG/RAD</button>' +
        '<button class="calc__k calc__k--sm" data-ck="DIG" id="calcDig">123</button>' +
        '<button class="calc__k calc__k--sm" data-ck="COPY">نسخ</button>' +
      '</div>' +
      '<div class="grouphead">آخر العمليات</div><div class="calc__hist" id="calcHist"></div>' +
      '</div>' + footer();
    app.innerHTML = html;
    document.title = 'آلة حاسبة · مستر عامر';
    calcHistRender();
    calcRefresh();
    app.querySelectorAll('[data-ck]').forEach(function (b) {
      b.addEventListener('click', function () { calcKey(b.getAttribute('data-ck')); });
    });
    var hb = document.getElementById('calcHist');
    if (hb) hb.addEventListener('click', function (ev) {
      var t = ev.target.closest ? ev.target.closest('[data-chist]') : null;
      if (!t) return;
      var it = CALC.hist[+t.getAttribute('data-chist')];
      if (!it) return;
      CALC.expr += it.r;
      calcRefresh();
    });
    bindChrome();
  }

  function renderTools() {
    digitHindi = false;
    function group(title, items) {
      return '<div class="grouphead">' + esc(title) + '</div><div class="study-shortcuts">' +
        items.map(function (it) { return '<a class="btn' + (it[2] ? ' btn--gold' : '') + '" href="' + it[1] + '">' + esc(it[0]) + '</a>'; }).join('') +
        '</div>';
    }
    var html = hubHead('أدوات', 'كل الامتحانات والتدريبات والأدوات', '#/');
    html += '<div class="grouphead">التطبيق</div><div class="study-shortcuts">' +
      '<button class="btn" id="installBtn2" type="button">تثبيت التطبيق على الشاشة الرئيسية</button>' +
      '</div>';
    html += group('أدوات سريعة', [
      ['حل أي مسألة خطوة بخطوة', '#/solve'],
      ['آلة حاسبة علمية', '#/calc'],
      ['السبورة', '#/wb']
    ]);
    html += group('تدريب ومراجعة', [
      ['امتحان ٥ دقايق', '#/five'],
      ['راجع اللي نسيت', '#/review'],
      ['خريطة المنهج', '#/map'],
      ['امتحان تدريب بالوقت', '#/gov', 1],
      ['امتحان زي الوزارة', '#/wazari', 1],
      ['مراجعة ليلة الامتحان', '#/night', 1],
      ['امتحان ورقي بالـQR', '#/paper'],
      ['تحدي فصل ضد فصل', '#/vs'],
      ['تحدي الأسبوع', '#/week'],
      ['مسابقة الشهر', '#/contest'],
      ['بطاقات القوانين', '#/cards'],
      ['لوحة الشرف', '#/board']
    ]);
    html += group('متابعة مستواك', [
      ['تقدّمي', '#/progress'],
      ['دفتر أخطائي', '#/mistakes'],
      ['مساري الشخصي', '#/path'],
      ['تقرير ولي الأمر', '#/parent'],
      ['خطة المذاكرة', '#/study']
    ]);
    html += group('ملفات وبنوك أسئلة', [
      ['بنك أسئلة الأزهر', '#/azhar'],
      ['كروت QR للطبع', '#/qr']
    ]);
    html += group('للمدرس', [
      ['وضع المدرس', '#/t', 1],
      ['السبورة', '#/wb'],
      ['تحليل الفصل', '#/classan']
    ]);
    html += group('عن التطبيق', [
      ['كود دعوة صديق', '#/invite'],
      ['عن المستر', '/el-amer/about/']
    ]);
    html += footer();
    app.innerHTML = html;
    document.title = 'أدوات · مستر عامر';
    bindChrome();
  }

  function sectionsFor(g) {
    return SECTIONS.filter(function (s) {
      return s.id !== 'baccalaureate' || docsIn(g.id, s.id).length > 0;
    });
  }

  function docRow(d, extra) {
    var g = gradeById[d.grade] || {};
    var s = sectionById[d.section] || {};
    var meta = [];
    if (d.pages) meta.push(ar(d.pages) + ' صفحة');
    if (d.size) meta.push(fmtSize(d.size));
    if (d.version) meta.push('نسخة ' + ar(String(d.version).replace(/^v/i, '')));
    if (d.notice) meta.push(d.notice);
    if (extra) meta.push(extra);
    return '<a class="doc" href="#/v/' + d.id + '">' +
      '<span class="doc__icon">PDF</span>' +
      '<span class="doc__text"><strong>' + esc(d.title) + '</strong>' +
      '<small>' + esc(meta.join(' · ') || g.name || '') + '</small></span>' +
      (!d.file && d.src ? '<span class="pill">' + esc(d.sourceShort || 'موقع الوزارة') + '</span>' : d.demo ? '<span class="pill">نموذج</span>' : '<span class="chev">' + ICONS.chev + '</span>') +
      '</a>';
  }

  function renderGrade(gradeId) {
    var g = gradeById[gradeId];
    if (!g) { location.hash = '#/'; return; }
    digitHindi = isHiGradeId(g.id);
    var html = subbar(g.name, 'اختار القسم', '#/');
    /* v385: عدّاد امتحانات نصف العام — يوم الرياضيات لكل صف على الجدول الرسمي (٢٠٢٧).
       تالتة ثانوي ملهاش امتحان نصف عام، فمفيش عدّاد ليها. */
    var EXAM_CAL = {
      p3: { math: [2027, 0, 20], day: 'الأربعاء ٢٠ يناير ٢٠٢٧', note: '' },
      s1: { math: [2027, 0, 13], day: 'الأربعاء ١٣ يناير ٢٠٢٧', note: 'امتحانات نصف العام بتبدأ السبت ٩ يناير · الرياضيات (تعليم عام)', azhar: 'الجبر وحساب المثلثات ٣١ ديسمبر · الهندسة ٦ يناير' },
      s2: { math: [2027, 0, 10], day: 'الأحد ١٠ يناير ٢٠٢٧', note: 'امتحانات نصف العام بتبدأ السبت ٩ يناير · تعليم عام: التطبيقية للعلمي والعامة للأدبي · البكالوريا: جدولها بيطلع من المدرسة', azhar: 'من ٣١ ديسمبر' }
    };
    if (g.id === 's1' || g.id === 's2') html += promoNew(g.id);
    if (EXAM_CAL[g.id]) {
      var ec = EXAM_CAL[g.id];
      var nowMs = Date.now();
      var endMs = new Date(ec.math[0], ec.math[1], ec.math[2], 23, 59, 59).getTime();
      if (nowMs <= endMs) {
        var left = Math.ceil((new Date(ec.math[0], ec.math[1], ec.math[2]).getTime() - new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate()).getTime()) / 86400000);
        var leftTxt = left > 1 ? ('فاضل ' + ar(left) + ' يوم') : (left === 1 ? 'فاضل يوم واحد' : 'الامتحان النهاردة');
        html += '<div class="examcount">' +
          '<span class="examcount__tag">امتحان الرياضيات</span>' +
          '<b class="examcount__day">' + ec.day + '</b>' +
          '<span class="examcount__left">' + leftTxt + '</span>' +
          (ec.note ? '<span class="examcount__note">' + ec.note + '</span>' : '') +
          (ec.azhar ? '<span class="examcount__azhar">أزهر: ' + ec.azhar + '</span>' : '') +
        '</div>';
      }
    }
    if (g.note) html += '<div class="note note--tight">' + esc(g.note) + '</div>';
    html += '<div class="list" style="padding-top:' + (g.note ? '10px' : '14px') + '">';
    EXAMS.loadIndex();
    sectionsFor(g).forEach(function (s) {
      var n = docsIn(g.id, s.id).length;
      var examNote = '';
      if (s.id === 'exams' && EXAMS.ready) {
        var mineEx = EXAMS.list.filter(function (x) { return x.grade === g.id; });
        if (mineEx.length) {
          var qs = 0;
          mineEx.forEach(function (x) { qs += (+x.count || 0); });
          examNote = mineEx.length === 1
            ? 'امتحان واحد · ' + ar(qs) + ' سؤال'
            : ar(mineEx.length) + ' امتحانات · ' + ar(qs) + ' سؤال';
        }
      }
      html += '<a class="sec sec--' + s.tone + '" href="#/g/' + g.id + '/' + s.id + '">' +
        '<span class="sec__icon">' + ICONS[s.icon] + '</span>' +
        '<span class="sec__text"><strong>' + esc(s.name) + '</strong>' +
        '<small>' + esc(s.hint) + ' · ' + (examNote || (n ? ar(n) + ' ملف' : 'لسه فاضي')) + '</small></span>' +
        '<span class="chev">' + ICONS.chev + '</span></a>';
    });
    html += '</div>';
    html += '<div class="study-shortcuts"><button class="btn btn--gold" id="gradeShare" type="button">شارك الصف على واتساب</button></div>';
    html += '<div class="note">المكتبة بتتحدّث أول بأول: أي ملف جديد بيتضاف للصف ده بيظهر لكل الطلاب على طول من غير تحديث للتطبيق.</div>';
    html += footer();
    app.innerHTML = html;
    document.title = 'رياضيات ' + g.name + ' الترم الأول · مستر عامر';
    var shareG = document.getElementById('gradeShare');
    if (shareG) shareG.addEventListener('click', function () {
      shareWhatsApp('رياضيات ' + g.name + ' — الترم الأول: شرح مستر عامر، مذكرات، وامتحانات تفاعلية بحل ودرجة على طول 👇\n' +
        location.origin + location.pathname + '#/g/' + g.id);
    });
    track('فتح صف', { grade: g.id });
  }

  function renderSection(gradeId, sectionId) {
    /* التلخيصات بقت جوه المراجعات — الروابط القديمة بتتحوّل بدل ما تدي 404 */
    if (sectionId === 'summaries') { location.replace('#/g/' + gradeId + '/reviews'); return; }
    var g = gradeById[gradeId], s = sectionById[sectionId];
    if (!g || !s) { location.hash = '#/'; return; }
    digitHindi = isHiGradeId(g.id);
    if (s.id === 'exams') { renderExamSection(g); return; }
    var docs = docsIn(g.id, s.id);
    var html = subbar(s.name, g.name, '#/g/' + g.id);
    if (docs.length) {
      var groups = [];
      docs.forEach(function (d) {
        var key = d.group || '_';
        var g2 = null;
        for (var i = 0; i < groups.length; i++) { if (groups[i].key === key) { g2 = groups[i]; break; } }
        if (!g2) { g2 = { key: key, label: d.groupLabel || '', items: [] }; groups.push(g2); }
        g2.items.push(d);
      });
      var multi = groups.length > 1;
      html += '<div style="padding-top:14px">';
      groups.forEach(function (grp) {
        if (multi && grp.label) {
          html += '<div class="subhead">' + esc(grp.label) + ' · ' + ar(grp.items.length) + '</div>';
        }
        html += '<div class="list">';
        grp.items.forEach(function (d) { html += docRow(d); });
        html += '</div>';
      });
      html += '</div>';
    } else {
      html += '<div class="empty" style="margin-top:16px">' +
        '<div class="empty__icon">' + ICONS.folder + '</div>' +
        '<strong>لسه مفيش ملفات هنا</strong>' +
        '<p>' + esc(EMPTY_COPY[s.id] || '') + '</p></div>';
    }
    if (docs.length) {
      var hasLocal = docs.some(function (d) { return !!d.file; });
      var hasExternal = docs.some(function (d) { return !d.file && !!d.src; });
      html += '<div class="note">' + (hasLocal && hasExternal
        ? 'مذكرات العامر بتتفتح جوه التطبيق وتقدر تحفظها من غير نت. كتب الوزارة بتتفتح من المصدر الرسمي في تاب جديد.'
        : hasLocal
        ? 'الملفات بتتحمّل <b>أول ما تفتحها بس</b>، مش كلها مرة واحدة، وبعد كده تفتح أوفلاين.'
        : 'الكتب دي بتتفتح من <b>موقع الوزارة الرسمي</b> في تاب جديد.') + '</div>';
    }
    html += footer();
    app.innerHTML = html;
    document.title = s.name + ' · رياضيات ' + g.name + ' الترم الأول · مستر عامر';
    track('فتح قسم', { grade: g.id, section: s.id });
  }

  /* ---------------- search ---------------- */
  var AR_DIGITS = '\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669';
  var TASHKEEL = /[\u064B-\u0652\u0670\u0653-\u0655\u0640]/g;

  function normAr(str) {
    var t = String(str || '');
    t = t.replace(TASHKEEL, '');
    t = t.replace(/[\u0623\u0625\u0622\u0671]/g, '\u0627');
    t = t.replace(/\u0649/g, '\u064A').replace(/\u0626/g, '\u064A');
    t = t.replace(/\u0629/g, '\u0647').replace(/\u0624/g, '\u0648');
    t = t.replace(/[\u0660-\u0669]/g, function (c) { return String(AR_DIGITS.indexOf(c)); });
    t = t.replace(/[\u200C-\u200F\u202A-\u202E]/g, '');
    t = t.replace(/\s+/g, ' ').trim().toLowerCase();
    return t;
  }

  var SIDX = null;
  function searchIndex() {
    if (SIDX) return SIDX;
    SIDX = [];
    D.docs.forEach(function (d) {
      var g = gradeById[d.grade] || {}, s = sectionById[d.section] || {};
      SIDX.push({
        kind: 'doc', ref: d,
        hay: normAr([d.title, d.groupLabel || '', g.name, s.name].join(' '))
      });
    });
    (window.ELAMER_LESSONS || []).forEach(function (l) {
      var lg = gradeById[l.grade] || {};
      SIDX.push({
        kind: 'lesson', ref: l,
        hay: normAr([l.title, l.unit || '', lg.name, 'شرح', 'درس', (window.ELAMER_LSEARCH || {})[l.id] || ''].join(' '))
      });
    });
    (EXAMS.list || []).forEach(function (x) {
      var g = gradeById[x.grade] || {};
      SIDX.push({
        kind: 'exam', ref: x,
        hay: normAr([x.title, g.name, 'امتحان', 'اختبار', 'تفاعلي'].join(' '))
      });
    });
    return SIDX;
  }

  function examRow(x) {
    var g = gradeById[x.grade] || {};
    var r = examResults()[x.id];
    return '<a class="doc doc--exam" href="#/x/' + esc(x.id) + '">' +
      '<span class="doc__icon doc__icon--exam">' + ICONS.exam + '</span>' +
      '<span class="doc__text"><strong>' + esc(x.title) + '</strong>' +
      '<small>' + esc(g.name || '') + ' · ' + ar(x.count || 0) + ' سؤال' + (r ? ' · آخر نتيجة ' + ar(r.score) + ' من ' + ar(r.total) : '') + '</small></span>' +
      '<span class="chev">' + ICONS.chev + '</span></a>';
  }

  function lessonRow(l) {
    var g = gradeById[l.grade] || {};
    return '<a class="doc" href="' + esc('.' + l.path) + '">' +
      '<span class="doc__icon doc__icon--lesson">' + ICONS.book + '</span>' +
      '<span class="doc__text"><strong>' + esc(l.title) + '</strong>' +
      '<small>' + esc([g.name, l.unit].filter(Boolean).join(' · ')) + '</small></span>' +
      '<span class="chev">' + ICONS.chev + '</span></a>';
  }

  function wireHome() {
    var q = document.getElementById('q');
    var clear = document.getElementById('qClear');
    var box = document.getElementById('searchResults');
    if (!q || !box) return;

    /* كلام الشرح بيتحمّل أول ما الطالب يبدأ يكتب — مش مع كل فتح للتطبيق */
    var lsearchBusy = false;
    function loadLessonText() {
      if (window.ELAMER_LSEARCH || lsearchBusy) return;
      lsearchBusy = true;
      var sc = document.createElement('script');
      sc.src = 'data/lsearch.js';
      sc.onload = function () { SIDX = null; run(); };
      sc.onerror = function () { lsearchBusy = false; };
      document.body.appendChild(sc);
    }

    function run() {
      var term = q.value.trim();
      clear.hidden = !term;
      if (term) loadLessonText();
      var head = document.getElementById('recentHead');
      var list = document.getElementById('recentList');
      if (!term) {
        box.innerHTML = '';
        if (head) head.hidden = false;
        if (list) list.hidden = false;
        return;
      }
      if (head) head.hidden = true;
      if (list) list.hidden = true;
      var words = normAr(term).split(' ').filter(Boolean);
      var hits = searchIndex().filter(function (it) {
        return words.every(function (w) { return it.hay.indexOf(w) !== -1; });
      });
      /* لو مفيش نتيجة بالكلمات كلها: جرّب أقرب نتايج (نص الكلمات أو أكتر) قبل ما نقول مفيش */
      var loose = false;
      if (!hits.length && words.length > 1) {
        var need = Math.max(1, Math.ceil(words.length * 0.6));
        hits = searchIndex().filter(function (it) {
          var n = 0;
          for (var i = 0; i < words.length; i++) if (it.hay.indexOf(words[i]) !== -1) n++;
          return n >= need;
        });
        loose = hits.length > 0;
      }
      if (!hits.length) {
        box.innerHTML = '<div class="empty" style="margin-top:12px"><div class="empty__icon">' + ICONS.folder +
          '</div><strong>مفيش نتايج</strong><p>جرّب اسم الصف أو اسم القسم أو اسم المذكرة، زي «تالتة إعدادي» أو «تلخيصات» أو «امتحانات».</p></div>';
        return;
      }
      var docs = hits.filter(function (h) { return h.kind === 'doc'; });
      var exams = hits.filter(function (h) { return h.kind === 'exam'; });
      var lessons = hits.filter(function (h) { return h.kind === 'lesson'; });
      var html = loose ? '<p class="note" style="margin:10px 0 0">مفيش نتايج بالكلمات كلها — دي أقرب نتايج.</p>' : '';
      if (lessons.length) {
        html += '<div class="grouphead">شرح الدروس · ' + ar(lessons.length) + '</div><div class="list">' +
          lessons.map(function (h) { return lessonRow(h.ref); }).join('') + '</div>';
      }
      if (docs.length) {
        html += '<div class="grouphead">ملفات · ' + ar(docs.length) + '</div><div class="list">' +
          docs.map(function (h) {
            var d = h.ref, gg = gradeById[d.grade] || {}, ss = sectionById[d.section] || {};
            return docRow(d, gg.name + ' · ' + ss.short);
          }).join('') + '</div>';
      }
      if (exams.length) {
        html += '<div class="grouphead">امتحانات تفاعلية · ' + ar(exams.length) + '</div><div class="list">' +
          exams.map(function (h) { return examRow(h.ref); }).join('') + '</div>';
      }
      box.innerHTML = html;
    }
    q.addEventListener('input', run);
    clear.addEventListener('click', function () { q.value = ''; q.focus(); run(); });
  }

  /* ---------------- viewer ---------------- */
  var V = { pdf: null, doc: null, page: 1, total: 0, zoom: 1, task: null, lib: null, token: 0, off: null };

  function openExternal(d, g, s) {
    digitHindi = !!(g && isHiGradeId(g.id));
    document.body.classList.add('viewer-open');
    app.innerHTML = '' +
      '<div class="viewer">' +
        '<div class="viewer__bar">' +
          '<button type="button" id="vBack" aria-label="رجوع">' + ICONS.back + '</button>' +
          '<div class="viewer__title">' + esc(d.title) + '<small>' + esc(g.name + ' · ' + s.name) + '</small></div>' +
          '<span style="width:38px"></span>' +
        '</div>' +
        '<div class="extcard">' +
          '<span class="doc__icon">PDF</span>' +
          (d.sourceShort
            ? '<h2>الملف ده على ' + esc(d.sourceShort) + '</h2>' +
              '<p>الرابط ده بيوديك على الصفحة الرسمية للجهة اللي منزّلة الملف، والتطبيق بيفتحه من هناك على طول. هيتفتح في تاب جديد.</p>'
            : '<h2>الكتاب ده على موقع الوزارة</h2>' +
              '<p>وزارة التربية والتعليم منزّلة الكتاب على موقعها الرسمي، والتطبيق بيفتحه من هناك على طول عشان يفضل محدّث. هيتفتح في تاب جديد.</p>') +
          (d.pages ? '<p class="extmeta">' + ar(d.pages) + ' صفحة' + (d.size ? ' · ' + fmtSize(d.size) : '') + '</p>' : '') +
          '<a class="btn btn--gold btn--block" href="' + esc(d.src) + '" target="_blank" rel="noopener">افتح الملف من ' + esc(d.sourceShort || 'موقع الوزارة') + '</a>' +
        '</div>' +
      '</div>';
    document.getElementById('vBack').addEventListener('click', function () {
      closeViewer();
      location.hash = d.grade === 'drop' ? '#/' : '#/g/' + d.grade + '/' + d.section;
    });
    document.title = d.title + ' · مستر عامر';
  }

  function openViewer(docId) {
    var d = docById[docId];
    if (!d) { location.hash = '#/'; return; }
    var g = gradeById[d.grade] || {}, s = sectionById[d.section] || {};
    if (!d.file && d.src) { openExternal(d, g, s); return; }
    digitHindi = isHiGradeId(d.grade);
    document.body.classList.add('viewer-open');
    app.innerHTML = '' +
      '<div class="viewer">' +
        '<div class="viewer__bar">' +
          '<button type="button" id="vBack" aria-label="رجوع">' + ICONS.back + '</button>' +
          '<div class="viewer__title">' + esc(d.title) + '<small>' + esc(g.name + ' · ' + s.name) + '</small></div>' +
          '<a id="vOpen" href="' + esc(d.src || d.file) + '" target="_blank" rel="noopener" aria-label="فتح الملف الأصلي">' + ICONS.open + '</a>' +
        '</div>' +
        '<div class="viewer__progress"><i id="vProg"></i></div>' +
        '<div class="vbar" id="vBar"><span class="vbar__state" id="vState">بيتأكد من النسخة المحفوظة…</span>' +
          '<button class="vbar__btn" id="vSave" type="button" hidden>حمّل للاستخدام من غير نت</button>' +
          '<button class="vbar__btn vbar__btn--off" id="vDrop" type="button" hidden>امسح المحفوظ</button>' +
        '</div>' +
        '<div class="viewer__stage" id="vStage">' +
          '<canvas id="vCanvas"></canvas>' +
          '<div class="spinner" id="vSpin"><i></i><span>بيفتح الملف…' + (d.size ? ' ' + fmtSize(d.size) : '') + '</span></div>' +
        '</div>' +
        '<div class="viewer__bottom">' +
          '<button class="nav-btn" id="vPrev" type="button">السابق</button>' +
          '<div class="pager"><span>صفحة</span><input id="vPage" inputmode="numeric" value="1"><span id="vTotal">من 1</span></div>' +
          '<button class="nav-btn" id="vNext" type="button">التالي</button>' +
          '<div class="zoom"><button id="vZoomOut" type="button" aria-label="تصغير">−</button><button id="vZoomIn" type="button" aria-label="تكبير">+</button></div>' +
        '</div>' +
      '</div>';

    V.doc = d; V.page = 1; V.total = 0; V.zoom = 1; V.pdf = null;
    track('فتح مذكرة', { title: d.title, grade: d.grade, section: d.section });
    var saved = store.get('elamer.pages', {})[d.id];
    document.title = d.title + ' · مستر عامر';

    document.getElementById('vBack').addEventListener('click', function () {
      closeViewer();
      location.hash = d.grade === 'drop' ? '#/' : '#/g/' + d.grade + '/' + d.section;
    });
    document.getElementById('vPrev').addEventListener('click', function () { goPage(-1); });
    document.getElementById('vNext').addEventListener('click', function () { goPage(1); });
    document.getElementById('vZoomIn').addEventListener('click', function () { setZoom(0.25); });
    document.getElementById('vZoomOut').addEventListener('click', function () { setZoom(-0.25); });
    var pi = document.getElementById('vPage');
    pi.addEventListener('change', function () {
      var n = parseInt(String(pi.value).replace(/[0-9]/g, function (c) { return AR.indexOf(c); }), 10);
      if (n >= 1 && n <= V.total) { V.page = n; draw(); }
      else { pi.value = V.page; }
    });

    var sx = 0, sy = 0;
    var stage = document.getElementById('vStage');
    stage.addEventListener('touchstart', function (e) {
      if (e.touches.length !== 1) return;
      sx = e.touches[0].clientX; sy = e.touches[0].clientY;
    }, { passive: true });
    stage.addEventListener('touchend', function (e) {
      if (e.touches.length) return;
      var t = e.changedTouches[0];
      var dx = t.clientX - sx, dy = t.clientY - sy;
      if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) goPage(dx < 0 ? 1 : -1);
    }, { passive: true });

    setTimeout(function () {
      var spin = document.getElementById('vSpin');
      if (!spin || spin.hidden) return;
      if (spin.querySelector('.viewer__alt')) return;
      var a = document.createElement('a');
      a.className = 'viewer__alt';
      a.href = d.file;
      a.target = '_blank';
      a.rel = 'noopener';
      a.textContent = 'الملف بطيء في الفتح؟ افتحه في تاب جديد';
      spin.appendChild(a);
    }, 7000);

    function updateBar(saved) {
      var st = document.getElementById('vState');
      var save = document.getElementById('vSave');
      var drop = document.getElementById('vDrop');
      if (!st || !save || !drop) return;
      if (saved) {
        st.textContent = 'محفوظ للأوفلاين على تليفونك';
        st.className = 'vbar__state vbar__state--ok';
        save.hidden = true;
        drop.hidden = false;
      } else {
        st.textContent = d.size ? ('مش محفوظ · ' + fmtSize(d.size)) : 'مش محفوظ للأوفلاين';
        st.className = 'vbar__state';
        save.hidden = false;
        drop.hidden = true;
      }
    }

    V.ready = isSaved(d).then(function (saved) { V.saved = saved; updateBar(saved); });

    document.getElementById('vSave').addEventListener('click', function () {
      var btn = this;
      if (OFF.busy) return;
      OFF.busy = true;
      btn.disabled = true;
      btn.textContent = 'بيحمّل… 0%';
      saveForOffline(d, function (p) { btn.textContent = 'بيحمّل… ' + p + '%'; })
        .then(function () { OFF.busy = false; btn.disabled = false; V.saved = true; updateBar(true); toast('الملف اتخزن — هيفتح من غير نت'); })
        .catch(function () { OFF.busy = false; btn.disabled = false; btn.textContent = 'حمّل للاستخدام من غير نت'; toast('التحميل ما كملش، جرّب تاني'); });
    });

    document.getElementById('vDrop').addEventListener('click', function () {
      var btn = this;
      btn.disabled = true;
      dropSaved(d).then(function () { btn.disabled = false; V.saved = false; updateBar(false); toast('اتمسح المحفوظ'); });
    });

    loadLib(function (err) {
      if (err) { fail('مش قادر يفتح العارض على الجهاز ده'); return; }
      /* الملفات الكبيرة: نجيب أول صفحة بس ونكمل باقي الصفحات وقت الحاجة
         (النت على الموبايل بيبقى بطيء، والملف 60 ميجا كان بيخلي الشاشة فاضية دقايق) */
      V.ready.then(function () {
      /* v377: بنقرا الملف على أجزاء (range) لكل الملفات مش الكبيرة بس —
         كده أول صفحة بتظهر بعد أول جزء (~١٣٠ كيلو) بدل ما نستنى الملف كله ٣ ميجا. */
      function openTask(streaming) {
        if (V.saved) return V.lib.getDocument({ url: fileUrl(d) });
        if (streaming) return V.lib.getDocument({ url: fileUrl(d), disableAutoFetch: true, disableStream: false, rangeChunkSize: 131072 });
        return V.lib.getDocument({ url: fileUrl(d), disableAutoFetch: false });
      }
      var task = openTask(true);
      V.task = task;
      task.onProgress = function (p) {
        var spin = document.getElementById('vSpin');
        if (!spin || spin.hidden || !p || !p.total) return;
        var txt = spin.querySelector('span');
        if (txt) txt.textContent = 'بيحمّل الملف… ' + ar(Math.min(100, Math.round(p.loaded / p.total * 100))) + '%';
      };
      var slowHint = setTimeout(function () {
        var spin = document.getElementById('vSpin');
        if (!spin || spin.hidden) return;
        var txt = spin.querySelector('span');
        if (txt && !/بطيء/.test(txt.textContent)) txt.textContent = txt.textContent + ' · النت بطيء، بيكمّل…';
      }, 9000);
      var retried = false;
      var watchdog = setTimeout(function () {
        if (V.pdf || retried) return;
        retried = true;
        try { V.task.cancel(); } catch (e) {}
        var t2 = openTask(false);
        V.task = t2;
        t2.promise.then(function (pdf) {
          clearTimeout(slowHint); clearTimeout(watchdog);
          V.pdf = pdf; V.total = pdf.numPages;
          document.getElementById('vTotal').textContent = 'من ' + ar(V.total);
          V.page = Math.min(Math.max(1, saved || 1), V.total);
          draw();
        }).catch(function () { fail('الملف مش عارف يكمل تحميل'); });
      }, 25000);
      task.promise.then(function (pdf) {
        clearTimeout(slowHint); clearTimeout(watchdog);
        V.pdf = pdf; V.total = pdf.numPages;
        /* الملفات الصغيرة بتتحفظ لوحدها أول ما تفتح (من غير ما نزعّج الطالب) */
        if (!V.saved && (d.size || 0) > 0 && d.size <= 2 * 1024 * 1024 && navigator.onLine !== false) {
          saveForOffline(d).then(function () { V.saved = true; updateBar(true); }).catch(function () {});
        }
        document.getElementById('vTotal').textContent = 'من ' + ar(V.total);
        V.page = Math.min(Math.max(1, saved || 1), V.total);
        draw();
      }).catch(function () { fail('الملف مش موجود أو حصلت مشكلة في تحميله'); });
      });
    });

    function fail(msg) {
      var spin = document.getElementById('vSpin');
      if (spin) spin.innerHTML = '<span>' + esc(msg) + ' · جرّب «فتح الملف الأصلي» فوق.</span>';
    }
  }

  function closeViewer() {
    document.body.classList.remove('viewer-open');
    if (V.task) { try { V.task.cancel(); } catch (e) {} V.task = null; }
    if (V.pdf) { try { V.pdf.destroy(); } catch (e) {} V.pdf = null; }
    V.doc = null;
  }

  function loadLib(cb) {
    if (V.lib) return cb();
    if (!window.pdfjsLib) {
      var s = document.createElement('script');
      s.src = 'vendor/pdf.min.js';
      s.onload = function () {
        window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'vendor/pdf.worker.min.js';
        V.lib = window.pdfjsLib;
        cb();
      };
      s.onerror = function () { cb(new Error('lib')); };
      document.head.appendChild(s);
      return;
    }
    V.lib = window.pdfjsLib;
    cb();
  }

  function goPage(delta) {
    if (!V.pdf) return;
    var n = V.page + delta;
    if (n < 1 || n > V.total) return;
    V.page = n;
    draw();
  }

  function setZoom(delta) {
    if (!V.pdf) return;
    V.zoom = Math.min(2.5, Math.max(0.75, +(V.zoom + delta).toFixed(2)));
    draw();
  }

  function draw() {
    if (!V.pdf || !V.doc) return;
    var canvas = document.getElementById('vCanvas');
    var stage = document.getElementById('vStage');
    var spin = document.getElementById('vSpin');
    if (!canvas || !stage) return;
    if (spin) spin.hidden = false;

    if (V.task) { try { V.task.cancel(); } catch (e) {} V.task = null; }
    var token = ++V.token;

    V.pdf.getPage(V.page).then(function (page) {
      var availW = Math.max(240, stage.clientWidth - 16);
      var base = page.getViewport({ scale: 1 });
      var fit = availW / base.width;
      var scale = fit * V.zoom;
      var dpr = Math.min(window.devicePixelRatio || 1, 2.5);
      var vp = page.getViewport({ scale: scale * dpr });
      var w = Math.floor(vp.width), h = Math.floor(vp.height);
      /* نرسم الصفحة على كانفس مخفي الأول، وبعدين ننسخها على اللي على الشاشة:
         الرسم مباشرة على كانفس ظاهر بيكسر تشكيل الحروف العربية في كروم */
      if (!V.off) V.off = document.createElement('canvas');
      var off = V.off;
      off.width = w; off.height = h;
      var octx = off.getContext('2d', { alpha: false });
      var task = page.render({ canvasContext: octx, viewport: vp });
      V.task = task;
      return task.promise.then(function () {
        if (token !== V.token) return;
        canvas.width = w;
        canvas.height = h;
        canvas.style.width = Math.floor(w / dpr) + 'px';
        canvas.style.height = Math.floor(h / dpr) + 'px';
        canvas.getContext('2d', { alpha: false }).drawImage(off, 0, 0);
        if (spin) spin.hidden = true;
        var pi = document.getElementById('vPage');
        if (pi) pi.value = ar(V.page);
        var prog = document.getElementById('vProg');
        if (prog) prog.style.width = (V.page / V.total * 100) + '%';
        document.getElementById('vPrev').disabled = V.page <= 1;
        document.getElementById('vNext').disabled = V.page >= V.total;
        var pages = store.get('elamer.pages', {});
        pages[V.doc.id] = V.page;
        store.set('elamer.pages', pages);
        var recent = store.get('elamer.recent', []).filter(function (r) { return r.id !== V.doc.id; });
        recent.unshift({ id: V.doc.id, page: V.page, at: Date.now() });
        store.set('elamer.recent', recent.slice(0, 8));
        stage.scrollTop = 0;
      });
    }).catch(function (e) {
      if (e && e.name === 'RenderingCancelledException') return;
    });
  }

  /* ---------------- drop viewer ---------------- */
  function openDropDoc(id) {
    var it = null;
    for (var i = 0; i < DROP.items.length; i++) {
      if (DROP.items[i].id === id) { it = DROP.items[i]; break; }
    }
    if (!it) { location.hash = '#/'; return; }
    var doc = {
      id: 'drop-' + it.id, title: dropTitle(it.name), file: it.url,
      size: it.size, grade: 'drop', section: 'drop'
    };
    gradeById.drop = { id: 'drop', name: 'اللي أنا ضافه' };
    sectionById.drop = { id: 'drop', name: 'من فولدر drop', short: 'drop' };
    docById[doc.id] = doc;
    openViewer(doc.id);
  }

  var STUDY = window.ELAMER_STUDY || {grades:{},titles:{}};
  var STUDY_PLAN = 'elamer.study.plan', STUDY_DONE = 'elamer.study.done';
  var WHATSAPP_PROGRESS = 'https://wa.me/?text=%D9%85%D9%84%D8%AE%D8%B5+%D8%AA%D9%82%D8%AF%D9%85%D9%8A+%D9%81%D9%8A+%D8%A7%D9%84%D8%B1%D9%8A%D8%A7%D8%B6%D9%8A%D8%A7%D8%AA+%7C+%D8%B3%D9%84%D8%B3%D9%84%D8%A9+%D8%A7%D9%84%D8%B9%D8%A7%D9%85%D8%B1';
  var DAY = 86400000;
  function dayString(d) { return d.getFullYear() + '-' + String(d.getMonth()+1).padStart(2,'0') + '-' + String(d.getDate()).padStart(2,'0'); }
  function dayNum(s) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return NaN;
    var d = new Date(s + 'T00:00:00Z');
    return !isNaN(d) && d.toISOString().slice(0,10) === s ? d.getTime()/DAY : NaN;
  }
  function studyDate(n) {
    return new Date(n*DAY).toLocaleDateString('ar-EG', {weekday:'long', month:'long', day:'numeric', timeZone:'UTC'});
  }
  function studyGrades(active) {
    return '<option value="">اختار الصف</option>' + D.grades.map(function(g) {
      return '<option value="'+esc(g.id)+'"'+(g.id===active?' selected':'')+'>'+esc(g.name)+'</option>';
    }).join('');
  }
  function studyDone() { return store.get(STUDY_DONE,{}) || {}; }
  function studyLinks(l) {
    return (l.path ? '<a href="'+esc('.'+l.path)+'">شرح الدرس</a>' : '') + '<a href="#/x/'+esc(l.id)+'">اختبار الدرس</a>';
  }
  function studyLesson(l, done) {
    return '<div class="study-item"><label><input type="checkbox" data-study-lesson="'+esc(l.id)+'"'+(done[l.id]?' checked':'')+'><span>'+esc(l.title)+'</span></label><small>'+esc(l.unit)+'</small><div class="study-links">'+studyLinks(l)+'</div></div>';
  }
  function bindStudyChecks(root) {
    root.addEventListener('change',function(ev) {
      var id=ev.target.getAttribute('data-study-lesson');
      if (!id) return;
      var d=studyDone();
      if (ev.target.checked) d[id]=true; else delete d[id];
      store.set(STUDY_DONE,d);
      if (Boolean(studyDone()[id]) !== ev.target.checked) {ev.target.checked=!ev.target.checked; toast('المتصفح ما قدرش يحفظ التقدم على الجهاز.');}
    });
  }
  function renderStudyPlan() {
    var p = store.get(STUDY_PLAN,{}) || {}, today=dayString(new Date());
    app.innerHTML = subbar('خطة المذاكرة','رياضيات · الترم الأول','#/') +
      '<form id="study-form" class="study-panel"><p>اختار صفّك ومعاد الامتحان. الخطة توزّع دروس الرياضيات من النهارده لحد اليوم اللي قبل الامتحان.</p>' +
      '<div class="study-fields"><label>الصف<select id="study-grade" required>'+studyGrades(p.grade)+'</select></label>'+
      '<label>تاريخ الامتحان<input id="study-date" type="date" required min="'+esc(today)+'" value="'+esc(p.exam || '')+'"></label></div>'+
      '<button class="btn btn--gold" type="submit">اعمل خطة المذاكرة</button> <a class="btn" href="#/week">تحدي الأسبوع</a> <a class="btn" href="#/progress">تقدّمي</a>'+
      '<button class="btn" type="button" id="remindToggle">تنبيه «امتحان النهاردة»: '+(remindOn()?'شغال':'مقفول')+'</button><p id="study-msg" class="study-msg" role="status"></p></form><div id="study-out"></div>'+footer();
    document.title='خطة المذاكرة · مستر عامر';
    var form=document.getElementById('study-form'), output=document.getElementById('study-out'), grade=form.querySelector('select'), date=form.querySelector('input'), msg=document.getElementById('study-msg');
    bindStudyChecks(output);
    function build(g,start,end,expire) {
      output.innerHTML=''; msg.textContent='';
      var lessons=STUDY.grades[g], days=dayNum(end)-dayNum(start), done=studyDone();
      if (!lessons || !lessons.length) { msg.textContent='قائمة دروس الصف ده لسه مش متاحة لخطة المذاكرة.'; return false; }
      if (days < 0 || !Number.isFinite(days)) { msg.textContent='اختار تاريخ النهارده أو تاريخ جاي.'; return false; }
      if (days>365) {msg.textContent='اختار موعد امتحان خلال سنة.'; return false;}
      if (expire) msg.textContent='ميعاد الامتحان اللي حفظته عدى. اختار ميعاد جديد لو حابب تبدأ خطة تانية.';
      var slots=Math.max(1,days), html='<div class="grouphead">'+ar(lessons.length)+' درس · '+ar(slots)+' يوم</div>';
      if (!days) html+='<p class="note">الامتحان النهارده. دي قائمة مراجعة سريعة، ابدأ بالدروس اللي محتاجة وقت أكتر.</p>';
      if (days && lessons.length/slots>5) html+='<p class="note">الوقت ضيق وفيه دروس كتير في اليوم. ابدأ بالدروس اللي محتاج تراجعها أكتر.</p>';
      for(var i=0;i<slots;i++) {
        var a= slots>=lessons.length ? Math.ceil(i*lessons.length/slots) : Math.floor(i*lessons.length/slots);
        var b= slots>=lessons.length ? Math.ceil((i+1)*lessons.length/slots) : Math.floor((i+1)*lessons.length/slots);
        html+='<details class="study-day"'+(i===0 || dayNum(start)+i===dayNum(today)?' open':'')+'><summary>'+esc(studyDate(dayNum(start)+i))+' <small>'+(b>a?ar(b-a)+' درس':'مراجعة')+'</small></summary>'+
          (a===b?'<p>راجع الدروس اللي اتحلت قبل كده، وركّز على الأسئلة اللي غلطت فيها.</p>':lessons.slice(a,b).map(function(l){return studyLesson(l,done);}).join(''))+'</details>';
      }
      output.innerHTML=html; return true;
    }
    form.addEventListener('submit',function(ev){ev.preventDefault(); if(build(grade.value,today,date.value,false)) store.set(STUDY_PLAN,{grade:grade.value,start:today,exam:date.value});});
    if(p.grade && p.start && p.exam) build(p.grade,p.start,p.exam,dayNum(p.exam)<dayNum(today));
  }
  function weekStart(d) {
    var x = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    var back = (x.getDay() + 1) % 7; /* الأسبوع بيبدأ السبت */
    x.setDate(x.getDate() - back);
    return x;
  }
  function weekKey(d) {
    var s = weekStart(d);
    return s.getFullYear() + '-' + ('0' + (s.getMonth() + 1)).slice(-2) + '-' + ('0' + s.getDate()).slice(-2);
  }
  function weekData() {
    var W = store.get('elamer.week', null);
    if (!W || W.w !== weekKey(new Date())) W = { w: weekKey(new Date()), best: {}, tries: 0 };
    W.best = W.best || {};
    return W;
  }
  function weekSaveResult(ex, score, n) {
    var W = weekData();
    W.tries = (W.tries || 0) + 1;
    var prev = W.best[ex.id];
    var pct = n ? score / n : 0;
    if (!prev || pct > prev.score / prev.total) {
      W.best[ex.id] = { score: score, total: n, at: Date.now(), title: cleanExamTitle(ex.title), grade: ex.grade };
    }
    store.set('elamer.week', W);
  }

  function renderWeek() {
    var W = weekData();
    var ids = Object.keys(W.best).sort(function (a, b) {
      var A = W.best[a], B = W.best[b];
      return (B.score / B.total) - (A.score / A.total) || B.at - A.at;
    });
    var bestPct = 0, sumPct = 0;
    ids.forEach(function (id) {
      var r = W.best[id];
      var p = r.total ? Math.round(r.score / r.total * 100) : 0;
      sumPct += p;
      if (p > bestPct) bestPct = p;
    });
    var avg = ids.length ? Math.round(sumPct / ids.length) : 0;
    var html = subbar('تحدي الأسبوع', 'من السبت للجمعة · أفضل نتيجة لكل درس', '#/');
    html += '<div class="week">' +
      '<div class="week__stats">' +
        '<div class="week__stat"><b>' + ar(W.tries || 0) + '</b><span>امتحان محلول</span></div>' +
        '<div class="week__stat"><b>' + ar(ids.length) + '</b><span>درس</span></div>' +
        '<div class="week__stat"><b>' + ar(bestPct) + '%</b><span>أحسن نتيجة</span></div>' +
      '</div>' +
      (ids.length
        ? '<p class="week__lead">متوسط نتايجك الأسبوع ده ' + ar(avg) + '%. كل درس محسوب بأحسن نتيجة ليك، والنتيجة بتتحدث لما تكسر رقمك.</p>'
        : '<p class="week__lead">لسه مفيش نتايج الأسبوع ده. حل أي امتحان وهيبان هنا على طول، وأحسن نتيجة لكل درس هي اللي بتتحسب.</p>') +
      '</div>';
    if (ids.length) {
      html += '<div class="list">' + ids.map(function (id) {
        var r = W.best[id];
        var p = r.total ? Math.round(r.score / r.total * 100) : 0;
        return '<a class="doc" href="#/x/' + esc(id) + '">' +
          '<span class="week__pct">' + ar(p) + '%</span>' +
          '<span class="doc__text"><strong>' + esc(r.title || id) + '</strong>' +
          '<small>' + ar(r.score) + ' من ' + ar(r.total) + ' · ' + esc((gradeById[r.grade] || {}).name || '') + '</small></span>' +
          '<span class="chev">' + ICONS.chev + '</span></a>';
      }).join('') + '</div>';
    }
    var grades = gradeList();
    html += '<div class="grouphead">جرّب درس جديد</div><div class="study-shortcuts">' +
      (grades.length ? grades.map(function (g) {
        return '<a class="btn" href="#/g/' + esc(g.id) + '/exams">' + esc(g.name) + '</a>';
      }).join('') : '') + '</div>';
    html += '<div class="note">النتايج دي محفوظة على الجهاز ده بس، من غير حساب. أول ما يبدأ أسبوع جديد بيتصفّر التحدي وتبدأ من جديد.</div>';
    html += footer();
    app.innerHTML = html;
    document.title = 'تحدي الأسبوع · مستر عامر';
    bindChrome();
  }

  function renderStudyProgress() {
    var plan=store.get(STUDY_PLAN,{}) || {}, active=store.get('elamer.study.progressGrade',plan.grade || 's1');
    app.innerHTML=subbar('تقدّمي','رياضيات · الترم الأول','#/')+'<div class="study-panel"><p>التقدم والدرجات محفوظين على المتصفح ده، من غير حساب. الدرجة المعروضة هي آخر محاولة لكل اختبار.</p><div class="study-fields"><label>الصف<select id="progress-grade">'+studyGrades(active)+'</select></label></div><a class="btn" href="#/study">خطة المذاكرة</a></div><div id="progress-out"></div>'+footer();
    document.title='تقدّمي في الرياضيات · مستر عامر';
    var out=document.getElementById('progress-out'), select=document.getElementById('progress-grade');
    function paint(g) {
      if (!gradeById[g]) {out.textContent='';return;}
      var lessons=STUDY.grades[g] || [], done=studyDone(), results=examResults() || {};
      var marked=lessons.filter(function(l){return done[l.id]===true;}).length;
      var ids=Object.keys(results).filter(function(id){var x=STUDY.titles[id], r=results[id]; return x && x.grade===g && r && Number.isFinite(r.score) && r.total>0 && r.score>=0 && r.score<=r.total;}).sort(function(a,b){return results[b].at-results[a].at;});
      var html='<div class="grouphead">ملخص '+esc(gradeById[g].name)+'</div><div class="study-panel">'+(lessons.length?'<p><strong>'+ar(marked)+' من '+ar(lessons.length)+'</strong> درس علّمت عليه إنه خلص.</p>':'<p>قائمة الدروس لسه مش متاحة للصف ده.</p>')+'<p><strong>'+ar(ids.length)+'</strong> اختبار له نتيجة على الجهاز ده.</p></div>';
      if(ids.length) html+='<div class="grouphead">آخر درجة لكل اختبار</div><div class="list">'+ids.map(function(id){var r=results[id]; return '<a class="doc" href="#/x/'+esc(id)+'"><span class="doc__text"><strong>'+esc(STUDY.titles[id].title)+'</strong><small>'+ar(r.score)+' من '+ar(r.total)+'</small></span></a>';}).join('')+'</div>';
      if(marked || ids.length) {
        var summary=['ملخص تقدمي في الرياضيات | سلسلة العامر',gradeById[g].name];
        if(lessons.length) summary.push('الدروس اللي خلصتها: '+ar(marked)+' من '+ar(lessons.length));
        summary.push('الاختبارات اللي ليها نتيجة: '+ar(ids.length));
        ids.slice(0,5).forEach(function(id){var r=results[id];summary.push(STUDY.titles[id].title+': '+ar(r.score)+' من '+ar(r.total));});
        if(ids.length>5) summary.push('الدرجات دي لآخر ٥ اختبارات.');
        html+='<details class="study-day"><summary>شارك التقدم مع ولي الأمر</summary><p>راجع الملخص وانسخه. افتح واتساب، اختار ولي الأمر والصق الملخص قبل الإرسال.</p><textarea id="progress-summary" readonly aria-label="ملخص التقدم">'+esc(summary.join('\n'))+'</textarea><button class="btn" id="progress-copy" type="button">انسخ الملخص</button> <a class="btn btn--gold" href="'+esc(WHATSAPP_PROGRESS)+'" target="_blank" rel="noopener">افتح واتساب</a><p role="status" id="progress-copy-status"></p></details>';
      }
      out.innerHTML=html;
      var btn=document.getElementById('progress-copy');
      if(btn) btn.addEventListener('click',function(){var box=document.getElementById('progress-summary'), st=document.getElementById('progress-copy-status');
        if(navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(box.value).then(function(){st.textContent='الملخص اتنسخ.';},selectText); else selectText();
        function selectText(){box.focus();box.select();st.textContent='النص متحدد، انسخه من قائمة الموبايل.';}
      });
    }
    select.addEventListener('change',function(){store.set('elamer.study.progressGrade',select.value);paint(select.value);});
    paint(select.value);
  }

  /* ---------------- router ---------------- */
  /* ---------------- وضع المدرس: فصل افتراضي بكود قصير، بدون أي سيرفر ---------------- */
  var CODE_CHARS = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  function hi(n) {
    return String(n == null ? '' : n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; });
  }
  function b36(n) {
    n = Math.max(0, Math.floor(n || 0));
    if (n === 0) return '0';
    var s = '';
    while (n > 0) { s = CODE_CHARS[n % 36] + s; n = Math.floor(n / 36); }
    return s;
  }
  function pad36(s, len) { s = String(s); while (s.length < len) s = '0' + s; return s; }
  function unb36(s) {
    var n = 0;
    for (var i = 0; i < s.length; i++) {
      var d = CODE_CHARS.indexOf(String(s[i]).toUpperCase());
      if (d < 0) return -1;
      n = n * 36 + d;
    }
    return n;
  }
  function codeCheck(body) {
    var sum = 0;
    for (var i = 0; i < body.length; i++) sum = (sum * 31 + body.charCodeAt(i)) % 36;
    return CODE_CHARS[sum];
  }
  function cleanCode(c) {
    return String(c || '').toUpperCase().replace(/[^0-9A-Z]/g, '');
  }
  function gradeList() {
    return D.grades.filter(function (g) { return unitsFor(g.id).length > 0; });
  }
  function unitsFor(gid) {
    var list = ((EXAMS && EXAMS.list) || []).filter(function (x) { return x.grade === gid; });
    var units = [], map = {};
    list.forEach(function (x) {
      var k = x.group || x.groupLabel || 'دروس';
      if (!map[k]) { map[k] = { key: k, label: x.groupLabel || 'دروس', exams: [] }; units.push(map[k]); }
      map[k].exams.push(x);
    });
    return units;
  }
  function gradeIdxOf(gid) {
    var list = gradeList();
    for (var i = 0; i < list.length; i++) if (list[i].id === gid) return i + 1;
    return -1;
  }
  function encodeClass(gid, units, lessonPicks) {
    var gi = gradeIdxOf(gid);
    var all = unitsFor(gid);
    units = (units || []).filter(function (u) { return u >= 0 && u < all.length; });
    if (gi < 1 || !units.length || units.length > 31) return null;
    var mask = 0;
    units.forEach(function (u) { mask |= (1 << u); });
    var body = 'AM' + b36(gi) + pad36(b36(mask), 2);
    var anyLessons = false;
    units.forEach(function (u) {
      var sel = lessonPicks[u];
      if (sel && sel.length && sel.length < all[u].exams.length && all[u].exams.length <= 30) anyLessons = true;
    });
    if (anyLessons) {
      body += 'L';
      units.forEach(function (u) {
        var cnt = all[u].exams.length;
        var sel = lessonPicks[u] || [];
        var m = 0;
        if (!sel.length || sel.length === cnt) { for (var i = 0; i < cnt; i++) m |= (1 << i); }
        else sel.forEach(function (i) { m |= (1 << i); });
        body += pad36(b36(m), 4);
      });
    } else {
      body += 'U';
    }
    return body + codeCheck(body);
  }
  function decodeClass(raw) {
    var code = cleanCode(raw);
    var m = code.match(/^AM([0-9A-Z])([0-9A-Z]{2})([UL])([0-9A-Z]*)([0-9A-Z])$/);
    if (!m) return null;
    var body = code.slice(0, -1);
    if (codeCheck(body) !== code.slice(-1)) return null;
    var list = gradeList();
    var gi = unb36(m[1]);
    var g = list[gi - 1];
    if (!g) return null;
    var mask = unb36(m[2]);
    var units = unitsFor(g.id);
    var picked = [], i;
    for (i = 0; i < units.length; i++) if (mask & (1 << i)) picked.push(i);
    if (!picked.length) return null;
    var rest = m[4] || '';
    var out = [];
    picked.forEach(function (ui, n) {
      var u = units[ui], exams = u.exams.slice();
      if (m[3] === 'L' && rest.length >= (n + 1) * 4) {
        var um = unb36(rest.slice(n * 4, n * 4 + 4));
        var sel = exams.filter(function (x, xi) { return um & (1 << xi); });
        if (sel.length) exams = sel;
      }
      out.push({ label: u.label, exams: exams });
    });
    return { code: code, grade: g, units: out };
  }
  function classLabel(code) {
    var saved = savedClasses().filter(function (c) { return c.code === code; })[0];
    if (saved && saved.name) return saved.name;
    var d = decodeClass(code);
    if (!d) return 'فصل';
    return d.grade.name + ' · ' + d.units.map(function (u) { return u.label.split(':').pop().trim(); }).join(' + ');
  }
  function classKey(code) {
    var h = 5381, s = String(code || '');
    for (var i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0;
    return ('0000000' + h.toString(16)).slice(-8);
  }
  function b64u(o) {
    var s = btoa(unescape(encodeURIComponent(JSON.stringify(o))));
    return s.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function unb64u(str) {
    var s = String(str || '').replace(/-/g, '+').replace(/_/g, '/');
    while (s.length % 4) s += '=';
    return JSON.parse(decodeURIComponent(escape(atob(s))));
  }
  function resultCode(p) { return 'AMR-' + b64u(p); }
  function parseResultCode(text) {
    var out = [], re = /AMR-([A-Za-z0-9_-]+)/g, m;
    while ((m = re.exec(String(text || '')))) {
      try {
        var p = unb64u(m[1]);
        if (p && p.t === 'r') { p.raw = m[0]; out.push(p); }
      } catch (e) {}
    }
    return out;
  }
  function examById(id) {
    var E = (EXAMS && EXAMS.list) || [];
    for (var i = 0; i < E.length; i++) if (E[i].id === id) return E[i];
    return null;
  }
  function cleanExamTitle(t) {
    return String(t || '')
      .replace(/^امتحان (درس|مفهوم|مذكرة الأسئلة|تجريبي):\s*/, '')
      .replace(/\s*·\s*[^·]+$/, '')
      .trim();
  }
  function lessonTitleOf(examId) {
    var x = examById(examId);
    return x ? cleanExamTitle(x.title) : examId;
  }
  function todayKey() {
    var d = new Date();
    return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
  }
  function savedClasses() { return store.get('elamer.classes', []) || []; }
  function saveClass(code, name) {
    var list = savedClasses().filter(function (c) { return c.code !== code; });
    list.unshift({ code: code, name: name, at: Date.now() });
    store.set('elamer.classes', list.slice(0, 40));
  }
  function classRows(code) { return store.get('elamer.rows.' + classKey(code), []) || []; }
  function saveClassRows(code, rows) { store.set('elamer.rows.' + classKey(code), rows); }

  var TNEW = { gid: null, units: {} };

  function renderTeacherNew() {
    if (!EXAMS.ready) { EXAMS.loadIndex(); app.innerHTML = subbar('وضع المدرس', 'بيحمّل الدروس…', '#/'); setTimeout(function () { route(); }, 800); return; }
    var grades = gradeList();
    var gid = store.get('elamer.tgrade', grades.length ? grades[0].id : 's2');
    if (!grades.some(function (g) { return g.id === gid; })) gid = grades[0].id;
    TNEW.gid = gid; TNEW.units = {};
    var html = subbar('وضع المدرس', 'اعمل فصل بكود قصير', '#/');
    html += '<div class="tch">' +
      '<p class="tch__lead">اختار الصف والفصول (أو دروس معيّنة)، وهيطلعلك كود قصير تقوله للطلبة أو تكتبه على السبورة. الطالب يفتح التطبيق ويكتب الكود، يحل، وفي الآخر ياخد كود نتيجة يبعتهولك على واتساب، وانت تلزقه في لوحة الفصل وتشوف مين حل وجاب كام.</p>' +
      '<label class="tch__lbl">اسم الفصل (عندك انت بس)</label>' +
      '<input class="tch__inp" id="tName" type="text" value="' + esc(store.get('elamer.tname', 'فصل رياضيات')) + '" placeholder="مثال: ٢ بكالوريا — مجموعة الأحد">' +
      '<label class="tch__lbl">الصف</label>' +
      '<select class="tch__inp" id="tGrade">' +
      grades.map(function (g) {
        return '<option value="' + esc(g.id) + '"' + (g.id === gid ? ' selected' : '') + '>' + esc(g.name) + '</option>';
      }).join('') +
      '</select>' +
      '<div id="tUnits" class="tch__lessons"></div>' +
      '<div class="tch__acts"><button class="btn btn--gold btn--block" id="tMake" type="button">اعمل الفصل وطلّع الكود</button></div>' +
      '<div class="study-shortcuts"><a class="btn" href="#/vs">تحدي فصل ضد فصل</a><a class="btn" href="#/gov">امتحان تدريب بالوقت</a><a class="btn" href="#/classan">تحليل الفصل</a><a class="btn" href="#/wb">السبورة</a></div>' +
      '<p class="tch__hint">طالب عندك؟ <a href="#/j">افتح صفحة «عندي كود فصل»</a> · <a href="/el-amer/teachers/" target="_blank" rel="noopener">شرح الوضع للمدرسين</a></p>' +
      '<div id="tOut"></div>' +
      '<div id="tMine"></div>' +
      '</div>';
    app.innerHTML = html;
    document.title = 'وضع المدرس · مستر عامر';
    paintUnits(gid);
    document.getElementById('tGrade').addEventListener('change', function () {
      store.set('elamer.tgrade', this.value);
      TNEW.gid = this.value; TNEW.units = {};
      paintUnits(this.value);
    });
    document.getElementById('tMake').addEventListener('click', makeClass);
    paintMyClasses();
    bindChrome();
  }

  function paintUnits(gid) {
    var box = document.getElementById('tUnits');
    if (!box) return;
    var units = unitsFor(gid);
    if (!units.length) { box.innerHTML = '<p class="tch__hint">الصف ده لسه مفيش فيه امتحانات.</p>'; return; }
    var html = '<label class="tch__lbl">فصول/وحدات الفصل <span class="tch__count" id="tCount"></span></label>';
    units.forEach(function (u, ui) {
      html += '<div class="tch__unit">' +
        '<label class="tch__urow"><input type="checkbox" class="tch__ub" value="' + ui + '" data-unit="' + ui + '">' +
        '<span>' + esc(u.label) + '</span><small>' + hi(u.exams.length) + ' امتحان</small></label>' +
        '<details class="tch__adv"><summary>تخصيص دروس الوحدة</summary><div class="tch__ulist">' +
        u.exams.map(function (x, xi) {
          return '<label class="tch__row"><input type="checkbox" class="tch__lb" data-unit="' + ui + '" data-exam="' + xi + '" checked>' +
            '<span>' + esc(cleanExamTitle(x.title)) + '</span></label>';
        }).join('') + '</div></details>' +
        '</div>';
    });
    box.innerHTML = html;
    var ubs = box.querySelectorAll('.tch__ub');
    for (var i = 0; i < ubs.length; i++) ubs[i].addEventListener('change', function () {
      TNEW.units[this.getAttribute('data-unit')] = null;
      paintUnitCount();
    });
    var lbs = box.querySelectorAll('.tch__lb');
    for (var j = 0; j < lbs.length; j++) lbs[j].addEventListener('change', function () {
      var u = this.getAttribute('data-unit');
      var list = box.querySelectorAll('.tch__lb[data-unit="' + u + '"]');
      var picks = [];
      for (var k = 0; k < list.length; k++) if (list[k].checked) picks.push(+list[k].getAttribute('data-exam'));
      TNEW.units[u] = picks;
      paintUnitCount();
    });
    paintUnitCount();
  }

  function paintUnitCount() {
    var el = document.getElementById('tCount');
    if (!el) return;
    var n = document.querySelectorAll('.tch__ub:checked').length;
    el.textContent = n ? '· ' + hi(n) + (n === 1 ? ' وحدة مختارة' : ' وحدات مختارة') : '';
  }

  function makeClass() {
    var name = (document.getElementById('tName').value || '').trim() || 'فصل رياضيات';
    var gid = document.getElementById('tGrade').value;
    var picked = [];
    var ubs = document.querySelectorAll('.tch__ub:checked');
    for (var i = 0; i < ubs.length; i++) picked.push(+ubs[i].getAttribute('data-unit'));
    var out = document.getElementById('tOut');
    if (!picked.length) { out.innerHTML = '<p class="tch__warn">اختار فصل/وحدة واحدة على الأقل.</p>'; return; }
    var picks = {};
    picked.forEach(function (u) {
      var sel = TNEW.units[u];
      if (sel && sel.length) picks[u] = sel;
    });
    var code = encodeClass(gid, picked, picks);
    if (!code) { out.innerHTML = '<p class="tch__warn">مش قادر يعمل كود للاختيار ده. قلّل عدد الوحدات.</p>'; return; }
    store.set('elamer.tname', name);
    saveClass(code, name);
    var link = location.origin + location.pathname + '#/c/' + code;
    out.innerHTML = '<div class="tch__out">' +
      '<div class="tch__ok">الفصل جاهز · ' + esc(name) + '</div>' +
      '<label class="tch__lbl">كود الفصل (قوله للطلبة)</label>' +
      '<div class="tch__bigcode" id="tCode">' + esc(code) + '</div>' +
      '<label class="tch__lbl">لينك الطلاب (اختياري)</label>' +
      '<textarea class="tch__code" id="tLink" readonly rows="2">' + esc(link) + '</textarea>' +
      '<div class="tch__acts">' +
      '<a class="btn btn--gold btn--block" href="' + esc('https://wa.me/?text=' + encodeURIComponent('فصل «' + name + '» على سلسلة العامر — رياضيات مستر عامر\nالكود: ' + code + '\nافتح من هنا: ' + link)) + '" target="_blank" rel="noopener">ابعت اللينك والكود على واتساب</a>' +
      '<button class="btn btn--block" id="tCopy" type="button">انسخ اللينك</button>' +
      '<a class="btn btn--block" href="#/c/' + esc(code) + '">افتح صفحة الطالب</a>' +
      '<a class="btn btn--block" href="#/m/' + esc(code) + '">افتح لوحة الفصل</a>' +
      '</div>' +
      '<p class="tch__hint">الطالب بيفتح التطبيق ويدوس «وضع المدرس» ← «عندي كود فصل» ويكتب الكود. الكود فيه الصف والوحدات اللي اختارتها.</p>' +
      '</div>';
    var copy = document.getElementById('tCopy');
    if (copy) copy.addEventListener('click', function () {
      var t = document.getElementById('tLink');
      t.select();
      try { document.execCommand('copy'); toast('اتنسخ اللينك'); } catch (e) { toast('انسخه بإيدك'); }
    });
    paintMyClasses();
    out.scrollIntoView({ block: 'center' });
  }

  function paintMyClasses() {
    var box = document.getElementById('tMine');
    if (!box) return;
    var list = savedClasses();
    if (!list.length) { box.innerHTML = ''; return; }
    box.innerHTML = '<div class="grouphead">فصولك على الجهاز ده</div><div class="tch__mine">' +
      list.map(function (c) {
        var rows = classRows(c.code);
        return '<div class="tch__mineRow"><a href="#/m/' + esc(c.code) + '">' + esc(c.name || c.code) + '</a>' +
          '<small>' + esc(c.code) + ' · ' + hi(rows.length) + ' نتيجة</small></div>';
      }).join('') + '</div>';
  }

  function renderClassJoin() {
    var html = subbar('عندي كود فصل', 'اكتب الكود اللي خده من المدرس', '#/');
    html += '<div class="tch">' +
      '<input class="tch__inp tch__inp--code" id="jCode" type="text" inputmode="latin" autocapitalize="characters" placeholder="مثال: AM8U1K7" dir="ltr">' +
      '<div class="tch__acts"><button class="btn btn--gold btn--block" id="jGo" type="button">افتح الفصل</button></div>' +
      '<div id="jMsg"></div>' +
      '</div>';
    app.innerHTML = html;
    document.title = 'عندي كود فصل · مستر عامر';
    document.getElementById('jGo').addEventListener('click', function () {
      var c = cleanCode(document.getElementById('jCode').value);
      if (!decodeClass(c)) { document.getElementById('jMsg').innerHTML = '<p class="tch__warn">الكود مش مظبوط. راجعه مع المدرس.</p>'; return; }
      location.hash = '#/c/' + c;
    });
    bindChrome();
  }

  function renderClassView(code) {
    if (!EXAMS.ready) { EXAMS.loadIndex(); app.innerHTML = subbar('فصل', 'بيحمّل الدروس…', '#/'); setTimeout(function () { route(); }, 800); return; }
    var d = decodeClass(code);
    if (!d) {
      app.innerHTML = subbar('فصل', 'كود غير مقروء', '#/t') + '<div class="tch"><p class="tch__warn">الكود ده مش مظبوط. اطلبه من المدرس تاني.</p></div>';
      return;
    }
    store.set('elamer.classctx', { code: d.code, name: classLabel(d.code), g: d.grade.id });
    var lessons = [];
    d.units.forEach(function (u) { u.exams.forEach(function (x) { lessons.push(x); }); });
    var html = subbar(classLabel(d.code), d.grade.name + ' · ' + hi(lessons.length) + ' امتحان', '#/');
    html += '<div class="tch">' +
      '<p class="tch__lead">اختار درس وحل امتحانه. في الآخر هتلاقي زرار يطلّعلك كود نتيجة تبعته للمدرس على واتساب.</p>' +
      '<p class="tch__hint">مدرس؟ <a href="/el-amer/teachers/" target="_blank" rel="noopener">إزاي تعمل فصل بكود في دقيقة</a></p>' +
      d.units.map(function (u) {
        return '<div class="grouphead">' + esc(u.label) + '</div><div class="tch__mine">' +
          u.exams.map(function (x) {
            return '<div class="tch__mineRow"><span>' + esc(cleanExamTitle(x.title)) + '</span>' +
              '<a class="btn btn--gold" href="#/x/' + esc(x.id) + '">ابدأ الامتحان</a></div>';
          }).join('') + '</div>';
      }).join('') +
      '</div>';
    app.innerHTML = html;
    document.title = classLabel(d.code) + ' · مستر عامر';
    bindChrome();
  }

  function resultClassBlock(ex, score, n) {
    var ctx = store.get('elamer.classctx', null);
    if (!ctx || !ctx.code) return '';
    var saved = store.get('elamer.sname', '');
    return '<div class="classsend" id="classSend">' +
      '<div class="classsend__head">فصل: ' + esc(ctx.name || ctx.code) + '</div>' +
      '<label class="tch__lbl">اسمك (عشان المدرس يعرفك)</label>' +
      '<input class="tch__inp" id="cName" type="text" value="' + esc(saved) + '" placeholder="اكتب اسمك">' +
      '<button class="btn btn--gold btn--block" id="cGen" type="button">طلّع كود النتيجة للمدرس</button>' +
      '<div id="cOut"></div>' +
      '</div>';
  }

  function bindClassSend(ex, score, n) {
    var gen = document.getElementById('cGen');
    if (!gen) return;
    gen.addEventListener('click', function () {
      var ctx = store.get('elamer.classctx', null) || {};
      var name = (document.getElementById('cName').value || '').trim() || 'طالب';
      store.set('elamer.sname', name);
      var payload = { v: 1, t: 'r', k: classKey(ctx.code || ''), n: name, x: ex.id, s: score, q: n, d: todayKey() };
      var code = resultCode(payload);
      var msg = 'نتيجتي في ' + (ctx.name || 'فصل المدرس') + ': ' + name + ' — ' + lessonTitleOf(ex.id) +
        ' — ' + hi(score) + ' من ' + hi(n) + '\n' + code;
      var wa = 'https://wa.me/?text=' + encodeURIComponent(msg);
      document.getElementById('cOut').innerHTML = '<div class="classsend__out">' +
        '<label class="tch__lbl">كود النتيجة</label>' +
        '<textarea class="tch__code" id="cCode" readonly rows="3">' + esc(code) + '</textarea>' +
        '<button class="btn btn--block" id="cCopy" type="button">انسخ الكود</button>' +
        '<a class="btn btn--gold btn--block" href="' + esc(wa) + '" target="_blank" rel="noopener">ابعت نتيجتك للمدرس على واتساب</a>' +
        '<p class="tch__hint">الكود فيه اسمك ودرجتك والدرس، والمدرس بيلزقه في لوحة الفصل ويشوف الجدول.</p>' +
        '</div>';
      var cp = document.getElementById('cCopy');
      if (cp) cp.addEventListener('click', function () {
        var t = document.getElementById('cCode');
        t.select();
        try { document.execCommand('copy'); toast('اتنسخ الكود'); } catch (e) { toast('انسخه بإيدك'); }
      });
    });
  }

  function renderTeacherDash(code) {
    if (!EXAMS.ready) { EXAMS.loadIndex(); app.innerHTML = subbar('لوحة الفصل', 'بيحمّل الدروس…', '#/t'); setTimeout(function () { route(); }, 800); return; }
    var d = decodeClass(code);
    if (!d) {
      app.innerHTML = subbar('لوحة الفصل', 'كود غير مقروء', '#/t') + '<div class="tch"><p class="tch__warn">الكود ده مش مظبوط.</p></div>';
      return;
    }
    var full = d.code;
    var key = classKey(full);
    var html = subbar(classLabel(full), 'لوحة الفصل · ' + esc(full), '#/t');
    var classLink = location.origin + location.pathname + '#/c/' + d.code;
    html += '<div class="tch">' +
      '<p class="tch__lead">الزق هنا الرسائل أو الأكواد اللي وصلتك من الطلاب (كود AMR-…)، وهيطلعلك جدول بكل واحد حل إيه وجاب كام.</p>' +
      '<div class="tch__acts"><a class="btn btn--gold btn--block" href="' + esc('https://wa.me/?text=' + encodeURIComponent('فصل «' + classLabel(d.code) + '» على سلسلة العامر\nالكود: ' + d.code + '\nافتح من هنا: ' + classLink)) + '" target="_blank" rel="noopener">ابعت اللينك والكود على واتساب</a></div>' +
      '<textarea class="tch__inp tch__paste" id="dPaste" rows="4" placeholder="الزق رسالة الطالب هنا…"></textarea>' +
      '<div class="tch__acts"><button class="btn btn--gold btn--block" id="dRead" type="button">اقرأ النتائج</button></div>' +
      '<div id="dMsg"></div>' +
      '<div id="dTable"></div>' +
      '</div>';
    app.innerHTML = html;
    document.title = 'لوحة ' + classLabel(full) + ' · مستر عامر';
    document.getElementById('dRead').addEventListener('click', function () {
      var txt = document.getElementById('dPaste').value || '';
      var got = parseResultCode(txt), added = 0, other = 0;
      var cur = classRows(full);
      got.forEach(function (r) {
        if (r.k !== key) { other++; return; }
        if (cur.some(function (c) { return c.raw === r.raw; })) return;
        cur.push({ raw: r.raw, n: r.n, x: r.x, s: r.s, q: r.q, d: r.d, at: Date.now() });
        added++;
      });
      saveClassRows(full, cur);
      document.getElementById('dMsg').innerHTML = '<p class="tch__hint">' +
        (got.length ? 'اتقري ' + hi(got.length) + ' كود · اتضاف ' + hi(added) + ' جديد' : 'مفيش أكواد في الكلام ده') +
        (other ? ' · ' + hi(other) + ' كود من فصل تاني' : '') + '</p>';
      document.getElementById('dPaste').value = '';
      paintDashTable(full);
    });
    paintDashTable(full);
    bindChrome();
  }

  /* ترتيب الفصل: متوسط نسبة كل طالب في كل الامتحانات اللي بعتها */
  function dashRanking(rows) {
    var map = {}, list = [];
    rows.forEach(function (r) {
      var n = String(r.n || 'طالب').trim() || 'طالب';
      var pct = r.q ? Math.round(r.s / r.q * 100) : 0;
      if (!map[n]) { map[n] = { n: n, sum: 0, cnt: 0, best: 0, last: 0 }; list.push(map[n]); }
      var o = map[n];
      o.sum += pct; o.cnt += 1;
      if (pct > o.best) o.best = pct;
      if ((r.at || 0) > o.last) o.last = r.at;
    });
    list.forEach(function (o) { o.avg = o.cnt ? Math.round(o.sum / o.cnt) : 0; });
    list.sort(function (a, b) { return b.avg - a.avg || b.best - a.best || b.cnt - a.cnt; });
    return list;
  }

  function paintDashTable(full) {
    var box = document.getElementById('dTable');
    if (!box) return;
    var rows = classRows(full).slice().sort(function (a, b) { return (b.at || 0) - (a.at || 0); });
    if (!rows.length) { box.innerHTML = '<p class="tch__hint">لسه مفيش نتايج.</p>'; return; }
    var rank = dashRanking(rows);
    var html = '<div class="grouphead">ترتيب الفصل · ' + hi(rank.length) + (rank.length === 1 ? ' طالب' : ' طلاب') + '</div>' +
      '<div class="tch__rank">' + rank.map(function (o, i) {
        return '<div class="tch__rankRow"><span class="tch__rankNo">' + hi(i + 1) + '</span>' +
          '<span class="tch__rankName">' + esc(o.n) + '<small>' + hi(o.cnt) + ' امتحان · أحسن ' + hi(o.best) + '%</small></span>' +
          '<span class="tch__rankPct">' + hi(o.avg) + '%</span></div>';
      }).join('') + '</div>';
    html += '<div class="grouphead">النتايج (' + hi(rows.length) + ')</div>' +
      '<table class="tch__tbl"><thead><tr><th>الطالب</th><th>الدرس</th><th>الدرجة</th><th>التاريخ</th></tr></thead><tbody>' +
      rows.map(function (r) {
        var pct = r.q ? Math.round(r.s / r.q * 100) : 0;
        return '<tr><td>' + esc(r.n) + '</td><td>' + esc(lessonTitleOf(r.x)) + '</td>' +
          '<td>' + hi(r.s) + ' من ' + hi(r.q) + ' (' + hi(pct) + '%)</td><td>' + esc(r.d || '') + '</td></tr>';
      }).join('') + '</tbody></table>' +
      '<div class="tch__acts">' +
      '<button class="btn btn--block" id="dCsv" type="button">نزّل الجدول CSV</button>' +
      '<button class="btn btn--block" id="dClear" type="button">امسح نتايج الفصل</button>' +
      '</div>';
    box.innerHTML = html;
    document.getElementById('dCsv').addEventListener('click', function () { exportDashCsv(full); });
    document.getElementById('dClear').addEventListener('click', function () {
      saveClassRows(full, []);
      paintDashTable(full);
      toast('اتمسحت نتايج الفصل');
    });
  }

  function exportDashCsv(full) {
    var rows = classRows(full);
    var lines = ['الطالب,الدرس,الدرجة,من,النسبة,التاريخ'];
    rows.forEach(function (r) {
      var pct = r.q ? Math.round(r.s / r.q * 100) : 0;
      lines.push([r.n, lessonTitleOf(r.x), r.s, r.q, pct + '%', r.d || ''].map(function (c) {
        return '"' + String(c == null ? '' : c).replace(/"/g, '""') + '"';
      }).join(','));
    });
    var blob = new Blob(['\ufeff' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'natayeg-' + full + '.csv';
    document.body.appendChild(a); a.click(); a.remove();
    toast('اتنزّل ملف CSV');
  }

  /* ================= أدوات الطالب: اختبر نفسك · دفتر أخطائي · مسار شخصي ================= */
  var TOOL = { mist: 'elamer.mistakes.v1', hist: 'elamer.hist.v1', grade: 'elamer.tool.grade.v1' };

  /* ---------- تكرار متباعد: راجع اللي نسيت ---------- */
  var SRS_KEY = 'elamer.srs.v1', SRS_DAYS = [1, 3, 7, 14, 30];
  function srsMap() { return store.get(SRS_KEY, {}) || {}; }
  function srsTouch(key, ok) {
    var m = srsMap(), r = m[key] || { step: 0, n: 0 };
    r.step = ok ? Math.min((r.step || 0) + 1, SRS_DAYS.length - 1) : 0;
    r.n = (r.n || 0) + 1;
    r.at = Date.now();
    r.due = Date.now() + SRS_DAYS[r.step] * 86400000;
    m[key] = r;
    store.set(SRS_KEY, m);
  }
  function srsAll() {
    var m = srsMap(), out = [];
    Object.keys(m).forEach(function (k) {
      var r = m[k] || {}, p = k.split(':');
      if (!p[0]) return;
      out.push({ key: k, e: p[0], q: +p[1], due: r.due || 0, step: r.step || 0 });
    });
    out.sort(function (a, b) { return a.due - b.due; });
    return out;
  }
  function srsDue() { var now = Date.now(); return srsAll().filter(function (r) { return r.due <= now; }); }
  function srsDaysLeft(r) { return Math.max(0, Math.ceil((r.due - Date.now()) / 86400000)); }
  var XCACHE = {};

  function toolGrade() {
    var g = store.get(TOOL.grade, '');
    if (g && gradeById[g]) return g;
    var p = store.get(STUDY_PLAN, {}) || {};
    if (p.grade && gradeById[p.grade]) return p.grade;
    return 'p2';
  }
  function examById(id) {
    var list = EXAMS.list || [];
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }
  function fetchExam(id) {
    if (XCACHE[id]) return Promise.resolve(XCACHE[id]);
    var meta = examById(id);
    if (!meta || !meta.file) return Promise.reject(new Error('nofile'));
    return fetch(meta.file + '?t=' + Date.now(), { cache: 'no-store' })
      .then(function (r) { if (!r.ok) throw new Error('http'); return r.json(); })
      .then(function (d) { XCACHE[id] = d; return d; });
  }
  function seedNum(s) { var h = 0; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return Math.abs(h) || 7; }
  function rngOf(seed) { var s = seed || 1; return function () { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x7fffffff; }; }

  /* تسجيل كل إجابة: بيمشي دفتر الأخطاء والمسار الشخصي */
  function recordAnswer(ex, qi, picked) {
    var q = ex.questions[qi];
    if (!q) return;
    var ok = picked === q.answer;
    var hist = store.get(TOOL.hist, {}) || {};
    var h = hist[ex.id] || { ok: 0, n: 0, at: 0 };
    h.n += 1; if (ok) h.ok += 1; h.at = Date.now();
    hist[ex.id] = h;
    store.set(TOOL.hist, hist);
    var m = store.get(TOOL.mist, {}) || {};
    var key = ex.id + ':' + qi;
    if (!ok) m[key] = { e: ex.id, q: qi, g: ex.grade, t: Date.now() };
    else if (m[key]) delete m[key];
    store.set(TOOL.mist, m);
    srsTouch(key, ok);
    store.set(TOOL.grade, ex.grade);
    bumpMonth(ex.id);
  }

  function toolGradeSelect(id) {
    return '<label>الصف<select id="' + id + '">' + D.grades.map(function (g) {
      return '<option value="' + esc(g.id) + '"' + (g.id === toolGrade() ? ' selected' : '') + '>' + esc(g.name) + '</option>';
    }).join('') + '</select></label>';
  }

  /* ---------- ١) اختبر نفسك في دقيقة ---------- */
  var MIN = { items: [], i: 0, picks: [], revealed: false, grade: '', left: 60, timer: null, running: false, done: false, score: 0 };

  function minLink() {
    return location.origin + location.pathname + '#/minute';
  }
  function minQr(el, size) {
    if (!el) return;
    try {
      if (!window.qrcode) { el.textContent = minLink(); return; }
      var q = window.qrcode(0, 'M');
      q.addData(minLink());
      q.make();
      el.innerHTML = q.createSvgTag({ cellSize: size || 4, margin: 4, scalable: true });
    } catch (e) { el.textContent = minLink(); }
  }

  function renderMinute() {
    digitHindi = false;
    EXAMS.loadIndex();
    if (MIN.timer) { clearInterval(MIN.timer); MIN.timer = null; MIN.running = false; }
    var g = toolGrade();
    app.innerHTML = subbar('امتحن نفسك في دقيقة', '١٠ أسئلة · دقيقة واحدة · نتيجتك وشهادتك على طول', '#/') +
      '<div class="study-panel">' +
      '<p>١٠ أسئلة من صفّك، دقيقة واحدة، وتصحيح على طول. في الآخر تطلعلك شهادة باسمك تقدر تنزّلها أو تبعتها على واتساب.</p>' +
      '<div class="study-fields">' + toolGradeSelect('minGrade') + '</div>' +
      '<button class="btn btn--gold btn--block" id="minStart" type="button">ابدأ — ١٠ أسئلة في دقيقة</button>' +
      '<div class="note">مفيش رفع لأي بيانات: النتيجة والشهادة على جهازك. النشر اختياري بكود بس.</div>' +
      '</div>' +
      '<div class="minqr"><div class="minqr__code" id="minQr"></div>' +
      '<div class="minqr__txt"><strong>كود الصفحة</strong><small>امسحه من المذكرة أو كارت الفصل</small>' +
      '<code class="minqr__link" id="minLinkTxt">' + esc(minLink()) + '</code>' +
      '<button class="btn btn--sm" id="minCopyLink" type="button">انسخ اللينك</button></div></div>' +
      '<div id="minOut"></div>' + footer();
    document.title = 'امتحن نفسك في دقيقة · مستر عامر';
    minQr(document.getElementById('minQr'), 4);
    var sel = document.getElementById('minGrade');
    if (sel) sel.addEventListener('change', function () { store.set(TOOL.grade, this.value); renderMinute(); });
    var b = document.getElementById('minStart');
    if (b) b.addEventListener('click', function () { startMinute(); });
    var cp = document.getElementById('minCopyLink');
    if (cp) cp.addEventListener('click', function () {
      var l = minLink();
      if (navigator.clipboard) navigator.clipboard.writeText(l).then(function () { toast('اتنسخ اللينك'); }, function () { toast(l); });
      else toast(l);
    });
    bindChrome();
  }

  function minLoadQuestions(g, cb) {
    var list = (EXAMS.list || []).filter(function (x) { return x.grade === g; });
    if (!list.length) { cb([]); return; }
    var r = rngOf(seedNum(dayString(new Date()) + '|' + g));
    var pool = list.slice();
    for (var i = pool.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)); var t = pool[i]; pool[i] = pool[j]; pool[j] = t; }
    var chosen = pool.slice(0, Math.min(3, pool.length));
    var items = [], pending = chosen.length;
    chosen.forEach(function (ex) {
      fetchExam(ex.id).then(function (full) {
        (full.questions || []).forEach(function (q, qi) {
          if (!q || !q.options || !q.options.length || typeof q.answer !== 'number') return;
          items.push({ ex: full, qi: qi });
        });
      }).catch(function () {}).then(function () {
        pending -= 1;
        if (pending === 0) cb(items);
      });
    });
  }

  function startMinute() {
    var g = toolGrade();
    var out = document.getElementById('minOut');
    if (out) out.innerHTML = '<div class="empty" style="margin-top:12px"><strong>بيجهّز الأسئلة…</strong></div>';
    minLoadQuestions(g, function (items) {
      if (!items.length) {
        if (out) out.innerHTML = '<div class="empty"><strong>مفيش أسئلة للصف ده لسه</strong><p>جرّب صف تاني.</p></div>';
        return;
      }
      var r = rngOf(seedNum(dayString(new Date()) + '|' + g + '|m1'));
      for (var i = items.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)); var t = items[i]; items[i] = items[j]; items[j] = t; }
      MIN = { items: items.slice(0, Math.min(10, items.length)), i: 0, picks: [], revealed: false, grade: g, left: 60, timer: null, running: true, done: false, score: 0 };
      paintMinute();
      minTick(true);
      if (MIN.timer) clearInterval(MIN.timer);
      MIN.timer = setInterval(minTick, 250);
    });
  }

  function minTick(first) {
    if (!MIN.running) return;
    var bar = document.getElementById('minBar');
    var sec = document.getElementById('minSec');
    if (!first) {
      MIN.left -= 0.25;
      if (MIN.left <= 0) { MIN.left = 0; }
    }
    var pct = Math.max(0, Math.min(100, MIN.left / 60 * 100));
    if (bar) { bar.style.width = pct + '%'; bar.classList.toggle('minbar--low', MIN.left <= 10); }
    if (sec) sec.textContent = ar(Math.ceil(MIN.left));
    if (MIN.left <= 0) { minFinish(true); }
  }

  function paintMinute() {
    var out = document.getElementById('minOut');
    if (!out) return;
    var it = MIN.items[MIN.i];
    if (!it) return;
    var ex = it.ex, q = ex.questions[it.qi], pick = MIN.picks[MIN.i], answered = MIN.revealed;
    digitHindi = hindiDigitsFor(ex);
    var n = MIN.items.length;
    var html = '<div class="minhead"><div class="minbar"><span id="minBar" class="minbar__fill" style="width:' + Math.max(0, MIN.left / 60 * 100) + '%"></span></div>' +
      '<div class="minhead__row"><span class="minhead__n">سؤال ' + ar(MIN.i + 1) + ' من ' + ar(n) + '</span>' +
      '<span class="minhead__t">⏱ <b id="minSec">' + ar(Math.ceil(MIN.left)) + '</b> ث</span></div></div>';
    html += '<div class="qcard"><p class="qtext">' + examMath(ex, q.q) + '</p>' + (q.img ? '<img class="qimg" src="' + esc(q.img) + '" alt="">' : '') + '<div class="opts">';
    q.options.forEach(function (op, idx) {
      var cls = 'opt';
      if (answered) { if (idx === q.answer) cls += ' opt--ok'; else if (idx === pick) cls += ' opt--bad'; else cls += ' opt--dim'; }
      html += '<button class="' + cls + '" type="button" data-mopt="' + idx + '"' + (answered ? ' disabled' : '') + '>' +
        '<span class="opt__k">' + ['أ', 'ب', 'ج', 'د'][idx] + '</span><span class="opt__t">' + examMath(ex, op) + '</span></button>';
    });
    html += '</div>';
    if (answered) {
      var ok = pick === q.answer;
      html += '<div class="qfeed ' + (ok ? 'qfeed--ok' : 'qfeed--bad') + '"><strong>' + (ok ? 'صح ✓' : 'غلط') + '</strong>' +
        (ok ? '' : '<span>الصح: ' + examMath(ex, q.options[q.answer]) + '</span>') + '</div>';
    }
    html += '</div>';
    out.innerHTML = html;
    var btns = out.querySelectorAll('[data-mopt]');
    for (var i = 0; i < btns.length; i++) btns[i].addEventListener('click', function () {
      if (MIN.revealed || !MIN.running) return;
      var p = +this.getAttribute('data-mopt');
      MIN.picks[MIN.i] = p; MIN.revealed = true;
      try { recordAnswer(ex, it.qi, p); } catch (e) {}
      paintMinute();
      setTimeout(function () {
        if (!MIN.running) return;
        if (MIN.i >= MIN.items.length - 1) { minFinish(false); return; }
        MIN.i += 1; MIN.revealed = false; paintMinute(); window.scrollTo(0, 0);
      }, 550);
    });
  }

  function minFinish(byTime) {
    if (MIN.done) return;
    MIN.done = true; MIN.running = false;
    if (MIN.timer) { clearInterval(MIN.timer); MIN.timer = null; }
    var ok = 0;
    MIN.items.forEach(function (it, k) {
      if (MIN.picks[k] === it.ex.questions[it.qi].answer) ok += 1;
    });
    MIN.score = ok;
    paintMinuteResult(byTime);
  }

  function minCode(score, total, grade) {
    var g = String(grade || '').toUpperCase();
    var d = dayString(new Date()).replace(/-/g, '').slice(2);
    return 'AM1-' + g + '-' + score + 'of' + total + '-' + d;
  }

  function minCertCanvas(name, score, total, grade) {
    var W = 1000, H = 700;
    var c = document.createElement('canvas');
    c.width = W; c.height = H;
    var x = c.getContext('2d');
    x.fillStyle = '#F7F3E9'; x.fillRect(0, 0, W, H);
    x.strokeStyle = '#C9A227'; x.lineWidth = 10; x.strokeRect(24, 24, W - 48, H - 48);
    x.strokeStyle = '#14213d'; x.lineWidth = 3; x.strokeRect(44, 44, W - 88, H - 88);
    x.direction = 'rtl'; x.textAlign = 'center';
    x.fillStyle = '#14213d';
    x.font = 'bold 46px Cairo, Arial, sans-serif';
    x.fillText('شهادة إنجاز', W / 2, 150);
    x.font = '26px Cairo, Arial, sans-serif';
    x.fillStyle = '#5A5A5A';
    x.fillText('امتحن نفسك في دقيقة — مستر عامر للرياضيات', W / 2, 200);
    x.fillStyle = '#14213d';
    x.font = 'bold 40px Cairo, Arial, sans-serif';
    x.fillText(name || 'طالب', W / 2, 320);
    x.font = '30px Cairo, Arial, sans-serif';
    x.fillStyle = '#2F4A2A';
    x.fillText('جاوب ' + score + ' من ' + total + ' في دقيقة', W / 2, 400);
    x.font = '24px Cairo, Arial, sans-serif';
    x.fillStyle = '#5A5A5A';
    var pct = Math.round(score / total * 100);
    x.fillText(pct >= 90 ? 'ممتاز جدًا' : pct >= 70 ? 'جيد جدًا' : pct >= 50 ? 'جيد' : 'محتاج مراجعة', W / 2, 450);
    x.font = '22px Cairo, Arial, sans-serif';
    x.fillText((grade || '') + ' · ' + dayString(new Date()), W / 2, 520);
    x.fillStyle = '#C9A227';
    x.font = 'bold 24px Cairo, Arial, sans-serif';
    x.fillText('سلسلة العامر', W / 2, 610);
    return c;
  }

  function paintMinuteResult(byTime) {
    var out = document.getElementById('minOut');
    if (!out) return;
    var n = MIN.items.length, ok = MIN.score, pct = Math.round(ok / n * 100);
    var msg = pct === 100 ? 'كامل! ما شاء الله.' : pct >= 70 ? 'كويس جدًا، قرّب من الكامل.' : pct >= 50 ? 'تمام، بس محتاج مراجعة.' : 'محتاج تراجع الدرس تاني.';
    var gname = (gradeById[MIN.grade] || {}).name || '';
    var savedName = store.get('elamer.student.name', '') || '';
    digitHindi = false;
    out.innerHTML = '<div class="qcard minres">' +
      '<div class="grouphead">نتيجتك' + (byTime ? ' · خلص الوقت' : '') + '</div>' +
      '<div class="minres__score">' + ar(ok) + ' <small>من ' + ar(n) + '</small></div>' +
      '<p class="minres__msg">' + esc(msg) + '</p>' +
      '<label class="minres__lbl">اسمك على الشهادة (اختياري)</label>' +
      '<input class="minres__in" id="minName" type="text" placeholder="اكتب اسمك أو سيبها فاضية" value="' + esc(savedName) + '">' +
      '<img class="minres__cert" id="minCert" alt="الشهادة">' +
      '<div class="minres__acts">' +
      '<button class="btn btn--gold btn--block" id="minDl" type="button">نزّل الشهادة</button>' +
      '<button class="btn btn--block" id="minWa" type="button">ابعت على واتساب</button>' +
      '<button class="btn btn--block" id="minAgain" type="button">جرّب تاني</button>' +
      '</div>' +
      '<div class="minres__code"><div class="minres__codelbl">كود نتيجتك — ابعته للمستر على واتساب لو حب (مفيش أي رفع تلقائي)</div>' +
      '<code id="minCode">' + esc(minCode(ok, n, MIN.grade)) + '</code>' +
      '<button class="btn btn--sm" id="minCopyCode" type="button">انسخ الكود</button></div>' +
      '</div>';
    var img = document.getElementById('minCert');
    function draw() {
      var nm = (document.getElementById('minName').value || '').trim();
      store.set('elamer.student.name', nm);
      var c = minCertCanvas(nm, ok, n, gname);
      img.src = c.toDataURL('image/png');
      img.dataset.name = nm;
    }
    draw();
    document.getElementById('minName').addEventListener('input', draw);
    document.getElementById('minDl').addEventListener('click', function () {
      var nm = (document.getElementById('minName').value || '').trim();
      var c = minCertCanvas(nm, ok, n, gname);
      c.toBlob(function (b) {
        var u = URL.createObjectURL(b);
        var a = document.createElement('a');
        a.href = u; a.download = 'el-amer-shahada.png';
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(function () { URL.revokeObjectURL(u); }, 3000);
        toast('اتنزلت الشهادة');
      }, 'image/png');
    });
    document.getElementById('minWa').addEventListener('click', function () {
      var nm = (document.getElementById('minName').value || '').trim();
      var txt = (nm ? nm + ' — ' : '') + 'جاوبت ' + ok + ' من ' + n + ' في «امتحن نفسك في دقيقة» على تطبيق مستر عامر.' + '\n' + minLink();
      window.open('https://wa.me/?text=' + encodeURIComponent(txt), '_blank');
    });
    document.getElementById('minAgain').addEventListener('click', function () { startMinute(); });
    try {
      var h = store.get('elamer.min1.hist', []) || [];
      h.unshift({ s: ok, n: n, g: MIN.grade, at: dayString(new Date()) });
      store.set('elamer.min1.hist', h.slice(0, 20));
    } catch (e) {}
    var cc = document.getElementById('minCopyCode');
    if (cc) cc.addEventListener('click', function () {
      var c = minCode(ok, n, MIN.grade);
      if (navigator.clipboard) navigator.clipboard.writeText(c).then(function () { toast('اتنسخ الكود'); }, function () { toast(c); });
      else toast(c);
    });
    window.scrollTo(0, 0);
  }

  /* ---------- ٢) دفتر أخطائي ---------- */
  var MIS = { list: [], i: 0, cur: null, revealed: false, pick: -1, done: 0, items: null, mode: 'mist' };

  function mistakesMap() { return store.get(TOOL.mist, {}) || {}; }

  /* ---------- راجع اللي نسيت (تكرار متباعد) ---------- */
  function renderReview() {
    digitHindi = false;
    EXAMS.loadIndex();
    var due = srsDue(), all = srsAll();
    var soon = all.filter(function (r) { return r.due > Date.now(); }).slice(0, 8);
    var byExam = {};
    due.forEach(function (r) { (byExam[r.e] = byExam[r.e] || []).push(r); });
    var html = subbar('راجع اللي نسيت', ar(due.length) + ' سؤال مستني النهاردة', '#/');
    html += '<div class="study-panel"><p>كل سؤال غلطت فيه بيرجع لك بعد يوم، وبعدها ٣ أيام، ٧، ١٤، ٣٠ — لحد ما يثبت في دماغك. اللي جاوبته صح النهاردة مش هيرجع غير في معاده.</p>';
    if (!due.length) {
      digitHindi = soon.length ? hindiDigitsFor(examById(soon[0].e)) : false;
      html += '<div class="note">مفيش حاجة مستنية النهاردة' + (soon.length ? ' — أقرب مراجعة بعد ' + ar(srsDaysLeft(soon[0])) + ' يوم.' : ' — ابدأ أي امتحان وأنا أظبط المواعيد لوحدي.') + '</div>' +
        '<a class="btn btn--gold btn--block" href="#/minute">اختبر نفسك في دقيقة</a>';
    } else {
      html += '<button class="btn btn--gold btn--block" id="revStart" type="button">راجع المستحق النهاردة (' + ar(Math.min(due.length, 20)) + ')</button>';
      html += '<div class="grouphead">المستحق النهاردة</div><div class="list">';
      Object.keys(byExam).slice(0, 20).forEach(function (id) {
        var meta = examById(id) || {}, g = gradeById[(meta.grade || '')] || {}, rs = byExam[id];
        digitHindi = hindiDigitsFor(meta);
        html += '<div class="doc"><span class="doc__icon">' + ar(rs.length) + '</span><span class="doc__text"><strong>' +
          esc((meta.title || id).replace(/^امتحان (درس|مفهوم): /, '')) + '</strong><small>' + esc(g.name || '') + ' · ' + ar(rs.length) + ' سؤال</small></span></div>';
      });
      html += '</div>';
    }
    if (soon.length) {
      html += '<div class="grouphead">جاي بعدين</div><div class="list">';
      soon.forEach(function (r) {
        var meta = examById(r.e) || {};
        digitHindi = hindiDigitsFor(meta);
        html += '<div class="doc"><span class="doc__icon">' + ar(srsDaysLeft(r)) + 'ي</span><span class="doc__text"><strong>' +
          esc((meta.title || r.e).replace(/^امتحان (درس|مفهوم): /, '')) + '</strong><small>سؤال ' + ar(r.q + 1) + ' · بعد ' + ar(srsDaysLeft(r)) + ' يوم</small></span></div>';
      });
      html += '</div>';
    }
    html += '</div>' + footer();
    app.innerHTML = html;
    document.title = 'راجع اللي نسيت · مستر عامر';
    var b = document.getElementById('revStart');
    if (b) b.addEventListener('click', function () {
      var items = due.slice(0, 20).map(function (r) { return { e: r.e, q: r.q }; });
      startDrill(items, 'srs');
    });
    bindChrome();
  }

  function startDrill(items, mode) {
    MIS.items = items; MIS.list = items.map(function (it, i) { return it.e + ':' + i; });
    MIS.mode = mode || 'mist'; MIS.i = 0; MIS.cur = null; MIS.revealed = false; MIS.pick = -1;
    loadMistakeQuestion(); window.scrollTo(0, 0);
  }

  function renderMistakes() {
    digitHindi = false;
    EXAMS.loadIndex();
    var m = mistakesMap(), keys = Object.keys(m);
    var byExam = {};
    keys.forEach(function (k) { var r = m[k]; (byExam[r.e] = byExam[r.e] || []).push(r.q); });
    var exIds = Object.keys(byExam);
    var html = subbar('دفتر أخطائي', ar(keys.length) + ' سؤال محتاج مراجعة', '#/');
    html += '<div class="study-panel"><p>كل سؤال بتغلط فيه بيتسجل هنا لوحده. راجعه، ولو جاوبته صح بيتشال من الدفتر.</p>';
    if (!keys.length) {
      html += '<div class="note">الدفتر فاضي — لسه مفيش أسئلة غلط. ابدأ «اختبر نفسك في دقيقة» أو أي امتحان، وأي غلط هيظهر هنا.</div>' +
        '<a class="btn btn--gold btn--block" href="#/minute">اختبر نفسك في دقيقة</a>';
    } else {
      html += '<button class="btn btn--gold btn--block" id="misStart" type="button">راجع أخطائي (' + ar(keys.length) + ')</button>';
      html += '<a class="btn btn--block" href="#/review">راجع اللي نسيت (بمواعيد) · ' + ar(srsDue().length) + ' مستحق النهاردة</a>';
      html += '<div class="grouphead">اللي محتاج مراجعة</div><div class="list">';
      exIds.slice(0, 20).forEach(function (id) {
        var meta = examById(id) || {}, g = gradeById[(meta.grade || '')] || {};
        var qs = byExam[id];
        html += '<div class="doc"><span class="doc__icon">' + ar(qs.length) + '</span><span class="doc__text"><strong>' +
          esc((meta.title || id).replace(/^امتحان (درس|مفهوم): /, '')) + '</strong><small>' + esc(g.name || '') + ' · ' +
          ar(qs.length) + ' سؤال غلط</small></span></div>';
      });
      html += '</div>';
    }
    html += '</div>' + footer();
    app.innerHTML = html;
    document.title = 'دفتر أخطائي · مستر عامر';
    var b = document.getElementById('misStart');
    if (b) b.addEventListener('click', function () { startMistakeReview(keys); });
    bindChrome();
  }

  function startMistakeReview(keys) {
    MIS = { list: keys.slice(0, 30), i: 0, cur: null, revealed: false, pick: -1, done: 0, items: null, mode: 'mist' };
    loadMistakeQuestion();
  }

  function loadMistakeQuestion() {
    if (MIS.i >= MIS.list.length) { paintMistakeDone(); return; }
    var item = null;
    if (MIS.items) item = MIS.items[MIS.i];
    else { var rec = mistakesMap()[MIS.list[MIS.i]]; if (rec) item = { e: rec.e, q: rec.q }; }
    if (!item) { MIS.i += 1; loadMistakeQuestion(); return; }
    fetchExam(item.e).then(function (ex) {
      MIS.cur = { ex: ex, qi: item.q };
      MIS.revealed = false; MIS.pick = -1;
      paintMistakeQuestion();
    }).catch(function () { MIS.i += 1; loadMistakeQuestion(); });
  }

  function paintMistakeQuestion() {
    var ex = MIS.cur.ex, q = ex.questions[MIS.cur.qi], out = document.getElementById('app');
    digitHindi = hindiDigitsFor(ex);
    var answered = MIS.revealed, pick = MIS.pick;
    var sbR = q.explain ? stepsBlock(ex, q, 'r' + MIS.cur.qi) : '';
    var LB = { mist: ['مراجعة الأخطاء', '#/mistakes'], srs: ['راجع اللي نسيت', '#/review'], explain: ['اشرحلي الغلط', '#/'] }[MIS.mode || 'mist'];
    var html = subbar(LB[0], 'سؤال ' + ar(MIS.i + 1) + ' من ' + ar(MIS.list.length), LB[1]);
    html += '<div class="qcard"><span class="qtag">من: ' + esc(ex.title.replace(/^امتحان (درس|مفهوم): /, '')) + '</span>' +
      '<p class="qtext">' + examMath(ex, q.q) + '</p>' + (q.img ? '<img class="qimg" src="' + esc(q.img) + '" alt="">' : '') + '<div class="opts">';
    q.options.forEach(function (op, idx) {
      var cls = 'opt';
      if (answered) { if (idx === q.answer) cls += ' opt--ok'; else if (idx === pick) cls += ' opt--bad'; else cls += ' opt--dim'; }
      html += '<button class="' + cls + '" type="button" data-rxopt="' + idx + '"' + (answered ? ' disabled' : '') + '>' +
        '<span class="opt__k">' + ['أ', 'ب', 'ج', 'د'][idx] + '</span><span class="opt__t">' + examMath(ex, op) + '</span></button>';
    });
    html += '</div>';
    if (answered) {
      var ok = pick === q.answer;
      var okMsg = MIS.mode === 'srs' ? (ok ? 'تمام — هيرجع لك بعد ' + ar(SRS_DAYS[Math.min(((srsMap()[ex.id + ':' + MIS.cur.qi] || {}).step || 0), SRS_DAYS.length - 1)]) + ' يوم ✓' : 'لسه محتاج مراجعة — هرجّعه لك بكره')
        : MIS.mode === 'explain' ? (ok ? 'صح ✓ — شوف الخطوات تحت' : 'شوف الخطوات تحت وافهم سبب الغلط')
        : (ok ? 'تمام — اتشال من الدفتر ✓' : 'لسه محتاج مراجعة');
      html += '<div class="qfeed ' + (ok ? 'qfeed--ok' : 'qfeed--bad') + '"><strong>' + okMsg + '</strong>' +
        (ok ? '' : '<span>الإجابة الصح: ' + examMath(ex, q.options[q.answer]) + '</span>') +
        (sbR || (q.explain ? '<p>' + examMath(ex, q.explain) + '</p>' : '')) + '</div>' +
        '<button class="btn btn--gold btn--block" id="rxNext" type="button">اللي بعده</button>';
    }
    html += '</div>';
    app.innerHTML = html;
    document.title = 'مراجعة الأخطاء · مستر عامر';
    var btns = app.querySelectorAll('[data-rxopt]');
    for (var i = 0; i < btns.length; i++) btns[i].addEventListener('click', function () {
      if (MIS.revealed) return;
      var p = +this.getAttribute('data-rxopt');
      MIS.pick = p; MIS.revealed = true;
      recordAnswer(ex, MIS.cur.qi, p);
      paintMistakeQuestion();
    });
    wireSteps(app);
    var nx = document.getElementById('rxNext');
    if (nx) nx.addEventListener('click', function () { MIS.i += 1; loadMistakeQuestion(); window.scrollTo(0, 0); });
    bindChrome();
  }

  function paintMistakeDone() {
    digitHindi = false;
    var left = Object.keys(mistakesMap()).length;
    var due = srsDue().length;
    var back = { mist: ['مراجعة الأخطاء', '#/mistakes', 'ارجع للدفتر'], srs: ['راجع اللي نسيت', '#/review', 'ارجع للمراجعة'], explain: ['اشرحلي الغلط', '#/', 'ارجع للرئيسية'] }[MIS.mode || 'mist'];
    app.innerHTML = subbar(back[0], 'خلصت', back[1]) +
      '<div class="qcard" style="text-align:center"><p class="qtext" style="font-size:26px;font-weight:800">خلصت اللي كان مستني</p>' +
      '<p>فاضل في دفتر الأخطاء: ' + ar(left) + ' سؤال · مستني مراجعة بعدين: ' + ar(due) + ' سؤال</p>' +
      '<a class="btn btn--gold btn--block" href="' + back[1] + '">' + back[2] + '</a></div>' + footer();
    bindChrome();
  }

  /* ---------- ٣) مسار شخصي ---------- */
  function renderPath() {
    digitHindi = false;
    EXAMS.loadIndex();
    var hist = store.get(TOOL.hist, {}) || {};
    var rows = Object.keys(hist).map(function (id) {
      var h = hist[id] || {}, meta = examById(id) || {}, g = gradeById[meta.grade || ''] || {};
      var n = h.n || 0, ok = h.ok || 0;
      return { id: id, title: (meta.title || id).replace(/^امتحان (درس|مفهوم): /, ''), grade: g.name || '', n: n, ok: ok, pct: n ? Math.round(ok / n * 100) : 0 };
    }).filter(function (r) { return r.n > 0; });
    rows.sort(function (a, b) { return a.pct - b.pct || b.n - a.n; });
    var weak = rows.filter(function (r) { return r.pct < 70; });
    var html = subbar('مساري الشخصي', ar(rows.length) + ' درس اتحلّ · ' + ar(weak.length) + ' محتاج تقوية', '#/');
    html += '<div class="study-panel"><p>الترتيب على حسب دقتك في كل درس: الأضعف الأول. ابدأ باللي فوق.</p>';
    if (!rows.length) {
      html += '<div class="note">لسه مفيش بيانات كفاية. حل أي امتحان أو «اختبر نفسك في دقيقة» وأنا أرتب لك الدروس على حسب ضعفك.</div>' +
        '<a class="btn btn--gold btn--block" href="#/minute">اختبر نفسك في دقيقة</a>';
    } else {
      html += '<div class="grouphead">ترتيب الدروس على حسب دقتك</div><div class="list">';
      rows.slice(0, 25).forEach(function (r) {
        html += '<a class="doc" href="#/x/' + esc(r.id) + '"><span class="doc__icon">' + ar(r.pct) + '٪</span>' +
          '<span class="doc__text"><strong>' + esc(r.title) + '</strong><small>' + esc(r.grade) + ' · صح ' + ar(r.ok) + ' من ' + ar(r.n) + '</small></span>' +
          '<span class="chev">' + ICONS.chev + '</span></a>';
      });
      html += '</div>';
    }
    html += '</div>' + footer();
    app.innerHTML = html;
    document.title = 'مساري الشخصي · مستر عامر';
    bindChrome();
  }

  /* ================= ٤) حل خطوة بخطوة · ٥) بطاقات القوانين · ٦) امتحان زي الوزارة ================= */
  function splitSteps(s) {
    s = String(s || '').trim();
    if (!s) return [];
    var out = [], buf = '';
    for (var i = 0; i < s.length; i++) {
      var ch = s.charAt(i); buf += ch;
      if (ch === '.') {
        var pv = s.charAt(i - 1), nx = s.charAt(i + 1);
        if (/[0-9٠-٩]/.test(pv) && /[0-9٠-٩]/.test(nx)) { continue; }
      }
      if (ch === '.' || ch === '؛' || ch === '؟' || ch === '?') { if (buf.trim()) out.push(buf.trim()); buf = ''; }
    }
    if (buf.trim()) out.push(buf.trim());
    return out;
  }
  function stepsBlock(ex, q, uid) {
    var steps = splitSteps(q.explain);
    if (steps.length < 2) return '';
    var html = '<button class="btn btn--block" type="button" data-steps="' + esc(uid) + '">حل خطوة بخطوة</button>' +
      '<ol class="steps" id="steps-' + esc(uid) + '" hidden>';
    steps.forEach(function (s) { html += '<li>' + examMath(ex, s) + '</li>'; });
    return html + '</ol>';
  }
  function wireSteps(root) {
    var btns = root.querySelectorAll('[data-steps]');
    for (var i = 0; i < btns.length; i++) btns[i].addEventListener('click', function () {
      var box = document.getElementById('steps-' + this.getAttribute('data-steps'));
      if (!box) return;
      var show = box.hasAttribute('hidden');
      if (show) box.removeAttribute('hidden'); else box.setAttribute('hidden', '');
      this.textContent = show ? 'اخفي الخطوات' : 'حل خطوة بخطوة';
    });
  }

  /* ---------- ٥) بطاقات القوانين ---------- */
  var CARD = { list: [], i: 0, open: false, busy: false };
  function loadCards(cb) {
    if (window.ELAMER_CARDS) { cb(); return; }
    if (CARD.busy) return;
    CARD.busy = true;
    var sc = document.createElement('script');
    sc.src = 'data/cards.js';
    sc.onload = function () { CARD.busy = false; cb(); };
    sc.onerror = function () { CARD.busy = false; cb(); };
    document.body.appendChild(sc);
  }
  function cardsFor(g) {
    var all = window.ELAMER_CARDS || {}, out = [];
    Object.keys(all).forEach(function (id) { if (all[id].g === g) out.push(id); });
    return out;
  }
  function renderCards() {
    digitHindi = false;
    var g = toolGrade();
    app.innerHTML = subbar('بطاقات القوانين', 'قواعد كل درس في كارت · اقلب وشوف', '#/') +
      '<div class="study-panel"><p>كل كارت فيه قواعد درس واحد من شرح العامر. اقرأ السؤال في دماغك، اقلب الكارت، وشوف القواعد.</p>' +
      '<div class="study-fields">' + toolGradeSelect('cardGrade') + '</div>' +
      '<button class="btn btn--gold btn--block" id="cardStart" type="button">ابدأ البطاقات</button></div>' +
      '<div id="cardOut"></div>' + footer();
    document.title = 'بطاقات القوانين · مستر عامر';
    var sel = document.getElementById('cardGrade');
    if (sel) sel.addEventListener('change', function () { store.set(TOOL.grade, this.value); renderCards(); });
    var b = document.getElementById('cardStart');
    if (b) b.addEventListener('click', function () {
      var out = document.getElementById('cardOut');
      if (out) out.innerHTML = '<div class="empty"><strong>بيحمّل البطاقات…</strong></div>';
      loadCards(function () {
        var ids = cardsFor(toolGrade());
        if (!ids.length) { if (out) out.innerHTML = '<div class="empty"><strong>مفيش بطاقات للصف ده لسه</strong><p>البطاقات بتتبني من صفحات الشرح، والصف ده لسه ملهوش صفحات شرح.</p></div>'; return; }
        CARD.list = ids; CARD.i = 0; CARD.open = false; paintCard();
      });
    });
    bindChrome();
  }
  function paintCard() {
    var out = document.getElementById('cardOut');
    if (!out) return;
    var all = window.ELAMER_CARDS || {}, id = CARD.list[CARD.i], c = all[id];
    if (!c) return;
    var g = gradeById[c.g] || {};
    var html = '<div class="grouphead">كارت ' + ar(CARD.i + 1) + ' من ' + ar(CARD.list.length) + ' · ' + esc(g.name || '') + '</div>' +
      '<div class="qcard" id="theCard" style="cursor:pointer">' +
      '<span class="qtag">' + (CARD.open ? 'القواعد' : 'درس') + '</span>' +
      '<p class="qtext" style="font-size:24px;font-weight:800">' + esc(c.t) + '</p>';
    if (CARD.open) {
      html += '<ol class="steps">' + c.r.map(function (r) { return '<li>' + esc(r) + '</li>'; }).join('') + '</ol>';
    } else {
      html += '<p class="exam__hint">اضغط الكارت تشوف القواعد</p>';
    }
    html += '</div><div class="study-shortcuts">' +
      '<button class="btn" type="button" id="cardPrev"' + (CARD.i === 0 ? ' disabled' : '') + '>اللي قبله</button>' +
      '<button class="btn btn--gold" type="button" id="cardNext">' + (CARD.i === CARD.list.length - 1 ? 'خلصت البطاقات' : 'اللي بعده') + '</button>' +
      '<a class="btn" href="' + esc('.' + c.p) + '">افتح شرح الدرس</a></div>';
    out.innerHTML = html;
    var card = document.getElementById('theCard');
    if (card) card.addEventListener('click', function () { CARD.open = !CARD.open; paintCard(); });
    var pv = document.getElementById('cardPrev');
    if (pv) pv.addEventListener('click', function () { if (CARD.i > 0) { CARD.i -= 1; CARD.open = false; paintCard(); } });
    var nx = document.getElementById('cardNext');
    if (nx) nx.addEventListener('click', function () {
      if (CARD.i === CARD.list.length - 1) { CARD.i = 0; CARD.open = false; paintCard(); toast('رجعت لأول كارت'); return; }
      CARD.i += 1; CARD.open = false; paintCard();
    });
  }

  /* ---------- ٦) امتحان زي الوزارة ---------- */
  var WZ = { paper: null, i: 0, picks: {}, left: 0, timer: null, started: 0, grade: '' };
  /* ---------- السبورة (نسخة الشاشة الكاملة) ---------- */
  var WBK = 'elamer.wb.v2';
  var WBPAL = ['#14213d', '#B3261E', '#0B5394', '#1B5E20'];
  var WBSYM = ['×', '÷', '√', 'π', '²', '³', '°', '∠', '⊥', '∥', '≤', '≥', '≠', '≈', '±', '∞', '½', '⅓', '¼', '∑', 'Δ', 'θ'];
  var WB = null, WBCTX = null, WBCV = null, WBSTROKE = null;

  function wbLoad() {
    var d = store.get(WBK, null);
    if (!d || !d.pages || !d.pages.length) d = { pages: [{ items: [] }], cur: 0, at: 0 };
    return d;
  }
  function wbPersist() { if (!WB) return; WB.at = Date.now(); store.set(WBK, { pages: WB.pages, cur: WB.cur, at: WB.at }); }
  function wbItems() { return (WB.pages[WB.cur] || { items: [] }).items; }
  function wbSnap() {
    if (!WB) return;
    WB.hist = WB.hist || [];
    WB.hist.push(JSON.stringify(wbItems()));
    if (WB.hist.length > 80) WB.hist.shift();
    WB.future = [];
  }
  function wbUndo() {
    if (!WB || !WB.hist || !WB.hist.length) return;
    WB.future = WB.future || [];
    WB.future.push(JSON.stringify(wbItems()));
    WB.pages[WB.cur].items = JSON.parse(WB.hist.pop());
    WB.sel = null;
    wbPersist(); wbPaint();
  }
  function wbRedo() {
    if (!WB || !WB.future || !WB.future.length) return;
    WB.hist = WB.hist || [];
    WB.hist.push(JSON.stringify(wbItems()));
    WB.pages[WB.cur].items = JSON.parse(WB.future.pop());
    WB.sel = null;
    wbPersist(); wbPaint();
  }

  function renderWb() {
    digitHindi = false;
    WB = WB ? WB : wbLoad();
    WB.tool = WB.tool || 'pen';
    WB.color = WB.color || WBPAL[0];
    WB.size = WB.size || 1.8;
    /* v366: سُمك الخط بيتحفظ، والافتراضي بقى رفيع (٢٫٥) */
    var szv0 = store.get('elamer.wb.sizev', 0);
    if (szv0 < 2) { WB.size = 1.8; store.set('elamer.wb.size', 1.8); store.set('elamer.wb.sizev', 2); }
    else { var szs1 = +store.get('elamer.wb.size', 0); if (szs1 > 0) WB.size = szs1; }
    WB.view = WB.view || { s: 1, x: 0, y: 0 };
    WB.sel = null;
    if (WB.precise == null) { var pv0 = store.get('elamer.wb.precise', null); WB.precise = (pv0 === null ? true : pv0 === true); }
    if (!WB.cursor) {
      var curV = store.get('elamer.wb.curv', 0);
      var savedCur = store.get('elamer.wb.cursor', null);
      if (curV < 4) {
        /* v366: الحبر بيطلع تحت الصباع بالظبط (إزاحة صفر) عشان الكتابة على المذكرة تبقى دقيقة */
        WB.cursor = { on: true, y: 0 };
        store.set('elamer.wb.cursor', WB.cursor);
        store.set('elamer.wb.curv', 4);
      } else {
        WB.cursor = (savedCur && typeof savedCur === 'object') ? { on: !!savedCur.on, y: (+savedCur.y >= 0 ? +savedCur.y : 20) } : { on: true, y: 20 };
      }
    }
    /* v372: إزاحة الحبر بتترجع صفر مرة واحدة على كل جهاز، مهما كان المحفوظ القديم (كان ممكن يفضل ٢٠) */
    if (store.get('elamer.wb.curv2', 0) < 1) {
      WB.cursor = { on: true, y: 0 };
      store.set('elamer.wb.cursor', WB.cursor);
      store.set('elamer.wb.curv2', 1);
    }
    document.body.classList.add('wb-open');
    app.innerHTML =
      '<div class="wbx" id="wbx">' +
        '<div class="wbx__bar" id="wbxBar">' +
          '<button class="wbx__b wbx__mode" id="wbMode" title="تبديل التصفح/الكتابة">✏️ كتابة</button>' +
          WBPAL.map(function (c) { return '<button class="wbx__dot" data-wbcolor="' + c + '" style="background:' + c + '"></button>'; }).join('') +
          '<button class="wbx__b" data-wbtool="eraser" title="ممحاة">🧽</button>' +
          '<button class="wbx__b" data-wbtool="text" title="كتابة بالكيبورد">أ</button>' +
          '<button class="wbx__b" id="wbUndo" title="تراجع">↶</button>' +
          '<button class="wbx__b" id="wbDel" title="مسح المحدد" hidden>🗑</button>' +
          '<button class="wbx__b" id="wbxMore" title="أدوات تانية">⋯</button>' +
          '<button class="wbx__b" id="wbxClose" title="قفل">✕</button>' +
        '</div>' +
        '<div class="wbx__bar wbx__bar2" id="wbxBar2">' +
          '<button class="wbx__b wbx__pgb" id="wbPrevPage" title="الصفحة السابقة">◀</button>' +
          '<span class="wbx__pg wbx__pg--big">صفحة <b id="wbPageNo">' + ar(WB.cur + 1) + '</b></span>' +
          '<button class="wbx__b wbx__pgb" id="wbNextPage" title="الصفحة التالية">▶</button>' +
          '<button class="wbx__b wbx__fileb" id="wbClearPdf" title="ارجع للسبورة العادية" hidden>✕ الملف</button>' +
          '<span class="wbx__sep"></span>' +
          '<button class="wbx__b" data-wbsize="1.4" title="خط رفيع جدًا">·</button>' +
          '<button class="wbx__b" data-wbsize="1.8" title="خط رفيع">•</button>' +
          '<button class="wbx__b" data-wbsize="3.2" title="خط وسط">●●</button>' +
          '<button class="wbx__b" data-wbsize="6.5" title="خط عريض">●●●</button>' +
        '</div>' +
        '<div class="wbx__panwarn" id="wbPanWarn" hidden>✋ وضع التصفح — الكتابة مقفولة. اضغط «✏️ كتابة» عشان ترسم</div>' +
        '<div class="wbx__docs" id="wbDocs" hidden>' +
          '<div class="wbx__docsbar">' +
            '<input id="wbDocsQ" class="wbx__in" type="search" placeholder="دوّر على مذكرة…" autocomplete="off">' +
            '<button class="wbx__b" id="wbDocsClose">✕</button>' +
          '</div>' +
          '<div class="wbx__docslist" id="wbDocsList"></div>' +
        '</div>' +
        '<div class="wbx__scrim" id="wbScrim" hidden></div>' +
        '<div class="wbx__more" id="wbxMorePanel" hidden>' +
          '<button class="wbx__b" data-wbtool="select">↖ تحديد</button>' +
          '<button class="wbx__b" data-wbtool="marker">🖍️ تحديد قلم</button>' +
          '<button class="wbx__b" data-wbtool="pan">✋ تحريك</button>' +
          '<button class="wbx__b" data-wbsize="1.8">• رفيع</button>' +
          '<button class="wbx__b" data-wbsize="3.2">●● وسط</button>' +
          '<button class="wbx__b" data-wbsize="6.5">●●● عريض</button>' +
          '<button class="wbx__b" data-wbtool="line">خط</button>' +
          '<button class="wbx__b" data-wbtool="circle">دايرة</button>' +
          '<button class="wbx__b" data-wbtool="tri">مثلث</button>' +
          '<button class="wbx__b" data-wbtool="angle">زاوية</button>' +
          '<button class="wbx__b" data-wbtool="axes">محاور</button>' +
          '<button class="wbx__b" data-wbtool="text">كتابة</button>' +
          '<button class="wbx__b" data-wbtool="image">صورة</button>' +
          '<span class="wbx__sep"></span>' +
          '<button class="wbx__b" id="wbPrev">◀</button>' +
          '<span class="wbx__pg">صفحة <b id="wbPageNo">' + ar(WB.cur + 1) + '</b></span>' +
          '<button class="wbx__b" id="wbNext">▶</button>' +
          '<button class="wbx__b" id="wbNewPage">+ صفحة</button>' +
          '<button class="wbx__b" id="wbZoomReset">١٠٠٪</button>' +
          '<button class="wbx__b" id="wbGoPage">روح لصفحة #</button>' +
          '<button class="wbx__b" id="wbFit">ملاءمة العرض</button>' +
          '<button class="wbx__b" id="wbFitFull">ملاءمة الصفحة</button>' +
          '<button class="wbx__b" id="wbLast">آخر مكان</button>' +
          '<button class="wbx__b" id="wbPrecise">🎯 خط دقيق</button>' +
          '<button class="wbx__b" id="wbOffset">🖊 مؤشر</button>' +
          '<button class="wbx__b" id="wbOffUp">أعلى +</button>' +
          '<button class="wbx__b" id="wbOffDown">أقل −</button>' +
          '<button class="wbx__b" id="wbPdfOpen">📄 افتح PDF</button>' +
          '<button class="wbx__b" id="wbPdfApp">📚 من التطبيق</button>' +
          '<button class="wbx__b" id="wbPdfClear">🗑 امسح الملف</button>' +
          '<button class="wbx__b" id="wbPng">صورة</button>' +
          '<button class="wbx__b" id="wbPdf">PDF</button>' +
          '<button class="wbx__b" id="wbSaveLesson">💾 حفظ على الدرس</button>' +
          '<select id="wbExam" class="wbx__sel"></select>' +
          '<div class="wbx__syms">' + WBSYM.map(function (c) { return '<button class="wbx__b" data-wbsym="' + esc(c) + '">' + esc(c) + '</button>'; }).join('') + '</div>' +
        '</div>' +
        '<canvas class="wbx__cv" id="wbCanvas"></canvas>' +
        '<div class="wbx__nib" id="wbNib" hidden><i></i></div>' +
        '<div class="wbx__ed" id="wbEditor" hidden>' +
          '<canvas id="wbPreviewCv" class="wbx__prev" width="700" height="110"></canvas>' +
          '<input id="wbInput" class="wbx__in" type="text" placeholder="اكتب هنا: عربي أو أرقام أو معادلة…" autocomplete="off">' +
          '<div class="wbx__edhint">تقدر تكتب بإيدك من كيبورد الموبايل (وضع الكتابة اليدوية)</div>' +
          '<div class="wbx__keys" id="wbKeys">' +
            '<button class="wbx__b" data-wbins="^2">أس ²</button>' +
            '<button class="wbx__b" data-wbins="/">كسر /</button>' +
            '<button class="wbx__b" data-wbins="sqrt()">جذر</button>' +
            '<button class="wbx__b" data-wbins="(">(</button>' +
            '<button class="wbx__b" data-wbins=")">)</button>' +
            '<button class="wbx__b" data-wbins="×">×</button>' +
            '<button class="wbx__b" data-wbins="÷">÷</button>' +
            '<button class="wbx__b" data-wbins="π">π</button>' +
            '<button class="wbx__b" data-wbins="∫">∫</button>' +
            '<button class="wbx__b" data-wbins="∑">∑</button>' +
            '<button class="wbx__b" data-wbins="°">°</button>' +
            '<button class="wbx__b" data-wbins="∠">∠</button>' +
            '<button class="wbx__b" data-wbins="≤">≤</button>' +
            '<button class="wbx__b" data-wbins="≥">≥</button>' +
            '<button class="wbx__b" data-wbins="≠">≠</button>' +
            '<button class="wbx__b" data-wbins="±">±</button>' +
          '</div>' +
          '<div class="wbx__edrow">' +
            '<button class="wbx__b" data-wbed="24">صغير</button>' +
            '<button class="wbx__b wbx__b--on" data-wbed="34">وسط</button>' +
            '<button class="wbx__b" data-wbed="48">كبير</button>' +
            '<button class="wbx__b" id="wbEdCancel">إلغاء</button>' +
            '<button class="wbx__b wbx__b--on" id="wbEdOk">حط على اللوحة</button>' +
          '</div>' +
        '</div>' +
        '<div class="wbx__hint" id="wbxHint">↖ تحرّك أي عنصر · بإصبعين تكبّر وتحرّك اللوحة</div>' +
        '<div class="wbx__out" id="wbOut" hidden></div>' +
        '<div class="wbx__dbg" id="wbDbg" hidden></div>' +
      '</div>';
    document.title = 'السبورة · مستر عامر';
    wbBind();
    wbResize();
    if (WBPDF.doc) wbRenderPdfPage(WB.cur, wbPaint);
    else wbRestorePdf();
    wbPaint();
    try {
      if (document.fonts && document.fonts.load) {
        document.fonts.load('700 30px Cairo', 'أبجدهوز').then(function () {
          wbPaint();
          var ed = document.getElementById('wbEditor');
          if (ed && !ed.hidden) wbPreview();
        }).catch(function () {});
      }
    } catch (e) {}
    setTimeout(function () { var h = document.getElementById('wbxHint'); if (h) h.style.opacity = 0; }, 3500);
  }

  function wbResize() {
    WBCV = document.getElementById('wbCanvas');
    if (!WBCV) return;
    var cw = WBCV.clientWidth, ch = WBCV.clientHeight;
    if (!cw || !ch) { requestAnimationFrame(function () { wbResize(); wbPaint(); }); return; }
    var dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    WBCV.width = Math.floor(cw * dpr);
    WBCV.height = Math.floor(ch * dpr);
    WB.dpr = dpr;
    WBCTX = WBCV.getContext('2d');
    /* v366: اللوحة مابتسيبش اللمسة لأي حاوية — لا سكرول ولا تحديد نص ولا قائمة طويلة الضغط */
    try {
      WBCV.style.touchAction = 'none';
      WBCV.style.webkitUserSelect = 'none';
      WBCV.style.userSelect = 'none';
      WBCV.style.webkitTouchCallout = 'none';
    } catch (e) {}
    if (!WBCV.__wbCtxMenu) {
      WBCV.__wbCtxMenu = 1;
      WBCV.addEventListener('contextmenu', function (ev) { try { ev.preventDefault(); } catch (x) {} }, { passive: false });
    }
  }

  function wbSanitizeView() {
    var v = WB.view || (WB.view = { s: 1, x: 0, y: 0 });
    if (!isFinite(v.s) || v.s <= 0) v.s = 1;
    if (!isFinite(v.x)) v.x = 0;
    if (!isFinite(v.y)) v.y = 0;
    if (!isFinite(WB.size) || WB.size <= 0) WB.size = 4;
    if (!isFinite(WB.cur) || WB.cur < 0 || WB.cur >= (WB.pages || []).length) WB.cur = 0;
  }
  function wbPaintStroke() {
    var s = WBSTROKE;
    if (!s || !s.p || !s.p.length || !WBCTX) return;
    var top = wbPageTop(s.page || 0);
    WBCTX.save();
    WBCTX.globalAlpha = s.a == null ? 1 : s.a;
    WBCTX.strokeStyle = s.c; WBCTX.fillStyle = s.c;
    WBCTX.lineCap = 'round'; WBCTX.lineJoin = 'round';
    WBCTX.lineWidth = Math.max(0.8, s.s || 3);
    if (s.p.length === 1) {
      WBCTX.beginPath();
      WBCTX.arc(s.p[0].x, s.p[0].y + top, Math.max(1.2, (s.s || 3) * 0.7), 0, Math.PI * 2);
      WBCTX.fill();
    } else {
      WBCTX.beginPath();
      for (var i = 0; i < s.p.length; i++) {
        var pt = s.p[i];
        if (i === 0) WBCTX.moveTo(pt.x, pt.y + top); else WBCTX.lineTo(pt.x, pt.y + top);
      }
      WBCTX.stroke();
    }
    WBCTX.restore();
  }
  function wbPaint(extra) {
    if (!WBCTX || !WBCV) return;
    wbSanitizeView();
    var v = WB.view, dpr = WB.dpr || 1;
    WBCTX.setTransform(1, 0, 0, 1, 0, 0);
    WBCTX.clearRect(0, 0, WBCV.width, WBCV.height);
    WBCTX.setTransform(dpr * v.s, 0, 0, dpr * v.s, dpr * v.x, dpr * v.y);
    var y0 = -v.y / v.s, y1 = (WBCV.clientHeight - v.y) / v.s;
    var nPages = WB.pages.length;
    for (var pi = 0; pi < nPages; pi++) {
      var ptop = wbPageTop(pi), bgp = wbPageBgOf(pi);
      var ph = bgp ? bgp.h : 0;
      if (WBPDF.doc && (ptop + ph < y0 - 200 || ptop > y1 + 200)) continue;
      WBCTX.save();
      WBCTX.translate(0, ptop);
      if (bgp) {
        if (bgp._img) {
          WBCTX.drawImage(bgp._img, 0, 0, bgp.w, bgp.h);
        } else if (!bgp._loading && !bgp._err) {
          bgp._loading = true;
          (function (b) {
            var bim = new Image();
            bim.onload = function () { b._img = bim; b._loading = false; wbPaint(); };
            bim.onerror = function () { b._err = true; b._loading = false; };
            bim.src = b.src;
          })(bgp);
        }
        if (WBPDF.doc) {
          WBCTX.strokeStyle = 'rgba(20,33,61,.18)';
          WBCTX.lineWidth = 1 / v.s;
          WBCTX.strokeRect(0, 0, bgp.w, bgp.h);
        }
      }
      if (WBPDF.doc && bgp === null && WB.pages[pi] && WB.pages[pi].pdf) wbQueueRender(pi);
      var its = WB.pages[pi].items || [];
      if (extra && pi === WB.cur) its = its.concat([extra]);
      wbDrawItems(WBCTX, its, v.s);
      WBCTX.restore();
    }
    var selIt = WB.sel == null ? null : wbItems()[WB.sel];
    if (selIt) {
      var sb = wbItemBox(selIt);
      if (sb) {
        var pad = 10;
        WBCTX.save();
        WBCTX.translate(0, wbPageTop(WB.cur));
        WBCTX.strokeStyle = '#0B5394'; WBCTX.lineWidth = 1.6 / v.s;
        WBCTX.setLineDash([7 / v.s, 5 / v.s]);
        WBCTX.strokeRect(sb.x - pad, sb.y - pad, sb.w + pad * 2, sb.h + pad * 2);
        WBCTX.restore();
      }
    }
    wbPaintStroke();
    var pno = document.getElementById('wbPageNo');
    if (pno) pno.textContent = ar(WB.cur + 1);
    var cf = document.getElementById('wbClearPdf');
    if (cf) cf.hidden = !WBPDF.doc;
    var delBtn = document.getElementById('wbDel');
    if (delBtn) delBtn.hidden = !selIt;
    var tools = app.querySelectorAll('[data-wbtool]');
    for (var i = 0; i < tools.length; i++) {
      tools[i].classList.toggle('wbx__b--on', tools[i].getAttribute('data-wbtool') === WB.tool);
    }
    var dots = app.querySelectorAll('[data-wbcolor]');
    for (var j = 0; j < dots.length; j++) dots[j].classList.toggle('wbx__dot--on', dots[j].getAttribute('data-wbcolor') === WB.color);
  }

  function wbStrokeVar(ctx, it) {
    var p = it.p, n = p.length, base = it.s;
    if (!n) return;
    if (n < 2) {
      ctx.beginPath(); ctx.fillStyle = it.c;
      ctx.arc(p[0].x, p[0].y, Math.max(0.8, base * (p[0].w || 1) / 2), 0, Math.PI * 2); ctx.fill(); return;
    }
    var precise = WB.precise === true;
    for (var i = 0; i < n - 1; i++) {
      var w1 = base * (p[i].w || 1), w2 = base * (p[i + 1].w || 1);
      ctx.beginPath();
      ctx.lineWidth = Math.max(0.6, (w1 + w2) / 2);
      ctx.moveTo(p[i].x, p[i].y);
      if (precise || n < 3) {
        ctx.lineTo(p[i + 1].x, p[i + 1].y);
      } else {
        var p0 = p[i - 1] || p[i], p3 = p[i + 2] || p[i + 1];
        var c1x = p[i].x + (p[i + 1].x - p0.x) / 6, c1y = p[i].y + (p[i + 1].y - p0.y) / 6;
        var c2x = p[i + 1].x - (p3.x - p[i].x) / 6, c2y = p[i + 1].y - (p3.y - p[i].y) / 6;
        ctx.bezierCurveTo(c1x, c1y, c2x, c2y, p[i + 1].x, p[i + 1].y);
      }
      ctx.stroke();
    }
  }

  function wbTryShape(it) {
    var src = it.p, p = [];
    for (var q = 0; q < src.length; q += 2) p.push(src[q]);
    if (src.length % 2) p.push(src[src.length - 1]);
    if (p.length < 6) return null;
    var minx = Infinity, miny = Infinity, maxx = -Infinity, maxy = -Infinity;
    p.forEach(function (z) { minx = Math.min(minx, z.x); miny = Math.min(miny, z.y); maxx = Math.max(maxx, z.x); maxy = Math.max(maxy, z.y); });
    var bw = maxx - minx, bh = maxy - miny, diag = Math.hypot(bw, bh);
    if (diag < 60) return null;
    var len = 0;
    for (var i = 1; i < p.length; i++) len += Math.hypot(p[i].x - p[i - 1].x, p[i].y - p[i - 1].y);
    if (len < 110) return null;
    var first = p[0], last = p[p.length - 1];
    var closed = Math.hypot(last.x - first.x, last.y - first.y) < Math.max(26, diag * 0.3);
    if (!closed && len < diag * 1.2) {
      var ab = Math.hypot(last.x - first.x, last.y - first.y);
      if (ab > diag * 0.8) {
        var maxd = 0;
        p.forEach(function (z) { var d = Math.abs((last.x - first.x) * (first.y - z.y) - (first.x - z.x) * (last.y - first.y)) / (ab || 1); if (d > maxd) maxd = d; });
        if (maxd < Math.max(8, diag * 0.09)) return { type: 'shape', sh: 'line', c: it.c, s: it.s, x1: first.x, y1: first.y, x2: last.x, y2: last.y };
      }
      return null;
    }
    if (!closed) return null;
    var cx = (minx + maxx) / 2, cy = (miny + maxy) / 2, meanR = 0;
    p.forEach(function (z) { meanR += Math.hypot(z.x - cx, z.y - cy); });
    meanR /= p.length;
    var dev = 0;
    p.forEach(function (z) { dev += Math.abs(Math.hypot(z.x - cx, z.y - cy) - meanR); });
    dev /= p.length;
    var aspect = bw / Math.max(1, bh);
    if (meanR > 0 && dev / meanR < 0.14 && aspect > 0.72 && aspect < 1.38) {
      return { type: 'shape', sh: 'circle', c: it.c, s: it.s, x1: cx, y1: cy, x2: cx + meanR, y2: cy };
    }
    var corners = 0, step = Math.max(1, Math.floor(p.length / 24));
    var prevA = null;
    for (var ci = step; ci < p.length; ci += step) {
      var a1 = Math.atan2(p[ci].y - p[ci - step].y, p[ci].x - p[ci - step].x);
      if (prevA != null) {
        var dd = Math.abs(((a1 - prevA + Math.PI * 3) % (Math.PI * 2)) - Math.PI);
        if (dd > 0.9) corners++;
      }
      prevA = a1;
    }
    var area = 0;
    for (var ai = 0; ai < p.length; ai++) {
      var q1 = p[ai], q2 = p[(ai + 1) % p.length];
      area += q1.x * q2.y - q2.x * q1.y;
    }
    area = Math.abs(area / 2);
    var fill = area / Math.max(1, bw * bh);
    if (corners >= 3 && corners <= 6 && fill > 0.78) {
      return { type: 'shape', sh: 'rect', c: it.c, s: it.s, x1: minx, y1: miny, x2: maxx, y2: maxy };
    }
    if (corners >= 2 && corners <= 4 && fill > 0.3 && fill < 0.68) {
      return { type: 'shape', sh: 'tri', c: it.c, s: it.s, x1: minx, y1: miny, x2: maxx, y2: maxy };
    }
    return null;
  }

  function wbStrokePath(ctx, pts) {
    if (!pts.length) return;
    ctx.beginPath();
    if (pts.length < 3) {
      ctx.moveTo(pts[0].x, pts[0].y);
      ctx.lineTo(pts[pts.length - 1].x, pts[pts.length - 1].y);
      ctx.stroke();
      return;
    }
    ctx.moveTo(pts[0].x, pts[0].y);
    for (var i = 1; i < pts.length - 1; i++) {
      var mx = (pts[i].x + pts[i + 1].x) / 2, my = (pts[i].y + pts[i + 1].y) / 2;
      ctx.quadraticCurveTo(pts[i].x, pts[i].y, mx, my);
    }
    var last = pts[pts.length - 1];
    ctx.lineTo(last.x, last.y);
    ctx.stroke();
  }


  /* ---------- نص السبورة: كسور وأسس مطبوعة + تحديد وتحريك ---------- */
  var WBMEAS = null;
  function wbMCtx() { if (!WBMEAS) { var c = document.createElement('canvas'); WBMEAS = c.getContext('2d'); } WBMEAS.direction = 'ltr'; return WBMEAS; }
  function wbFont(size) { return '700 ' + size + 'px Cairo, "Noto Naskh Arabic", "Noto Sans Arabic", Tahoma, sans-serif'; }
  function wbSymSrc(c) {
    var m = { '²': '^2', '³': '^3', '½': '1/2', '⅓': '1/3', '¼': '1/4', '·': '*', '×': '×' };
    return m[c] || c;
  }
  function wbAtoms(t, size) {
    var out = [], i = 0, plain = '', small = size * 0.62;
    function flush() { if (plain) { out.push({ k: 't', v: plain }); plain = ''; } }
    while (i < t.length) {
      var ch = t[i];
      if (ch === '^' || ch === '_') {
        var j = i + 1, v = '';
        if (t[j] === '{') { var e = t.indexOf('}', j); if (e > j) { v = t.slice(j + 1, e); i = e + 1; } else { v = t.slice(j); i = t.length; } }
        else { v = t.slice(j, j + 1); i = j + 1; }
        if (v) { flush(); out.push({ k: ch === '^' ? 'sup' : 'sub', v: v }); }
        continue;
      }
      var sq = /^sqrt\(([^)]*)\)/.exec(t.slice(i));
      if (sq) { flush(); out.push({ k: 'sqrt', v: sq[1] }); i += sq[0].length; continue; }
      var m = /^([0-9\u0660-\u0669]+)\/([0-9\u0660-\u0669]+)/.exec(t.slice(i));
      if (m) { flush(); out.push({ k: 'frac', n: m[1], d: m[2] }); i += m[0].length; continue; }
      plain += ch; i += 1;
    }
    flush();
    var x = wbMCtx();
    out.forEach(function (a) {
      if (a.k === 't') { x.font = wbFont(size); a.w = x.measureText(a.v).width; }
      else if (a.k === 'sqrt') { x.font = wbFont(size * 1.1); a.gw = x.measureText('√').width; x.font = wbFont(size); a.iw = x.measureText(a.v).width; a.w = a.gw + a.iw + 6; }
      else if (a.k === 'sup' || a.k === 'sub') { x.font = wbFont(small); a.w = x.measureText(a.v).width + 1; }
      else { x.font = wbFont(small); a.w = Math.max(x.measureText(a.n).width, x.measureText(a.d).width) + 6; }
    });
    return out;
  }
  function wbTextWidth(it) {
    var lines = wbWrapLines(it.t || '', it.s, wbTextMaxW(it)), w = 0;
    lines.forEach(function (ln) { var lw = 0; wbAtoms(ln, it.s).forEach(function (a) { lw += a.w; }); w = Math.max(w, lw); });
    return w;
  }
  function wbTextHeight(it) {
    var lines = wbWrapLines(it.t || '', it.s, wbTextMaxW(it));
    return lines.length * it.s * 1.3;
  }
  function wbWrapLines(t, size, maxW) {
    var words = String(t || '').split(' '), lines = [], cur = '';
    words.forEach(function (w) {
      var cand = cur ? cur + ' ' + w : w, width = 0;
      wbAtoms(cand, size).forEach(function (a) { width += a.w; });
      if (width > maxW && cur) { lines.push(cur); cur = w; } else { cur = cand; }
    });
    if (cur) lines.push(cur);
    return lines.length ? lines : [''];
  }
  function wbTextMaxW(it) { return it.mw || 560; }
  function wbDrawText(ctx, it) {
    var size = it.s || 26, maxW = wbTextMaxW(it);
    var lines = wbWrapLines(it.t || '', size, maxW), lh = size * 1.3;
    var top = it.y - ((lines.length - 1) * lh) / 2;
    for (var li = 0; li < lines.length; li++) {
      wbDrawLine(ctx, { t: lines[li], x: it.x, y: top + li * lh, s: size, c: it.c });
    }
  }
  function wbDrawLine(ctx, it) {
    var size = it.s || 26, small = size * 0.62, atoms = wbAtoms(it.t || '', size);
    var total = 0; atoms.forEach(function (a) { total += a.w; });
    var cx = it.x - total / 2, base = it.y + size * 0.35;
    ctx.fillStyle = it.c; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    try { ctx.direction = 'ltr'; } catch (e) {}
    atoms.forEach(function (a) {
      if (a.k === 't') {
        ctx.font = wbFont(size); ctx.fillText(a.v, cx, base);
      } else if (a.k === 'sqrt') {
        ctx.font = wbFont(size * 1.1); ctx.fillText('√', cx, base);
        ctx.font = wbFont(size); ctx.fillText(a.v, cx + a.gw, base);
        ctx.save(); ctx.strokeStyle = it.c; ctx.lineWidth = Math.max(1.2, size * 0.05);
        ctx.beginPath(); ctx.moveTo(cx + a.gw + 1, base - size * 0.76); ctx.lineTo(cx + a.gw + a.iw + 2, base - size * 0.76); ctx.stroke(); ctx.restore();
      } else if (a.k === 'sup') {
        ctx.font = wbFont(small); ctx.fillText(a.v, cx, base - size * 0.42);
      } else if (a.k === 'sub') {
        ctx.font = wbFont(small); ctx.fillText(a.v, cx, base + size * 0.22);
      } else {
        ctx.font = wbFont(small);
        var mid = cx + a.w / 2;
        ctx.fillText(a.n, mid - ctx.measureText(a.n).width / 2, base - size * 0.12);
        ctx.fillText(a.d, mid - ctx.measureText(a.d).width / 2, base + size * 0.46);
        ctx.save(); ctx.strokeStyle = it.c; ctx.lineWidth = Math.max(1.4, size * 0.05);
        ctx.beginPath(); ctx.moveTo(cx + 1, base + size * 0.12); ctx.lineTo(cx + a.w - 1, base + size * 0.12); ctx.stroke(); ctx.restore();
      }
      cx += a.w;
    });
  }
  function wbItemBox(it) {
    if (!it) return null;
    if (it.type === 'stroke') {
      var x1 = Infinity, y1 = Infinity, x2 = -Infinity, y2 = -Infinity;
      it.p.forEach(function (p) { x1 = Math.min(x1, p.x); y1 = Math.min(y1, p.y); x2 = Math.max(x2, p.x); y2 = Math.max(y2, p.y); });
      return { x: x1, y: y1, w: Math.max(1, x2 - x1), h: Math.max(1, y2 - y1) };
    }
    if (it.type === 'shape') {
      var ax = Math.min(it.x1, it.x2), ay = Math.min(it.y1, it.y2), bx = Math.max(it.x1, it.x2), by = Math.max(it.y1, it.y2);
      if (it.sh === 'circle') { var r = Math.hypot(it.x2 - it.x1, it.y2 - it.y1); ax = it.x1 - r; ay = it.y1 - r; bx = it.x1 + r; by = it.y1 + r; }
      return { x: ax, y: ay, w: Math.max(1, bx - ax), h: Math.max(1, by - ay) };
    }
    if (it.type === 'text') { var tw = wbTextWidth(it), th = wbTextHeight(it); return { x: it.x - tw / 2, y: it.y - th / 2, w: tw, h: th }; }
    if (it.type === 'image') return { x: it.x, y: it.y, w: it.w, h: it.h };
    return null;
  }
  function wbHitTest(w) {
    var items = wbItems(), tol = 16 / ((WB.view && WB.view.s) || 1);
    for (var i = items.length - 1; i >= 0; i--) {
      var b = wbItemBox(items[i]);
      if (!b) continue;
      if (w.x >= b.x - tol && w.x <= b.x + b.w + tol && w.y >= b.y - tol && w.y <= b.y + b.h + tol) return i;
    }
    return -1;
  }
  function wbShiftItem(it, dx, dy) {
    if (it.type === 'stroke') it.p.forEach(function (p) { p.x += dx; p.y += dy; });
    else if (it.type === 'shape') { it.x1 += dx; it.y1 += dy; it.x2 += dx; it.y2 += dy; }
    else { it.x += dx; it.y += dy; }
  }

  function wbDrawItems(ctx, items, div) {
    div = div || 1;
    items.forEach(function (it) {
      if (it.type === 'stroke') {
        ctx.save();
        ctx.globalAlpha = it.a == null ? 1 : it.a;
        ctx.strokeStyle = it.c; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
        wbStrokeVar(ctx, { c: it.c, s: it.s / div, p: it.p.map(function (q) { return { x: q.x, y: q.y, w: q.w }; }) });
        ctx.restore();
      } else if (it.type === 'shape') {
        ctx.save(); ctx.strokeStyle = it.c; ctx.lineWidth = it.s / div; ctx.lineCap = 'round';
        var x1 = it.x1, y1 = it.y1, x2 = it.x2, y2 = it.y2;
        ctx.beginPath();
        if (it.sh === 'line') { ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); }
        else if (it.sh === 'circle') { var r = Math.hypot(x2 - x1, y2 - y1); ctx.arc(x1, y1, r, 0, Math.PI * 2); }
        else if (it.sh === 'tri') { ctx.moveTo((x1 + x2) / 2, y1); ctx.lineTo(x2, y2); ctx.lineTo(x1, y2); ctx.closePath(); }
        else if (it.sh === 'angle') { ctx.moveTo(x1, y2); ctx.lineTo(x1, y1); ctx.moveTo(x1, y2); ctx.lineTo(x2, y2); }
        else if (it.sh === 'axes') { ctx.moveTo(x1, y2); ctx.lineTo(x2, y2); ctx.moveTo(x1, y2); ctx.lineTo(x1, y1); }
        else if (it.sh === 'rect') { ctx.rect(Math.min(x1, x2), Math.min(y1, y2), Math.abs(x2 - x1), Math.abs(y2 - y1)); }
        ctx.stroke(); ctx.restore();
      } else if (it.type === 'text') {
        ctx.save(); wbDrawText(ctx, it); ctx.restore();
      } else if (it.type === 'image' && it.src) {
        if (it._img) ctx.drawImage(it._img, it.x, it.y, it.w, it.h);
        else { var im = new Image(); im.onload = function () { it._img = im; wbPaint(); }; im.src = it.src; }
      }
    });
  }

  function wbBind() {
    var cv = document.getElementById('wbCanvas');
    if (!cv) return;
    var pointers = {}, mode = null, cur = null, startW = null, startV = null, pinch0 = null, startPage = 0;

    function toWorld(e) {
      var r = cv.getBoundingClientRect();
      return { x: (e.clientX - r.left - WB.view.x) / WB.view.s, y: (e.clientY - r.top - WB.view.y) / WB.view.s };
    }
    function segDraw() {
      if (!cur || cur.p.length < 2) return;
      var ctx = WBCTX, v = WB.view, dpr = WB.dpr || 1;
      ctx.setTransform(dpr * v.s, 0, 0, dpr * v.s, dpr * v.x, dpr * v.y);
      ctx.save();
      ctx.globalAlpha = cur.a == null ? 1 : cur.a;
      ctx.strokeStyle = cur.c; ctx.lineWidth = cur.s; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      var n = cur.p.length;
      var wa = cur.s * (cur.p[n - 2].w || 1), wb2 = cur.s * (cur.p[n - 1].w || 1);
      ctx.lineWidth = Math.max(0.6, (wa + wb2) / 2);
      if (n === 2 || WB.precise === true) {
        ctx.beginPath(); ctx.moveTo(cur.p[n - 2].x, cur.p[n - 2].y); ctx.lineTo(cur.p[n - 1].x, cur.p[n - 1].y); ctx.stroke();
      } else {
        var p0 = cur.p[n - 3] || cur.p[n - 2], p1 = cur.p[n - 2], p2 = cur.p[n - 1];
        var c1x = p1.x + (p2.x - p0.x) / 6, c1y = p1.y + (p2.y - p0.y) / 6;
        var c2x = p2.x - (p2.x - p1.x) / 6, c2y = p2.y - (p2.y - p1.y) / 6;
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.bezierCurveTo(c1x, c1y, c2x, c2y, p2.x, p2.y);
        ctx.stroke();
      }
      ctx.restore();
    }

    function wbErr(msg) {
      try {
        if (window.__wbErrShown) return;
        window.__wbErrShown = 1;
        toast('خطأ في السبورة: ' + msg);
      } catch (x) {}
    }
    function wbSafe(fn) {
      return function (ev) {
        try { return fn.call(this, ev); }
        catch (err) { try { console.error('[wb]', err); } catch (x) {} wbErr((err && err.message) ? err.message : String(err)); }
      };
    }
    var wbPtrDownAt = 0, wbPtrMoves = 0, wbTouchSeq = 0, wbPtrDown = false;
    function wbTouchOnly() { return !!window.TouchEvent; }
    function wbDown(e) {
      if (!e.__t && e.pointerType === 'touch' && wbTouchOnly()) return;
      e.preventDefault();
      if (!e.__t) WBD.path = 'pointer-' + (e.pointerType || '?');
      wbDbgHit('down', e);
      wbSanitizeView();
      if (e.pointerType === 'touch' || e.pointerType === 'pen') { wbPtrDownAt = Date.now(); wbPtrMoves = 0; wbPtrDown = true; }
      if (e.pointerType !== 'touch') { try { cv.setPointerCapture(e.pointerId); } catch (err) {} }
      pointers[e.pointerId] = { x: e.clientX, y: e.clientY };
      var ids = Object.keys(pointers);
      if (ids.length === 2) {
        var p1 = pointers[ids[0]], p2 = pointers[ids[1]];
        pinch0 = { d: Math.hypot(p2.x - p1.x, p2.y - p1.y), s: WB.view.s, cx: (p1.x + p2.x) / 2, cy: (p1.y + p2.y) / 2, vx: WB.view.x, vy: WB.view.y };
        mode = 'pinch';
        cur = null;
        return;
      }
      if (ids.length > 2) return;
      var wRaw = toWorld(e), w = wbLocalPt(wbDrawPoint(e, wRaw));
      if (WB.cursor && WB.cursor.on) wbNib(e, true);
      if (WB.tool === 'select') {
        var hit = wbHitTest(w);
        WB.sel = hit >= 0 ? hit : null;
        if (hit >= 0) { mode = 'move'; startW = w; }
        wbPaint();
        return;
      }
      if (WB.tool === 'pan') { mode = 'pan'; startW = { x: e.clientX, y: e.clientY, vx: WB.view.x, vy: WB.view.y }; return; }
      if (WB.tool === 'eraser') { mode = 'erase'; wbEraseAt(w); return; }
      if (WB.tool === 'text') { WB.textAt = w; wbOpenEditor(); mode = null; return; }
      if (WB.tool === 'image') { wbPickImage(w); mode = null; return; }
      if (WB.tool === 'pen' || WB.tool === 'marker') {
        mode = 'ink';
        var w0 = (e.pointerType === 'pen' && e.pressure > 0 && e.pressure < 1) ? (0.4 + e.pressure * 1.2) : 1.05;
        WBCTX.save();
        WBCTX.setTransform((WB.dpr || 1) * WB.view.s, 0, 0, (WB.dpr || 1) * WB.view.s, (WB.dpr || 1) * WB.view.x, (WB.dpr || 1) * WB.view.y);
        WBCTX.beginPath();
        WBCTX.fillStyle = WB.color;
        WBCTX.arc(w.x, w.y + wbPageTop(WB.cur), Math.max(1.6, (WB.tool === 'marker' ? WB.size * 4 : WB.size) * 0.7), 0, Math.PI * 2);
        WBCTX.fill();
        WBCTX.restore();
        cur = {
          type: 'stroke', c: WB.color, s: WB.tool === 'marker' ? WB.size * 4 : WB.size,
          a: WB.tool === 'marker' ? 0.32 : 1, p: [{ x: w.x, y: w.y, w: w0 }], t: e.timeStamp || Date.now(), wv: w0,
          page: WB.cur, t0: e.timeStamp || Date.now()
        };
        WBSTROKE = cur;
        return;
      }
      mode = 'shape';
      startW = w; startPage = WB.cur; cur = null;
    }

    function wbMove(e) {
      if (!e.__t && e.pointerType === 'touch' && wbTouchOnly()) return;
      if (!pointers[e.pointerId]) return;
      wbDbgHit('move', e);
      wbPtrMoves++;
      pointers[e.pointerId] = { x: e.clientX, y: e.clientY };
      if (WB.cursor && WB.cursor.on && mode !== 'pan' && mode !== 'pinch') wbNib(e, true);
      if (mode === 'pinch' && pinch0) {
        var ids = Object.keys(pointers);
        if (ids.length < 2) return;
        var p1 = pointers[ids[0]], p2 = pointers[ids[1]];
        var d = Math.hypot(p2.x - p1.x, p2.y - p1.y);
        var cx = (p1.x + p2.x) / 2, cy = (p1.y + p2.y) / 2;
        var ns = Math.max(0.4, Math.min(4, pinch0.s * (d / (pinch0.d || 1))));
        WB.view.s = ns;
        WB.view.x = cx - (pinch0.cx - pinch0.vx) * (ns / pinch0.s);
        WB.view.y = cy - (pinch0.cy - pinch0.vy) * (ns / pinch0.s);
        wbPaint();
        return;
      }
      if (mode === 'pan' && startW) {
        WB.view.x = startW.vx + (e.clientX - startW.x);
        WB.view.y = startW.vy + (e.clientY - startW.y);
        wbPaint();
        return;
      }
      if (mode === 'move' && startW && WB.sel != null) {
        var wmvw = wbDrawPoint(e, toWorld(e));
        var wmv = { x: wmvw.x, y: wmvw.y - wbPageTop(WB.cur) }, itmv = wbItems()[WB.sel];
        if (itmv) { wbShiftItem(itmv, wmv.x - startW.x, wmv.y - startW.y); startW = wmv; wbPaint(); }
        return;
      }
      if (mode === 'erase') { wbEraseAt(wbLocalPt(wbDrawPoint(e, toWorld(e)))); return; }
      if (mode === 'ink' && cur) {
        var evs = (e.getCoalescedEvents && e.getCoalescedEvents().length) ? e.getCoalescedEvents() : [e];
        if (evs.length > 8) evs = evs.slice(evs.length - 8);
        var moved = false;
        for (var ei = 0; ei < evs.length; ei++) {
          var ev = evs[ei];
          var ww = wbDrawPoint(ev, toWorld(ev));
          var w = { x: ww.x, y: ww.y - wbPageTop(cur.page || 0) };
          var last = cur.p[cur.p.length - 1];
          var dx = w.x - last.x, dy = w.y - last.y, dist = Math.hypot(dx, dy);
          if (dist < (cur.p.length > 1 ? 0.6 : 0.05)) continue;
          var now = ev.timeStamp || Date.now(), dt = Math.max(1, now - (cur.t || now));
          /* throttle خفيف: نتجاهل النقط الزايدة اللي بتيجي في أقل من ٤ مللي وبمسافة أقل من ٢ بكسل */
          if (cur.p.length > 2 && (now - (cur.t || 0)) < 4 && dist < 2) continue;
          cur.t = now;
          var v = dist / dt, target;
          if (ev.pointerType === 'pen' && ev.pressure > 0 && ev.pressure < 1) target = 0.4 + ev.pressure * 1.2;
          else target = Math.max(0.8, Math.min(1.2, 1.25 - v * 0.45));
          cur.wv = cur.wv == null ? target : cur.wv * 0.7 + target * 0.3;
          cur.p.push({ x: w.x, y: w.y, w: cur.wv });
          moved = true;
        }
        if (!moved) return;
        segDraw();
        return;
      }
      if (mode === 'shape' && startW) {
        var ww2 = wbDrawPoint(e, toWorld(e));
        var w2 = { x: ww2.x, y: ww2.y - wbPageTop(startPage || 0) };
        wbPaint();
        var ctx = WBCTX, v = WB.view, dpr = WB.dpr || 1;
        ctx.setTransform(dpr * v.s, 0, 0, dpr * v.s, dpr * v.x, dpr * v.y);
        wbDrawItems(ctx, [{ type: 'shape', sh: WB.tool, c: WB.color, s: WB.size, x1: startW.x, y1: startW.y, x2: w2.x, y2: w2.y }]);
      }
    }

    function endPointer(e) {
      if (!e.__t && e.pointerType === 'touch' && wbTouchOnly()) return;
      wbPtrDown = false;
      wbDbgHit('up', e);
      try { cv.releasePointerCapture(e.pointerId); } catch (err) {}
      delete pointers[e.pointerId];
      if (!Object.keys(pointers).length) { var nb0 = document.getElementById('wbNib'); if (nb0) nb0.hidden = true; }
      if (mode === 'pinch') { if (!Object.keys(pointers).length) { mode = null; pinch0 = null; } return; }
      if (mode === 'ink' && cur) {
        var dur = (e.timeStamp || Date.now()) - (cur.t0 || 0);
        var dy = Math.abs((cur.p[cur.p.length - 1] || {}).y - (cur.p[0] || {}).y);
        var dx = Math.abs((cur.p[cur.p.length - 1] || {}).x - (cur.p[0] || {}).x);
        if (cur.p.length <= 3 && dur < 320 && dy > 140 && dy > dx * 2.2) {
          toast('للنزول بين الصفحات استخدم وضع التصفح ✋');
        }
        if (cur.page != null) WB.cur = cur.page;
        WBSTROKE = null;
        if (cur.p.length > 1) {
          wbSnap();
          var rec = wbTryShape(cur);
          if (rec && WB.autoShape !== false) {
            wbItems().push(rec);
            if (WB.pages[WB.cur] && WB.pages[WB.cur].raw) delete WB.pages[WB.cur].raw;
          } else {
            wbItems().push(cur);
          }
          wbPersist();
        }
        cur = null;
      } else if (mode === 'move') {
        if (WB.sel != null) wbPersist();
        startW = null;
      } else if (mode === 'shape' && startW) {
        var ww3 = wbDrawPoint(e, toWorld(e));
        var w = { x: ww3.x, y: ww3.y - wbPageTop(startPage || 0) };
        WB.cur = startPage || 0;
        if (Math.hypot(w.x - startW.x, w.y - startW.y) > 4) {
          wbSnap();
          wbItems().push({ type: 'shape', sh: WB.tool, c: WB.color, s: WB.size, x1: startW.x, y1: startW.y, x2: w.x, y2: w.y });
          wbPersist();
        }
        startW = null;
      }
      mode = null;
      WBSTROKE = null;
      wbPaint();
    }
    /* v366: قراءة تشخيص مخفية — تتفعّل بـ٣ ضغطات على رقم الصفحة (أو #dbg=1) */
    var WBD = { on: false, down: 0, move: 0, up: 0, lx: 0, ly: 0, wx: 0, wy: 0, pg: 0, pts: 0, md: '-', err: '', pt: '-', path: '-', cancel: '-', cc: 0, started: 0 };
    function wbDbgHit(kind, e) {
      if (!WBD.on) return;
      if (kind === 'down') WBD.down++;
      else if (kind === 'move') WBD.move++;
      else if (kind === 'up') WBD.up++;
      if (e && e.clientX != null && (kind === 'move' || kind === 'down')) {
        WBD.lx = Math.round(e.clientX); WBD.ly = Math.round(e.clientY);
        try { var dw = toWorld(e); WBD.wx = Math.round(dw.x); WBD.wy = Math.round(dw.y); WBD.pg = WB.cur + 1; } catch (x) {}
      }
      if (e && e.pointerType && kind === 'down') WBD.pt = e.pointerType + (e.__t ? '/touch-ev' : '');
      WBD.md = mode || '-';
      WBD.pts = (cur && cur.p) ? cur.p.length : 0;
      if (cur && cur.p && cur.p.length > 1) WBD.started = 1;
      var el = document.getElementById('wbDbg');
      if (!el || el.hidden) return;
      var r = cv.getBoundingClientRect();
      var vsrc = '';
      try { var sc = document.querySelector('script[src*="app.js?v="]'); vsrc = sc ? (String(sc.src).match(/v=(\d+)/) || [])[1] || '' : ''; } catch (x) {}
      el.textContent = 'app v' + (vsrc || '?') +
        '\ndown ' + WBD.down + ' · move ' + WBD.move + ' · up ' + WBD.up +
        '\ntouch ' + WBD.lx + ',' + WBD.ly + '  cv ' + Math.round(r.left) + ',' + Math.round(r.top) + ' ' + Math.round(r.width) + 'x' + Math.round(r.height) +
        '\nworld ' + WBD.wx + ',' + WBD.wy + '  page ' + WBD.pg + '  s ' + (WB.view && WB.view.s ? WB.view.s.toFixed(2) : '1') +
        '\nptr ' + WBD.pt + '  path ' + WBD.path + '  started ' + WBD.started +
        '\nmode ' + WBD.md + '  pts ' + WBD.pts + '  size ' + WB.size + '  off ' + ((WB.cursor && WB.cursor.on) ? WB.cursor.y : 0) +
        '\ncancel ' + WBD.cancel + ' x' + WBD.cc +
        (WBD.err ? '\nerr ' + WBD.err : '');
    }
    function wbDbgToggle() {
      WBD.on = !WBD.on;
      try { store.set('elamer.wb.dbg', WBD.on ? 1 : 0); } catch (x) {}
      var el = document.getElementById('wbDbg');
      if (el) el.hidden = !WBD.on;
      toast(WBD.on ? 'وضع التشخيص شغال — اكتب على المذكرة' : 'وضع التشخيص اتقفل');
      if (WBD.on) wbDbgHit('down', { clientX: 0, clientY: 0 });
    }
    cv.addEventListener('pointerdown', wbSafe(wbDown), { passive: false });
    cv.addEventListener('pointermove', wbSafe(wbMove), { passive: false });
    cv.addEventListener('pointerup', wbSafe(endPointer));
    cv.addEventListener('pointercancel', wbSafe(function (e) { if (!e.__t && e.pointerType === 'touch' && wbTouchOnly()) return; WBD.cancel = 'pointercancel'; WBD.cc++; endPointer(e); }));
    window.addEventListener('pointerup', wbSafe(function (e) { if (pointers[e.pointerId]) endPointer(e); }));
    window.addEventListener('pointercancel', wbSafe(function (e) { if (pointers[e.pointerId]) endPointer(e); }));
    (function () {
      var shimId = 1;
      var shim = function (pt, ev, id) {
        return { clientX: pt.clientX, clientY: pt.clientY, pointerId: (id || shimId), pointerType: 'touch', pressure: (pt.force || 0.5), timeStamp: ev.timeStamp, preventDefault: function () {}, getCoalescedEvents: null, __t: 1 };
      };
      cv.addEventListener('touchstart', wbSafe(function (ev) {
        var t = ev.touches;
        var pt = t && t[0];
        if (!pt) return;
        if (t.length >= 2) {
          try { ev.preventDefault(); } catch (x) {}
          pointers[1] = { x: t[0].clientX, y: t[0].clientY };
          pointers[2] = { x: t[1].clientX, y: t[1].clientY };
          pinch0 = { d: Math.hypot(t[1].clientX - t[0].clientX, t[1].clientY - t[0].clientY), s: WB.view.s,
            cx: (t[0].clientX + t[1].clientX) / 2, cy: (t[0].clientY + t[1].clientY) / 2, vx: WB.view.x, vy: WB.view.y };
          mode = 'pinch'; cur = null; WBSTROKE = null; wbTouchSeq = 3;
          return;
        }
        shimId = 1;
        try { ev.preventDefault(); } catch (x) {}
        wbTouchSeq = 1;
        WBD.path = 'canvas-touch';
        wbDown(shim(pt, ev));
      }), { passive: false });
      cv.addEventListener('touchmove', wbSafe(function (ev) {
        var t2 = ev.touches;
        var pt = t2 && t2[0];
        if (!pt) return;
        if (wbTouchSeq === 3) {
          if (!t2 || t2.length < 2 || !pinch0) return;
          try { ev.preventDefault(); } catch (x) {}
          pointers[1] = { x: t2[0].clientX, y: t2[0].clientY };
          pointers[2] = { x: t2[1].clientX, y: t2[1].clientY };
          var dd = Math.hypot(t2[1].clientX - t2[0].clientX, t2[1].clientY - t2[0].clientY);
          var ccx = (t2[0].clientX + t2[1].clientX) / 2, ccy = (t2[0].clientY + t2[1].clientY) / 2;
          var nss = Math.max(0.4, Math.min(4, pinch0.s * (dd / (pinch0.d || 1))));
          WB.view.s = nss;
          WB.view.x = ccx - (pinch0.cx - pinch0.vx) * (nss / pinch0.s);
          WB.view.y = ccy - (pinch0.cy - pinch0.vy) * (nss / pinch0.s);
          wbPaint();
          return;
        }
        if (wbTouchSeq !== 1) return;
        try { ev.preventDefault(); } catch (x) {}
        wbMove(shim(pt, ev));
      }), { passive: false });
      var tEnd = wbSafe(function (ev) {
        if (wbTouchSeq === 3) {
          var left = (ev.touches && ev.touches.length) || 0;
          if (left < 2) { mode = null; pinch0 = null; delete pointers[1]; delete pointers[2]; wbTouchSeq = 0; wbPaint(); }
          return;
        }
        if (wbTouchSeq !== 1) { wbTouchSeq = 0; return; }
        var pt = (ev.changedTouches && ev.changedTouches[0]) || (ev.touches && ev.touches[0]);
        if (pt) endPointer(shim(pt, ev));
        else endPointer(shim({ clientX: 0, clientY: 0 }, ev));
        wbTouchSeq = 0;
      });
      cv.addEventListener('touchend', tEnd, { passive: false });
      cv.addEventListener('touchcancel', wbSafe(function (ev) { WBD.cancel = 'touchcancel'; WBD.cc++; tEnd(ev); }), { passive: false });
      window.addEventListener('touchend', wbSafe(function (ev) {
        if (wbTouchSeq !== 1) return;
        var pt = ev.changedTouches && ev.changedTouches[0];
        if (pt) endPointer(shim(pt, ev));
        wbTouchSeq = 0;
      }), { passive: true });
    })();
    if (!window.PointerEvent) {
      var wbTS = function (fn, isEnd) {
        return function (ev) {
          var pt = (ev.touches && ev.touches[0]) || (ev.changedTouches && ev.changedTouches[0]);
          if (!pt) return;
          try { ev.preventDefault(); } catch (x) {}
          fn({ clientX: pt.clientX, clientY: pt.clientY, pointerId: 1, pointerType: 'touch', pressure: (pt.force || 0.5), timeStamp: ev.timeStamp, preventDefault: function () {}, getCoalescedEvents: null });
        };
      };
      cv.addEventListener('touchstart', wbSafe(wbTS(wbDown)), { passive: false });
      cv.addEventListener('touchmove', wbSafe(wbTS(wbMove)), { passive: false });
      cv.addEventListener('touchend', wbSafe(wbTS(endPointer, 1)), { passive: false });
      cv.addEventListener('touchcancel', wbSafe(wbTS(endPointer, 1)), { passive: false });
    }
    /* v366: مسار احتياطي على مستوى المستند — لو أي طبقة فوق اللوحة أو الـWebView (واتساب/فيسبوك/تليجرام)
       بلع اللمسة أو اعترضها، بناخدها من هنا ونوصّلها للوحة طول ما بدايتها جوه اللوحة. */
    (function () {
      var routed = false, rshim = 1;
      function inPanel(t) {
        for (var el = t; el && el !== document.body; el = el.parentElement) {
          var c = el.className;
          if (typeof c === 'string' && /wbx__bar|wbx__more|wbx__docs|wbx__ed|wbx__scrim|wbx__out/.test(c)) return true;
        }
        return false;
      }
      function mk(pt, ev, id) {
        return { clientX: pt.clientX, clientY: pt.clientY, pointerId: (id || rshim), pointerType: 'touch',
          pressure: (pt.force || 0.5), timeStamp: ev.timeStamp, preventDefault: function () {}, getCoalescedEvents: null, __t: 1 };
      }
      function inside(x, y) {
        var r = cv.getBoundingClientRect();
        return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
      }
      function mine(ev) {
        if (!document.getElementById('wbCanvas')) return false;
        if (ev.target && (ev.target === cv || (cv.contains && cv.contains(ev.target)))) return false;
        if (inPanel(ev.target)) return false;
        var t = ev.touches && ev.touches[0];
        if (!t || !inside(t.clientX, t.clientY)) return false;
        return true;
      }
      document.addEventListener('touchstart', function (ev) {
        if (!mine(ev)) return;
        try { ev.preventDefault(); } catch (x) {}
        routed = true;
        WBD.path = 'doc-router';
        var ts = ev.touches;
        for (var i = 0; i < ts.length && i < 2; i++) wbDown(mk(ts[i], ev, i + 1));
      }, { passive: false, capture: true });
      document.addEventListener('touchmove', function (ev) {
        if (!routed) return;
        try { ev.preventDefault(); } catch (x) {}
        var ts = ev.touches;
        for (var i = 0; i < ts.length && i < 2; i++) wbMove(mk(ts[i], ev, i + 1));
      }, { passive: false, capture: true });
      var rEnd = function (ev) {
        if (!routed) return;
        routed = false;
        try { ev.preventDefault(); } catch (x) {}
        var ts = ev.changedTouches && ev.changedTouches.length ? ev.changedTouches : ev.touches;
        for (var i = 0; i < ts.length && i < 2; i++) endPointer(mk(ts[i], ev, i + 1));
        if (!ts || !ts.length) endPointer(mk({ clientX: 0, clientY: 0 }, ev, 1));
      };
      document.addEventListener('touchend', rEnd, { passive: false, capture: true });
      document.addEventListener('touchcancel', function (ev) { if (routed) { WBD.cancel = 'router-touchcancel'; WBD.cc++; } rEnd(ev); }, { passive: false, capture: true });
    })();
    if (!window.__wbErrHook) {
      window.__wbErrHook = 1;
      window.addEventListener('error', function (ev) {
        try { if (String(location.hash).indexOf('/wb') < 0) return; } catch (x) {}
        var emsg = ((ev && ev.message) || 'خطأ') + ' — ' + String((ev && ev.filename) || '').split('/').pop() + ':' + ((ev && ev.lineno) || 0);
        wbErr(emsg);
        try { WBD.err = emsg.slice(0, 120); wbDbgHit('up', null); } catch (x2) {}
      });
    }

    var bar = document.getElementById('wbxMorePanel');
    var more = document.getElementById('wbxMore');
    var scrim = document.getElementById('wbScrim');
    function wbReleaseAll() {
      try {
        Object.keys(pointers).forEach(function (id) {
          try { cv.releasePointerCapture(+id); } catch (e) {}
          delete pointers[id];
        });
      } catch (e) {}
      mode = null; cur = null; startW = null; pinch0 = null;
    }
    function wbCloseMore() {
      if (bar) { bar.hidden = true; bar.style.pointerEvents = 'none'; }
      if (scrim) { scrim.hidden = true; scrim.style.pointerEvents = 'none'; }
      var db = document.getElementById('wbDocs');
      if (db) { db.hidden = true; db.style.pointerEvents = 'none'; }
      wbReleaseAll();
      var nb = document.getElementById('wbNib'); if (nb) nb.hidden = true;
      try { cv.style.touchAction = 'none'; cv.style.pointerEvents = 'auto'; } catch (e) {}
      document.body.classList.add('wb-open');
    }
    if (scrim) scrim.addEventListener('click', wbCloseMore);
    if (more) more.addEventListener('click', function () {
      if (!bar) return;
      var open = bar.hidden;
      wbReleaseAll();
      bar.hidden = !open;
      bar.style.pointerEvents = open ? 'auto' : 'none';
      if (scrim) { scrim.hidden = !open; scrim.style.pointerEvents = open ? 'auto' : 'none'; }
      var db2 = document.getElementById('wbDocs');
      if (db2 && open) { db2.hidden = true; db2.style.pointerEvents = 'none'; }
    });
    if (bar) {
      var sy0 = null;
      bar.addEventListener('touchstart', function (e) { if (e.touches && e.touches.length === 1) sy0 = e.touches[0].clientY; }, { passive: true });
      bar.addEventListener('touchend', function (e) {
        if (sy0 == null) return;
        var y1 = (e.changedTouches && e.changedTouches[0]) ? e.changedTouches[0].clientY : sy0;
        if (y1 - sy0 > 70) wbCloseMore();
        sy0 = null;
      }, { passive: true });
    }
    var close = document.getElementById('wbxClose');
    if (close) close.addEventListener('click', function () { location.hash = '#/t'; });

    var tools = app.querySelectorAll('[data-wbtool]');
    for (var i = 0; i < tools.length; i++) tools[i].addEventListener('click', function () {
      WB.tool = this.getAttribute('data-wbtool');
      if (WB.tool !== 'select') WB.sel = null;
      if (WB.tool !== 'pan') WB.lastDrawTool = WB.tool;
      if (WB.tool === 'text') { WB.textAt = null; wbOpenEditor(); }
      var mb = document.getElementById('wbMode');
      if (mb) { mb.textContent = WB.tool === 'pan' ? '✋ تصفح' : '✏️ كتابة'; mb.classList.toggle('wbx__b--on', WB.tool === 'pan'); }
      var pw = document.getElementById('wbPanWarn');
      if (pw) pw.hidden = WB.tool !== 'pan';
      var mp = document.getElementById('wbxMorePanel');
      if (mp) { mp.hidden = true; mp.style.pointerEvents = 'none'; }
      var sc2 = document.getElementById('wbScrim');
      if (sc2) { sc2.hidden = true; sc2.style.pointerEvents = 'none'; }
      wbReleaseAll();
      try { cv.style.touchAction = 'none'; cv.style.pointerEvents = 'auto'; } catch (e) {}
      wbPaint();
    });
    var prB = document.getElementById('wbPrecise');
    if (prB) {
      prB.classList.toggle('wbx__b--on', WB.precise === true);
      prB.addEventListener('click', function () {
        WB.precise = !(WB.precise === true);
        store.set('elamer.wb.precise', WB.precise);
        prB.classList.toggle('wbx__b--on', WB.precise);
        toast(WB.precise ? 'خط دقيق — تنعيم أقل' : 'تنعيم عادي');
        wbPaint();
      });
    }
    var offB = document.getElementById('wbOffset');
    if (offB) {
      offB.classList.toggle('wbx__b--on', !!(WB.cursor && WB.cursor.on));
      offB.addEventListener('click', function () {
        WB.cursor = WB.cursor || { on: false, y: 0 };
        WB.cursor.on = !WB.cursor.on;
        if (WB.cursor.on && !(WB.cursor.y > 0)) WB.cursor.y = 20;
        store.set('elamer.wb.cursor', WB.cursor);
        offB.classList.toggle('wbx__b--on', WB.cursor.on);
        toast(WB.cursor.on ? 'المؤشر شغال — الكتابة فوق صبعك' : 'المؤشر اتقفل — الكتابة عند صبعك');
      });
    }
    function wbOffStep(d) {
      WB.cursor = WB.cursor || { on: true, y: 20 };
      WB.cursor.y = Math.max(0, Math.min(80, (WB.cursor.y == null ? 20 : WB.cursor.y) + d));
      store.set('elamer.wb.cursor', WB.cursor);
      toast('ارتفاع المؤشر ' + ar(WB.cursor.y) + ' بكسل');
    }
    var offUp = document.getElementById('wbOffUp');
    if (offUp) offUp.addEventListener('click', function () { wbOffStep(10); });
    var offDown = document.getElementById('wbOffDown');
    if (offDown) offDown.addEventListener('click', function () { wbOffStep(-10); });
    var modeB = document.getElementById('wbMode');
    function wbSyncMode() {
      if (!modeB) return;
      var browsing = WB.tool === 'pan';
      modeB.textContent = browsing ? '✋ تصفح' : '✏️ كتابة';
      modeB.classList.toggle('wbx__b--on', browsing);
      var pw = document.getElementById('wbPanWarn');
      if (pw) pw.hidden = !browsing;
    }
    if (modeB) modeB.addEventListener('click', function () {
      if (WB.tool === 'pan') { WB.tool = WB.lastDrawTool || 'pen'; toast('وضع الكتابة — اسحب ترسم'); }
      else { WB.lastDrawTool = WB.tool; WB.tool = 'pan'; toast('وضع التصفح — اسحب تنزل بين الصفحات'); }
      wbSyncMode();
      wbPaint();
    });
    var clrB = document.getElementById('wbClearPdf');
    if (clrB) clrB.addEventListener('click', function () { wbDetachPdf(false); });
    var prevP = document.getElementById('wbPrevPage');
    if (prevP) prevP.addEventListener('click', function () { if (WB.cur > 0) { WB.cur--; wbPersist(); wbScrollTo(WB.cur); } });
    var nextP = document.getElementById('wbNextPage');
    if (nextP) nextP.addEventListener('click', function () { if (WB.cur < WB.pages.length - 1) { WB.cur++; wbPersist(); wbScrollTo(WB.cur); } });
    var goP = document.getElementById('wbGoPage');
    if (goP) goP.addEventListener('click', function () {
      var v = prompt('روح لصفحة رقم (١-' + WB.pages.length + '):', String(WB.cur + 1));
      if (!v) return;
      var n = parseInt(String(v).replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }), 10);
      if (!n || n < 1 || n > WB.pages.length) { toast('رقم صفحة مش موجود'); return; }
      WB.cur = n - 1; wbPersist(); wbScrollTo(WB.cur);
    });
    wbSyncMode();
    (function () {
      var taps = 0, tt = 0;
      var pg = document.getElementById('wbPageNo');
      var wire = function (el) {
        if (!el || el.__wbDbgTap) return;
        el.__wbDbgTap = 1;
        el.addEventListener('click', function () {
          var n = Date.now();
          if (n - tt > 800) taps = 0;
          tt = n; taps++;
          if (taps >= 3) { taps = 0; wbDbgToggle(); }
        });
      };
      wire(pg);
      wire(document.getElementById('wbPageNo'));
      var db = document.getElementById('wbDbg');
      try {
        if (/[?&#](dbg|debug)=1/.test(location.href)) { WBD.on = true; store.set('elamer.wb.dbg', 1); }
        else if (store.get('elamer.wb.dbg', 0)) WBD.on = true;
      } catch (x) {}
      if (db) db.hidden = !WBD.on;
    })();
    var fitB = document.getElementById('wbFit');
    if (fitB) fitB.addEventListener('click', wbFitPage);
    var fitF = document.getElementById('wbFitFull');
    if (fitF) fitF.addEventListener('click', wbFitPageFull);
    var lastB = document.getElementById('wbLast');
    if (lastB) lastB.addEventListener('click', wbLastPlace);
    var edOk = document.getElementById('wbEdOk');
    if (edOk) edOk.addEventListener('click', wbPlaceText);
    var edC = document.getElementById('wbEdCancel');
    if (edC) edC.addEventListener('click', wbCloseEditor);
    var edIn = document.getElementById('wbInput');
    if (edIn) edIn.addEventListener('input', wbPreview);
    var insB = app.querySelectorAll('[data-wbins]');
    for (var b1 = 0; b1 < insB.length; b1++) insB[b1].addEventListener('click', function () {
      var v = this.getAttribute('data-wbins'), inp = document.getElementById('wbInput');
      if (!inp) return;
      var st = inp.selectionStart == null ? inp.value.length : inp.selectionStart;
      var en = inp.selectionEnd == null ? inp.value.length : inp.selectionEnd;
      inp.value = inp.value.slice(0, st) + v + inp.value.slice(en);
      var pos = st + v.length - (v === 'sqrt()' ? 1 : 0);
      inp.focus(); try { inp.setSelectionRange(pos, pos); } catch (e) {}
      wbPreview();
    });
    var szB = app.querySelectorAll('[data-wbed]');
    for (var b2 = 0; b2 < szB.length; b2++) szB[b2].addEventListener('click', function () {
      WB.edSize = +this.getAttribute('data-wbed');
      for (var z = 0; z < szB.length; z++) szB[z].classList.toggle('wbx__b--on', szB[z] === this);
      wbPreview();
    });
    var delB = document.getElementById('wbDel');
    if (delB) delB.addEventListener('click', function () {
      if (WB.sel == null) return;
      var arr = wbItems();
      if (arr[WB.sel]) { wbSnap(); arr.splice(WB.sel, 1); WB.sel = null; wbPersist(); wbPaint(); }
    });
    var cols = app.querySelectorAll('[data-wbcolor]');
    for (var j = 0; j < cols.length; j++) cols[j].addEventListener('click', function () { WB.color = this.getAttribute('data-wbcolor'); wbPaint(); });
    var szs = app.querySelectorAll('[data-wbsize]');
    function wbSyncSize() {
      var best = null, bd = 1e9;
      for (var z = 0; z < szs.length; z++) {
        var d = Math.abs(+szs[z].getAttribute('data-wbsize') - WB.size);
        if (d < bd) { bd = d; best = szs[z]; }
      }
      for (var z2 = 0; z2 < szs.length; z2++) szs[z2].classList.toggle('wbx__b--on', szs[z2] === best);
    }
    for (var k = 0; k < szs.length; k++) szs[k].addEventListener('click', function () {
      WB.size = +this.getAttribute('data-wbsize');
      store.set('elamer.wb.size', WB.size);
      store.set('elamer.wb.sizev', 1);
      wbSyncSize();
      toast('سُمك الخط: ' + (WB.size < 2.4 ? 'رفيع' : WB.size < 5 ? 'وسط' : 'عريض'));
      wbPaint();
    });
    wbSyncSize();
    var syms = app.querySelectorAll('[data-wbsym]');
    for (var m = 0; m < syms.length; m++) syms[m].addEventListener('click', function () { WB.pending = (WB.pending || '') + wbSymSrc(this.getAttribute('data-wbsym')); toast('هيتكتب مع النص: ' + WB.pending); });
    var u = document.getElementById('wbUndo');
    if (u) u.addEventListener('click', wbUndo);
    var rd = document.getElementById('wbRedo');
    if (rd) rd.addEventListener('click', wbRedo);
    var pv = document.getElementById('wbPrev');
    if (pv) pv.addEventListener('click', function () { if (WB.cur > 0) { WB.cur--; wbPersist(); wbScrollTo(WB.cur); } });
    var nx = document.getElementById('wbNext');
    if (nx) nx.addEventListener('click', function () { if (WB.cur < WB.pages.length - 1) { WB.cur++; wbPersist(); wbScrollTo(WB.cur); } });
    var np = document.getElementById('wbNewPage');
    if (np) np.addEventListener('click', function () { WB.pages.push({ items: [] }); WB.cur = WB.pages.length - 1; WB.view = { s: 1, x: 0, y: 0 }; wbPersist(); renderWb(); });
    var zr = document.getElementById('wbZoomReset');
    if (zr) zr.addEventListener('click', function () { WB.view = { s: 1, x: 0, y: 8 - wbPageTop(WB.cur) }; wbPaint(); });
    var pdfOpen = document.getElementById('wbPdfOpen');
    if (pdfOpen) pdfOpen.addEventListener('click', wbPickPdf);
    var pdfApp = document.getElementById('wbPdfApp');
    if (pdfApp) pdfApp.addEventListener('click', function () { var mp2 = document.getElementById('wbxMorePanel'); if (mp2) mp2.hidden = true; var sc3 = document.getElementById('wbScrim'); if (sc3) sc3.hidden = true; wbOpenDocs(); });
    var docsClose = document.getElementById('wbDocsClose');
    if (docsClose) docsClose.addEventListener('click', function () { wbDocsHide(); wbCloseMore(); });
    var docsQ = document.getElementById('wbDocsQ');
    if (docsQ) docsQ.addEventListener('input', function () { wbDocsList(this.value); });
    var pdfClear = document.getElementById('wbPdfClear');
    if (pdfClear) pdfClear.addEventListener('click', wbClearPdf);
    var png = document.getElementById('wbPng');
    if (png) png.addEventListener('click', function () {
      var url = wbExportImage('png');
      var a = document.createElement('a'); a.href = url; a.download = 'el-amer-board-' + Date.now() + '.png';
      document.body.appendChild(a); a.click(); a.remove(); toast('اتنزلت الصورة');
    });
    var pdf = document.getElementById('wbPdf');
    if (pdf) pdf.addEventListener('click', function () { wbExportPdf(); });
    var sl = document.getElementById('wbSaveLesson');
    if (sl) sl.addEventListener('click', wbSaveToLesson);
    var sel = document.getElementById('wbExam');
    if (sel) {
      EXAMS.loadIndex();
      var g = toolGrade();
      sel.innerHTML = (EXAMS.list || []).filter(function (x) { return x.grade === g; }).map(function (x) {
        return '<option value="' + esc(x.id) + '">' + esc((x.title || '').replace(/^امتحان (درس|مفهوم): /, '')) + '</option>';
      }).join('');
      var saved = store.get('elamer.wb.exam', '');
      if (saved) sel.value = saved;
    }
    window.addEventListener('resize', function () { if (document.getElementById('wbCanvas')) { wbResize(); wbPaint(); } });
    if (window.visualViewport) {
      window.visualViewport.addEventListener('resize', function () { if (document.getElementById('wbCanvas')) { wbResize(); wbPaint(); } });
    }
    requestAnimationFrame(function () { if (document.getElementById('wbCanvas')) { wbResize(); wbPaint(); } });
    document.addEventListener('gesturestart', function (e) { if (document.getElementById('wbCanvas')) e.preventDefault(); }, { passive: false });
  }

  function wbSegDist(px, py, ax, ay, bx, by) {
    var dx = bx - ax, dy = by - ay, L = dx * dx + dy * dy;
    var t = L ? Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / L)) : 0;
    return Math.hypot(px - (ax + t * dx), py - (ay + t * dy));
  }
  function wbHitItem(it, w, tol) {
    if (!it) return false;
    if (it.type === 'stroke') {
      var p = it.p;
      for (var i = 0; i < p.length; i++) if (Math.hypot(p[i].x - w.x, p[i].y - w.y) < tol + (it.s || 4) / 2) return true;
      for (var j = 1; j < p.length; j++) if (wbSegDist(w.x, w.y, p[j - 1].x, p[j - 1].y, p[j].x, p[j].y) < tol + (it.s || 4) / 2) return true;
      return false;
    }
    if (it.type === 'shape') {
      var x1 = it.x1, y1 = it.y1, x2 = it.x2, y2 = it.y2, tt = tol + (it.s || 4) / 2;
      if (it.sh === 'line') return wbSegDist(w.x, w.y, x1, y1, x2, y2) < tt;
      if (it.sh === 'circle') { var rr = Math.hypot(x2 - x1, y2 - y1); return Math.abs(Math.hypot(w.x - x1, w.y - y1) - rr) < tt; }
      if (it.sh === 'tri') {
        return wbSegDist(w.x, w.y, (x1 + x2) / 2, y1, x2, y2) < tt ||
          wbSegDist(w.x, w.y, x2, y2, x1, y2) < tt ||
          wbSegDist(w.x, w.y, x1, y2, (x1 + x2) / 2, y1) < tt;
      }
      if (it.sh === 'angle') {
        return wbSegDist(w.x, w.y, x1, y2, x1, y1) < tt || wbSegDist(w.x, w.y, x1, y2, x2, y2) < tt;
      }
      if (it.sh === 'axes') {
        return wbSegDist(w.x, w.y, x1, y2, x2, y2) < tt || wbSegDist(w.x, w.y, x1, y2, x1, y1) < tt;
      }
      if (it.sh === 'rect') {
        var rx1 = Math.min(x1, x2), ry1 = Math.min(y1, y2), rx2 = Math.max(x1, x2), ry2 = Math.max(y1, y2);
        return wbSegDist(w.x, w.y, rx1, ry1, rx2, ry1) < tt || wbSegDist(w.x, w.y, rx2, ry1, rx2, ry2) < tt ||
          wbSegDist(w.x, w.y, rx2, ry2, rx1, ry2) < tt || wbSegDist(w.x, w.y, rx1, ry2, rx1, ry1) < tt;
      }
      var b = wbItemBox(it);
      return !!b && w.x >= b.x - tt && w.x <= b.x + b.w + tt && w.y >= b.y - tt && w.y <= b.y + b.h + tt;
    }
    var bb = wbItemBox(it);
    return !!bb && w.x >= bb.x - tol && w.x <= bb.x + bb.w + tol && w.y >= bb.y - tol && w.y <= bb.y + bb.h + tol;
  }
  var WBPDF = { doc: null, bgs: {}, name: '', tried: false, bytes: 0, q: [], rendering: false };
  var WBIDB_NAME = 'elamer-wb', WBIDB_STORE = 'pdf', WBIDB_KEY = 'current', WBPDF_MAX = 50 * 1024 * 1024;

  var WBIDB_P = null;
  function wbIdb() {
    if (WBIDB_P) return WBIDB_P;
    WBIDB_P = new Promise(function (res, rej) {
      try {
        var rq = indexedDB.open(WBIDB_NAME, 1);
        rq.onupgradeneeded = function () { try { if (!rq.result.objectStoreNames.contains(WBIDB_STORE)) rq.result.createObjectStore(WBIDB_STORE); } catch (e) {} };
        rq.onsuccess = function () {
          var db = rq.result;
          try {
            if (!db.objectStoreNames.contains(WBIDB_STORE)) {
              db.close(); WBIDB_P = null;
              var rq2 = indexedDB.open(WBIDB_NAME, 2);
              rq2.onupgradeneeded = function () { try { rq2.result.createObjectStore(WBIDB_STORE); } catch (e) {} };
              rq2.onsuccess = function () { res(rq2.result); };
              rq2.onerror = function () { rej(rq2.error); };
              return;
            }
          } catch (e) {}
          res(db);
        };
        rq.onerror = function () { rej(rq.error); };
      } catch (e) { rej(e); }
    });
    return WBIDB_P;
  }
  function wbIdbPut(obj) {
    return wbIdb().then(function (db) {
      return new Promise(function (res, rej) {
        var tx = db.transaction(WBIDB_STORE, 'readwrite');
        tx.objectStore(WBIDB_STORE).put(obj, WBIDB_KEY);
        tx.oncomplete = function () { res(true); };
        tx.onerror = function () { rej(tx.error); };
      });
    });
  }
  function wbIdbGet() {
    return wbIdb().then(function (db) {
      return new Promise(function (res, rej) {
        var tx = db.transaction(WBIDB_STORE, 'readonly');
        var rq = tx.objectStore(WBIDB_STORE).get(WBIDB_KEY);
        rq.onsuccess = function () { res(rq.result || null); };
        rq.onerror = function () { rej(rq.error); };
      });
    });
  }
  function wbIdbClear() {
    return wbIdb().then(function (db) {
      return new Promise(function (res) {
        var tx = db.transaction(WBIDB_STORE, 'readwrite');
        tx.objectStore(WBIDB_STORE).delete(WBIDB_KEY);
        tx.oncomplete = function () { res(true); };
        tx.onerror = function () { res(false); };
      });
    });
  }

  function wbEnsureInteractive() {
    try {
      var cv = document.getElementById('wbCanvas');
      if (cv) { cv.style.pointerEvents = 'auto'; cv.style.touchAction = 'none'; }
      var db = document.getElementById('wbDocs'); if (db) { db.hidden = true; db.style.pointerEvents = 'none'; }
      var sc = document.getElementById('wbScrim'); if (sc) { sc.hidden = true; sc.style.pointerEvents = 'none'; }
      var sh = document.getElementById('wbxMorePanel'); if (sh) { sh.hidden = true; sh.style.pointerEvents = 'none'; }
      document.body.classList.add('wb-open');
      wbPaint();
    } catch (e) {}
  }

  function wbStorePdf(bytes, name) {
    try {
      if (!bytes || !bytes.byteLength) return;
      if (bytes.byteLength > WBPDF_MAX) {
        toast('الملف أكبر من ٥٠ ميجا — فتحته بس مش هيفضل محفوظ بعد ما تقفل الصفحة');
        return;
      }
      var rec = { name: name || 'PDF', bytes: bytes, at: Date.now() };
      wbIdbPut(rec).catch(function () {
        WBIDB_P = null;
        setTimeout(function () { wbIdbPut(rec).catch(function () { toast('مش قادر أحفظ الملف على الجهاز — هيشتغل في الجلسة دي بس'); }); }, 250);
      });
    } catch (e) {}
  }

  function wbOpenPdfBytes(bytes, name, opts) {
    opts = opts || {};
    if (!opts.keepPages) wbStorePdf(bytes, name);
    wbLoadPdfLib(function () {
      window.pdfjsLib.getDocument({ data: new Uint8Array(bytes) }).promise.then(function (doc) {
        WBPDF.doc = doc; WBPDF.bgs = {}; WBPDF.name = name || 'PDF'; WBPDF.bytes = bytes.byteLength || 0;
        if (!opts.keepPages) {
          var pages = [];
          for (var i = 1; i <= doc.numPages; i++) pages.push({ items: [], pdf: i });
          WB.pages = pages; WB.cur = 0; WB.view = { s: 1, x: 0, y: 0 }; WB.hist = []; WB.future = [];
          wbPersist();
        } else if (WB.cur > doc.numPages - 1) {
          WB.cur = 0;
        }
        wbEnsureInteractive();
        wbRenderPdfPage(WB.cur, function () {
          if (document.getElementById('wbCanvas') && WBCTX) {
            var pn = document.getElementById('wbPageNo');
            if (pn) pn.textContent = ar(WB.cur + 1);
            wbFitPage();
          } else {
            renderWb();
            wbFitPage();
          }
          toast(ar(doc.numPages) + ' صفحة — الملف على جهازك ومش مرفوع');
        });
      }).catch(function () { toast('الملف مش مقروء كـPDF'); wbEnsureInteractive(); });
    });
  }

  function wbRestorePdf() {
    if (WBPDF.tried) return;
    WBPDF.tried = true;
    wbIdbGet().then(function (row) {
      if (!row || !row.bytes) return;
      wbOpenPdfBytes(row.bytes, row.name, { keepPages: true });
    }).catch(function () {});
  }

  function wbDetachPdf(clearDevice) {
    if (clearDevice) { try { wbIdbClear(); } catch (e) {} }
    var all = [];
    (WB.pages || []).forEach(function (pg) { (pg.items || []).forEach(function (it) { all.push(it); }); });
    WBPDF.doc = null; WBPDF.bgs = {}; WBPDF.name = ''; WBPDF.bytes = 0; WBPDF.q = []; WBPDF.rendering = false;
    WB.pages = [{ items: all }];
    WB.cur = 0; WB.view = { s: 1, x: 0, y: 0 }; WB.hist = []; WB.future = []; WB.sel = null;
    wbPersist();
    wbPaint();
    var b = document.getElementById('wbClearPdf'); if (b) b.hidden = true;
    var pn = document.getElementById('wbPageNo'); if (pn) pn.textContent = ar(1);
    toast(clearDevice ? 'الملف اتشال من الجهاز — اللوحة رجعت عادية ورسمك زي ما هو' : 'اتشالت خلفية الملف — اللوحة رجعت عادية ورسمك زي ما هو');
  }
  function wbClearPdf() { wbDetachPdf(true); }

  function wbLoadPdfLib(cb) {
    if (window.pdfjsLib) { cb(); return; }
    var sc = document.createElement('script');
    sc.src = 'vendor/pdf.min.js';
    sc.onload = function () {
      try { window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'vendor/pdf.worker.min.js'; } catch (e) {}
      cb();
    };
    sc.onerror = function () { toast('مش قادر أحمّل قارئ الـPDF'); };
    document.head.appendChild(sc);
  }

  function wbQueueRender(k) {
    if (!WBPDF.doc || WBPDF.bgs[k] || WBPDF.q.indexOf(k) >= 0) return;
    WBPDF.q.push(k);
    wbPumpQueue();
  }
  function wbPumpQueue() {
    if (WBPDF.rendering || !WBPDF.q.length) return;
    var k = WBPDF.q.shift();
    WBPDF.rendering = true;
    wbRenderPdfPage(k, function () {
      WBPDF.rendering = false;
      wbPaint();
      setTimeout(wbPumpQueue, 80);
    });
  }

  function wbRenderPdfPage(i, cb) {
    var doc = WBPDF.doc;
    if (!doc) { if (cb) cb(); return; }
    if (WBPDF.bgs[i]) { if (cb) cb(); return; }
    doc.getPage(i + 1).then(function (page) {
      var base = page.getViewport({ scale: 1 });
      var targetW = (window.innerWidth && window.innerWidth < 760) ? 900 : 1300;
      var scale = Math.min(2, targetW / Math.max(1, base.width));
      var vp = page.getViewport({ scale: scale });
      var c = document.createElement('canvas');
      c.width = Math.floor(vp.width); c.height = Math.floor(vp.height);
      var x = c.getContext('2d');
      x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height);
      page.render({ canvasContext: x, viewport: vp }).promise.then(function () {
        WBPDF.bgs[i] = { src: c.toDataURL('image/jpeg', 0.82), w: c.width, h: c.height };
        if (cb) cb();
      });
    }).catch(function () { if (cb) cb(); });
  }

  function wbPageBgOf(k) {
    if (!WBPDF.doc) return null;
    var pg = WB.pages[k];
    if (!pg || !pg.pdf) return null;
    return WBPDF.bgs[pg.pdf - 1] || null;
  }
  function wbPageBg() { return wbPageBgOf(WB.cur); }
  function wbPageH() {
    var bg = wbPageBgOf(0);
    return bg ? bg.h : 0;
  }
  function wbPageGap() { return 26; }
  function wbPageTop(k) {
    if (!WBPDF.doc) return 0;
    var h = wbPageH();
    return k * (h + wbPageGap());
  }
  function wbPageAt(y) {
    if (!WBPDF.doc) return 0;
    var h = wbPageH() + wbPageGap();
    var k = Math.floor((y + wbPageGap() / 2) / h);
    return Math.max(0, Math.min(WB.pages.length - 1, k));
  }
  function wbLocalPt(w) {
    var k = wbPageAt(w.y);
    WB.cur = k;
    return { x: w.x, y: w.y - wbPageTop(k), k: k };
  }

  function wbScrollTo(k) {
    if (!WBCV) return;
    WB.view.y = 8 - wbPageTop(k) * WB.view.s;
    wbRenderPdfPage(k, wbPaint);
    wbPaint();
  }

  function wbFitPageFull() {
    var bg = wbPageBgOf(WB.cur);
    if (!bg || !WBCV) return;
    var s = Math.min(WBCV.clientWidth * 0.98 / bg.w, WBCV.clientHeight * 0.98 / bg.h);
    WB.view = { s: s, x: (WBCV.clientWidth - bg.w * s) / 2, y: (WBCV.clientHeight - bg.h * s) / 2 - wbPageTop(WB.cur) * s };
    wbPaint();
  }

  function wbFitPage() {
    var bg = wbPageBg();
    if (!bg || !WBCV) return;
    var s = Math.min(1.2, (WBCV.clientWidth * 0.98) / bg.w);
    WB.view = { s: s, x: (WBCV.clientWidth - bg.w * s) / 2, y: 8 - wbPageTop(WB.cur) * s };
    wbPaint();
  }

  function wbDocsList(q) {
    var list = document.getElementById('wbDocsList');
    if (!list) return;
    q = (q || '').trim();
    var docs = (D.docs || []).filter(function (d) { return d && d.file; });
    if (q) docs = docs.filter(function (d) { return (d.title || '').indexOf(q) >= 0 || (gradeById[d.grade] && gradeById[d.grade].name.indexOf(q) >= 0); });
    if (!docs.length) { list.innerHTML = '<div class="wbx__docempty">مفيش مذكرة بالاسم ده</div>'; return; }
    var html = '';
    D.grades.forEach(function (g) {
      var mine = docs.filter(function (d) { return d.grade === g.id; });
      if (!mine.length) return;
      html += '<div class="wbx__docgrade">' + esc(g.name) + '</div>';
      mine.forEach(function (d) {
        html += '<button class="wbx__doc" data-docid="' + esc(d.id) + '">' +
          '<span class="wbx__docname">' + esc(d.title || d.file) + '</span>' +
          '<span class="wbx__docmeta">' + (d.pages ? ar(d.pages) + ' صفحة' : 'PDF') + '</span></button>';
      });
    });
    list.innerHTML = html;
    var rows = list.querySelectorAll('[data-docid]');
    for (var i = 0; i < rows.length; i++) rows[i].addEventListener('click', function () {
      var id = this.getAttribute('data-docid');
      var d = docById[id];
      if (!d || !d.file) return;
      wbDocsHide();
      toast('بيفتح المذكرة…');
      fetch(d.file).then(function (r) {
        if (!r.ok) throw new Error('http ' + r.status);
        return r.arrayBuffer();
      }).then(function (buf) {
        wbOpenPdfBytes(buf, d.title || d.file);
      }).catch(function () {
        toast('مش قادر أفتح المذكرة — اتأكد من النت');
        wbEnsureInteractive();
      });
    });
  }

  function wbDocsHide() {
    var b = document.getElementById('wbDocs');
    if (!b) return;
    b.hidden = true; b.style.pointerEvents = 'none';
    var l = document.getElementById('wbDocsList');
    if (l) l.innerHTML = '';
  }

  function wbOpenDocs() {
    var box = document.getElementById('wbDocs');
    if (!box) return;
    box.hidden = false;
    box.style.pointerEvents = 'auto';
    var q = document.getElementById('wbDocsQ');
    if (q) { q.value = ''; }
    wbDocsList('');
  }

  function wbPickPdf() {
    var inp = document.createElement('input');
    inp.type = 'file'; inp.accept = 'application/pdf';
    inp.onchange = function () {
      var f = inp.files && inp.files[0];
      if (!f) return;
      toast('بيفتح الملف…');
      var fr = new FileReader();
      fr.onload = function () { wbOpenPdfBytes(fr.result, f.name); };
      fr.onerror = function () { toast('مش قادر أقرا الملف'); wbEnsureInteractive(); };
      fr.readAsArrayBuffer(f);
    };
    inp.click();
  }

  function wbOffY() { return (WB.cursor && WB.cursor.on) ? (WB.cursor.y == null ? 20 : WB.cursor.y) / ((WB.view && WB.view.s) || 1) : 0; }
  function wbDrawPoint(e, raw) {
    var w = raw || { x: 0, y: 0 };
    return { x: w.x, y: w.y - wbOffY() };
  }
  function wbNib(e, show) {
    var nib = document.getElementById('wbNib');
    if (!nib) return;
    if (!show || !WB.cursor || !WB.cursor.on) { nib.hidden = true; return; }
    nib.hidden = false;
    var nx = Math.round(e.clientX), ny = Math.round(e.clientY - (WB.cursor.y == null ? 20 : WB.cursor.y));
    nib.style.transform = 'translate3d(' + nx + 'px,' + ny + 'px,0)';
  }

  function wbEraseAt(w) {
    var items = wbItems(), tol = Math.max(14, 20 / ((WB.view && WB.view.s) || 1));
    for (var i = items.length - 1; i >= 0; i--) {
      if (wbHitItem(items[i], w, tol)) {
        wbSnap();
        items.splice(i, 1);
        WB.sel = null;
        wbPersist(); wbPaint();
        return;
      }
    }
  }

  function wbOpenEditor() {
    var box = document.getElementById('wbEditor');
    var inp = document.getElementById('wbInput');
    if (!box || !inp) return;
    var wasHidden = box.hidden;
    box.hidden = false;
    WB.edSize = WB.edSize || 34;
    if (wasHidden) inp.value = '';
    wbPreview();
    setTimeout(function () { try { inp.focus(); } catch (e) {} }, 60);
  }
  function wbCloseEditor() {
    var box = document.getElementById('wbEditor');
    if (box) box.hidden = true;
  }
  function wbPreview() {
    var cv = document.getElementById('wbPreviewCv'), inp = document.getElementById('wbInput');
    if (!cv || !inp) return;
    var x = cv.getContext('2d');
    x.setTransform(1, 0, 0, 1, 0, 0);
    x.clearRect(0, 0, cv.width, cv.height);
    x.fillStyle = '#fff'; x.fillRect(0, 0, cv.width, cv.height);
    if (!inp.value) return;
    wbDrawText(x, { t: inp.value, x: cv.width / 2, y: cv.height / 2, s: Math.min(40, WB.edSize || 30), c: WB.color, mw: cv.width - 20 });
  }
  function wbPlaceText() {
    var inp = document.getElementById('wbInput');
    var t = inp ? inp.value : '';
    if (!t) return;
    var at = WB.textAt || { x: (WBCV.clientWidth / 2 - WB.view.x) / WB.view.s, y: (WBCV.clientHeight / 2 - WB.view.y) / WB.view.s };
    var worldW = WBCV ? (WBCV.clientWidth / ((WB.view && WB.view.s) || 1)) : 800;
    wbSnap();
    wbItems().push({ type: 'text', t: t, x: at.x, y: at.y, c: WB.color, s: WB.edSize || 34, mw: Math.round(worldW * 0.9) });
    WB.textAt = null;
    wbCloseEditor();
    wbPersist(); wbPaint();
  }
  function wbLastPlace() {
    var items = wbItems();
    if (!items.length) { toast('لسه مفيش حاجة على اللوحة'); return; }
    var b = wbItemBox(items[items.length - 1]);
    if (!b) return;
    WB.view.x = WBCV.clientWidth / 2 - (b.x + b.w / 2) * WB.view.s;
    WB.view.y = WBCV.clientHeight / 2 - (b.y + b.h / 2) * WB.view.s;
    wbPaint();
  }

  function wbAddText(w) {
    var t = prompt('اكتب النص أو المعادلة (مثال: x^2 أو 3/4):', WB.pending || '');
    WB.pending = '';
    if (!t) return;
    var worldW = WBCV ? (WBCV.clientWidth / ((WB.view && WB.view.s) || 1)) : 800;
    wbItems().push({ type: 'text', t: t, x: w.x, y: w.y, c: WB.color, s: Math.max(26, WB.size * 7), mw: Math.round(worldW * 0.9) });
    wbPersist(); wbPaint();
  }

  function wbPickImage(w) {
    var inp = document.createElement('input');
    inp.type = 'file'; inp.accept = 'image/*';
    inp.onchange = function () {
      var f = inp.files && inp.files[0];
      if (!f) return;
      var fr = new FileReader();
      fr.onload = function () {
        var im = new Image();
        im.onload = function () {
          var maxw = 420, ratio = im.width ? im.height / im.width : 0.75;
          wbSnap();
          wbItems().push({ type: 'image', src: fr.result, x: w.x - maxw / 2, y: w.y - (maxw * ratio) / 2, w: maxw, h: maxw * ratio });
          wbPersist(); wbPaint();
        };
        im.src = fr.result;
      };
      fr.readAsDataURL(f);
    };
    inp.click();
  }

  function wbBounds(items) {
    var x1 = Infinity, y1 = Infinity, x2 = -Infinity, y2 = -Infinity;
    items.forEach(function (it) {
      if (it.type === 'stroke') it.p.forEach(function (p) { x1 = Math.min(x1, p.x); y1 = Math.min(y1, p.y); x2 = Math.max(x2, p.x); y2 = Math.max(y2, p.y); });
      else if (it.type === 'shape') { x1 = Math.min(x1, it.x1, it.x2); y1 = Math.min(y1, it.y1, it.y2); x2 = Math.max(x2, it.x1, it.x2); y2 = Math.max(y2, it.y1, it.y2); }
      else if (it.type === 'text') { x1 = Math.min(x1, it.x - 120); y1 = Math.min(y1, it.y - 40); x2 = Math.max(x2, it.x + 120); y2 = Math.max(y2, it.y + 40); }
      else if (it.type === 'image') { x1 = Math.min(x1, it.x); y1 = Math.min(y1, it.y); x2 = Math.max(x2, it.x + it.w); y2 = Math.max(y2, it.y + it.h); }
    });
    if (!isFinite(x1)) { x1 = 0; y1 = 0; x2 = 900; y2 = 1200; }
    var pad = 40;
    return { x: x1 - pad, y: y1 - pad, w: Math.max(300, x2 - x1 + pad * 2), h: Math.max(300, y2 - y1 + pad * 2) };
  }

  function wbRenderPage(items, scale, bg) {
    var b = bg ? { x: 0, y: 0, w: bg.w, h: bg.h } : wbBounds(items);
    var c = document.createElement('canvas');
    c.width = Math.floor(b.w * scale); c.height = Math.floor(b.h * scale);
    var x = c.getContext('2d');
    x.fillStyle = '#ffffff'; x.fillRect(0, 0, c.width, c.height);
    x.setTransform(scale, 0, 0, scale, -b.x * scale, -b.y * scale);
    if (bg) {
      if (bg._img) x.drawImage(bg._img, 0, 0, bg.w, bg.h);
      else { var im = new Image(); im.src = bg.src; try { x.drawImage(im, 0, 0, bg.w, bg.h); } catch (e) {} }
    }
    wbDrawItems(x, items);
    return c;
  }

  function wbExportImage(kind) {
    var c = wbRenderPage(wbItems(), 2, wbPageBg());
    return kind === 'png' ? c.toDataURL('image/png') : c.toDataURL('image/jpeg', 0.85);
  }

  function wbExportPdf() {
    var list = WB.pages;
    if (WBPDF.doc) {
      var withInk = WB.pages.filter(function (pg) { return pg.items && pg.items.length; });
      if (withInk.length) list = withInk;
    }
    var imgs = list.map(function (pg, pi) {
      var bg = (WBPDF.doc && pg.pdf) ? (WBPDF.bgs[pg.pdf - 1] || null) : null;
      return wbRenderPage(pg.items, 1.6, bg).toDataURL('image/jpeg', 0.85);
    });
    var box = document.getElementById('printSheet');
    if (!box) { box = document.createElement('div'); box.id = 'printSheet'; box.className = 'print-sheet'; document.body.appendChild(box); }
    box.innerHTML = imgs.map(function (u) { return '<div class="psheet__page"><img src="' + u + '" alt=""></div>'; }).join('');
    document.body.classList.add('printing');
    var done = false;
    function cleanup() {
      if (done) return; done = true;
      document.body.classList.remove('printing');
      if (box.parentNode) box.parentNode.removeChild(box);
      window.removeEventListener('afterprint', cleanup);
    }
    window.addEventListener('afterprint', cleanup);
    setTimeout(function () { window.print(); }, 120);
    setTimeout(cleanup, 120000);
  }

  function wbSaveToLesson() {
    var sel = document.getElementById('wbExam');
    var out = document.getElementById('wbOut');
    var examId = sel ? sel.value : '';
    if (!examId) { toast('اختار الدرس الأول'); return; }
    store.set('elamer.wb.exam', examId);
    var bg0 = wbPageBg();
    var img = wbRenderPage(wbItems(), 1.6, bg0).toDataURL('image/jpeg', 0.72);
    if (img.length > 850000) img = wbRenderPage(wbItems(), 1.1, bg0).toDataURL('image/jpeg', 0.6);
    var txt = JSON.stringify(wbItems().filter(function (i) { return i.type === 'text'; }));
    if (out) { out.hidden = false; out.textContent = 'بيحفظ…'; }
    fbToken(function (tok) {
      if (!tok) { if (out) out.textContent = 'محتاج نت عشان الشرح يوصل للطلبة.'; return; }
      var uid = (store.get(FB.tokKey, {}) || {}).uid || '';
      var body = { fields: {
        x: { stringValue: examId }, i: { stringValue: img }, t: { stringValue: txt },
        p: { integerValue: String(WB.cur + 1) }, at: { integerValue: String(Date.now()) }, uid: { stringValue: uid }
      } };
      fetch(fbBase() + '/boards?key=' + FB.apiKey, {
        method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tok },
        body: JSON.stringify(body)
      }).then(function (r) { return r.json(); }).then(function (d) {
        if (out) out.textContent = d && d.name ? 'اتحفظ على الدرس ✓' : 'مش قادر أحفظ دلوقتي — جرّب تاني.';
      }).catch(function () { if (out) out.textContent = 'مش قادر أحفظ دلوقتي — جرّب تاني.'; });
    });
  }

  function fetchBoards(examId, cb) {
    fbToken(function (tok) {
      if (!tok) { cb([]); return; }
      var q = { structuredQuery: {
        from: [{ collectionId: 'boards' }],
        where: { fieldFilter: { field: { fieldPath: 'x' }, op: 'EQUAL', value: { stringValue: examId } } },
        limit: 20
      } };
      fetch(fbBase() + ':runQuery?key=' + FB.apiKey, {
        method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tok },
        body: JSON.stringify(q)
      }).then(function (r) { return r.json(); }).then(function (arr) {
        var out = [];
        (arr || []).forEach(function (row) {
          var f = row && row.document && row.document.fields;
          if (f && f.i) out.push({ id: row.document.name.split('/').pop(), img: f.i.stringValue, at: +(f.at && f.at.integerValue || 0), p: +(f.p && f.p.integerValue || 1) });
        });
        out.sort(function (a, b) { return a.at - b.at; });
        cb(out);
      }).catch(function () { cb([]); });
    });
  }

  function renderBoardsBlock(ex) { return '<div id="wbBoards"></div>'; }

  function wbFillBoards(ex) {
    var box = document.getElementById('wbBoards');
    if (!box) return;
    fetchBoards(ex.id, function (list) {
      if (!list.length) { box.innerHTML = ''; return; }
      box.innerHTML = '<div class="grouphead">شرح المستر على السبورة</div><div class="boards">' +
        list.map(function (b, i) {
          return '<div><div style="font-size:12.5px;color:#5a6272;margin-bottom:4px">صفحة ' + (i + 1) + '</div>' +
            '<img src="' + b.img + '" alt="شرح السبورة" loading="lazy"></div>';
        }).join('') + '</div>';
    });
  }

  /* ---------- امتحان ورقي عشوائي + QR تصحيح ---------- */
  function qrSvgFor(text, size) {
    try {
      var q = qrcode(0, 'M');
      q.addData(text); q.make();
      return q.createSvgTag({ cellSize: 4, margin: 2, scalable: true });
    } catch (e) { return ''; }
  }
  function examIdx(id) {
    var list = EXAMS.list || [];
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return i;
    return -1;
  }
  function paperCode(paper) {
    return paper.map(function (it) { return examIdx(it.ex.id) + '.' + it.qi; }).join(',');
  }
  /* نسخة مؤرشفة من الورقة: بتتحفظ بمعرّف ثابت، فالكود المطبوع بيفتح نفس الأسئلة دايمًا */
  function paperSnapshot(qs, g) {
    return {
      v: 1, g: g, at: Date.now(),
      q: qs.map(function (it) {
        var q = it.ex.questions[it.qi] || {};
        return { t: String(q.q || ''), o: (q.options || []).map(String), a: q.answer | 0, x: String(q.explain || ''), u: String(it.ex.groupLabel || '') };
      })
    };
  }
  function savePaper(snap, cb) {
    fbToken(function (tok) {
      if (!tok) { cb(null); return; }
      var body = { fields: { d: { stringValue: JSON.stringify(snap) }, g: { stringValue: String(snap.g || '') }, at: { integerValue: String(snap.at) } } };
      fetch(fbBase() + '/papers?key=' + FB.apiKey, {
        method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tok },
        body: JSON.stringify(body)
      }).then(function (r) { return r.json(); }).then(function (d) {
        cb(d && d.name ? d.name.split('/').pop() : null);
      }).catch(function () { cb(null); });
    });
  }
  function loadPaper(id, cb) {
    fbToken(function (tok) {
      if (!tok) { cb(null); return; }
      fetch(fbBase() + '/papers/' + encodeURIComponent(id) + '?key=' + FB.apiKey, { headers: { Authorization: 'Bearer ' + tok } })
        .then(function (r) { return r.json(); }).then(function (d) {
          try {
            var str = d.fields && d.fields.d && d.fields.d.stringValue;
            cb(str ? JSON.parse(str) : null);
          } catch (e) { cb(null); }
        }).catch(function () { cb(null); });
    });
  }
  function renderPaper(codeStr) {
    digitHindi = false;
    EXAMS.loadIndex();
    if (codeStr) { openPaper(codeStr); return; }
    var g = toolGrade();
    var html = subbar('امتحان ورقي عشوائي', 'اطبع · الطالب يحل بالقلم · يصحح بالكود', '#/');
    html += '<div class="study-panel"><p>ورقة امتحان عشوائية من منهج الصف: تطبعها وتديها للطلبة يحلوها بالقلم، وفي آخر الورقة كود QR — الطالب يمسحه بكاميرا الموبايل فتحل الورقة نفسها على التطبيق وتتصحح لوحدها.</p>' +
      '<div class="study-fields">' + toolGradeSelect('papGrade') +
      '<label>عدد الأسئلة<select id="papN"><option value="10">١٠ أسئلة</option><option value="20">٢٠ سؤال</option></select></label></div>' +
      '<button class="btn btn--gold btn--block" id="papMake" type="button">طلّع الورقة</button>' +
      '<div class="note">كل ورقة بتطلع أسئلة مختلفة. الكود بيشيل الأسئلة نفسها، فأي طالب يمسحه يلاقي نفس الورقة.</div></div><div id="papOut"></div>' + footer();
    app.innerHTML = html;
    document.title = 'امتحان ورقي عشوائي · مستر عامر';
    var sel = document.getElementById('papGrade');
    if (sel) sel.addEventListener('change', function () { store.set(TOOL.grade, this.value); renderPaper(); });
    var b = document.getElementById('papMake');
    if (b) b.addEventListener('click', function () {
      var n = +(document.getElementById('papN') || {}).value || 10;
      makePaper(toolGrade(), n);
    });
    bindChrome();
  }
  function makePaper(g, n) {
    var list = (EXAMS.list || []).filter(function (x) { return x.grade === g; });
    if (!list.length) { toast('مفيش امتحانات للصف ده لسه.'); return; }
    var r = rngOf(Date.now() % 99173);
    var pool = list.slice();
    for (var i = pool.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)); var t = pool[i]; pool[i] = pool[j]; pool[j] = t; }
    var need = Math.min(pool.length, Math.ceil(n / 2));
    var chosen = pool.slice(0, need);
    var out = document.getElementById('papOut');
    if (out) out.innerHTML = '<div class="empty" style="margin-top:12px"><strong>بيجهّز الورقة…</strong></div>';
    Promise.all(chosen.map(function (m) { return fetchExam(m.id).catch(function () { return null; }); })).then(function (exs) {
      var qs = [];
      exs.forEach(function (ex) {
        if (!ex || !ex.questions) return;
        for (var i = 0; i < ex.questions.length && i < 2; i++) qs.push({ ex: ex, qi: i });
      });
      var rr = rngOf(Date.now() % 3313);
      for (var i = qs.length - 1; i > 0; i--) { var j = Math.floor(rr() * (i + 1)); var t = qs[i]; qs[i] = qs[j]; qs[j] = t; }
      qs = qs.slice(0, Math.min(n, qs.length));
      paintPaper(qs, g);
    });
  }
  function paintPaper(qs, g) {
    var gName = (gradeById[g] || {}).name || '';
    app.innerHTML = subbar('الورقة جاهزة', 'بيحفظ نسخة مؤرشفة…', '#/paper') + '<div class="empty" style="margin-top:20px"><strong>بيحفظ نسخة مؤرشفة من الورقة…</strong></div>';
    savePaper(paperSnapshot(qs, g), function (id) {
      paintPaperSheet(qs, g, id);
    });
  }
  function paintPaperSheet(qs, g, paperId) {
    digitHindi = hindiDigitsFor({ grade: g, id: '', title: '' });
    var gName = (gradeById[g] || {}).name || '';
    var url = paperId
      ? location.origin + location.pathname + '#/paper/p/' + paperId
      : location.origin + location.pathname + '#/paper/' + paperCode(qs);
    var svg = qrSvgFor(url);
    var html = subbar('الورقة جاهزة', ar(qs.length) + ' سؤال · ' + esc(gName), '#/paper');
    html += '<div class="study-panel"><p>اطبعها من الزرار تحت. الكود اللي في آخر الورقة بيفتح <strong>نفس الأسئلة المحفوظة</strong> على التطبيق ويتصحح لوحده.</p>' +
      (paperId ? '' : '<div class="note" style="color:#8E1B14">مش قادر أحفظ نسخة مؤرشفة دلوقتي (محتاج نت). الكود اللي في الورقة دي بيشاور على الأسئلة الحالية — لو الأسئلة اتغيّرت بعد كده ممكن ما يفتحش نفس الورقة. جرّب تطلّع الورقة تاني وانت متصل.</div>') +
      '<div class="study-shortcuts"><button class="btn btn--gold" type="button" id="papPrint">اطبع الورقة</button>' +
      '<button class="btn" type="button" id="papCopy">انسخ لينك التصحيح</button></div></div>';
    html += '<div class="card psheet" id="papSheet">' +
      '<div class="psheet__brand">سلسلة العامر · مستر عامر للرياضيات · ' + esc(gName) + '</div>' +
      '<h1>امتحان تدريبي</h1>' +
      '<div class="psheet__meta">عدد الأسئلة: ' + ar(qs.length) + ' · تصحيح ذاتي بكود المسح</div>' +
      '<div class="psheet__who"><span>الاسم: ....................................</span><span>الفصل: ..................</span><span>التاريخ: ..................</span></div><ol style="list-style:none;padding:0;margin:0">';
    qs.forEach(function (it, i) {
      var ex = it.ex, q = ex.questions[it.qi];
      html += '<li><div class="psheet__row"><span class="psheet__n">' + ar(i + 1) + '</span><div class="psheet__q">' + examMath(ex, q.q) + '</div></div>' +
        '<div class="psheet__opts">' + q.options.map(function (op, idx) {
          return '<span>' + ['أ', 'ب', 'ج', 'د'][idx] + ') ' + examMath(ex, op) + '</span>';
        }).join('') + '</div></li>';
    });
    html += '</ol><div class="psheet__foot" style="display:flex;gap:10px;align-items:center;justify-content:space-between">' +
      '<div>امسح الكود ده بكاميرا الموبايل → الورقة تتحل وتتصحح لوحدها<br>amermath.github.io/el-amer · سلسلة العامر</div>' +
      '<div style="width:120px;height:120px;flex:0 0 120px">' + svg + '</div></div></div>';
    html += footer();
    app.innerHTML = html;
    document.title = 'ورقة امتحان جاهزة · مستر عامر';
    var pr = document.getElementById('papPrint');
    if (pr) pr.addEventListener('click', function () { window.print(); });
    var cp = document.getElementById('papCopy');
    if (cp) cp.addEventListener('click', function () {
      if (navigator.clipboard) navigator.clipboard.writeText(url).then(function () { toast('اتنسخ لينك التصحيح'); }).catch(function () { toast('مش قادر أنسخ'); });
      else toast(url);
    });
    bindChrome();
  }
  function openArchivedPaper(id) {
    app.innerHTML = subbar('تصحيح الورقة', 'بيحمّل النسخة المحفوظة…', '#/paper') + '<div class="empty" style="margin-top:20px"><strong>بيحمّل الورقة…</strong></div>';
    loadPaper(id, function (snap) {
      if (!snap || !snap.q || !snap.q.length) {
        app.innerHTML = subbar('تصحيح الورقة', 'مش موجودة', '#/paper') +
          '<div class="study-panel"><div class="note">مش قادر أفتح الورقة دي — يا إما مفيش نت، يا إما الورقة مش موجودة. جرّب تاني وانت متصل.</div>' +
          '<a class="btn btn--gold btn--block" href="#/paper">طلّع ورقة جديدة</a></div>' + footer();
        bindChrome();
        return;
      }
      var ex = { id: 'paper-' + id, title: 'ورقة تدريب', grade: snap.g || '', questions: snap.q.map(function (q) {
        return { q: q.t, options: q.o, answer: q.a, explain: q.x };
      }) };
      var qs = ex.questions.map(function (_, i) { return { ex: ex, qi: i, u: (snap.q[i] && snap.q[i].u) || 'منهج متنوع' }; });
      WZ = { paper: qs, i: 0, picks: {}, left: 0, timer: null, started: Date.now(), grade: snap.g || '', kind: 'paper', gov: '' };
      paintWazari();
    });
  }
  function openPaper(codeStr) {
    if (codeStr.indexOf('p/') === 0) { openArchivedPaper(codeStr.slice(2)); return; }
    var refs = [];
    try {
      codeStr.split(',').forEach(function (p) {
        var a = p.split('.');
        var idx = +a[0], qi = +a[1];
        var meta = (EXAMS.list || [])[idx];
        if (meta && isFinite(qi)) refs.push({ id: meta.id, qi: qi });
      });
    } catch (e) { refs = []; }
    if (!refs.length) { toast('الورقة مش مقروءة'); location.hash = '#/paper'; return; }
    app.innerHTML = subbar('تصحيح الورقة', 'بيحمّل الأسئلة…', '#/paper') + '<div class="empty" style="margin-top:20px"><strong>بيحمّل…</strong></div>';
    Promise.all(refs.map(function (r) { return fetchExam(r.id).catch(function () { return null; }); })).then(function (exs) {
      var qs = [];
      refs.forEach(function (r, i) { if (exs[i]) qs.push({ ex: exs[i], qi: r.qi, u: (exs[i].groupLabel || 'منهج متنوع') }); });
      if (!qs.length) { toast('الأسئلة مش موجودة'); return; }
      WZ = { paper: qs, i: 0, picks: {}, left: 0, timer: null, started: Date.now(), grade: qs[0].ex.grade, kind: 'paper', gov: '' };
      paintWazari();
    });
  }

  /* ---------- امتحان في ٥ دقايق ---------- */
  function renderFive() {
    digitHindi = false;
    EXAMS.loadIndex();
    var g = toolGrade();
    var last = store.get('elamer.five.last', null);
    var html = subbar('امتحان في ٥ دقايق', '١٠ أسئلة · مؤقت ٥ دقايق', '#/');
    html += '<div class="study-panel"><p>عشر أسئلة في خمس دقايق بالظبط. الوقت بيخلص لوحده والورقة بتتسلّم وتتصحح على طول — تمرين سريع بين الحصص أو قبل النوم.</p>' +
      '<div class="study-fields">' + toolGradeSelect('fiveGrade') + '</div>' +
      '<button class="btn btn--gold btn--block" id="fiveStart" type="button">ابدأ الـ٥ دقايق</button>';
    if (last) {
      html += '<div class="grouphead">آخر محاولة</div><div class="list"><div class="doc"><span class="doc__icon">' + ar(last.ok) + '/' + ar(last.n) + '</span>' +
        '<span class="doc__text"><strong>' + ar(last.pct) + '٪</strong><small>' + esc(new Date(last.at).toLocaleDateString('ar-EG')) + '</small></span></div></div>';
    }
    html += '</div>' + footer();
    app.innerHTML = html;
    document.title = 'امتحان في ٥ دقايق · مستر عامر';
    var sel = document.getElementById('fiveGrade');
    if (sel) sel.addEventListener('change', function () { store.set(TOOL.grade, this.value); renderFive(); });
    var b = document.getElementById('fiveStart');
    if (b) b.addEventListener('click', function () { buildFive(); });
    bindChrome();
  }
  function buildFive() {
    var g = toolGrade();
    var list = (EXAMS.list || []).filter(function (x) { return x.grade === g; });
    if (!list.length) { toast('مفيش امتحانات للصف ده لسه.'); return; }
    var r = rngOf(Date.now() % 55541);
    var pool = list.slice();
    for (var i = pool.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)); var t = pool[i]; pool[i] = pool[j]; pool[j] = t; }
    var chosen = pool.slice(0, Math.min(5, pool.length));
    app.innerHTML = subbar('امتحان ٥ دقايق', 'بيجهّز…', '#/five') + '<div class="empty" style="margin-top:20px"><strong>بيجهّز الأسئلة…</strong></div>';
    Promise.all(chosen.map(function (m) { return fetchExam(m.id).catch(function () { return null; }); })).then(function (exs) {
      var qs = [];
      exs.forEach(function (ex) {
        if (!ex || !ex.questions) return;
        for (var i = 0; i < ex.questions.length && i < 2; i++) qs.push({ ex: ex, qi: i, u: (ex.groupLabel || 'منهج متنوع') });
      });
      var rr = rngOf(Date.now() % 4441);
      for (var i = qs.length - 1; i > 0; i--) { var j = Math.floor(rr() * (i + 1)); var t = qs[i]; qs[i] = qs[j]; qs[j] = t; }
      qs = qs.slice(0, Math.min(10, qs.length));
      WZ = { paper: qs, i: 0, picks: {}, left: 5 * 60, timer: null, started: Date.now(), grade: g, kind: 'five', gov: '' };
      paintWazari();
      startWzTimer();
    });
  }

  /* ---------- تحليل الفصل ---------- */
  function renderClassAnalysis() {
    digitHindi = false;
    EXAMS.loadIndex();
    var ctx = store.get('elamer.classctx', null);
    var classes = savedClasses();
    var code = (ctx && ctx.code) || (classes[0] && classes[0].code) || '';
    var rows = code ? classRows(code) : [];
    var html = subbar('تحليل الفصل', code ? classLabel(code) : 'مفيش فصل', '#/t');
    html += '<div class="study-panel">';
    if (!code) {
      html += '<div class="note">مفيش فصل متسجل على الجهاز ده. اعمل فصل من «وضع المدرس» الأول، وبعدها الزق أكواد نتايج الطلاب.</div>' +
        '<a class="btn btn--gold btn--block" href="#/t">افتح وضع المدرس</a></div>' + footer();
      app.innerHTML = html; bindChrome(); return;
    }
    if (!rows.length) {
      html += '<div class="note">لسه مفيش نتايج متسجلة في الفصل ده. الزق أكواد الطلاب في لوحة الفصل، وبعدها التحليل هيظهر هنا.</div>' +
        '<a class="btn btn--gold btn--block" href="#/m/' + esc(code) + '">لوحة الفصل</a></div>' + footer();
      app.innerHTML = html; document.title = 'تحليل الفصل · مستر عامر'; bindChrome(); return;
    }
    var byStudent = {}, byExam = {}, sum = 0, nAll = 0;
    rows.forEach(function (r) {
      var pct = r.q ? Math.round(r.s / r.q * 100) : 0;
      var st = byStudent[r.n] || { n: 0, s: 0, q: 0, worst: 100, worstT: '' };
      st.n++; st.s += (r.s || 0); st.q += (r.q || 0);
      if (pct < st.worst) { st.worst = pct; st.worstT = lessonTitleOf(r.x) || ''; }
      byStudent[r.n] = st;
      var ex = byExam[r.x] || { s: 0, q: 0, n: 0 };
      ex.n++; ex.s += (r.s || 0); ex.q += (r.q || 0);
      byExam[r.x] = ex;
      sum += pct; nAll++;
    });
    var avg = Math.round(sum / nAll);
    var students = Object.keys(byStudent).map(function (k) {
      var v = byStudent[k];
      return { name: k, pct: v.q ? Math.round(v.s / v.q * 100) : 0, n: v.n, worst: v.worstT };
    }).sort(function (a, b) { return a.pct - b.pct; });
    var exams = Object.keys(byExam).map(function (k) {
      var v = byExam[k];
      return { title: lessonTitleOf(k) || k, pct: v.q ? Math.round(v.s / v.q * 100) : 0, n: v.n };
    }).sort(function (a, b) { return a.pct - b.pct; });
    html += '<div class="grouphead">الصورة العامة</div><div class="list">' +
      '<div class="doc"><span class="doc__icon">' + ar(avg) + '٪</span><span class="doc__text"><strong>متوسط الفصل</strong><small>' + ar(nAll) + ' نتيجة · ' + ar(students.length) + ' طالب</small></span></div>' +
      (exams.length ? '<div class="doc"><span class="doc__icon">' + ar(exams[0].pct) + '٪</span><span class="doc__text"><strong>أضعف درس في الفصل</strong><small>' + esc(exams[0].title) + '</small></span></div>' : '') +
      '</div>';
    html += '<div class="grouphead">طلاب محتاجين متابعة (الأقل من ٥٠٪)</div><div class="list">';
    var weak = students.filter(function (x) { return x.pct < 50; });
    if (!weak.length) html += '<div class="note">مفيش حد تحت ٥٠٪ — الفصل كله فوق النص.</div>';
    else weak.slice(0, 20).forEach(function (x) {
      html += '<div class="doc"><span class="doc__icon">' + ar(x.pct) + '٪</span><span class="doc__text"><strong>' + esc(x.name) + '</strong><small>' +
        ar(x.n) + ' امتحان' + (x.worst ? ' · أضعف: ' + esc(x.worst) : '') + '</small></span></div>';
    });
    html += '</div><div class="grouphead">أداء الدروس</div><div class="list">';
    exams.slice(0, 15).forEach(function (x) {
      html += '<div class="doc"><span class="doc__icon">' + ar(x.pct) + '٪</span><span class="doc__text"><strong>' + esc(x.title) + '</strong><small>' + ar(x.n) + ' طالب حلّه</small></span></div>';
    });
    html += '</div>';
    html += '<div class="note">التحليل ده من الأكواد اللي انت لزقتها في لوحة الفصل على الجهاز ده — مفيش أي بيانات طلبة مرفوعة على النت.</div>';
    html += '</div>' + footer();
    app.innerHTML = html;
    document.title = 'تحليل الفصل · مستر عامر';
    bindChrome();
  }

  /* ---------- بنك أسئلة الأزهر ---------- */
  var AZHAR = [
    { id: 'az-p4', label: 'الرابع الابتدائي الأزهري', app: 'p4' },
    { id: 'az-p5', label: 'الخامس الابتدائي الأزهري', app: 'p5' },
    { id: 'az-p6', label: 'السادس الابتدائي الأزهري', app: 'p6' },
    { id: 'az-s1', label: 'الأول الثانوي الأزهري', app: 's1' }
  ];
  function azharPick() {
    var v = store.get('elamer.azhar.v1', '');
    for (var i = 0; i < AZHAR.length; i++) if (AZHAR[i].id === v) return AZHAR[i];
    return AZHAR[0];
  }
  function renderAzhar() {
    EXAMS.loadIndex();
    var a = azharPick();
    digitHindi = isHiGradeId(a.app);
    var list = (EXAMS.list || []).filter(function (x) { return x.grade === a.app; });
    var units = [];
    list.forEach(function (x) {
      var u = x.groupLabel || 'منهج متنوع', f = null;
      for (var i = 0; i < units.length; i++) if (units[i].name === u) { f = units[i]; break; }
      if (!f) { f = { name: u, items: [] }; units.push(f); }
      f.items.push(x);
    });
    var qTotal = list.reduce(function (n, x) { return n + (x.count || 0); }, 0);
    var html = subbar('بنك أسئلة الأزهر', a.label + ' · ' + ar(list.length) + ' امتحان · ' + ar(qTotal) + ' سؤال', '#/');
    html += '<div class="study-panel"><p>بنك أسئلة لطلبة المعهد: اختار صفك الأزهري، وهتلاقي كل الدروس والامتحانات مرتّبة على الوحدات — كل امتحان ١٠ أسئلة بتصحيح فوري وشرح سبب الحل.</p>' +
      '<div class="study-fields"><label>الصف الأزهري<select id="azSel">' + AZHAR.map(function (x) {
        return '<option value="' + esc(x.id) + '"' + (x.id === a.id ? ' selected' : '') + '>' + esc(x.label) + '</option>';
      }).join('') + '</select></label></div>' +
      '<div class="note">الأسئلة مبنية على مواضيع كتاب الوزارة المطابقة لمنهج الأزهر في الرياضيات. لو فيه فرق في منهج معهدك، ابعتلي ورقة المعهد وأنا أضيف أسئلتها.</div>';
    if (!units.length) html += '<div class="note">مفيش أسئلة للصف ده لسه.</div>';
    units.forEach(function (u) {
      html += '<div class="card"><p style="margin:0 0 8px;font-weight:800">' + esc(u.name) + ' <small style="font-weight:400;color:#5a6272">· ' + ar(u.items.length) + ' امتحان</small></p>' +
        '<ul class="files" style="margin:0">' + u.items.map(function (x) {
          return '<li><a href="#/x/' + esc(x.id) + '">' + esc((x.title || '').replace(/^امتحان (درس|مفهوم): /, '')) + '</a><em>' + ar(x.count || 0) + ' سؤال · تصحيح فوري</em></li>';
        }).join('') + '</ul></div>';
    });
    html += '</div>' + footer();
    app.innerHTML = html;
    document.title = 'بنك أسئلة الأزهر · مستر عامر';
    var sel = document.getElementById('azSel');
    if (sel) sel.addEventListener('change', function () { store.set('elamer.azhar.v1', this.value); renderAzhar(); });
    bindChrome();
  }

  /* ---------- خريطة المنهج ---------- */
  function renderMap() {
    EXAMS.loadIndex();
    var g = toolGrade(), gName = (gradeById[g] || {}).name || '';
    digitHindi = isHiGradeId(g);
    var res = examResults();
    var list = (EXAMS.list || []).filter(function (x) { return x.grade === g; });
    var units = [];
    list.forEach(function (x) {
      var u = x.groupLabel || 'منهج متنوع';
      var f = null;
      for (var i = 0; i < units.length; i++) if (units[i].name === u) { f = units[i]; break; }
      if (!f) { f = { name: u, items: [] }; units.push(f); }
      var r = res[x.id] || null;
      var pct = r && r.total ? Math.round(r.score / r.total * 100) : -1;
      f.items.push({ id: x.id, title: (x.title || '').replace(/^امتحان (درس|مفهوم): /, '').split(' · ')[0], pct: pct });
    });
    var done = 0, total = 0;
    units.forEach(function (u) { u.items.forEach(function (it) { total++; if (it.pct >= 0) done++; }); });
    var html = subbar('خريطة المنهج', gName + ' · ' + ar(done) + ' من ' + ar(total) + ' درس اتحلّ', '#/');
    html += '<div class="study-panel"><p>كل درس في منهجك مربع صغير. لونه على حسب درجتك فيه: أخضر ≥ ٨٠٪، أصفر ٥٠–٧٩٪، أحمر أقل من ٥٠٪، ورمادي يعني لسه ماحلّتهوش. اضغط أي مربع تحل الدرس.</p>' +
      '<div class="study-fields">' + toolGradeSelect('mapGrade') + '</div>';
    if (!units.length) {
      html += '<div class="note">مفيش امتحانات للصف ده لسه.</div>';
    } else {
      html += '<div class="grouphead">تقدّمك: ' + ar(total ? Math.round(done / total * 100) : 0) + '٪ من المنهج</div>';
      units.forEach(function (u) {
        var uDone = 0, uSum = 0, uN = 0;
        u.items.forEach(function (it) { if (it.pct >= 0) { uDone++; uSum += it.pct; uN++; } });
        var uPct = uN ? Math.round(uSum / uN) : 0;
        html += '<div class="card"><p style="margin:0 0 8px;font-weight:800">' + esc(u.name) +
          ' <small style="font-weight:400;color:#5a6272">· ' + ar(uDone) + '/' + ar(u.items.length) + (uN ? ' · متوسط ' + ar(uPct) + '٪' : '') + '</small></p>' +
          '<div class="mapgrid">' + u.items.map(function (it) {
            var cls = it.pct < 0 ? 'mapcell mapcell--none' : it.pct >= 80 ? 'mapcell mapcell--ok' : it.pct >= 50 ? 'mapcell mapcell--mid' : 'mapcell mapcell--bad';
            return '<a class="' + cls + '" href="#/x/' + esc(it.id) + '" title="' + esc(it.title) + '">' + esc(it.title.slice(0, 18)) + '</a>';
          }).join('') + '</div></div>';
      });
    }
    html += '</div>' + footer();
    app.innerHTML = html;
    document.title = 'خريطة المنهج · مستر عامر';
    var sel = document.getElementById('mapGrade');
    if (sel) sel.addEventListener('change', function () { store.set(TOOL.grade, this.value); renderMap(); });
    bindChrome();
  }

  /* ---------- تقرير ولي الأمر على واتساب ---------- */
  function weekStats(gradeId) {
    var res = examResults(), keys = Object.keys(res), week = Date.now() - 7 * 86400000;
    var rows = [];
    keys.forEach(function (id) {
      var r = res[id] || {};
      if (!r.at || r.at < week) return;
      var meta = examById(id) || {};
      if (gradeId && meta.grade && meta.grade !== gradeId) return;
      var pct = r.total ? Math.round(r.score / r.total * 100) : 0;
      rows.push({ id: id, title: (meta.title || id).replace(/^امتحان (درس|مفهوم): /, ''), pct: pct, at: r.at, grade: meta.grade || '' });
    });
    rows.sort(function (a, b) { return a.pct - b.pct; });
    var days = {};
    rows.forEach(function (r) { days[dayString(new Date(r.at))] = 1; });
    var avg = rows.length ? Math.round(rows.reduce(function (a, r) { return a + r.pct; }, 0) / rows.length) : 0;
    return { rows: rows, days: Object.keys(days).length, avg: avg };
  }
  function parentReportText(name, gradeName, gradeId) {
    var st = weekStats(gradeId);
    var lines = [];
    lines.push('تقرير أسبوعي — رياضيات ' + (gradeName || '') + ' · سلسلة العامر');
    lines.push('الطالب: ' + name);
    if (!st.rows.length) {
      lines.push('مفيش امتحانات اتحلّت الأسبوع ده على التطبيق.');
      lines.push('نقترح: امتحان درس واحد في اليوم (١٠ أسئلة) — ١٠ دقايق بس.');
      return lines.join('\n');
    }
    lines.push('عدد الامتحانات: ' + st.rows.length + ' · متوسط الدرجات: ' + st.avg + '٪');
    lines.push('أيام المذاكرة: ' + st.days + ' من ٧');
    var best = st.rows[st.rows.length - 1], worst = st.rows[0];
    if (best) lines.push('أحسن درس: ' + best.title + ' (' + best.pct + '٪)');
    if (worst && worst.pct < 70) lines.push('محتاج مراجعة: ' + worst.title + ' (' + worst.pct + '٪)');
    lines.push('الرابط: https://amermath.github.io/el-amer/');
    return lines.join('\n');
  }
  function renderParent() {
    EXAMS.loadIndex();
    var g = toolGrade(), gName = (gradeById[g] || {}).name || '';
    digitHindi = isHiGradeId(g);
    var st = weekStats();
    var savedName = store.get('elamer.parent.name', '') || boardAlias();
    var html = subbar('تقرير ولي الأمر', 'الأسبوع اللي فات · واتساب', '#/');
    html += '<div class="study-panel"><p>تقرير جاهز تبعتة لولي الأمر على واتساب: عدد الامتحانات، المتوسط، أحسن درس، والدروس اللي محتاجة مراجعة. الاسم اختياري — لو سيبته فاضي هيتبعت بكود.</p>' +
      '<div class="study-fields">' + toolGradeSelect('prGrade') +
      '<label>اسم الطالب (اختياري)<input id="prName" type="text" maxlength="24" value="' + esc(savedName) + '"></label></div>' +
      '<div class="note">مفيش أي حاجة بتترفع على النت — التقرير بيتكتب على جهازك وانت اللي بتبعته.</div>';
    html += '<div class="grouphead">اللي هيتبعت</div><div class="card" style="white-space:pre-wrap;font-size:14px;line-height:1.9" id="prPreview">' +
      esc(parentReportText(savedName, gName, g)) + '</div>';
    html += '<div class="study-shortcuts"><button class="btn btn--gold" type="button" id="prSend">ابعته على واتساب</button>' +
      '<button class="btn" type="button" id="prCopy">انسخ النص</button></div>';
    html += '</div>' + footer();
    app.innerHTML = html;
    document.title = 'تقرير ولي الأمر · مستر عامر';
    function refresh() {
      var nm = (document.getElementById('prName') || {}).value || boardAlias();
      store.set('elamer.parent.name', nm);
      var pv = document.getElementById('prPreview');
      if (pv) pv.textContent = parentReportText(nm, gName, g);
    }
    var sel = document.getElementById('prGrade');
    if (sel) sel.addEventListener('change', function () { store.set(TOOL.grade, this.value); renderParent(); });
    var nmIn = document.getElementById('prName');
    if (nmIn) nmIn.addEventListener('input', refresh);
    var sd = document.getElementById('prSend');
    if (sd) sd.addEventListener('click', function () {
      var nm = (document.getElementById('prName') || {}).value || boardAlias();
      window.open('https://wa.me/?text=' + encodeURIComponent(parentReportText(nm, gName, g)), '_blank');
    });
    var cp = document.getElementById('prCopy');
    if (cp) cp.addEventListener('click', function () {
      var nm = (document.getElementById('prName') || {}).value || boardAlias();
      var txt = parentReportText(nm, gName, g);
      if (navigator.clipboard) navigator.clipboard.writeText(txt).then(function () { toast('اتنسخ — ابعته لولي الأمر'); }).catch(function () { toast('مش قادر أنسخ'); });
      else toast('مش قادر أنسخ على المتصفح ده');
    });
    bindChrome();
  }

  /* ---------- تحدي فصل ضد فصل ---------- */
  var VS = { ex: null, a: 'الفصل أ', b: 'الفصل ب', i: 0, sa: 0, sb: 0, show: false };
  function renderVs() {
    digitHindi = false;
    EXAMS.loadIndex();
    var g = toolGrade();
    var cls = savedClasses();
    var last = store.get('elamer.vs.last', null);
    var html = subbar('تحدي فصل ضد فصل', 'على السبورة · سؤال بسؤال', '#/t');
    html += '<div class="study-panel"><p>اعرض الأسئلة على السبورة، وكل فصل يجاوب. اضغط اسم الفصل اللي جاوب صح، والدرجة بتتحسب على طول — آخر الورقة يطلع الفصل الفايز.</p>' +
      '<div class="study-fields">' + toolGradeSelect('vsGrade') +
      '<label>الفصل الأول<input id="vsA" type="text" maxlength="24" value="' + esc(VS.a) + '"></label>' +
      '<label>الفصل التاني<input id="vsB" type="text" maxlength="24" value="' + esc(VS.b) + '"></label></div>';
    if (cls.length) {
      html += '<div class="study-shortcuts">' + cls.slice(0, 6).map(function (c, i) {
        return '<button class="btn" type="button" data-vspick="' + i + '">' + esc(c.name || c.code || ('فصل ' + (i + 1))) + '</button>';
      }).join('') + '</div>';
    }
    html += '<button class="btn btn--gold btn--block" id="vsStart" type="button">ابدأ التحدي (' + ar(10) + ' أسئلة)</button>' +
      '<div class="note">مفيش رفع نتايج ولا مشاركة تلقائية — الدرجات على شاشتك انت بس.</div>';
    if (last) {
      html += '<div class="grouphead">آخر تحدي</div><div class="list"><div class="doc"><span class="doc__icon">' + ar(last.sa) + '-' + ar(last.sb) + '</span>' +
        '<span class="doc__text"><strong>' + esc(last.a) + ' ضد ' + esc(last.b) + '</strong><small>' + esc(new Date(last.at).toLocaleDateString('ar-EG')) + '</small></span></div></div>';
    }
    html += '</div>' + footer();
    app.innerHTML = html;
    document.title = 'تحدي فصل ضد فصل · مستر عامر';
    var sel = document.getElementById('govGrade') || document.getElementById('vsGrade');
    if (sel) sel.addEventListener('change', function () { store.set(TOOL.grade, this.value); renderVs(); });
    var picks = app.querySelectorAll('[data-vspick]');
    for (var i = 0; i < picks.length; i++) picks[i].addEventListener('click', function () {
      var c = savedClasses()[+this.getAttribute('data-vspick')] || {};
      var nm = c.name || c.code || '';
      if (!nm) return;
      if (!VS.a || VS.a === 'الفصل أ') { VS.a = nm; } else { VS.b = nm; }
      renderVs();
    });
    var b = document.getElementById('vsStart');
    if (b) b.addEventListener('click', function () {
      VS.a = (document.getElementById('vsA') || {}).value || 'الفصل أ';
      VS.b = (document.getElementById('vsB') || {}).value || 'الفصل ب';
      buildVs();
    });
    bindChrome();
  }
  function buildVs() {
    var g = toolGrade();
    var list = (EXAMS.list || []).filter(function (x) { return x.grade === g; });
    if (!list.length) { toast('مفيش امتحانات للصف ده لسه.'); return; }
    var r = rngOf(Date.now() % 77771);
    var pool = list.slice();
    for (var i = pool.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)); var t = pool[i]; pool[i] = pool[j]; pool[j] = t; }
    var chosen = pool.slice(0, Math.min(5, pool.length));
    app.innerHTML = subbar('تحدي فصل ضد فصل', 'بيجهّز الأسئلة…', '#/vs') + '<div class="empty" style="margin-top:20px"><strong>بيجهّز…</strong></div>';
    Promise.all(chosen.map(function (m) { return fetchExam(m.id).catch(function () { return null; }); })).then(function (exs) {
      var qs = [];
      exs.forEach(function (ex) {
        if (!ex || !ex.questions) return;
        for (var i = 0; i < ex.questions.length && i < 2; i++) qs.push({ ex: ex, qi: i });
      });
      var rr = rngOf(Date.now() % 3331);
      for (var i = qs.length - 1; i > 0; i--) { var j = Math.floor(rr() * (i + 1)); var t = qs[i]; qs[i] = qs[j]; qs[j] = t; }
      VS.paper = qs.slice(0, 10); VS.i = 0; VS.sa = 0; VS.sb = 0; VS.show = false;
      paintVs();
    });
  }
  function paintVs() {
    var n = VS.paper.length;
    if (VS.i >= n) { finishVs(); return; }
    var it = VS.paper[VS.i], ex = it.ex, q = ex.questions[it.qi];
    digitHindi = hindiDigitsFor(ex);
    var html = subbar('تحدي · ' + VS.a + ' ضد ' + VS.b, 'سؤال ' + ar(VS.i + 1) + ' من ' + ar(n), '#/vs') +
      '<div class="qcard"><div class="grouphead" style="display:flex;justify-content:space-between">' +
      '<span>' + esc(VS.a) + ': ' + ar(VS.sa) + '</span><span>' + esc(VS.b) + ': ' + ar(VS.sb) + '</span></div>' +
      '<span class="qtag">' + esc(ex.title.replace(/^امتحان (درس|مفهوم): /, '')) + '</span>' +
      '<p class="qtext">' + examMath(ex, q.q) + '</p>' + (q.img ? '<img class="qimg" src="' + esc(q.img) + '" alt="">' : '') + '<div class="opts">';
    q.options.forEach(function (op, idx) {
      var cls = 'opt' + (VS.show && idx === q.answer ? ' opt--ok' : '');
      html += '<button class="' + cls + '" type="button"' + (VS.show ? ' disabled' : '') + '><span class="opt__k">' + ['أ', 'ب', 'ج', 'د'][idx] +
        '</span><span class="opt__t">' + examMath(ex, op) + '</span></button>';
    });
    html += '</div>';
    if (VS.show) html += '<p class="qfeed qfeed--ok" style="display:block">الإجابة الصح: ' + examMath(ex, q.options[q.answer]) + (q.explain ? ' — ' + examMath(ex, q.explain) : '') + '</p>';
    html += '<div class="study-shortcuts" style="margin-top:12px">' +
      '<button class="btn btn--gold" type="button" id="vsAwin">' + esc(VS.a) + ' جاوب صح +١</button>' +
      '<button class="btn btn--gold" type="button" id="vsBwin">' + esc(VS.b) + ' جاوب صح +١</button>' +
      '<button class="btn" type="button" id="vsNone">محدش جاوب</button></div></div>';
    app.innerHTML = html;
    var a = document.getElementById('vsAwin'), b = document.getElementById('vsBwin'), nn = document.getElementById('vsNone');
    if (a) a.addEventListener('click', function () { VS.sa += 1; VS.show = true; VS.i += 1; paintVs(); });
    if (b) b.addEventListener('click', function () { VS.sb += 1; VS.show = true; VS.i += 1; paintVs(); });
    if (nn) nn.addEventListener('click', function () { VS.show = true; VS.i += 1; paintVs(); });
    bindChrome();
  }
  function finishVs() {
    digitHindi = false;
    var win = VS.sa > VS.sb ? VS.a : VS.sb > VS.sa ? VS.b : 'تعادل';
    store.set('elamer.vs.last', { a: VS.a, b: VS.b, sa: VS.sa, sb: VS.sb, at: Date.now() });
    app.innerHTML = subbar('نتيجة التحدي', 'خلص', '#/vs') +
      '<div class="qcard" style="text-align:center"><p class="qtext" style="font-size:30px;font-weight:800">' + esc(win) + '</p>' +
      '<p class="result__pct">' + ar(VS.sa) + ' — ' + ar(VS.sb) + '</p>' +
      '<p>' + esc(VS.a) + ' ' + ar(VS.sa) + ' · ' + esc(VS.b) + ' ' + ar(VS.sb) + '</p></div>' +
      '<div class="study-shortcuts"><a class="btn btn--gold" href="#/vs">تحدي تاني</a><a class="btn" href="#/t">وضع المدرس</a></div>' + footer();
    document.title = 'نتيجة التحدي · مستر عامر';
    bindChrome();
  }

  /* ---------- امتحان تدريب بالوقت ---------- */
  function renderGov() {
    digitHindi = false;
    EXAMS.loadIndex();
    var last = store.get('elamer.wazari.last', {}) || {};
    var html = subbar('امتحان تدريب بالوقت', '٢٠ سؤال · ٤٠ دقيقة · تصحيح في الآخر', '#/');
    html += '<div class="study-panel"><p>امتحان تدريب على منهج صفك كله: ٢٠ سؤال، ٤٠ دقيقة مؤقت بيعد بالعكس، ومفيش تصحيح غير لما تسلّم — تمرين على إدارة الوقت زي اللجنة.</p>' +
      '<div class="study-fields">' + toolGradeSelect('govGrade') + '</div>' +
      '<div class="examintro__meta"><span>' + ar(20) + ' سؤال</span><span>' + ar(40) + ' دقيقة</span><span>تصحيح في الآخر</span></div>' +
      '<button class="btn btn--gold btn--block" id="govStart" type="button">ابدأ الامتحان</button>' +
      '<div class="note">الورقة بتتجمّع من امتحانات صفك كلها، وكل مرة بتطلع ورقة مختلفة. الوقت بيقف لوحده لو سبته.</div>';
    if (last && last.kind === 'gov' && last.n) {
      html += '<div class="grouphead">آخر محاولة</div><div class="list"><div class="doc"><span class="doc__icon">' + ar(last.pct) + '٪</span>' +
        '<span class="doc__text"><strong>' + ar(last.ok) + ' من ' + ar(last.n) + '</strong><small>' +
        esc(new Date(last.at || Date.now()).toLocaleDateString('ar-EG')) + '</small></span></div></div>';
    }
    html += '</div>' + footer();
    app.innerHTML = html;
    document.title = 'امتحان تدريب بالوقت · مستر عامر';
    var sel = document.getElementById('govGrade');
    if (sel) sel.addEventListener('change', function () { store.set(TOOL.grade, this.value); renderGov(); });
    var b = document.getElementById('govStart');
    if (b) b.addEventListener('click', function () { buildGov(); });
    bindChrome();
  }
  function buildGov() {
    var g = toolGrade();
    var list = (EXAMS.list || []).filter(function (x) { return x.grade === g; });
    if (!list.length) { toast('مفيش امتحانات للصف ده لسه.'); return; }
    var r = rngOf(Date.now() % 99991);
    var pool = list.slice();
    for (var i = pool.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)); var t = pool[i]; pool[i] = pool[j]; pool[j] = t; }
    var chosen = pool.slice(0, Math.min(10, pool.length));
    app.innerHTML = subbar('امتحان تدريب بالوقت', 'بيجهّز الورقة…', '#/gov') + '<div class="empty" style="margin-top:20px"><strong>بيجهّز الورقة…</strong></div>';
    Promise.all(chosen.map(function (m) { return fetchExam(m.id).catch(function () { return null; }); })).then(function (exs) {
      var qs = [];
      exs.forEach(function (ex) {
        if (!ex || !ex.questions) return;
        var k = 0;
        for (var i = 0; i < ex.questions.length && k < 2; i++) {
          qs.push({ ex: ex, qi: i, u: (ex.groupLabel || (examById(ex.id) || {}).groupLabel || 'منهج متنوع') }); k += 1;
        }
      });
      var rr = rngOf(Date.now() % 8887);
      for (var i = qs.length - 1; i > 0; i--) { var j = Math.floor(rr() * (i + 1)); var t = qs[i]; qs[i] = qs[j]; qs[j] = t; }
      qs = qs.slice(0, Math.min(20, qs.length));
      WZ = { paper: qs, i: 0, picks: {}, left: 40 * 60, timer: null, started: Date.now(), grade: g, kind: 'gov', gov: '' };
      paintWazari();
      startWzTimer();
    });
  }

  function renderWazari() {
    digitHindi = false;
    EXAMS.loadIndex();
    var g = toolGrade();
    var list = (EXAMS.list || []).filter(function (x) { return x.grade === g; });
    var nQ = Math.min(20, 2 * Math.min(10, list.length));
    app.innerHTML = subbar('امتحان زي الوزارة', 'ورقة كاملة · مؤقت · درجة وسلم توزيع', '#/') +
      '<div class="study-panel"><p>ورقة على نمط امتحان الوزارة: أسئلة من كل وحدات الصف، مؤقت بيعد بالعكس، ومفيش تصحيح غير في الآخر زي الامتحان الحقيقي.</p>' +
      '<div class="study-fields">' + toolGradeSelect('wzGrade') + '</div>' +
      '<div class="examintro__meta"><span>' + ar(nQ) + ' سؤال</span><span>' + ar(nQ * 3) + ' دقيقة</span><span>درجة وسلم توزيع</span></div>' +
      '<button class="btn btn--gold btn--block" id="wzStart" type="button">ابدأ الامتحان</button>' +
      '<div class="note">الأسئلة بتتجمّع من امتحانات الصف كلها — كل مرة بتطلع ورقة مختلفة.</div></div>' + footer();
    document.title = 'امتحان زي الوزارة · مستر عامر';
    var sel = document.getElementById('wzGrade');
    if (sel) sel.addEventListener('change', function () { store.set(TOOL.grade, this.value); renderWazari(); });
    var b = document.getElementById('wzStart');
    if (b) b.addEventListener('click', function () { buildWazari(); });
    bindChrome();
  }
  function buildWazari() {
    var g = toolGrade();
    var list = (EXAMS.list || []).filter(function (x) { return x.grade === g; });
    if (!list.length) { toast('مفيش امتحانات للصف ده لسه.'); return; }
    var r = rngOf(Date.now() % 100000);
    var pool = list.slice();
    for (var i = pool.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)); var t = pool[i]; pool[i] = pool[j]; pool[j] = t; }
    var chosen = pool.slice(0, Math.min(10, pool.length));
    app.innerHTML = subbar('امتحان زي الوزارة', 'بيجهّز الورقة…', '#/wazari') + '<div class="empty" style="margin-top:20px"><strong>بيجهّز الورقة…</strong></div>';
    Promise.all(chosen.map(function (m) { return fetchExam(m.id).catch(function () { return null; }); })).then(function (exs) {
      var qs = [];
      exs.forEach(function (ex) {
        if (!ex || !ex.questions) return;
        var k = 0;
        for (var i = 0; i < ex.questions.length && k < 2; i++) {
          qs.push({ ex: ex, qi: i, u: (ex.groupLabel || (examById(ex.id) || {}).groupLabel || 'منهج متنوع') }); k += 1;
        }
      });
      var rr = rngOf(Date.now() % 7777);
      for (var i = qs.length - 1; i > 0; i--) { var j = Math.floor(rr() * (i + 1)); var t = qs[i]; qs[i] = qs[j]; qs[j] = t; }
      qs = qs.slice(0, Math.min(20, qs.length));
      WZ = { paper: qs, i: 0, picks: {}, left: qs.length * 3 * 60, timer: null, started: Date.now(), grade: g };
      paintWazari();
      startWzTimer();
    });
  }
  function startWzTimer() {
    if (WZ.timer) clearInterval(WZ.timer);
    WZ.timer = setInterval(function () {
      WZ.left -= 1;
      var el = document.getElementById('wzClock');
      if (el) {
        var m = Math.floor(WZ.left / 60), s = WZ.left % 60;
        el.textContent = (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
      }
      if (WZ.left <= 0) { clearInterval(WZ.timer); WZ.timer = null; finishWazari(true); }
    }, 1000);
  }
  function paintWazari() {
    var it = WZ.paper[WZ.i], ex = it.ex, q = ex.questions[it.qi];
    digitHindi = false;
    var n = WZ.paper.length, pick = WZ.picks[WZ.i];
    var m = Math.floor(WZ.left / 60), s = WZ.left % 60;
    var wzTitle = WZ.kind === 'gov' ? 'امتحان تدريب بالوقت' : WZ.kind === 'five' ? 'امتحان ٥ دقايق' : WZ.kind === 'paper' ? 'تصحيح الورقة' : 'امتحان زي الوزارة';
    var wzBack = WZ.kind === 'gov' ? '#/gov' : WZ.kind === 'five' ? '#/five' : WZ.kind === 'paper' ? '#/paper' : '#/wazari';
    var html = subbar(wzTitle, 'سؤال ' + ar(WZ.i + 1) + ' من ' + ar(n), wzBack) +
      '<div class="exam"><div class="exam__track"><i style="width:' + Math.round(WZ.i / n * 100) + '%"></i></div>' +
      (WZ.kind === 'paper'
        ? '<div class="grouphead">' + ar(Object.keys(WZ.picks).length) + ' من ' + ar(n) + ' متجاوب · مفيش وقت — حّل على راحتك</div>'
        : '<div class="grouphead">الوقت الباقي: <span id="wzClock">' + (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s + '</span> · ' +
          ar(Object.keys(WZ.picks).length) + ' من ' + ar(n) + ' متجاوب</div>') +
      '<div class="qcard"><span class="qtag">' + esc(ex.title.replace(/^امتحان (درس|مفهوم): /, '')) + '</span>' +
      '<p class="qtext">' + examMath(ex, q.q) + '</p>' + (q.img ? '<img class="qimg" src="' + esc(q.img) + '" alt="">' : '') + '<div class="opts">';
    q.options.forEach(function (op, idx) {
      var cls = 'opt' + (pick === idx ? ' opt--ok' : '');
      html += '<button class="' + cls + '" type="button" data-wz="' + idx + '"><span class="opt__k">' + ['أ', 'ب', 'ج', 'د'][idx] +
        '</span><span class="opt__t">' + examMath(ex, op) + '</span></button>';
    });
    html += '</div><div class="study-shortcuts" style="margin-top:12px">' +
      '<button class="btn" type="button" id="wzPrev"' + (WZ.i === 0 ? ' disabled' : '') + '>اللي قبله</button>' +
      '<button class="btn btn--gold" type="button" id="wzNext">' + (WZ.i === n - 1 ? 'سلّم الورقة' : 'اللي بعده') + '</button></div></div></div>';
    app.innerHTML = html;
    var btns = app.querySelectorAll('[data-wz]');
    for (var i = 0; i < btns.length; i++) btns[i].addEventListener('click', function () {
      WZ.picks[WZ.i] = +this.getAttribute('data-wz');
      paintWazari();
    });
    var pv = document.getElementById('wzPrev');
    if (pv) pv.addEventListener('click', function () { if (WZ.i > 0) { WZ.i -= 1; paintWazari(); window.scrollTo(0, 0); } });
    var nx = document.getElementById('wzNext');
    if (nx) nx.addEventListener('click', function () {
      if (WZ.i === n - 1) { finishWazari(false); return; }
      WZ.i += 1; paintWazari(); window.scrollTo(0, 0);
    });
    bindChrome();
  }
  function finishWazari(auto) {
    if (WZ.timer) { clearInterval(WZ.timer); WZ.timer = null; }
    if (!WZ.paper || !WZ.paper.length) { location.hash = '#/wazari'; return; }
    var ok = 0, byUnit = {};
    WZ.paper.forEach(function (it, i) {
      var q = it.ex.questions[it.qi], u = it.u || 'منهج متنوع';
      byUnit[u] = byUnit[u] || { ok: 0, n: 0 };
      byUnit[u].n += 1;
      if (WZ.picks[i] === q.answer) { ok += 1; byUnit[u].ok += 1; }
      if (WZ.picks[i] !== undefined) recordAnswer(it.ex, it.qi, WZ.picks[i]);
    });
    var n = WZ.paper.length, pct = Math.round(ok / n * 100);
    var grade = gradeById[WZ.grade] || {};
    store.set('elamer.wazari.last', { ok: ok, n: n, pct: pct, grade: WZ.grade, at: Date.now(), kind: WZ.kind || 'wazari', gov: WZ.gov || '' });
    var wzIsGov = WZ.kind === 'gov', wzIsFive = WZ.kind === 'five', wzIsPaper = WZ.kind === 'paper';
    if (wzIsFive) store.set('elamer.five.last', { ok: ok, n: n, pct: pct, at: Date.now() });
    var html = subbar(wzIsPaper ? 'نتيجة الورقة' : wzIsGov ? 'نتيجة امتحان التدريب بالوقت' : wzIsFive ? 'نتيجة امتحان الـ٥ دقايق' : 'نتيجة الامتحان الوزاري', (auto ? 'خلص الوقت' : 'سلّمت الورقة'), wzIsGov ? '#/gov' : wzIsFive ? '#/five' : wzIsPaper ? '#/paper' : '#/wazari') +
      '<div class="qcard" style="text-align:center"><div class="grouphead">' + esc(grade.name || '') + '</div>' +
      '<p class="qtext" style="font-size:34px;font-weight:800">' + ar(ok) + ' من ' + ar(n) + ' · ' + ar(pct) + '٪</p>' +
      '<p>' + (pct >= 85 ? 'ممتاز — جاهز للامتحان.' : pct >= 60 ? 'كويس، وراجع اللي تحت.' : 'محتاج مراجعة جدية، ابدأ بالوحدات اللي فيها أقل درجة.') + '</p></div>' +
      '<div class="grouphead">سلم التوزيع على الوحدات</div><div class="list">';
    Object.keys(byUnit).forEach(function (u) {
      var b = byUnit[u], p2 = Math.round(b.ok / b.n * 100);
      html += '<div class="doc"><span class="doc__icon">' + ar(p2) + '٪</span><span class="doc__text"><strong>' + esc(u) +
        '</strong><small>صح ' + ar(b.ok) + ' من ' + ar(b.n) + '</small></span></div>';
    });
    html += '</div><div class="study-shortcuts"><a class="btn btn--gold" href="#/cert">شهادة إنجاز</a><a class="btn" href="' + (wzIsGov ? '#/gov' : wzIsFive ? '#/five' : wzIsPaper ? '#/paper' : '#/wazari') + '">امتحان تاني</a>' +
      '<a class="btn" href="#/mistakes">دفتر أخطائي</a><a class="btn" href="#/path">مساري الشخصي</a></div>' + footer();
    app.innerHTML = html;
    document.title = 'نتيجة الامتحان الوزاري · مستر عامر';
    WZ.paper = null;
    bindChrome();
    window.scrollTo(0, 0);
  }

  /* ================= ٧) مراجعة ليلة الامتحان · ٨) كمّل من حيث وقفت ================= */
  var NIGHT = { items: [], i: 0, picks: [], revealed: false, done: 0 };

  function weakExams(g, limit) {
    var hist = store.get(TOOL.hist, {}) || {};
    var list = (EXAMS.list || []).filter(function (x) { return x.grade === g; });
    var scored = list.map(function (x) {
      var h = hist[x.id];
      return { m: x, n: h ? h.n : 0, ok: h ? h.ok : 0, pct: h && h.n ? Math.round(h.ok / h.n * 100) : -1 };
    });
    scored.sort(function (a, b) {
      if (a.pct === -1 && b.pct === -1) return 0;
      if (a.pct === -1) return 1;
      if (b.pct === -1) return -1;
      return a.pct - b.pct || b.n - a.n;
    });
    return scored.slice(0, limit || 15).map(function (s) { return s.m; });
  }

  function renderNight() {
    digitHindi = false; EXAMS.loadIndex();
    app.innerHTML = subbar('مراجعة ليلة الامتحان', '٣٠ سؤال من أضعف نقطك', '#/') +
      '<div class="study-panel"><p>بنجمع لك ٣٠ سؤال من الدروس اللي دقتك فيها أقل، ونصححهم معاك سؤال بسؤال.</p>' +
      '<div class="study-fields">' + toolGradeSelect('ngGrade') + '</div>' +
      '<button class="btn btn--gold btn--block" id="ngStart" type="button">ابدأ المراجعة</button>' +
      '<div class="note">لو لسه ماحلّتش امتحانات كفاية، المراجعة هتاخد أسئلة من كل دروس الصف.</div></div>' +
      '<div id="ngOut"></div>' + footer();
    document.title = 'مراجعة ليلة الامتحان · مستر عامر';
    var sel = document.getElementById('ngGrade');
    if (sel) sel.addEventListener('change', function () { store.set(TOOL.grade, this.value); renderNight(); });
    var b = document.getElementById('ngStart');
    if (b) b.addEventListener('click', function () { startNight(); });
    bindChrome();
  }

  function startNight() {
    var g = toolGrade();
    var picks = weakExams(g, 15);
    var out = document.getElementById('ngOut');
    if (!picks.length) { if (out) out.innerHTML = '<div class="empty"><strong>مفيش امتحانات للصف ده لسه</strong></div>'; return; }
    if (out) out.innerHTML = '<div class="empty"><strong>بنجهّز المراجعة…</strong></div>';
    Promise.all(picks.map(function (m) { return fetchExam(m.id).catch(function () { return null; }); })).then(function (exs) {
      var items = [];
      exs.forEach(function (ex) {
        if (!ex || !ex.questions) return;
        var k = 0;
        for (var i = 0; i < ex.questions.length && k < 2; i++) { items.push({ ex: ex, qi: i }); k += 1; }
      });
      items = items.slice(0, 30);
      NIGHT = { items: items, i: 0, picks: [], revealed: false, done: 0 };
      paintNight();
    });
  }

  function paintNight() {
    var out = document.getElementById('ngOut');
    if (!out) return;
    if (NIGHT.i >= NIGHT.items.length) { paintNightDone(); return; }
    var it = NIGHT.items[NIGHT.i], ex = it.ex, q = ex.questions[it.qi];
    digitHindi = hindiDigitsFor(ex);
    var pick = NIGHT.picks[NIGHT.i], answered = NIGHT.revealed;
    var html = '<div class="grouphead">سؤال ' + ar(NIGHT.i + 1) + ' من ' + ar(NIGHT.items.length) + ' · ' + esc(ex.title.replace(/^امتحان (درس|مفهوم): /, '')) + '</div>';
    html += '<div class="qcard"><p class="qtext">' + examMath(ex, q.q) + '</p>' + (q.img ? '<img class="qimg" src="' + esc(q.img) + '" alt="">' : '') + '<div class="opts">';
    q.options.forEach(function (op, idx) {
      var cls = 'opt';
      if (answered) { if (idx === q.answer) cls += ' opt--ok'; else if (idx === pick) cls += ' opt--bad'; else cls += ' opt--dim'; }
      html += '<button class="' + cls + '" type="button" data-ng="' + idx + '"' + (answered ? ' disabled' : '') + '><span class="opt__k">' +
        ['أ', 'ب', 'ج', 'د'][idx] + '</span><span class="opt__t">' + examMath(ex, op) + '</span></button>';
    });
    html += '</div>';
    if (answered) {
      var ok = pick === q.answer;
      var sb = q.explain ? stepsBlock(ex, q, 'n' + NIGHT.i) : '';
      html += '<div class="qfeed ' + (ok ? 'qfeed--ok' : 'qfeed--bad') + '"><strong>' + (ok ? 'إجابة صح ✓' : 'إجابة غلط') + '</strong>' +
        (ok ? '' : '<span>الإجابة الصح: ' + examMath(ex, q.options[q.answer]) + '</span>') +
        (sb || (q.explain ? '<p>' + examMath(ex, q.explain) + '</p>' : '')) + '</div>' +
        '<button class="btn btn--gold btn--block" id="ngNext" type="button">' + (NIGHT.i === NIGHT.items.length - 1 ? 'شوف النتيجة' : 'السؤال اللي بعده') + '</button>';
    } else {
      html += '<p class="exam__hint">اختار إجابة عشان تعرف الصح على طول</p>';
    }
    html += '</div>';
    out.innerHTML = html;
    var btns = out.querySelectorAll('[data-ng]');
    for (var i = 0; i < btns.length; i++) btns[i].addEventListener('click', function () {
      if (NIGHT.revealed) return;
      var p = +this.getAttribute('data-ng');
      NIGHT.picks[NIGHT.i] = p; NIGHT.revealed = true;
      recordAnswer(ex, it.qi, p);
      paintNight();
    });
    wireSteps(out);
    var nx = document.getElementById('ngNext');
    if (nx) nx.addEventListener('click', function () { NIGHT.i += 1; NIGHT.revealed = false; paintNight(); window.scrollTo(0, 0); });
  }

  function paintNightDone() {
    digitHindi = false;
    var ok = 0;
    NIGHT.items.forEach(function (it, i) { if (NIGHT.picks[i] === it.ex.questions[it.qi].answer) ok += 1; });
    var n = NIGHT.items.length, pct = Math.round(ok / n * 100);
    var out = document.getElementById('ngOut');
    if (!out) return;
    out.innerHTML = '<div class="qcard" style="text-align:center"><div class="grouphead">خلصت مراجعة الليلة</div>' +
      '<p class="qtext" style="font-size:32px;font-weight:800">' + ar(ok) + ' من ' + ar(n) + ' · ' + ar(pct) + '٪</p>' +
      '<p>' + (pct >= 85 ? 'جاهز للامتحان.' : pct >= 60 ? 'كويس، راجع الأخطاء بس.' : 'ابدأ من الدروس اللي تحت.') + '</p>' +
      '<a class="btn btn--gold btn--block" href="#/mistakes">راجع أخطائك (' + ar(Object.keys(mistakesMap()).length) + ')</a>' +
      '<a class="btn btn--block" href="#/night">مراجعة تانية</a></div>';
    NIGHT.items = [];
  }

  /* ---------- ٨) كمّل من حيث وقفت ---------- */
  var RESUME_KEY = 'elamer.resume.v1';
  function saveResume(ex, nextQi) {
    if (nextQi >= ex.questions.length) { store.set(RESUME_KEY, null); return; }
    store.set(RESUME_KEY, { id: ex.id, qi: nextQi, at: Date.now(), picks: (typeof X !== 'undefined' && X && X.exam && X.exam.id === ex.id) ? (X.picks || []) : [] });
  }
  function resumeInfo() {
    var r = store.get(RESUME_KEY, null);
    if (!r || !r.id) return null;
    if (Date.now() - (r.at || 0) > 7 * 86400000) return null;
    if (!examById(r.id)) return null;
    return r;
  }
  function resumeCard() {
    var r = resumeInfo();
    if (!r) return '';
    var meta = examById(r.id) || {};
    var g = gradeById[meta.grade || ''] || {};
    var title = (meta.title || '').replace(/^امتحان (درس|مفهوم): /, '');
    return '<a class="lastexam" href="#/x/' + esc(r.id) + '" style="text-decoration:none">' +
      '<div class="lastexam__ring">' + ar(r.qi) + '<small>سؤال</small></div>' +
      '<div class="lastexam__txt"><strong>كمّل من حيث وقفت</strong>' +
      '<small>' + esc(title) + (g.name ? ' · ' + esc(g.name) : '') + ' · وقفت عند سؤال ' + ar(r.qi + 1) + '</small></div></a>';
  }
  /* ================= ٩) شهادة إنجاز قابلة للمشاركة ================= */
  function certData() {
    var w = store.get('elamer.wazari.last', null);
    var L = lastExam();
    if (w && w.at && (!L || w.at > L.r.at)) return { title: 'امتحان زي الوزارة', grade: w.grade, ok: w.ok, n: w.n, pct: w.pct, at: w.at };
    if (L && L.r) return { title: cleanExamTitle(L.ex ? L.ex.title : L.id), grade: L.ex ? L.ex.grade : '', ok: L.r.score, n: L.r.total, pct: Math.round(L.r.score / L.r.total * 100), at: L.r.at };
    return null;
  }
  function drawCert(name) {
    var d = certData();
    var W = 1080, H = 1400, c = document.createElement('canvas');
    c.width = W; c.height = H;
    var g = c.getContext('2d');
    g.direction = 'rtl';
    g.fillStyle = '#FFFDF6'; g.fillRect(0, 0, W, H);
    g.strokeStyle = '#C9A227'; g.lineWidth = 14; g.strokeRect(30, 30, W - 60, H - 60);
    g.strokeStyle = '#0E1E3A'; g.lineWidth = 3; g.strokeRect(58, 58, W - 116, H - 116);
    g.fillStyle = '#0E1E3A'; g.fillRect(58, 58, W - 116, 150);
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = '#FFFFFF'; g.font = '700 56px Cairo, Tahoma, sans-serif';
    g.fillText('سلسلة العامر', W / 2, 118);
    g.fillStyle = '#C8D2E6'; g.font = '600 30px Cairo, Tahoma, sans-serif';
    g.fillText('مستر عامر عبدالناصر · رياضيات', W / 2, 170);
    g.fillStyle = '#C9A227'; g.font = '800 84px Cairo, Tahoma, sans-serif';
    g.fillText('شهادة إنجاز', W / 2, 330);
    g.fillStyle = '#26324A'; g.font = '600 36px Cairo, Tahoma, sans-serif';
    g.fillText('تشهد سلسلة العامر بأن', W / 2, 430);
    g.fillStyle = '#0E1E3A'; g.font = '800 64px Cairo, Tahoma, sans-serif';
    g.fillText(name || 'طالب العامر', W / 2, 520);
    var grade = (gradeById[(d && d.grade) || ''] || {}).name || '';
    g.fillStyle = '#26324A'; g.font = '600 34px Cairo, Tahoma, sans-serif';
    g.fillText('أتمّ ' + (d ? d.title : 'امتحان') + (grade ? ' · ' + grade : ''), W / 2, 600);
    if (d) {
      g.fillStyle = '#C9A227'; g.beginPath(); g.arc(W / 2, 800, 150, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#FFFFFF'; g.font = '800 120px Cairo, Tahoma, sans-serif';
      g.fillText(d.ok + '', W / 2, 785);
      g.font = '700 42px Cairo, Tahoma, sans-serif';
      g.fillText('من ' + d.n, W / 2, 865);
      g.fillStyle = '#0E1E3A'; g.font = '800 56px Cairo, Tahoma, sans-serif';
      g.fillText(d.pct + '٪', W / 2, 1010);
    }
    var dt = new Date((d && d.at) || Date.now());
    g.fillStyle = '#68718A'; g.font = '600 30px Cairo, Tahoma, sans-serif';
    g.fillText('التاريخ: ' + dt.toLocaleDateString('ar-EG', { day: 'numeric', month: 'long', year: 'numeric' }), W / 2, 1090);
    g.fillStyle = '#26324A'; g.font = '700 34px Cairo, Tahoma, sans-serif';
    g.fillText('مستر عامر عبدالناصر', W - 190, 1210);
    g.fillStyle = '#68718A'; g.font = '600 24px Cairo, Tahoma, sans-serif';
    g.fillText('إعداد وتوقيع', W - 190, 1250);
    if (qrCardImg) g.drawImage(qrCardImg, 90, 1150, 180, 180);
    return c;
  }
  function renderCert() {
    digitHindi = false;
    var d = certData();
    if (!d) {
      app.innerHTML = subbar('شهادة إنجاز', 'لسه مفيش نتيجة', '#/') +
        '<div class="study-panel"><p>الشهادة بتطلع بعد أي امتحان أو امتحان وزاري.</p>' +
        '<a class="btn btn--gold btn--block" href="#/wazari">امتحان زي الوزارة</a></div>' + footer();
      bindChrome(); return;
    }
    var g = gradeById[d.grade] || {};
    app.innerHTML = subbar('شهادة إنجاز', esc(g.name || '') + ' · ' + ar(d.pct) + '٪', '#/') +
      '<div class="study-panel"><p>اكتب اسمك (اختياري) وشوف الشهادة، ونزّلها أو ابعتها لوالدك أو للمستر.</p>' +
      '<div class="study-fields"><label>الاسم<input id="certName" type="text" maxlength="28" placeholder="اسم الطالب"></label></div>' +
      '<button class="btn btn--gold btn--block" id="certMake" type="button">اعمل الشهادة</button></div>' +
      '<div id="certOut"></div>' + footer();
    document.title = 'شهادة إنجاز · مستر عامر';
    var b = document.getElementById('certMake');
    if (b) b.addEventListener('click', function () { paintCert(); });
    bindChrome();
  }
  function paintCert() {
    var nameEl = document.getElementById('certName');
    var name = (nameEl && nameEl.value || '').trim();
    loadQrCard().then(function () {
      var c = drawCert(name);
      var out = document.getElementById('certOut');
      if (!out) return;
      var url = c.toDataURL('image/png');
      out.innerHTML = '<img src="' + url + '" alt="شهادة إنجاز" style="width:100%;border-radius:12px;box-shadow:0 6px 20px rgba(14,30,58,.15)">' +
        '<div class="study-shortcuts" style="margin-top:12px"><button class="btn btn--gold" type="button" id="certSave">نزّل الشهادة</button>' +
        '<button class="btn" type="button" id="certShare">شارك</button></div>';
      var sv = document.getElementById('certSave');
      if (sv) sv.addEventListener('click', function () {
        var a = document.createElement('a');
        a.href = url; a.download = 'شهادة-العامر-' + (name || 'طالب') + '.png';
        document.body.appendChild(a); a.click(); a.remove();
      });
      var sh = document.getElementById('certShare');
      if (sh) sh.addEventListener('click', function () {
        c.toBlob(function (blob) {
          if (!blob) return;
          var file = new File([blob], 'شهادة-العامر.png', { type: 'image/png' });
          if (navigator.canShare && navigator.canShare({ files: [file] })) {
            navigator.share({ files: [file], title: 'شهادة إنجاز · سلسلة العامر', text: 'شهادة إنجاز من سلسلة العامر' }).catch(function () {});
          } else {
            toast('التحميل اتحفظ — ابعته من معرض الصور.');
            var a = document.createElement('a'); a.href = url; a.download = 'شهادة-العامر.png';
            document.body.appendChild(a); a.click(); a.remove();
          }
        }, 'image/png');
      });
      out.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }
  /* ================= ١٠) تحدي صديق ١ ضد ١ · ١٣) تنبيه «امتحان بكره» ================= */
  var DUEL_KEY = 'elamer.duel.v1';
  function duelLink(ex, score, total) {
    return location.origin + location.pathname + '#/duel/' + ex.id + '/' + score + '/' + total;
  }
  function renderDuel(id, s, t) {
    digitHindi = false; EXAMS.loadIndex();
    var meta = examById(id);
    var g = meta ? (gradeById[meta.grade] || {}) : {};
    var title = meta ? (meta.title || '').replace(/^امتحان (درس|مفهوم): /, '') : id;
    store.set(DUEL_KEY, { id: id, score: +s, total: +t, at: Date.now() });
    var html = subbar('تحدي صديق', '١ ضد ١ على نفس الامتحان', '#/') +
      '<div class="examintro"><div class="examintro__badge">' + ICONS.exam + '</div>' +
      '<h2>' + esc(title) + '</h2>' +
      '<p>' + esc(g.name || '') + '</p>' +
      '<div class="examintro__meta"><span>صاحبك جاب ' + ar(+s) + ' من ' + ar(+t) + '</span><span>نفس الأسئلة</span><span>النتيجة تظهر في الآخر</span></div>' +
      '<button class="btn btn--gold btn--block" id="duelGo" type="button">اقبل التحدي وابدأ</button>' +
      '<a class="btn btn--block" href="#/g/' + esc(meta ? meta.grade : '') + '/exams">رجوع للامتحانات</a></div>' +
      '<div class="note">اللي يجب درجة أعلى يكسب. النتيجة بتظهر ليك انت بس، ولو عايز تبعته لصاحبك اضغط «شارك النتيجة» بعد ما تخلص.</div>' + footer();
    app.innerHTML = html;
    document.title = 'تحدي صديق · مستر عامر';
    var b = document.getElementById('duelGo');
    if (b) b.addEventListener('click', function () { location.hash = '#/x/' + id; });
    bindChrome();
  }
  function duelResultBlock(ex, score, n) {
    var d = store.get(DUEL_KEY, null);
    if (!d || d.id !== ex.id) return '';
    if (Date.now() - (d.at || 0) > 2 * 86400000) return '';
    var mine = score, his = d.score;
    var verdict = mine > his ? 'كسبت التحدي 🎉' : mine === his ? 'تعادل — نفس الدرجة' : 'صاحبك كسب المرة دي';
    return '<div class="qcard" style="text-align:center;margin-top:12px"><div class="grouphead">نتيجة التحدي</div>' +
      '<p class="qtext" style="font-size:26px;font-weight:800">' + esc(verdict) + '</p>' +
      '<p>انت: ' + ar(mine) + ' من ' + ar(n) + ' · صاحبك: ' + ar(his) + ' من ' + ar(d.total) + '</p>' +
      '<button class="btn btn--gold btn--block" type="button" id="duelAgain" data-dl="' + esc(duelLink(ex, mine, n)) + '">تحدي صديق تاني (نفس الامتحان)</button></div>';
  }
  function examSoonBanner() {
    var p = store.get(STUDY_PLAN, {}) || {};
    if (!p.exam || !p.grade) return '';
    var diff = dayNum(p.exam) - dayNum(dayString(new Date()));
    if (!(diff >= 0 && diff <= 1)) return '';
    var g = gradeById[p.grade] || {};
    var when = diff === 0 ? 'النهاردة' : 'بكره';
    return '<div class="lastexam" style="background:#FFF6DC;border:1px solid #E9D28A">' +
      '<div class="lastexam__ring">' + ICONS.exam + '</div>' +
      '<div class="lastexam__txt"><strong>امتحانك ' + when + (g.name ? ' · ' + esc(g.name) : '') + '</strong>' +
      '<small>خد مراجعة ليلة الامتحان قبل ما تنام</small></div>' +
      '<a class="btn btn--gold" href="#/night" style="align-self:center">مراجعة</a></div>';
  }
  /* ================= ١٩) لوحة شرف أسبوعية · ٢٠) مسابقة شهرية بشارات ================= */
  var MONTH_KEY = 'elamer.month.v1';
  function monthKeyNow() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2); }
  function monthStats() {
    var m = store.get(MONTH_KEY, null);
    if (!m || m.k !== monthKeyNow()) m = { k: monthKeyNow(), q: 0, ex: [], days: [] };
    return m;
  }
  function bumpMonth(exId) {
    var m = monthStats();
    m.q += 1;
    if (exId && m.ex.indexOf(exId) === -1 && m.ex.length < 200) m.ex.push(exId);
    var t = todayKey();
    if (m.days.indexOf(t) === -1 && m.days.length < 62) m.days.push(t);
    store.set(MONTH_KEY, m);
  }
  function weekRows() {
    var out = [];
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (!k || k.indexOf('elamer.rows.') !== 0) continue;
        var rows = store.get(k, []) || [];
        rows.forEach(function (r) { if (r && r.n && typeof r.s === 'number') out.push(r); });
      }
    } catch (e) {}
    return out;
  }
  function renderBoard() {
    digitHindi = false;
    var rows = weekRows();
    fbList('board', function (remote) {
      if (!remote || !remote.length) return;
      var box = document.getElementById('fbBoard');
      if (!box) return;
      remote.sort(function (a, b) { return (b.s / (b.q || 1)) - (a.s / (a.q || 1)); });
      var mine = store.get('elamer.mine.v1', []) || [];
      box.innerHTML = '<div class="grouphead">نتايج تدريب (عامة) · ' + ar(remote.length) + ' نتيجة</div>' +
        '<p class="note">دي نتايج تدريب شاركها طلبة بكود أو اسم مختار — مش نتايج مدرسة موثقة.</p><div class="list">' +
        remote.slice(0, 20).map(function (r, i) {
          var pct = Math.round((r.s / (r.q || 1)) * 100);
          var m = null;
          for (var z = 0; z < mine.length; z++) if (mine[z].id === r.__id) m = mine[z];
          return '<div class="doc"><span class="doc__icon">' + ar(i + 1) + '</span><span class="doc__text"><strong>' + esc(r.n || 'طالب') +
            '</strong><small>' + ar(r.s) + ' من ' + ar(r.q || 0) + ' · ' + ar(pct) + '٪</small></span>' +
            (m ? '<button class="btn" type="button" data-delboard="' + esc(r.__id) + '">امسح</button>' : '') + '</div>';
        }).join('') + '</div>';
      var ds = box.querySelectorAll('[data-delboard]');
      for (var q = 0; q < ds.length; q++) ds[q].addEventListener('click', function () {
        var id = this.getAttribute('data-delboard');
        var self = this;
        syncUnpublish(id, function (ok) { if (ok) { var d = self.closest('.doc'); if (d) d.remove(); } else toast('معرفتش أمسحها — جرّب تاني'); });
      });
    });
    var weekAgo = Date.now() - 7 * 86400000;
    var week = rows.filter(function (r) { return (r.at || 0) >= weekAgo || !r.at; });
    week.sort(function (a, b) { return (b.s / (b.q || 1)) - (a.s / (a.q || 1)) || b.s - a.s; });
    var W = weekData();
    var mine = Object.keys(W.best || {}).map(function (id) { return { t: cleanExamTitle((examById(id) || {}).title || id), s: W.best[id].score, q: W.best[id].total }; });
    mine.sort(function (a, b) { return (b.s / b.q) - (a.s / a.q); });
    var html = subbar('لوحة الشرف الأسبوعية', 'نتايج تدريب — مش نتايج مدرسة موثقة', '#/');
    html += '<div class="study-panel"><p>اللوحة بتجمع نتايج الفصل اللي اتلزقت في «وضع المدرس» على الجهاز ده + أفضل نتايجك انت الأسبوع ده.</p>';
    if (!week.length && !mine.length) {
      html += '<div class="note">لسه مفيش نتايج هذا الأسبوع. حل امتحان أو سلّم كود نتيجة للمدرس.</div>' +
        '<a class="btn btn--gold btn--block" href="#/wazari">امتحان زي الوزارة</a>';
    }
    if (week.length) {
      html += '<div class="grouphead">الفصل · ' + ar(week.length) + ' نتيجة</div><div class="list">';
      week.slice(0, 10).forEach(function (r, i) {
        var pct = Math.round((r.s / (r.q || 1)) * 100);
        html += '<div class="doc"><span class="doc__icon">' + ar(i + 1) + '</span><span class="doc__text"><strong>' + esc(r.n) +
          '</strong><small>' + ar(r.s) + ' من ' + ar(r.q || 0) + ' · ' + ar(pct) + '٪</small></span></div>';
      });
      html += '</div>';
    }
    if (mine.length) {
      html += '<div class="grouphead">أفضل نتايجك انت</div><div class="list">';
      mine.slice(0, 5).forEach(function (r, i) {
        html += '<div class="doc"><span class="doc__icon">' + ar(i + 1) + '</span><span class="doc__text"><strong>' + esc(r.t) +
          '</strong><small>' + ar(r.s) + ' من ' + ar(r.q) + '</small></span></div>';
      });
      html += '</div>';
    }
    html += '</div><div id="fbBoard"></div>' + footer();
    app.innerHTML = html;
    document.title = 'لوحة الشرف الأسبوعية · مستر عامر';
    bindChrome();
  }
  function renderContest() {
    digitHindi = false;
    var m = monthStats();
    var exams = m.ex.length, qs = m.q, days = m.days.length;
    var badges = [
      { n: 'بداية الشهر', need: 1, got: exams, of: 'امتحان', icon: '🌱' },
      { n: 'مجتهد', need: 5, got: exams, of: 'امتحانات', icon: '📘' },
      { n: 'نجم الشهر', need: 20, got: exams, of: 'امتحان', icon: '⭐' },
      { n: 'وحش المسائل', need: 100, got: qs, of: 'سؤال', icon: '🏅' },
      { n: 'ملتزم', need: 10, got: days, of: 'يوم', icon: '📅' },
      { n: 'داعية خير', need: 1, got: ((store.get(INV_KEY, {}) || {}).joined || 0), of: 'صاحب جاي من كودك', icon: '🤝' }
    ];
    var html = subbar('مسابقة الشهر', 'شارات وشهادة — من غير جوايز مادية', '#/');
    html += '<div class="study-panel"><p>كل شهر بيبدأ من جديد. اللي يوصل لشارة بياخدها على جهازه ويقدر يطبع شهادة الشهر من صفحة الشهادة.</p>' +
      '<div class="examintro__meta"><span>' + ar(exams) + ' امتحان</span><span>' + ar(qs) + ' سؤال</span><span>' + ar(days) + ' يوم نشاط</span></div>' +
      '<div class="grouphead">شارات شهر ' + esc(new Date().toLocaleDateString('ar-EG', { month: 'long' })) + '</div><div class="list">';
    badges.forEach(function (b) {
      var done = b.got >= b.need;
      var pct = Math.min(100, Math.round(b.got / b.need * 100));
      html += '<div class="doc"><span class="doc__icon">' + b.icon + '</span><span class="doc__text"><strong>' + esc(b.n) + (done ? ' ✓' : '') +
        '</strong><small>' + ar(Math.min(b.got, b.need)) + ' من ' + ar(b.need) + ' ' + esc(b.of) + ' · ' + ar(pct) + '٪</small></span></div>';
    });
    html += '</div>';
    var anyDone = badges.some(function (b) { return b.got >= b.need; });
    html += '<a class="btn btn--gold btn--block" href="#/cert">شهادة الشهر</a>' +
      '<a class="btn btn--block" href="#/wazari">حل امتحان يزوّد رصيدك</a>' +
      (anyDone ? '<p class="note">عندك شارات مكسوبة الشهر ده — افتح الشهادة وابعتها لأهلك.</p>' : '<p class="note">أول شارة عند امتحان واحد بس.</p>');
    html += '</div>' + footer();
    app.innerHTML = html;
    document.title = 'مسابقة الشهر · مستر عامر';
    bindChrome();
  }
  /* ================= ١٧) كود دعوة صديق · ١٨) ربط قناة يوتيوب ================= */
  /* لينك القناة الرسمية: يتحدد من مستر عامر. فاضي = التطبيق بيدوّر على الدرس في يوتيوب. */
  var YT_CHANNEL = '';
  var INV_KEY = 'elamer.invite.v1', REF_KEY = 'elamer.refby.v1';
  function inviteCode() {
    var o = store.get(INV_KEY, null);
    if (o && o.code) return o.code;
    var abc = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', c = '';
    for (var i = 0; i < 5; i++) c += abc.charAt(Math.floor(Math.random() * abc.length));
    store.set(INV_KEY, { code: c, at: Date.now(), joined: 0 });
    return c;
  }
  function inviteLink() { return location.origin + location.pathname + '?ref=' + inviteCode(); }
  function captureRef() {
    var m = (location.search || '').match(/[?&]ref=([A-Za-z0-9]{3,10})/);
    if (!m) return;
    var code = m[1].toUpperCase();
    var mine = inviteCode();
    if (code === mine) return;
    var prev = store.get(REF_KEY, null);
    if (prev && prev.code === code) return;
    store.set(REF_KEY, { code: code, at: Date.now() });
    try { syncInvite(code); } catch (e) {}
    var o = store.get(INV_KEY, null) || {};
    store.set(INV_KEY, { code: o.code || mine, at: o.at || Date.now(), joined: (o.joined || 0) + 1 });
    toast('أهلاً بيك — جيت من كود صاحبك ' + code);
  }
  function renderInvite() {
    digitHindi = false;
    var code = inviteCode(), o = store.get(INV_KEY, {}) || {}, by = store.get(REF_KEY, null);
    app.innerHTML = subbar('كود دعوة صديق', 'ابعت التطبيق لصحابك بكودك', '#/') +
      '<div class="study-panel"><p>ابعت الكود أو اللينك لصحابك. أي صاحب يفتح اللينك على نفس الجهاز بيتحسب هنا، وكمان بتاخد شارة «داعية خير» في مسابقة الشهر.</p>' +
      '<div class="qcard" style="text-align:center"><div class="grouphead">كودك</div>' +
      '<p class="qtext" style="font-size:44px;font-weight:800;letter-spacing:6px">' + esc(code) + '</p>' +
      '<p style="word-break:break-all;font-size:12px;color:#68718A">' + esc(inviteLink()) + '</p>' +
      '<div class="study-shortcuts"><button class="btn btn--gold" type="button" id="invShare">شارك الكود</button>' +
      '<button class="btn" type="button" id="invCopy">انسخ اللينك</button></div>' +
      '<p class="note">' + (by ? 'انت جيت من كود ' + esc(by.code) + ' · ' : '') + 'أصحاب جو من كودك على الجهاز ده: ' + ar(o.joined || 0) + '</p>' +
      '<p class="note" id="invShared">بنجيب العدّاد العام…</p></div></div>' + footer();
    document.title = 'كود دعوة صديق · مستر عامر';
    var sh = document.getElementById('invShare');
    if (sh) sh.addEventListener('click', function () {
      var txt = 'جرّب تطبيق سلسلة العامر للرياضيات — مذكرات وامتحانات تفاعلية. كودي: ' + code + ' ' + inviteLink();
      if (navigator.share) navigator.share({ title: 'سلسلة العامر', text: txt, url: inviteLink() }).catch(function () {});
      else if (navigator.clipboard) navigator.clipboard.writeText(txt).then(function () { toast('اتنسخ — ابعته لصحابك'); }).catch(function () {});
    });
    fbToken(function (tok) {
      if (!tok) { var el0 = document.getElementById('invShared'); if (el0) el0.textContent = 'العدّاد العام مش متاح دلوقتي — المحلي شغال.'; return; }
      fetch(fbBase() + '/invites/' + encodeURIComponent(code) + '?key=' + FB.apiKey, { headers: { Authorization: 'Bearer ' + tok } })
        .then(function (r) { return r.ok ? r.json() : null; }).then(function (d) {
          var el = document.getElementById('invShared');
          if (!el) return;
          var n = d && d.fields && d.fields.n ? parseInt(d.fields.n.integerValue || '0', 10) : 0;
          el.textContent = 'أصحاب جو من كودك على كل الأجهزة: ' + ar(n);
        }).catch(function () {});
    });
    var cp = document.getElementById('invCopy');
    if (cp) cp.addEventListener('click', function () {
      if (navigator.clipboard) navigator.clipboard.writeText(inviteLink()).then(function () { toast('اللينك اتنسخ'); }).catch(function () { toast(inviteLink()); });
      else toast(inviteLink());
    });
    bindChrome();
  }
  function ytUrl(lessonTitle) {
    var q = 'مستر عامر للرياضيات ' + (lessonTitle || '');
    if (YT_CHANNEL) return YT_CHANNEL + '/search?query=' + encodeURIComponent(lessonTitle || '');
    return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);
  }
  /* ================= مزامنة Firebase (مجهولة، مفيش بيانات شخصية) ================= */
  var FB = {
    apiKey: 'AIzaSyD1QDdN199JIa6vbMZYud6WqILBp-S42do',
    project: 'el-amer-app',
    tokKey: 'elamer.fbtok.v1',
    busy: false
  };
  function fbBase() { return 'https://firestore.googleapis.com/v1/projects/' + FB.project + '/databases/(default)/documents'; }
  function fbToken(cb) {
    var t = store.get(FB.tokKey, null);
    if (t && t.token && t.exp > Date.now() + 60000) { cb(t.token); return; }
    fetch('https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=' + FB.apiKey, {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ returnSecureToken: true })
    }).then(function (r) { return r.json(); }).then(function (d) {
      if (!d || !d.idToken) { cb(null); return; }
      store.set(FB.tokKey, { token: d.idToken, uid: d.localId || '', exp: Date.now() + (parseInt(d.expiresIn, 10) || 3600) * 1000 });
      cb(d.idToken);
    }).catch(function () { cb(null); });
  }
  function fbAdd(coll, fields, cb) {
    fbToken(function (tok) {
      if (!tok) { if (cb) cb(null); return; }
      var f = {};
      Object.keys(fields).forEach(function (k) {
        var v = fields[k];
        if (typeof v === 'number') f[k] = { integerValue: String(v) };
        else f[k] = { stringValue: String(v) };
      });
      fetch(fbBase() + '/' + coll + '?key=' + FB.apiKey, {
        method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tok },
        body: JSON.stringify({ fields: f })
      }).then(function (r) { return r.json(); }).then(function (d) { if (cb) cb(d && d.name ? d : null); })
        .catch(function () { if (cb) cb(null); });
    });
  }
  function fbList(coll, cb) {
    fbToken(function (tok) {
      if (!tok) { if (cb) cb([]); return; }
      fetch(fbBase() + '/' + coll + '?pageSize=100&key=' + FB.apiKey, { headers: { Authorization: 'Bearer ' + tok } })
        .then(function (r) { return r.json(); }).then(function (d) {
          var out = [];
          (d.documents || []).forEach(function (doc) {
            var f = doc.fields || {}, o = {};
            Object.keys(f).forEach(function (k) {
              var v = f[k];
              o[k] = v.integerValue !== undefined ? parseInt(v.integerValue, 10) : (v.stringValue !== undefined ? v.stringValue : '');
            });
            o.__id = (doc.name || '').split('/').pop();
            out.push(o);
          });
          cb(out);
        }).catch(function () { cb([]); });
    });
  }
  function boardAlias() {
    var a = store.get('elamer.alias.v1', '');
    if (a) return a;
    var abc = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', c = '';
    for (var i = 0; i < 3; i++) c += abc.charAt(Math.floor(Math.random() * abc.length));
    a = 'طالب-' + c;
    store.set('elamer.alias.v1', a);
    return a;
  }
  /* النشر اختياري بالكامل: مفيش أي رفع تلقائي */
  function syncPublish(ex, score, n, label, cb) {
    fbToken(function (tok) {
      if (!tok) { if (cb) cb(null); return; }
      var uid = (store.get(FB.tokKey, {}) || {}).uid || '';
      var f = {
        n: String(label || boardAlias()).slice(0, 24), g: (ex.grade || '').slice(0, 12),
        s: Math.max(0, Math.min(100, score)), q: Math.max(1, Math.min(200, n)),
        k: '', at: Date.now(), uid: uid
      };
      var body = {};
      Object.keys(f).forEach(function (k) {
        body[k] = typeof f[k] === 'number' ? { integerValue: String(f[k]) } : { stringValue: String(f[k]) };
      });
      fetch(fbBase() + '/board?key=' + FB.apiKey, {
        method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tok },
        body: JSON.stringify({ fields: body })
      }).then(function (r) { return r.json(); }).then(function (d) {
        var nm = d && d.name ? d.name.split('/').pop() : null;
        if (nm) {
          var mine = store.get('elamer.mine.v1', []) || [];
          mine.unshift({ id: nm, at: Date.now(), s: score, q: n });
          store.set('elamer.mine.v1', mine.slice(0, 20));
        }
        if (cb) cb(nm);
      }).catch(function () { if (cb) cb(null); });
    });
  }
  function syncUnpublish(id, cb) {
    fbToken(function (tok) {
      if (!tok || !id) { if (cb) cb(false); return; }
      fetch(fbBase() + '/board/' + encodeURIComponent(id) + '?key=' + FB.apiKey, { method: 'DELETE', headers: { Authorization: 'Bearer ' + tok } })
        .then(function (r) { if (cb) cb(r.ok); }).catch(function () { if (cb) cb(false); });
    });
  }
  function syncInvite(code) {
    if (!code) return;
    fbToken(function (tok) {
      if (!tok) return;
      var url = fbBase() + '/invites/' + encodeURIComponent(code) + '?key=' + FB.apiKey;
      fetch(url, { headers: { Authorization: 'Bearer ' + tok } }).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) {
        var cur = d && d.fields && d.fields.n ? parseInt(d.fields.n.integerValue || '0', 10) : 0;
        var body = { fields: { n: { integerValue: String(cur + 1) }, at: { integerValue: String(Date.now()) } } };
        return fetch(url, { method: 'PATCH', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tok }, body: JSON.stringify(body) });
      }).catch(function () {});
    });
  }
  function route() {
    var h = location.hash.replace(/^#/, '') || '/';
    if (!route.refDone) { route.refDone = true; try { captureRef(); } catch (e) {} }
    closeViewer();
    var m;
    if (h === '/study') { renderStudyPlan(); window.scrollTo(0, 0); return; }
    if (h === '/minute') { renderMinute(); window.scrollTo(0, 0); return; }
    if (h === '/mistakes') { renderMistakes(); window.scrollTo(0, 0); return; }
    if (h === '/review') { renderReview(); window.scrollTo(0, 0); return; }
    if (h === '/path') { renderPath(); window.scrollTo(0, 0); return; }
    if (h === '/cards') { renderCards(); window.scrollTo(0, 0); return; }
    if (h === '/wazari') { renderWazari(); window.scrollTo(0, 0); return; }
    if (h === '/gov') { renderGov(); window.scrollTo(0, 0); return; }
    if (h === '/vs') { renderVs(); window.scrollTo(0, 0); return; }
    if (h === '/parent') { renderParent(); window.scrollTo(0, 0); return; }
    if (h === '/map') { renderMap(); window.scrollTo(0, 0); return; }
    if (h === '/azhar') { renderAzhar(); window.scrollTo(0, 0); return; }
    if (h === '/five') { renderFive(); window.scrollTo(0, 0); return; }
    if (h === '/paper') { renderPaper(''); window.scrollTo(0, 0); return; }
    if (h.indexOf('/paper/p/') === 0) { renderPaper('p/' + h.slice(9)); window.scrollTo(0, 0); return; }
    if (h.indexOf('/paper/') === 0) { renderPaper(h.slice(7)); window.scrollTo(0, 0); return; }
    if (h === '/classan') { renderClassAnalysis(); window.scrollTo(0, 0); return; }
    if (h === '/wb') { renderWb(); window.scrollTo(0, 0); return; }
    if (h === '/calc') { renderCalc2(); window.scrollTo(0, 0); return; }
    if (h === '/solve') { renderSolve(); window.scrollTo(0, 0); return; }
    if (h === '/calc2') { renderCalc2(); window.scrollTo(0, 0); return; }
    if (h === '/lessons') { renderLessons(); window.scrollTo(0, 0); return; }
    if (h === '/docs') { renderDocs(); window.scrollTo(0, 0); return; }
    if (h === '/exams') { renderExamsHub(); window.scrollTo(0, 0); return; }
    if (h === '/tools' || h === '/more') { renderTools(); window.scrollTo(0, 0); return; }
    if (h === '/night') { renderNight(); window.scrollTo(0, 0); return; }
    if (h === '/cert') { renderCert(); window.scrollTo(0, 0); return; }
    if ((m = h.match(/^\/duel\/([\w-]+)\/(\d+)\/(\d+)$/))) { renderDuel(m[1], m[2], m[3]); window.scrollTo(0, 0); return; }
    if (h === '/board') { renderBoard(); window.scrollTo(0, 0); return; }
    if (h === '/contest') { renderContest(); window.scrollTo(0, 0); return; }
    if (h === '/invite') { renderInvite(); window.scrollTo(0, 0); return; }
    if (h === '/week') { renderWeek(); window.scrollTo(0, 0); return; }
    if (h === '/progress') { renderStudyProgress(); window.scrollTo(0, 0); return; }
    if (h === '/qr') { renderQr(); return; }
    if (h === '/t') { renderTeacherNew(); window.scrollTo(0, 0); return; }
    if (h === '/j') { renderClassJoin(); window.scrollTo(0, 0); return; }
    if ((m = h.match(/^\/c\/([\w-]+)$/))) { renderClassView(m[1]); window.scrollTo(0, 0); return; }
    if ((m = h.match(/^\/m\/([\w-]+)$/))) { renderTeacherDash(m[1]); window.scrollTo(0, 0); return; }
    if ((m = h.match(/^\/x\/([\w-]+)$/))) { startExam(m[1]); return; }
    if ((m = h.match(/^\/d\/([\w-]+)$/))) { openDropDoc(m[1]); return; }
    if ((m = h.match(/^\/v\/([\w-]+)$/))) { openViewer(m[1]); return; }
    if ((m = h.match(/^\/g\/([\w-]+)\/([\w-]+)$/))) { renderSection(m[1], m[2]); return; }
    if ((m = h.match(/^\/g\/([\w-]+)$/))) { renderGrade(m[1]); return; }
    renderHome();
    window.scrollTo(0, 0);
  }

  /* ---------------- global events ---------------- */
  document.addEventListener('click', function (e) {
    var nav = e.target.closest && e.target.closest('[data-nav]');
    if (nav) { location.hash = nav.getAttribute('data-nav'); }
  });

  document.addEventListener('keydown', function (e) {
    if (!V.pdf) return;
    if (e.key === 'ArrowLeft') { goPage(1); }
    else if (e.key === 'ArrowRight') { goPage(-1); }
  });

  window.addEventListener('resize', function () {
    if (V.pdf) { clearTimeout(window.__rz); window.__rz = setTimeout(draw, 180); }
  });

  /* install + share + toast */
  var deferredPrompt = null;
  var toastEl = document.getElementById('toast');
  var toastTimer = null;
  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.hidden = true; }, 2200);
  }

  function isStandaloneApp() {
    try { if (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) return true; } catch (e) {}
    if (navigator.standalone === true) return true;
    try { if (window.matchMedia && window.matchMedia('(display-mode: fullscreen)').matches) return true; } catch (e) {}
    return false;
  }
  function inAppBrowser() {
    var ua = navigator.userAgent || '';
    return /FBAN|FBAV|FB_IAB|Instagram|WhatsApp|Line\/|MicroMessenger|Twitter|Snapchat|TikTok|; wv\)/i.test(ua);
  }
  function openInstallSheet() {
    var sheet = document.getElementById('installSheet');
    if (!sheet) return;
    var lead = sheet.querySelector('.sheet__lead');
    if (lead && !document.getElementById('installInApp')) {
      var note = document.createElement('p');
      note.id = 'installInApp';
      note.className = 'sheet__lead';
      note.style.cssText = 'background:#FFF6E0;border:1.5px solid #E8C879;color:#7A5A12;border-radius:10px;padding:8px 10px;font-weight:800';
      note.textContent = 'أنت فاتح اللينك من جوه تطبيق تاني (واتساب/فيسبوك). لازم تفتحه في كروم أو سفاري الأول، وبعدين تثبّته.';
      note.hidden = !inAppBrowser();
      lead.parentNode.insertBefore(note, lead.nextSibling);
    }
    sheet.hidden = false;
  }
  function doInstall() {
    if (deferredPrompt) {
      try { deferredPrompt.prompt(); } catch (e) {}
      deferredPrompt = null;
      return true;
    }
    openInstallSheet();
    return false;
  }
  function bindChrome() {
    var installBtn = document.getElementById('installBtn');
    if (installBtn) {
      if (isStandaloneApp()) installBtn.hidden = true;
      else installBtn.hidden = false;
      installBtn.addEventListener('click', function () { doInstall(); });
    }
    var installBtn2 = document.getElementById('installBtn2');
    if (installBtn2) {
      if (isStandaloneApp()) installBtn2.hidden = true;
      installBtn2.addEventListener('click', function () { doInstall(); });
    }
    var remindToggle = document.getElementById('remindToggle');
    if (remindToggle) remindToggle.addEventListener('click', function () {
      var pref = remindPref();
      pref.on = !remindOn();
      store.set(REMIND_KEY, pref);
      remindToggle.textContent = 'تنبيه «امتحان النهاردة»: ' + (pref.on ? 'شغال' : 'مقفول');
      if (pref.on && 'Notification' in window && Notification.permission === 'default') {
        try { Notification.requestPermission(); } catch (e) {}
      }
      toast(pref.on ? 'التنبيه اشتغل' : 'التنبيه اتقفل');
    });
    var remindOff = document.querySelectorAll('[data-remind-off]');
    for (var ri = 0; ri < remindOff.length; ri++) remindOff[ri].addEventListener('click', function () {
      var pref = remindPref();
      pref.off = dayString(new Date());
      store.set(REMIND_KEY, pref);
      var box = this.closest('.today');
      if (box) box.remove();
      toast('تمام، مش هينبهك تاني النهاردة');
    });
    var shareBtn = document.getElementById('shareBtn');
    if (shareBtn) {
      shareBtn.addEventListener('click', function () {
        var url = location.origin + location.pathname;
        if (navigator.share) {
          navigator.share({ title: 'مستر عامر', text: 'مكتبة رياضيات من الرابع الابتدائي للثالث الثانوي · سلسلة العامر', url: url }).catch(function () {});
        } else if (navigator.clipboard) {
          navigator.clipboard.writeText(url).then(function () { toast('اتنسخ اللينك'); }, function () { toast(url); });
        } else {
          toast(url);
        }
      });
    }
  }

  var sheetClose = document.getElementById('sheetClose');
  if (sheetClose) {
    sheetClose.addEventListener('click', function () {
      document.getElementById('installSheet').hidden = true;
    });
  }
  var sheet = document.getElementById('installSheet');
  if (sheet) {
    sheet.addEventListener('click', function (e) {
      if (e.target === sheet) sheet.hidden = true;
    });
  }

  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferredPrompt = e;
    var b = document.getElementById('installBtn');
    if (b) b.hidden = false;
  });
  window.addEventListener('appinstalled', function () {
    deferredPrompt = null;
    ['installBtn', 'installBtn2'].forEach(function (id) { var b = document.getElementById(id); if (b) b.hidden = true; });
    try { toast('اتثبت التطبيق — هتلاقيه على الشاشة الرئيسية'); } catch (e) {}
  });

  /* offline banner */
  function onlineState() {
    var bar = document.getElementById('offlineBar');
    if (navigator.onLine) { if (bar) bar.remove(); return; }
    if (bar) return;
    var el = document.createElement('div');
    el.id = 'offlineBar';
    el.className = 'offline-bar';
    el.textContent = 'مفيش نت دلوقتي · بتشتغل من النسخة المحفوظة على تليفونك';
    if (navigator.storage && navigator.storage.estimate) {
      navigator.storage.estimate().then(function (e) {
        if (!e || !e.usage) return;
        var mb = (e.usage / 1048576).toFixed(1);
        el.textContent = 'مفيش نت دلوقتي · المحفوظ على تليفونك ' + mb + ' ميجا';
      }).catch(function () {});
    }
    document.body.insertBefore(el, document.body.firstChild);
  }
  window.addEventListener('online', onlineState);
  window.addEventListener('offline', onlineState);

  /* service worker */
  if ('serviceWorker' in navigator && location.protocol.indexOf('http') === 0) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').then(function (reg) {
        /* v371: بنسأل عن تحديث كل مرة، عشان التليفون مايفضلش شغال على نسخة قديمة من الكاش */
        try { reg.update(); } catch (e) {}
        setInterval(function () { try { reg.update(); } catch (e) {} }, 3600000);
      }).catch(function () {});
    });
    var wbHadCtrl = !!navigator.serviceWorker.controller, wbReloaded = false;
    navigator.serviceWorker.addEventListener('controllerchange', function () {
      if (!wbHadCtrl || wbReloaded) return;
      wbReloaded = true;
      try { location.reload(); } catch (e) {}
    });
  }

  /* boot */
  var origRenderHome = renderHome, origRenderGrade = renderGrade, origRenderSection = renderSection;
  renderHome = function () { origRenderHome(); bindChrome(); };
  renderGrade = function (id) { origRenderGrade(id); bindChrome(); };
  renderSection = function (a, b) { origRenderSection(a, b); bindChrome(); };

  window.addEventListener('hashchange', route);
  DROP.load();
  EXAMS.loadIndex(true);
  route();
  onlineState();
})();
