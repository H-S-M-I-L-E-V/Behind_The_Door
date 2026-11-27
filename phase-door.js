/* phase-door.js — Գիշեր: հյուրերը թակում են, հարցեր ես տալիս և որոշում */
(function () {
  const G = (window.G = window.G || {});
  const { UI, Scene, Audio } = G;
  const t = (k, v) => G.t(k, v);

  function lineFor(g, qi) {
    const L = G.guestData(g.id).q[qi];
    return g.slip[qi] && L.d ? L.d : L.h;
  }

  function doorNotes(g) {
    const lines = [];
    G.QUESTIONS.forEach((q, i) => { if (g.asked[i]) lines.push({ text: q + ' → ' + g.asked[i] }); });
    UI.setNotes(t('door.answers', { name: g.name }), lines);
  }

  async function meetGuest(r, id, again) {
    const g = r.guests[id];
    const data = G.guestData(id);
    const pl = g.weight > 1;
    if (again) { g.asked = {}; g.peeked = false; }
    Scene.setGuests([{ id: g.id, sprite: g.sprite, x: 0.5, scale: 1 }], { plates: false });
    UI.setNotes('', []);
    Audio.knock(); Scene.shake();
    await G.sleep(700);
    if (again) await UI.say(t('door.again'), { cls: 'sad' });
    await UI.say(data.knock, { speaker: g.name });
    for (;;) {
      doorNotes(g);
      const qb = G.QUESTIONS.map((q, i) => ({ id: 'q' + i, label: q, disabled: !!g.asked[i], cls: g.asked[i] ? 'done' : '' }));
      const c = await UI.choose([
        { title: t('door.ask'), buttons: qb },
        { title: t('door.attn'), buttons: [{ id: 'win', label: t('door.peek'), sub: g.peeked ? t('door.peekDone') : t('door.free'), disabled: !!g.peeked }, { id: 'j', label: t('ui.journalBtn') }] },
        { title: t('door.decide'), buttons: [{ id: 'in', label: t('door.in'), cls: 'good' }, { id: 'out', label: t('door.out'), cls: 'bad' }] },
      ]);
      if (c === 'j') { await UI.journal(); continue; }
      if (c === 'win') {
        g.peeked = true;
        const vis = r.known.map(G.traitById).filter((x) => x.part === 'breath' || x.part === 'shadow');
        let msg;
        const hit = vis.some((x) => g.marks[x.id]);
        if (!vis.length) msg = t('door.peekNone');
        else {
          msg = t('door.peekPre') + ' ' + vis.map((x) => (g.marks[x.id] ? x.yes : x.no)).join(' ');
          g.notes.push({ day: r.day, part: 'win', text: '🪟 ' + msg, hit });
        }
        await UI.say(msg, { cls: hit ? 'warn' : '' });
        continue;
      }
      if (c[0] === 'q') {
        const qi = +c.slice(1);
        const ans = lineFor(g, qi);
        g.asked[qi] = ans;
        doorNotes(g);
        await UI.say(ans, { speaker: g.name });
        continue;
      }
      if (c === 'in') {
        g.inside = true; g.refused = false;
        Audio.door();
        UI.setNotes('', []);
        await UI.say(t(pl ? 'door.enter_pl' : 'door.enter', { who: G.who(g) }), {});
        if (g.id === 'syuzi' && !r.cat) {
          r.cat = true;
          await UI.say(t('door.cat'), { speaker: g.name });
        }
        await G.sleep(300);
        return;
      }
      // մերժել (հաստատումով՝ պատահական սխալից խուսափելու համար)
      if (!(await UI.confirm(t('door.confirmOut'), t('door.confirmOutYes'), t('ui.no'), { speaker: g.name }))) continue;
      g.refused = true; g.refusedDay = r.day;
      Audio.shut(); Scene.shake();
      UI.setNotes('', []);
      const ref = data.refuse[g.kind === 'double' && data.refuse.d ? 'd' : 'h'];
      await UI.say(ref, { speaker: g.name });
      if (g.kind === 'human') {
        r.humansFrozen += g.weight;
        await UI.say(t('door.shutH'), { cls: 'sad' });
      } else {
        await UI.say(t('door.shutD'), { cls: 'sad' });
      }
      await G.sleep(300);
      return;
    }
  }

  async function trioEvent(r, second) {
    Scene.setGuests([{ id: 'trio', sprite: 'trio.png', x: 0.53, scale: 1 }], { plates: false });
    Audio.knock(); Scene.shake();
    await G.sleep(600);
    await UI.say(t(second ? 'trio.knock2' : 'trio.knock'), { speaker: G.TRIO.name });
    for (;;) {
      const c = await UI.choose([
        { id: 'go', label: t('trio.go'), cls: 'good' },
        { id: 'give', label: t('trio.give') },
      ].concat(second ? [{ id: 'pick', label: t('trio.pick') }] : []).concat([
        { id: 'stay', label: t('trio.stay'), cls: 'bad' },
        { id: 'j', label: t('ui.journalBtn') },
      ]));
      if (c === 'j') { await UI.journal(); continue; }
      if (c === 'pick') {
        const who = G.inside(r);
        if (!who.length) continue;
        const pc = await UI.choose([{ title: t('trio.pickTitle'), buttons: who.map((g) => ({ id: 'w:' + g.id, label: g.name })) }, { buttons: [{ id: 'x', label: t('b.back') }] }]);
        if (pc === 'x') continue;
        const g = r.guests[pc.slice(2)];
        const ok = await UI.confirm(t('trio.pickConfirm', { name: g.name }), t('trio.pickYes'), t('trio.wait'), { speaker: G.TRIO.name });
        if (!ok) continue;
        g.inside = false; g.expelled = true; g.locked = false;
        Audio.shut();
        if (g.kind === 'double') { r.killedDoubles += 1; await UI.say(t('trio.tookD', { name: g.name }), { cls: 'good' }); }
        else { r.humansFrozen += g.weight; await UI.say(t('trio.tookH', { name: g.name }), { cls: 'sad' }); }
        return null;
      }
      if (c === 'go') {
        const ok = await UI.confirm(t('trio.confirmGo'), t('trio.confirmGoYes'), t('trio.wait'), { speaker: G.TRIO.name });
        if (!ok) continue;
        Audio.door();
        return G.doublesInside(r).length ? 'evac_bad' : 'evac';
      }
      if (c === 'give') {
        const ok = await UI.confirm(t('trio.confirmGive'), t('trio.giveYes'), t('trio.wait'), { speaker: G.TRIO.name });
        if (!ok) continue;
        Audio.door();
        return 'recruit';
      }
      Audio.shut();
      await UI.say(t('trio.leave'), { speaker: G.TRIO.name });
      return null;
    }
  }

  const SELF_PART = (r, x) => !r.selfClean[x.part] && r.selfMarks[x.id];

  async function hunterEvent(r) {
    Scene.setGuests([{ id: 'vahagn', sprite: 'vahagn.png', x: 0.5, scale: 1 }], { plates: false });
    Audio.knock(); Scene.shake();
    await G.sleep(600);
    await UI.say(t('hunter.knock'), { speaker: G.INTRUDER.name });
    for (;;) {
      const parts = G.PARTS.map((p) => ({ id: 'p:' + p.id, label: p.icon + ' ' + p.name }));
      const c = await UI.choose([{ title: t('hunter.which'), buttons: parts }, { buttons: [{ id: 'j', label: t('ui.journalBtn') }, { id: 'no', label: t('hunter.refuse'), cls: 'bad' }] }]);
      if (c === 'j') { await UI.journal(); continue; }
      if (c === 'no') { await UI.say(t('hunter.refuseSay'), { cls: 'sad' }); return 'hunter'; }
      const part = c.slice(2);
      const bad = r.known.map(G.traitById).filter((x) => x.part === part && SELF_PART(r, x));
      Audio.heartbeat();
      if (bad.length) {
        Audio.shot(); Scene.flash('red');
        await UI.say(t('hunter.fail', { title: bad[0].title }), { cls: 'sad' });
        return 'hunter';
      }
      await UI.say(t('hunter.pass'), { cls: 'good' });
      return null;
    }
  }

  async function volunteersEvent(r) {
    Scene.setGuests([{ id: 'vol', sprite: 'trio.png', x: 0.5, scale: 1 }], { plates: false });
    Audio.knock(); Scene.shake();
    await G.sleep(500);
    await UI.say(t('volunteers.knock'), { speaker: t('volunteers.name') });
    const c = await UI.choose([{ id: 'take', label: t('volunteers.take'), cls: 'good' }, { id: 'no', label: t('volunteers.decline') }, { id: 'j', label: t('ui.journalBtn') }]);
    if (c === 'j') return volunteersEvent(r);
    if (c === 'take') { r.money += 15; r.mushBonus = (r.mushBonus || 0) + 1; UI.setHud(); await UI.say(t('volunteers.thanks'), { speaker: t('volunteers.name') }); }
    else await UI.say(t('volunteers.nod'), { speaker: t('volunteers.name') });
    return null;
  }

  async function ritualEvent(r) {
    const duo = r.guests.duo;
    if (!duo || !duo.inside || duo.dead || duo.fled) return null;
    Scene.setGuests([{ id: 'duo', sprite: duo.sprite, x: 0.5, scale: 1 }], { plates: false });
    await UI.say(t('ritual.invite'), { speaker: duo.name });
    const c = await UI.choose([{ id: 'join', label: t('ritual.join') }, { id: 'no', label: t('ritual.no'), cls: 'bad' }]);
    if (c === 'join') return 'ritual';
    await UI.say(t('ritual.leave'), { speaker: duo.name });
    return null;
  }

  G.Door = {
    async run() {
      const r = G.run;
      r.phase = 'door';
      UI.setHud(); Scene.set('door'); Audio.wind(true);
      if (!r.doorQueue) {
        r.doorQueue = r.arrivals[r.day - 1].slice();
        // մերժված Կրկնակները 2 գիշեր անց վերադառնում են (մեկ անգամ)
        const back = Object.values(r.guests).filter((g) => g.kind === 'double' && g.refused && !g.inside && !g.dead && !g.expelled && !g.returned && g.refusedDay && r.day >= g.refusedDay + 2);
        back.forEach((g) => { g.returned = true; r.doorQueue.unshift('again:' + g.id); });
        r.doorIdx = 0;
      }
      if (r.doorIdx === 0) {
        Scene.clearGuests();
        await UI.banner(t('door.banner', { n: r.day }), 1300);
        if (!r.doorQueue.length) await UI.tell(t('door.quiet'));
        else { await UI.say(t('door.start')); await G.sleep(500); }
      }
      while (r.doorIdx < r.doorQueue.length) {
        const id = r.doorQueue[r.doorIdx];
        let e = null;
        if (id === 'trio') e = await trioEvent(r, false);
        else if (id === 'trio2') e = await trioEvent(r, true);
        else if (id === 'hunter') e = await hunterEvent(r);
        else if (id === 'ritual') e = await ritualEvent(r);
        else if (id === 'volunteers') e = await volunteersEvent(r);
        else if (id.startsWith('again:')) await meetGuest(r, id.slice(6), true);
        else await meetGuest(r, id, false);
        if (e) return e;
        r.doorIdx++;
        UI.setHud();
        G.Save.saveRun(r);
      }
      Scene.clearGuests(); UI.setNotes('', []);
      r.doorQueue = null;
      if (G.inside(r).length === 0) return 'alone';
      r.phase = 'day'; r.dayStarted = false;
      G.Save.saveRun(r);
      return null;
    },
  };
})();
