/* منسّق الرياضيات المشترك بين صفحات الامتحانات وصفحات الدروس */
const toHindi = v => String(v).replace(/[0-9]/g, d => '٠١٢٣٤٥٦٧٨٩'[+d]);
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
    .replace(/([−-]?)([0-9٠-٩]+(?:[.٬,][0-9٠-٩]+)*)/g, function (m0, sign, num) {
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
  // نفس قاعدة التطبيق التفاعلي: المعادلة اللي فيها رموز عربية تتقري يمين-شمال
  var rtl = runHasArabic(t);
  return '<bdi dir="' + (rtl ? 'rtl' : 'ltr') + '" class="mth">' + renderInline(t, rtl) + '</bdi>';
}

var RUN = /(?:(?<![\u0621-\u064a])(?:جتا|جذر|جا|ظا|لو|نها|هـ|[سبصعأبجدكلمنفرطتحهو]{1,4})(?![\u0621-\u064a])|[0-9٠-٩A-Za-zπθ√°^/+−\-=<>≤≥²³⁰⁴-⁹_()\[\]{}،,.×÷½|±≠⇒∞!…]| +)+/g;

function mathifyCore(s) {
  s = String(s == null ? '' : s).replace(/[\u061c\u200e\u200f\u202a-\u202e\u2066-\u2069]/g, '');
  var out = '', pos = 0, m;
  RUN.lastIndex = 0;
  while ((m = RUN.exec(s))) {
    var whole = m[0], t = whole.trim(), start = m.index + whole.indexOf(t), end = start + t.length;
    while (t && (/^[،,.]/.test(t) || (t[0] === ')' && t.lastIndexOf('(') === -1))) { start++; t = t.slice(1).trimStart(); start = end - t.length; }
    while (t && (/[،,.]$/.test(t) || (t.endsWith('(') && (t.match(/\(/g) || []).length > (t.match(/\)/g) || []).length))) { t = t.slice(0, -1).trimEnd(); end = start + t.length; }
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


function isHiGradeId(id) { return id === 's1' || id === 's2' || id === 's3'; }
function hindiDigitsFor(ex) { return !!ex && (isHiGradeId(ex.grade) || /bac|بكالوريا/i.test(String(ex.id) + ' ' + String(ex.title || ''))); }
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


module.exports = { mathify: mathify, tokenize: tokenize, fmtRun: fmtRun, normDigits: normDigits, examMath: examMath };
