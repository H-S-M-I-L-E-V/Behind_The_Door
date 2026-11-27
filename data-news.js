/* data-news.js — օրերի թիվ, էներգիա, ժամանակացույց (թվեր); տեքստերը՝ lang-xx.js → news[], events.* */
(function () {
  const G = (window.G = window.G || {});

  G.DAYS = 14;
  G.BASE_ENERGY = 5;
  Object.defineProperty(G, 'NEWS', { get: () => G.t('newslist') });

  /* Օրվա առավոտյան իրադարձություններ: energy — էներգիայի փոփոխություն, money — գումար */
  const EV = { 2: { energy: -1 }, 3: { money: 15 }, 4: { energy: -1 }, 6: { energy: 1 }, 9: { energy: -1 }, 11: { money: 10 }, 13: { energy: 1 } };
  G.dayEvent = (day) => (EV[day] ? Object.assign({ get text() { return G.t('events.' + day); } }, EV[day]) : null);

  G.EXTRA_EVENTS = { 3: ['hunter'], 5: ['hunter'], 6: ['volunteers'], 8: ['trio2'], 9: ['hunter'], 10: ['ritual'], 11: ['hunter'], 12: ['trio2'] }; // գիշեր (0-based) -> հատուկ իրադարձություններ
  G.SCHEDULE_SHAPE = [2, 1, 'duo+1', 1, 'trio+1', 1, 0, 1, 1, 1, 0, 0, 0, 0]; // թվերը՝ սովորական հյուրերի քանակ (14 գիշեր, 10 հյուր)
})();
