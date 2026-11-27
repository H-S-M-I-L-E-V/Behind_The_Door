/* game.js — խաղի հիմնական ցիկլը (news -> door -> day -> sleep) և ավարտները */
(function () {
  const G = (window.G = window.G || {});
  const { UI, Scene, Audio } = G;

  async function intruder() {
    Scene.set('door'); Audio.wind(true);
    Scene.setGuests([{ id: 'vahagn', sprite: 'vahagn.png', x: 0.5, scale: 1 }], { plates: false });
    G.run.phase = 'door'; UI.setHud();
    Audio.knock(); Scene.shake();
    await G.sleep(500);
    Audio.shot(); Scene.flash('white'); Scene.shake();
    await UI.say(G.t('intruder.enter'), { cls: 'sad' });
  }

  const Game = {
    async start() {
      Audio.init();
      G.run = G.newRun();
      UI.show('screen-game');
      Scene.set('sleep'); Scene.clearGuests(); UI.setHud();
      await UI.tell(G.t('intro.1'), { speaker: '' });
      await UI.tell(G.t('intro.2', { days: G.DAYS }), { speaker: '' });
      await Game.loop();
    },
    async resume() {
      Audio.init();
      G.run = G.patchRun(G.Save.loadRun());
      if (!G.run) { G.Save.clearRun(); return Game.start(); }
      UI.show('screen-game');
      UI.setHud();
      await Game.loop();
    },
    async loop() {
      const r = G.run;
      for (;;) {
        let e = null;
        if (r.phase === 'news') e = await G.News.run();
        else if (r.phase === 'door') { e = await G.Door.run(); if (!e && r.phase !== 'day') continue; }
        else if (r.phase === 'day') { e = await G.Day.run(); }
        else if (r.phase === 'sleep') { e = await G.Sleep.run(); }
        else r.phase = 'news';
        if (e) return Game.finish(e);
      }
    },
    async finish(id) {
      const r = G.run;
      Audio.wind(false);
      if (id === 'alone') await intruder();
      await G.sleep(600);
      G.Save.unlockEnding(id);
      G.Save.clearRun();
      G.Screens.showEnd(id, r);
    },
  };
  G.Game = Game;
})();
