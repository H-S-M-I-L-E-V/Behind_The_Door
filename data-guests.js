/* data-guests.js — հերոսների կառուցվածք (id, նկար, չափ, fixed)
   Բոլոր տեքստերը (անուն, դռան հարցեր, բացատրություններ...)՝ lang-xx.js → guests.<id>.*
   • fixed: 'human' -> միշտ մարդ,  'double' -> միշտ Կրկնակ,  null -> պատահական ամեն խաղում
   • sprites: նկարների ֆայլեր (ամեն խաղում պատահականորեն ընտրվում է մեկը)
*/
(function () {
  const G = (window.G = window.G || {});

  const BASE = [
    { id: 'ashot', sprites: ['ashot.png'], scale: 1.0, fixed: null },
    { id: 'harut', sprites: ['harut.png', 'harut_chair.png'], scale: 1.0, fixed: null },
    { id: 'heno', sprites: ['heno.png', 'heno.png', 'heno2.png'], scale: 1.0, fixed: null },
    { id: 'mari', sprites: ['mari.png', 'mari.png', 'mari_crown.png'], scale: 1.0, fixed: null },
    { id: 'mariana', sprites: ['mariana.png'], scale: 1.0, fixed: 'double' },
    { id: 'narek', sprites: ['narek_broom.png', 'narek_kid.png'], scale: 1.0, fixed: 'human' },
    { id: 'nune', sprites: ['nune.png', 'nune_violin.png'], scale: 1.0, fixed: null },
    { id: 'syuzi', sprites: ['syuzi.png'], scale: 1.0, fixed: null },
    { id: 'tigran', sprites: ['tigran.png'], scale: 1.0, fixed: null },
    { id: 'narekb', sprites: ['narek_b.png'], scale: 1.0, fixed: null },
  ];
  const DUO = { id: 'duo', sprites: ['duo.png'], scale: 0.9, fixed: 'human', weight: 2 };

  function mk(base) {
    const o = Object.assign({}, base);
    ['name', 'knock', 'q', 'ex', 'talk', 'dead', 'refuse', 'end'].forEach((k) =>
      Object.defineProperty(o, k, { get: () => G.t('guests.' + base.id + '.' + k), enumerable: true }));
    return o;
  }

  G.GUESTS = BASE.map(mk);
  G.DUO = mk(DUO);
  Object.defineProperty(G, 'QUESTIONS', { get: () => G.t('questions') });

  G.TRIO = { id: 'trio', sprites: ['trio.png'], get name() { return G.t('trio.name'); } };
  G.INTRUDER = { id: 'vahagn', sprites: ['vahagn.png'], get name() { return G.t('hunter.name'); } };
  G.HOST = { id: 'shamshyan', sprites: ['shamshyan.png'], get name() { return G.t('host.name'); } };

  G.guestData = (id) => (id === 'duo' ? G.DUO : G.GUESTS.find((g) => g.id === id));
})();
