/* i18n.js — լեզվի համակարգ: G.t('key', {vars}), G.setLang('en')
   Լեզվի ֆայլերը (lang-xx.js) գրանցվում են G.I18N.xx-ում։ Ավելացնել նոր լեզու՝ README.md-ում։ */
(function () {
  const G = (window.G = window.G || {});
  G.I18N = G.I18N || {};
  G.LANGS = [
    { code: 'hy', name: 'Հայերեն' },
    { code: 'en', name: 'English' },
    { code: 'ru', name: 'Русский' },
    { code: 'fr', name: 'Français' },
  ];
  let lang = 'hy'; // լռելյայն՝ հայերեն

  function lookup(dict, key) {
    let o = dict;
    for (const k of key.split('.')) { if (o == null) return undefined; o = o[k]; }
    return o;
  }
  G.lang = () => lang;
  G.t = function (key, vars) {
    let v = lookup(G.I18N[lang], key);
    if (v === undefined) v = lookup(G.I18N.en, key);
    if (v === undefined) v = lookup(G.I18N.hy, key);
    if (v === undefined) return key;
    if (typeof v === 'string' && vars) v = v.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));
    return v;
  };
  G.has = (key) => lookup(G.I18N[lang], key) !== undefined || lookup(G.I18N.en, key) !== undefined || lookup(G.I18N.hy, key) !== undefined;
  /* հոգնակի տարբերակ՝ key_pl եթե կա */
  G.tp = (key, pl, vars) => (pl && lookup(G.I18N[lang], key + '_pl') !== undefined ? G.t(key + '_pl', vars) : G.t(key, vars));
  /* հերոսի անուն նախադասության մեջ: հայերենում՝ որոշիչ հոդով (-ը/-ն) */
  G.who = function (g) {
    if (lang !== 'hy') return g.name;
    const n = g.name, last = n[n.length - 1], last2 = n.slice(-2);
    if (g.id === 'duo') return n + 'ը';
    return n + (last2 === 'ու' || 'աեէըիոօ'.includes(last) ? 'ն' : 'ը');
  };
  G.applyI18n = function () {
    document.documentElement.lang = lang;
    document.title = G.t('meta.title');
    G.$$('[data-i18n]').forEach((e) => { e.textContent = G.t(e.getAttribute('data-i18n')); });
    G.$$('[data-i18n-title]').forEach((e) => { e.title = G.t(e.getAttribute('data-i18n-title')); });
  };
  G.setLang = function (code) {
    if (!G.I18N[code] || !G.LANGS.some((l) => l.code === code)) return;
    lang = code;
    G.Save.set('lang', code);
    G.applyI18n();
    if (G.onLang) G.onLang();
  };
  G.initLang = function () {
    const c = G.Save.get('lang', 'hy');
    lang = G.LANGS.some((l) => l.code === c) && G.I18N[c] ? c : 'hy';
    G.applyI18n();
  };
  /* ասել/տեքստի արագություն (ms մեկ նիշի համար) */
  G.applySize = () => { document.documentElement.style.setProperty('--fs', G.Save.get('size', 'normal') === 'large' ? '1.2' : '1'); };
  /* խոսողի դիմանկարը (sprite-ի վերևի մասը) */
  G.portraitFor = function (name) {
    const all = G.GUESTS.concat([G.DUO]);
    const g = all.find((x) => x.name === name);
    if (g) { const rg = G.run && G.run.guests && G.run.guests[g.id]; return (rg && rg.sprite) || g.sprites[0]; }
    if (name === G.TRIO.name) return 'trio.png';
    if (name === G.t('volunteers.name')) return 'trio.png';
    if (name === G.INTRUDER.name) return 'vahagn.png';
    if (name === G.HOST.name || name === G.t('prophecy.speaker')) return 'shamshyan.png';
    return null;
  };
  G.SPEEDS = { slow: 30, normal: 16, fast: 6, instant: 0 };
  G.speed = () => { const s = G.Save.get('speed', 'normal'); return s in G.SPEEDS ? G.SPEEDS[s] : 16; };
})();
