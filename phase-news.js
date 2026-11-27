/* phase-news.js — Երեկոյան լուրեր: նոր նշանի հայտարարում */
(function () {
  const G = (window.G = window.G || {});
  const t = (k, v) => G.t(k, v);
  G.News = {
    async run() {
      const r = G.run;
      r.phase = 'news';
      G.Scene.set('tv'); G.Audio.wind(false);
      G.Scene.setGuests([{ id: 'host', sprite: 'shamshyan.png', x: 0.5, scale: 1 }], { plates: false });
      G.UI.setHud();
      G.UI.clearActions();
      await G.UI.banner(t('news.banner', { n: r.day }), 1300);
      G.Audio.jingle(); G.Scene.staticBurst(12);
      await G.UI.say(G.NEWS[r.day - 1], { speaker: G.HOST.name });
      await G.sleep(250);
      const tid = r.traits[r.day - 1];
      const tr = G.traitById(tid), p = G.partById(tr.part);
      if (!r.known.includes(tid)) r.known.push(tid);
      G.Scene.staticBurst(6);
      await G.UI.say(t('news.newTrait', { icon: p.icon, part: p.name, title: tr.title, news: tr.news }), { speaker: G.HOST.name });
      G.UI.toast(t('news.toast'));
      const c = await G.UI.choose([
        { id: 'ok', label: t('news.go'), cls: 'primary' },
        { id: 'j', label: t('ui.journalBtn') },
      ]);
      if (c === 'j') await G.UI.journal();
      r.phase = 'door'; r.doorQueue = null; r.doorIdx = 0;
      G.Save.saveRun(r);
    },
  };
})();
