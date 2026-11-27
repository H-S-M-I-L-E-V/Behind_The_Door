// Ստուգում է՝ բոլոր լեզուներում կան նույն բանալիները, ինչ հայերենում, և կոդում օգտագործվող բանալիները կան
const vm = require('vm'), fs = require('fs');
const ctx = { window: {} }; vm.createContext(ctx);
const langs = ['hy', 'en', 'ru', 'fr' /* + նոր լեզու */].filter((l) => fs.existsSync('lang-' + l + '.js'));
langs.forEach((l) => vm.runInContext(fs.readFileSync('lang-' + l + '.js', 'utf8'), ctx));
const I = ctx.window.G.I18N;
function flat(o, p, out) {
  if (Array.isArray(o)) { out[p + '[]'] = o.length; o.forEach((x, i) => (typeof x === 'object' ? flat(x, p + '[' + i + ']', out) : (out[p + '[' + i + ']'] = 1))); }
  else if (o && typeof o === 'object') for (const k in o) flat(o[k], p ? p + '.' + k : k, out);
  else out[p] = 1;
  return out;
}
const base = flat(I.hy, '', {});
let bad = 0;
langs.filter((l) => l !== 'hy').forEach((l) => {
  const f = flat(I[l], '', {});
  const miss = Object.keys(base).filter((k) => !(k in f) && !/\.d$|\.d\[|\.d\./.test(k));
  const extra = Object.keys(f).filter((k) => !(k in base));
  const lenDiff = Object.keys(base).filter((k) => k.endsWith('[]') && f[k] !== undefined && f[k] !== base[k]);
  console.log(l, 'missing:', miss.length, 'extra:', extra.length, 'len-diff:', lenDiff.length);
  miss.slice(0, 8).forEach((k) => console.log('   -', k)); extra.slice(0, 5).forEach((k) => console.log('   +', k)); lenDiff.slice(0, 5).forEach((k) => console.log('   #', k, base[k], f[k]));
  bad += miss.length + lenDiff.length;
  // {var} հավասարություն
  Object.keys(base).forEach((k) => {});
});
// կոդում օգտագործվող բանալիներ
const src = fs.readdirSync('.').filter((f) => /^(ui|dialog|screens|main|game|phase-.*)\.js$/.test(f)).map((f) => fs.readFileSync(f, 'utf8')).join('\n');
const used = new Set(); let m; const re = /\bt\('([a-zA-Z_.0-9]+)'/g; while ((m = re.exec(src))) used.add(m[1]);
const get = (o, k) => k.split('.').reduce((a, b) => (a == null ? a : a[b]), o);
const dyn = ['generic.', 'room.', 'phase.', 'set.speed_', 'parts.', 'traits.', 'guests.', 'endings.', 'events.'];
let unk = [...used].filter((k) => get(I.hy, k) === undefined && !dyn.includes(k));
console.log('used keys:', used.size, 'unknown in hy:', unk);
// {var} placeholders
function vars(s) { return (String(s).match(/\{\w+\}/g) || []).sort().join(','); }
function walk(a, b, p) {
  if (typeof a === 'string' && typeof b === 'string') { if (vars(a) !== vars(b)) { console.log('  var mismatch', p, vars(a), '|', vars(b)); bad++; } }
  else if (a && typeof a === 'object' && b && typeof b === 'object') for (const k in a) if (k in b) walk(a[k], b[k], p + '.' + k);
}
langs.filter((l) => l !== 'hy').forEach((l) => { console.log('vars', l); walk(I.hy, I[l], ''); });
console.log(bad ? 'PROBLEMS' : 'ALL OK');
