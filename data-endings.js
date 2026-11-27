/* data-endings.js — 14 ավարտ (կառուցվածք); տեքստերը՝ lang-xx.js → endings.<id>.title / text[] */
(function () {
  const G = (window.G = window.G || {});
  const L = [
    ['spring', 1, 1], ['warm', 2, 1], ['fake', 3, 0], ['blood', 4, 0], ['alone', 5, 0], ['frozen', 6, 0], ['evac', 7, 1],
    ['evac_bad', 8, 0], ['overrun', 9, 0], ['hunter', 10, 0], ['tunnel', 11, 1], ['tunnel_bad', 12, 0], ['ritual', 13, 0], ['recruit', 14, 1],
  ];
  G.ENDINGS = {};
  L.forEach(([id, n, good]) => { G.ENDINGS[id] = { id, n, good: !!good }; });
  G.ending = (id) => Object.assign({}, G.ENDINGS[id], { title: G.t('endings.' + id + '.title'), text: G.t('endings.' + id + '.text') });
  G.ENDING_COUNT = L.length;
})();
