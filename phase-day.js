/* phase-day.js — Օր: 5 սենյակ (հերոսները տարբեր սենյակներում են), սեղմիր հերոսի վրա՝ խոսակցություն,
   «Զննել»՝ նշանի close-up (խաղացողը ինքն է որոշում), ռադիո/գուշակություն, թեյի սունկ, ծխախոտ, կատու, նկուղ */
(function () {
  const G = (window.G = window.G || {});
  const { UI, Scene, Audio } = G;
  const t = (k, v) => G.t(k, v);
  const TEA_COST = 12, TEA_ENERGY = 2, TEA_MAX = 2, PAY = 5, TOB_COST = 8, DIG_NEED = 4;

  const ROOMS = [
    { id: 'living', icon: '🛋', scene: 'room' },
    { id: 'kitchen', icon: '🍳', scene: 'kitchen' },
    { id: 'bath', icon: '🛁', scene: 'bath' },
    { id: 'cellar', icon: '🕳', scene: 'cellar' },
    { id: 'hall', icon: '🚪', scene: 'hall' },
  ];
  const sceneOf = (loc) => ROOMS.find((x) => x.id === loc).scene;
  const HERO_ROOMS = ['living', 'kitchen', 'bath', 'hall'];

  /* ժամանակավոր վիճակ (չի պահպանվում) */
  let view = 'talk';          // 'talk' | 'inspect' | 'closeup'
    let cuObs = null;           // վերջին զննման նկարագրությունը

  /* քո սեփական նշանները՝ հաշվի առնելով լվացվելը/ծխելը */
  function selfEff(r) {
    const m = {};
    r.traits.forEach((id) => { const tr = G.traitById(id); m[id] = !!r.selfMarks[id] && !r.selfClean[tr.part]; });
    return m;
  }

  /* հերոսները ցրվում են տարբեր սենյակներում (նույն սենյակում կարող են լինել մի քանիսը, բայց ոչ բոլորը) */
  function assignRooms(r) {
    const pool = HERO_ROOMS, w = [3, 2, 1, 2], count = {};
    const pick = () => { let x = Math.random() * w.reduce((a, b) => a + b, 0); for (let i = 0; i < pool.length; i++) { x -= w[i]; if (x <= 0) return pool[i]; } return pool[0]; };
    G.free(r).forEach((g) => {
      let room, tries = 0;
      do { room = pick(); tries++; } while ((count[room] || 0) >= 3 && tries < 20);
      g.room = room; count[room] = (count[room] || 0) + 1;
    });
    G.inside(r).filter((g) => g.locked).forEach((g) => { g.room = 'cellar'; });
  }
  const here = (r) => G.free(r).filter((g) => (g.room || 'living') === r.loc);

  async function morning(r) {
    r.dayStarted = true; r.teaToday = 0; r.sel = null; r.loc = 'living'; r.selfClean = {};
    Object.values(r.guests).forEach((g) => { g.exam = {}; g.examined = false; });
    assignRooms(r);
    const ev = G.dayEvent(r.day);
    r.energy = G.BASE_ENERGY + (ev && ev.energy ? ev.energy : 0) + (r.mushBonus || 0);
    const bonus = r.mushBonus || 0; r.mushBonus = 0;
    const people = G.peopleCount(G.inside(r));
    r.money += people * PAY;
    UI.setHud();
    await UI.banner(t('day.banner', { n: r.day }), 1200);
    let msg = t('day.people', { n: people, money: people * PAY });
    if (bonus) msg += ' ' + t('day.mushBonus', { n: bonus });
    if (ev) { msg += ' ' + ev.text; if (ev.money) r.money += ev.money; }
    msg += ' ' + t('day.scattered');
    UI.setHud();
    await UI.say(msg, {});
    G.Save.saveRun(r);
  }

  function drawScene(r) {
    if (HERO_ROOMS.includes(r.loc)) {
      const ins = here(r);
      const xs = Scene.layout(ins.length);
      Scene.setGuests(ins.map((g, i) => ({
        id: 'g:' + g.id, sprite: g.sprite, name: g.name, x: ins.length === 1 ? 0.5 : xs[i], scale: 1,
        selected: r.sel === g.id, onClick: () => UI.resolveChoice('g:' + g.id),
      })), { shrink: ins.length > 3 ? 0.9 : 1 });
    } else if (r.loc === 'cellar') {
      const lk = G.inside(r).filter((g) => g.locked);
      const xs = Scene.layout(lk.length);
      Scene.setGuests(lk.map((g, i) => ({ id: 'l:' + g.id, sprite: g.sprite, name: g.name, x: lk.length === 1 ? 0.3 : xs[i] * 0.7 + 0.1, scale: 0.9, dim: true })), {});
    } else Scene.clearGuests();
  }

  function notesFor(r, who) {
    if (who === 'self') return UI.setNotes(t('notes.self'), r.selfNotes.slice(-6).map((n) => ({ text: n.text, cls: n.hit ? 'hit' : '', icon: n.hit ? '⚠' : '·' })));
    const g = r.guests[who];
    const lines = [];
    G.QUESTIONS.forEach((q, i) => { if (g.asked[i]) lines.push({ text: t('notes.door') + g.asked[i], icon: '💬' }); });
    g.notes.slice(-6).forEach((n) => lines.push({ text: n.text, cls: n.hit ? 'hit' : '', icon: n.hit ? '⚠' : '·' }));
    UI.setNotes(t('notes.guest', { name: g.name }), lines);
  }

  function navGroup(r) {
    const count = (id) => (id === 'cellar' ? G.inside(r).filter((g) => g.locked).length : G.free(r).filter((g) => (g.room || 'living') === id).length);
    return { title: t('m.rooms'), buttons: ROOMS.map((x) => { const n = count(x.id); return { id: 'go:' + x.id, label: x.icon + ' ' + t('room.' + x.id) + (n ? ' · 👥' + n : ''), disabled: r.loc === x.id, cls: r.loc === x.id ? 'done' : '' }; }) };
  }

  function generalGroup(r) {
    const out = r.energy <= 0;
    return {
      title: t('m.general'),
      buttons: [
        { id: 'tan', label: t('b.tan'), sub: t('b.tanSub'), disabled: out },
        { id: 'sleep', label: t('b.sleep'), sub: out ? '' : t('b.sleepSub'), cls: 'primary', disabled: !out },
      ],
    };
  }

  function signButtons(r, marksDone) {
    const out = r.energy <= 0;
    return r.known.map(G.traitById).map((tr) => { const p = G.partById(tr.part); const done = marksDone && marksDone[tr.id]; return { id: 'sign:' + tr.id, label: p.icon + ' ' + tr.title, sub: done ? t('inspect.checked') : '−1 ⚡', disabled: out || !!done, cls: done ? 'done' : '' }; });
  }

  function roomActions(r) {
    const out = r.energy <= 0, groups = [];
    if (r.loc === 'living') {
      groups.push({ title: t('m.radioGrp'), buttons: [
        { id: 'radio', label: t('b.radio'), sub: r.radioDay === r.day ? t('b.today') : '−1 ⚡', disabled: out || r.radioDay === r.day },
        { id: 'prophecy', label: t('b.prophecy'), sub: r.prophDay === r.day ? t('b.today') : '−1 ⚡', disabled: out || r.prophDay === r.day },
      ] });
    } else if (r.loc === 'kitchen') {
      groups.push({ title: t('room.kitchen'), buttons: [
        { id: 'mush', label: t('b.mush'), sub: r.fedDay === r.day ? t('b.today') : t('b.mushSub'), disabled: out || r.fedDay === r.day },
        { id: 'tea', label: t('b.tea'), sub: t('b.teaSub', { cost: TEA_COST, energy: TEA_ENERGY }), disabled: r.money < TEA_COST || r.teaToday >= TEA_MAX },
        { id: 'tob', label: t('b.tob'), sub: t('b.tobSub', { cost: TOB_COST, n: r.items.tobacco }), disabled: r.money < TOB_COST },
      ].concat(r.cat ? [{ id: 'catfeed', label: t('b.catfeed'), sub: r.catFedDay === r.day ? t('b.catfeedDone') : t('door.free'), disabled: r.catFedDay === r.day }] : []) });
    } else if (r.loc === 'bath') {
      groups.push({ title: t('room.bath'), buttons: [
        { id: 'wash', label: t('b.wash'), sub: t('b.washSub'), disabled: out },
        { id: 'mirror', label: t('b.mirror'), sub: t('b.mirrorSub'), disabled: r.energy < 2 },
      ] });
    } else if (r.loc === 'hall') {
      groups.push({ title: t('room.hall'), buttons: [
        { id: 'smoke', label: t('b.smoke'), sub: t('b.smokeSub', { n: r.items.tobacco }), disabled: out || r.items.tobacco < 1 },
        { id: 'lookout', label: t('b.lookOut'), sub: r.hallDay === r.day ? t('b.today') : t('door.free'), disabled: r.hallDay === r.day },
      ].concat(r.dig >= DIG_NEED ? [{ id: 'tunnel', label: t('b.tunnel'), cls: 'good' }] : []) });
    }
    return groups;
  }

  function buildMenu(r) {
    const out = r.energy <= 0;
    const groups = [];
    if (HERO_ROOMS.includes(r.loc)) {
      const hs = here(r), sel = r.sel;
      const selG = sel && sel !== 'self' ? r.guests[sel] : null;
      const gb = hs.map((g) => ({ id: 'g:' + g.id, label: g.name, cls: sel === g.id ? 'primary' : '' }));
      if (r.loc === 'living' || r.loc === 'bath') gb.push({ id: 'g:self', label: t('b.self'), cls: sel === 'self' ? 'primary' : '' });
      groups.push({ title: hs.length ? t('m.here') : t('room.empty'), buttons: gb });
      if (sel === 'self') {
        if (view === 'closeup') groups.push({ buttons: [{ id: 'describe', label: t('inspect.describe') }, { id: 'cuclose', label: t('inspect.close'), cls: 'primary' }] });
        else groups.push({ title: t('inspect.title'), buttons: signButtons(r, null).concat([{ id: 'back', label: t('b.back') }]) });
      } else if (selG && hs.includes(selG)) {
        groups.push({ title: selG.name, buttons: [{ id: 'talk', label: t('hd.talk'), cls: 'primary' }] });
        groups.push({ title: t('m.decideGrp'), buttons: [
          { id: 'shoot', label: t('b.shoot'), cls: 'bad', disabled: !selG.examined, sub: selG.examined ? '' : t('b.shootSub') },
          { id: 'lock', label: t('b.lock'), sub: t('b.lockSub') },
          { id: 'expel', label: t('b.expel'), cls: 'bad' },
          { id: 'back', label: t('b.back') },
        ] });
      } else roomActions(r).forEach((g) => groups.push(g));
    } else if (r.loc === 'cellar') {
      const lk = G.inside(r).filter((g) => g.locked);
      groups.push({ title: t('room.cellar'), buttons: lk.map((g) => ({ id: 'unlock:' + g.id, label: t('b.unlock', { name: g.name }) })).concat(r.cat ? [{ id: 'dig', label: t('b.dig'), sub: t('b.digSub', { p: Math.min(r.dig, DIG_NEED), max: DIG_NEED }), disabled: out || r.dig >= DIG_NEED }] : [{ id: 'look', label: t('b.look') }]) });
    }
    groups.push(navGroup(r));
    groups.push(generalGroup(r));
    return groups;
  }

  async function shoot(r, g) {
    const data = G.guestData(g.id);
    const ok = await UI.confirm(t('shoot.confirm', { name: g.name }), t('shoot.yes'), t('shoot.no'), { speaker: '' });
    if (!ok) return false;
    Audio.shot(); Scene.flash('red'); Scene.shake();
    g.dead = true; g.inside = false;
    const el = Scene.spriteEl('g:' + g.id); if (el) el.classList.add('dying');
    await G.sleep(500);
    if (g.kind === 'human') {
      r.killedHumans += g.weight;
      Audio.bad();
      await UI.say(data.dead, { speaker: g.name });
      await UI.say(t('shoot.humanDead'), { cls: 'sad' });
      if (r.killedHumans >= 3) {
        await UI.say(t('shoot.blood'), { cls: 'sad' });
        return 'blood';
      }
    } else {
      r.killedDoubles += 1;
      await UI.say(t('shoot.double'), { cls: 'good' });
    }
    return true;
  }

  async function expel(r, g) {
    const ok = await UI.confirm(t('expel.confirm', { name: g.name }), t('expel.yes'), t('shoot.no'), { speaker: '' });
    if (!ok) return false;
    g.inside = false; g.expelled = true; g.locked = false;
    Audio.shut();
    if (g.kind === 'human') {
      r.humansFrozen += g.weight;
      await UI.say(t('expel.H'), { cls: 'sad' });
    } else {
      await UI.say(t('expel.D'), { cls: 'good' });
    }
    return true;
  }

  /* ռադիոյի «լուրերը»՝ 70% ճշգրիտ */
  async function radio(r) {
    r.radioDay = r.day; r.energy--; UI.setHud(); Audio.stat();
    const pool = G.free(r);
    if (!pool.length) { await UI.say(t('radio.noise'), {}); return; }
    const g = G.pick(pool);
    const truthful = G.chance(0.7);
    const says = truthful ? g.kind : (g.kind === 'double' ? 'human' : 'double');
    const known = r.known.map(G.traitById);
    let text;
    if (says === 'double') {
      const tr = known.length ? G.pick(known) : null;
      text = tr ? t('radio.doubleT', { name: g.name, trait: tr.title.toLowerCase() }) : t('radio.doubleN', { name: g.name });
    } else text = t('radio.human', { name: g.name });
    await UI.say(text, { speaker: t('radio.speaker'), cls: 'sad' });
  }

  async function prophecy(r) {
    r.prophDay = r.day; r.energy--; UI.setHud();
    Scene.set('tv'); Scene.setGuests([{ id: 'host', sprite: 'shamshyan.png', x: 0.5, scale: 1 }], { plates: false });
    Scene.staticBurst(12); Audio.jingle();
    const list = t('prophecy.list');
    const ok = [() => !r.cat, () => r.cat && r.dig < DIG_NEED].concat(list.slice(2).map(() => () => true));
    const avail = list.map((txt, i) => ({ i, txt })).filter((x) => ok[x.i]());
    let k = avail.findIndex((x) => !r.prophSeen.includes(x.i));
    if (k < 0) { r.prophSeen = []; k = 0; }
    r.prophSeen.push(avail[k].i);
    await UI.say(avail[k].txt, { speaker: t('prophecy.speaker'), cls: 'sad' });
    await G.sleep(300);
    Scene.set(sceneOf(r.loc)); r.sel = null;
  }

  function setSel(r, id) {
    G.Closeup.hide();
    r.sel = id; cuObs = null;
    view = id === 'self' ? 'inspect' : 'talk';
  }

  G.Day = {
    async run() {
      const r = G.run;
      r.phase = 'day';
      Audio.wind(false);
      G.Closeup.hide();
      if (!r.dayStarted) await morning(r);
      r.sel = null; view = 'talk';
      if (!r.loc || !ROOMS.some((x) => x.id === r.loc)) r.loc = 'living';
      let shown = null;
      for (;;) {
        if (shown !== r.loc) { Scene.set(sceneOf(r.loc)); shown = r.loc; Scene.clearGuests(); r.sel = null; view = 'talk'; }
        UI.setHud(); drawScene(r);
        if (HERO_ROOMS.includes(r.loc) && r.sel) notesFor(r, r.sel); else UI.setNotes('', []);
        G.Save.saveRun(r);
        const c = await UI.choose(buildMenu(r));
        if (c.startsWith('go:')) { G.Closeup.hide(); r.loc = c.slice(3); r.sel = null; Audio.door(); }
        else if (c.startsWith('g:')) {
          const id = c.slice(2);
          if (id === 'self') { setSel(r, 'self'); Audio.blip(); }
          else if (r.guests[id] && here(r).includes(r.guests[id])) { setSel(r, id); Audio.blip(); await G.HeroDialog.open(r, r.guests[id]); }
        } else if (c === 'back') { G.Closeup.hide(); r.sel = null; view = 'talk'; Audio.back(); }
        else if (c === 'talk' && r.sel && r.sel !== 'self') { await G.HeroDialog.open(r, r.guests[r.sel]); }
        else if (c === 'cuclose') { G.Closeup.hide(); view = r.sel === 'self' ? 'inspect' : 'inspect'; Audio.back(); }
        else if (c === 'describe') { await UI.say(cuObs || '', { speaker: r.sel && r.sel !== 'self' ? r.guests[r.sel].name : '' }); }
        else if (c.startsWith('sign:') && r.sel === 'self') {
          const tid = c.slice(5), tr = G.traitById(tid), p = G.partById(tr.part);
          r.energy--; UI.setHud(); Audio.heartbeat();
          const yes = !!selfEff(r)[tid];
          cuObs = p.icon + ' ' + tr.title + ': ' + (yes ? tr.yes : tr.no);
          r.selfNotes.push({ day: r.day, part: tr.part, text: cuObs, hit: yes });
          G.Closeup.show(tid, yes, null, p.icon + ' ' + p.name + ' · ' + tr.title);
          view = 'closeup';
          await UI.say(t('inspect.look'), {});
        }
        else if (c === 'sleep') { break; }
        else if (c === 'tan') {
          r.energy--; r.tanDrunk++;
          UI.setHud();
          await UI.say(G.pick(t('tan.lines')), {});
        } else if (c === 'tea') {
          r.money -= TEA_COST; r.energy += TEA_ENERGY; r.teaToday++;
          UI.setHud();
          await UI.say(t('tea.msg', { energy: TEA_ENERGY }), {});
        } else if (c === 'tob') {
          r.money -= TOB_COST; r.items.tobacco++;
          UI.setHud();
          await UI.say(t('tob.msg', { n: r.items.tobacco }), {});
        } else if (c === 'mush') {
          r.energy--; r.fedDay = r.day; r.mushBonus = (r.mushBonus || 0) + 1;
          UI.setHud();
          await UI.say(t('mush.msg'), {});
        } else if (c === 'catfeed') {
          r.catFedDay = r.day;
          await UI.say(t('catfeed.msg'), {});
        } else if (c === 'wash') {
          r.energy--; r.selfClean.hands = true; r.selfClean.skin = true; UI.setHud();
          await UI.say(t('wash.msg'), {});
        } else if (c === 'mirror') {
          r.energy -= 2; UI.setHud();
          const eff = selfEff(r);
          const bad = G.PARTS.filter((p) => r.known.map(G.traitById).some((x) => x.part === p.id && eff[x.id]));
          const names = bad.map((p) => p.icon + ' ' + p.name).join(', ');
          const text = bad.length ? t('mirror.bad', { names }) : t('mirror.ok');
          r.selfNotes.push({ day: r.day, part: 'mirror', text: '🪞 ' + text, hit: bad.length > 0 });
          await UI.say(text, { cls: bad.length ? 'warn' : 'good' });
        } else if (c === 'smoke') {
          r.items.tobacco--; r.energy--; r.selfClean.breath = true; r.selfClean.voice = true; UI.setHud();
          await UI.say(t('smoke.msg'), {});
        } else if (c === 'lookout') {
          r.hallDay = r.day;
          const T = t('hall.look');
          await UI.say(T[(r.day + 1) % T.length], {});
        } else if (c === 'look') {
          await UI.say(t('cellar.look'), {});
        } else if (c === 'dig') {
          r.energy--; const gain = r.catFedDay === r.day ? 2 : 1; r.dig = Math.min(DIG_NEED, r.dig + gain); UI.setHud();
          Audio.hit();
          await UI.say(r.dig >= DIG_NEED ? t('dig.done') : t('dig.step', { p: r.dig, max: DIG_NEED }), {});
        } else if (c === 'tunnel') {
          const ok = await UI.confirm(t('tunnel.confirm'), t('tunnel.yes'), t('tunnel.no'), {});
          if (ok) return G.doublesInside(r).length ? 'tunnel_bad' : 'tunnel';
        } else if (c.startsWith('unlock:')) {
          const g = r.guests[c.slice(7)]; g.locked = false; g.room = 'living';
          Audio.door();
          await UI.say(t('unlock.msg', { name: g.name }), {});
        } else if (c === 'radio') { await radio(r); }
        else if (c === 'prophecy') { await prophecy(r); }
        else if (c === 'lock' && r.sel && r.sel !== 'self') {
          const g = r.guests[r.sel];
          g.locked = true; g.room = 'cellar'; setSel(r, null); r.sel = null; Audio.shut();
          await UI.say(t('lock.msg', { name: g.name }), { cls: 'sad' });
        } else if (c === 'expel' && r.sel && r.sel !== 'self') {
          const g = r.guests[r.sel];
          if (await expel(r, g)) { r.sel = null; view = 'talk'; }
        } else if (c === 'shoot' && r.sel && r.sel !== 'self') {
          const g = r.guests[r.sel];
          const res = await shoot(r, g);
          if (res) G.Closeup.hide();
          if (res === 'blood') return 'blood';
          if (res) { r.sel = null; view = 'talk'; }
        }
      }
      G.Closeup.hide();
      r.phase = 'sleep';
      return null;
    },
  };
})();
