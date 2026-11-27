/* data-traits.js — մարմնի մասեր և «Կրկնակի» նշաններ (կառուցվածք)
   Տեքստերը՝ lang-xx.js ֆայլերում (parts.*, traits.*)։ */
(function () {
  const G = (window.G = window.G || {});

  const ICONS = { eyes: '👁', hands: '✋', breath: '💨', skin: '🧊', shadow: '🌑', neck: '🫀', voice: '🎵' };
  G.PARTS = Object.keys(ICONS).map((id) => ({ id, icon: ICONS[id], get name() { return G.t('parts.' + id); } }));

  const DEFS = [
    ['no_steam', 'breath'], ['warm_hands', 'hands'], ['no_blink', 'eyes'], ['dry_lashes', 'eyes'], ['dry_snow', 'skin'],
    ['late_shadow', 'shadow'], ['no_pulse', 'neck'], ['six_fingers', 'hands'], ['pale_cheeks', 'skin'], ['humming', 'voice'],
    ['no_goosebumps', 'skin'], ['earth_smell', 'breath'], ['square_pupils', 'eyes'], ['echo_voice', 'voice'],
  ];
  G.TRAITS = DEFS.map(([id, part]) => ({
    id, part,
    get title() { return G.t('traits.' + id + '.title'); },
    get news() { return G.t('traits.' + id + '.news'); },
    get yes() { return G.t('traits.' + id + '.yes'); },
    get no() { return G.t('traits.' + id + '.no'); },
  }));

  G.traitById = (id) => G.TRAITS.find((t) => t.id === id);
  G.partById = (id) => G.PARTS.find((p) => p.id === id);
})();
