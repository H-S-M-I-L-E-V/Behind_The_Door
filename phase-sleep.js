/* phase-sleep.js — Քուն: գիշերը Կրկնակները գործում են, հետո ստուգվում են ավարտները */
(function () {
  const G = (window.G = window.G || {});
  const { UI, Scene, Audio } = G;
  const t = (k, v) => G.t(k, v);

  const listNames = (arr) => arr.map((g) => g.name).join(', ');

  G.finalEnding = function (r) {
    const H = G.peopleCount(G.humansInside(r)), D = G.doublesInside(r).length;
    if (r.killedHumans >= 3) return 'blood';
    if (D >= 1) return 'fake';
    if (H >= 4 && r.killedHumans <= 1 && r.nightKills + r.humansFrozen <= 4) return 'spring';
    if (H >= 1) return 'warm';
    return 'frozen';
  };

  G.Sleep = {
    async run() {
      const r = G.run;
      r.phase = 'sleep';
      UI.setHud(); UI.setNotes('', []); UI.clearActions();
      Scene.set('sleep'); Scene.clearGuests(); Audio.wind(true); Audio.sleep();
      await UI.banner(t('sleep.banner', { n: r.day }), 1400);
      await UI.say(t('sleep.start'), {});
      await G.sleep(700);

      const hum = G.free(r).filter((g) => g.kind === 'human'), dbl = G.free(r).filter((g) => g.kind === 'double');
      let victims = [];
      if (dbl.length >= 2 && hum.length > 0) {
        const k = Math.min(hum.length, dbl.length - 1);
        victims = G.shuffle(hum).slice(0, k);
        victims.forEach((v) => { v.dead = true; v.inside = false; r.nightKills += v.weight; });
      }
      const frozenCellar = [];
      G.inside(r).filter((g) => g.locked && g.kind === 'human').forEach((g) => {
        if (G.chance(r.fedDay === r.day ? 0.1 : 0.25)) { g.dead = true; g.inside = false; r.nightKills += g.weight; r.cellarDeaths += g.weight; frozenCellar.push(g); }
      });
      let fled = null;
      const left = G.free(r).filter((g) => g.kind === 'human').filter((g) => g.id !== 'narek' && g.id !== 'duo');
      if (r.killedHumans >= 2 && left.length > 1 && r.fedDay !== r.day && G.chance(0.45)) {
        fled = G.pick(left); fled.fled = true; fled.inside = false; r.humansFrozen += fled.weight;
      }

      Audio.heartbeat();
      await G.sleep(500);
      Audio.wind(false);
      Scene.set('room'); Scene.clearGuests();
      await UI.banner(t('sleep.morning'), 900);
      if (victims.length) {
        Audio.bad(); Scene.flash('red');
        await UI.say(t('sleep.killed', { names: listNames(victims) }), { cls: 'sad' });
      } else {
        await UI.say(t(dbl.length ? 'sleep.quietSus' : 'sleep.quiet'), {});
      }
      if (frozenCellar.length) await UI.say(t('sleep.cellar', { names: listNames(frozenCellar) }), { cls: 'sad' });
      if (fled) await UI.say(t('sleep.fled', { name: fled.name }), { cls: 'sad' });

      const H = G.peopleCount(G.humansInside(r)), D = G.doublesInside(r).length;
      if (D >= 1 && H === 0) return 'overrun';
      if (H === 0 && D === 0) return r.day >= G.DAYS ? 'frozen' : 'alone';
      if (r.day >= G.DAYS) return G.finalEnding(r);

      r.day++; r.phase = 'news'; r.dayStarted = false; r.doorQueue = null; r.doorIdx = 0; r.sel = null;
      G.Save.saveRun(r);
      return null;
    },
  };
})();
