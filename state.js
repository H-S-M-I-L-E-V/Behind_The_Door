/* state.js — նոր խաղի ստեղծում՝ հյուրեր, նշաններ, նշագրեր */
(function () {
  const G = (window.G = window.G || {});

  function genMarks(kind, traitIds, fixed, isDuo) {
    const m = {};
    const pYes = kind === 'double' ? 0.82 : 0.18;
    traitIds.forEach((id) => (m[id] = G.chance(pYes)));
    if (isDuo) traitIds.forEach((id) => (m[id] = false));
    else if (kind === 'double') {
      while (traitIds.filter((id) => m[id]).length < 3) m[G.pick(traitIds)] = true;
    } else {
      const cap = fixed === 'human' ? 1 : 2;
      let on = traitIds.filter((id) => m[id]);
      while (on.length > cap) { m[G.pick(on)] = false; on = traitIds.filter((id) => m[id]); }
    }
    return m;
  }

  function makeGuest(data, kind, traitIds) {
    const isDuo = data.id === 'duo';
    const slip = [0, 1, 2, 3].map(() => G.chance(kind === 'double' ? 0.55 : 0.12));
    if (kind === 'double' && !slip.some(Boolean)) slip[G.rint(0, 3)] = true;
    if (data.fixed === 'human') slip.fill(false);
    return {
      id: data.id, kind,
      weight: data.weight || 1,
      sprite: G.pick(data.sprites),
      inside: false, dead: false, refused: false, fled: false, locked: false, expelled: false, refusedDay: 0, room: 'living',
      slip, marks: genMarks(kind, traitIds, data.fixed, isDuo),
      asked: {}, notes: [], talkIdx: 0, explainedDay: 0, exam: {}, examined: false,
    };
  }

  G.bindGuest = function (g) {
    delete g.name;
    Object.defineProperty(g, 'name', { get: () => G.guestData(g.id).name, enumerable: false, configurable: true });
    return g;
  };

  G.newRun = function () {
    const traits = G.shuffle(G.TRAITS).slice(0, G.DAYS).map((t) => t.id);
    // Կրկնակների քանակը՝ Մարիանա (միշտ) + 2-3 պատահական => 3-4 ընդհանուր
    const randomPool = G.GUESTS.filter((g) => !g.fixed).map((g) => g.id);
    const extraDoubles = G.shuffle(randomPool).slice(0, G.rint(2, 3));
    const guests = {};
    G.GUESTS.forEach((d) => {
      let kind = d.fixed || (extraDoubles.includes(d.id) ? 'double' : 'human');
      guests[d.id] = makeGuest(d, kind, traits);
    });
    guests.duo = makeGuest(G.DUO, 'human', traits);
    Object.values(guests).forEach(G.bindGuest);

    // Ժամանակացույց
    const regular = G.shuffle(G.GUESTS.map((g) => g.id));
    // արդարություն՝ առաջին գիշերվա 2 հյուրը երկուսն էլ Կրկնակ չլինեն
    if (regular.length > 2 && guests[regular[0]].kind === 'double' && guests[regular[1]].kind === 'double') {
      const hi = regular.findIndex((id, i) => i >= 2 && guests[id].kind === 'human');
      if (hi > 0) [regular[1], regular[hi]] = [regular[hi], regular[1]];
    }
    const arrivals = [];
    G.SCHEDULE_SHAPE.forEach((shape) => {
      const night = [];
      if (typeof shape === 'string') {
        const parts = shape.split('+');
        parts.forEach((p) => {
          if (/^\d+$/.test(p)) for (let i = 0; i < +p; i++) night.push(regular.shift());
          else night.push(p);
        });
      } else for (let i = 0; i < shape; i++) night.push(regular.shift());
      arrivals.push(G.shuffle(night.filter(Boolean)));
    });
    // duo/trio — հաջորդականությամբ՝ trio-ն միշտ վերջում
    arrivals.forEach((n, i) => {
      const t = n.indexOf('trio');
      if (t >= 0) { n.splice(t, 1); n.push('trio'); }
    });

    // որսորդ/ծես — հատուկ իրադարձություններ
    Object.keys(G.EXTRA_EVENTS).forEach((k) => arrivals[+k].push(...G.EXTRA_EVENTS[k]));

    return {
      v: 4, day: 1, phase: 'news',
      loc: 'living', items: { tobacco: 0 }, selfClean: {}, cat: false, dig: 0, catFedDay: 0, fedDay: 0, mushBonus: 0,
      radioDay: 0, prophDay: 0, prophSeen: [], hallDay: 0, cellarDeaths: 0,
      traits, known: [],
      guests, arrivals,
      doorQueue: null, doorIdx: 0,
      energy: 0, dayStarted: false, teaToday: 0,
      money: 20,
      killedHumans: 0, killedDoubles: 0, humansFrozen: 0, nightKills: 0, tanDrunk: 0,
      selfMarks: (() => { const m = {}; traits.forEach((t) => (m[t] = G.chance(0.17))); return m; })(),
      selfNotes: [],
      sel: null, log: [],
    };
  };

  /* Հին պահպանումների համար՝ նոր դաշտեր */
  G.patchRun = function (r) {
    if (!r || (r.v || 0) < 4) return null; // հին (7-օրյա) պահպանումը չի համապատասխանում
    const d = { loc: 'living', items: { tobacco: 0 }, selfClean: {}, cat: false, dig: 0, catFedDay: 0, fedDay: 0, mushBonus: 0, radioDay: 0, prophDay: 0, prophSeen: [], hallDay: 0, cellarDeaths: 0 };
    for (const k in d) if (!(k in r)) r[k] = d[k];
    Object.values(r.guests).forEach((g) => { if (!('locked' in g)) g.locked = false; if (!('expelled' in g)) g.expelled = false; if (!('refusedDay' in g)) g.refusedDay = 0; if (!g.room) g.room = 'living'; G.bindGuest(g); });
    r.arrivals.forEach((n, i) => { if (G.EXTRA_EVENTS[i]) G.EXTRA_EVENTS[i].forEach((x) => { if (!n.includes(x)) n.push(x); }); });
    return r;
  };

  /* Օգնական հաշվարկներ */
  G.free = (r) => G.inside(r).filter((g) => !g.locked);
  G.inside = (r) => Object.values(r.guests).filter((g) => g.inside && !g.dead && !g.fled);
  G.humansInside = (r) => G.inside(r).filter((g) => g.kind === 'human');
  G.doublesInside = (r) => G.inside(r).filter((g) => g.kind === 'double');
  G.peopleCount = (list) => list.reduce((s, g) => s + g.weight, 0);
})();
