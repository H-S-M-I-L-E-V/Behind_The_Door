/* dialog.js — հերոսի սեփական, լիարժեք չափի պատուհան (G.HeroDialog.open(run, guest))
   Պատուհանում՝ ՄԻԱՅՆ՝ (ա) խոսակցություն այս հերոսի հետ, (բ) հարցերի կոճակներ, (գ) ստուգման կոճակներ։
   • Յուրաքանչյուր հերոս ունի իր տողերը, հարցերն ու ստուգումները (lang-xx.js → convo.g.<id>, guests.<id>.ex)։
   • Չափը ՀՍՏԱԿ է (CSS-ում), տեքստը երբեք չի փոխում պատուհանի չափը՝ երկար տեքստը ոլորվում է ներսում։
   • Նույն հարցը/ստուգումը նույն օրը կրկին չի աշխատում՝ կոճակը մոխրագույն է, պատասխանը պահվում է (g.cv)։
   • Ստուգման անիմացիան < 1.5 վ է և բաց թողնվում է սեղմումով / Enter / Space։ Esc՝ փակում է պատուհանը։ */
(function () {
  const G = (window.G = window.G || {});
  const t = (k, v) => G.t(k, v);
  let S = null; // ակտիվ սեսիա

  const reduced = () => !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  const SCAN_MS = () => (reduced() ? 300 : 1300);

  /* այս հերոսի այսօրվա խոսակցության վիճակը (պահվում է խաղի հետ) */
  function cvOf(r, g) {
    if (!g.cv || g.cv.day !== r.day) g.cv = { day: r.day, log: [], done: {}, topic: null };
    return g.cv;
  }

  function scrollDown() { if (S) S.el.log.scrollTop = S.el.log.scrollHeight; }

  /* տպագրման էֆեկտ (արագությունը՝ Կարգավորումներից), բաց է թողնվում սեղմումով */
  function type(el, text) {
    return new Promise((res) => {
      const spd = G.speed();
      if (spd === 0) { el.textContent = text; scrollDown(); res(); return; }
      const chars = Array.from(text);
      let i = 0, iv = null;
      const done = () => { clearInterval(iv); el.textContent = text; if (S) S.skip = null; scrollDown(); res(); };
      iv = setInterval(() => {
        i += 1 + (chars.length > 120 ? 1 : 0);
        el.textContent = chars.slice(0, i).join('');
        if (i % 3 === 0 && G.Audio.blip) G.Audio.blip();
        scrollDown();
        if (i >= chars.length) done();
      }, spd);
      if (S) S.skip = done;
    });
  }

  /* close-up կտավները (անիմացված) */
  function startCanvasLoop() {
    if (S.raf) return;
    let last = 0;
    const loop = (now) => {
      if (!S) return;
      if (now - last > 50) {
        last = now;
        S.canvases.forEach((cv) => { try { G.Closeup.draw(cv.ctx, cv.id, now - cv.t0, cv.yes); } catch (e) { /* stub */ } });
      }
      S.raf = requestAnimationFrame(loop);
    };
    S.raf = requestAnimationFrame(loop);
  }

  function makeNode(e) {
    const g = S.g;
    const wrap = G.el('div', { class: 'hd-m ' + e.w });
    let textEl;
    if (e.w === 'h') {
      const src = G.portraitFor(g.name) || g.sprite;
      wrap.append(G.el('img', { class: 'hd-mini', src, alt: '' }));
      textEl = G.el('div', { class: 'hd-t' });
      wrap.append(textEl);
    } else if (e.w === 'c') {
      const cv = G.el('canvas', { class: 'hd-cu', width: 200, height: 120 });
      wrap.append(cv);
      wrap.append(G.el('div', { class: 'hd-cap' }, e.cap || ''));
      textEl = G.el('div', { class: 'hd-t' });
      wrap.append(textEl);
      S.canvases.push({ ctx: cv.getContext('2d'), id: e.tid, yes: !!e.yes, t0: performance.now() });
      startCanvasLoop();
    } else {
      textEl = G.el('div', { class: 'hd-t' });
      wrap.append(textEl);
    }
    return { wrap, textEl };
  }

  /* ավելացնել տող խոսակցությանը (animate=true՝ տպվում է) */
  async function addEntry(e, animate) {
    const s = S;
    s.cv.log.push(e);
    if (s.cv.log.length > 60) s.cv.log.shift();
    const { wrap, textEl } = makeNode(e);
    s.el.log.append(wrap);
    scrollDown();
    if (animate && (e.w === 'h' || e.w === 'n')) await type(textEl, e.text); else textEl.textContent = e.text;
    scrollDown();
  }

  /* ստուգման անիմացիա՝ սկաներ, խոշորացույց, կայծեր, դրոշմ, ռեակցիա (< 1.5 վ, բաց թողնվող) */
  function playScan(yes) {
    return new Promise((res) => {
      const s = S, a = s.el.anim, dur = SCAN_MS();
      const src = G.portraitFor(s.g.name) || s.g.sprite;
      a.innerHTML = '';
      a.className = 'hd-anim' + (yes ? ' yes' : '');
      a.append(
        G.el('div', { class: 'hd-scan' },
          G.el('div', { class: 'hd-scan-por' }, G.el('img', { src, alt: '' }), G.el('i', { class: 'bar' }), G.el('span', { class: 'mag' }, '🔍'),
            G.el('span', { class: 'spark s1' }, '✨'), G.el('span', { class: 'spark s2' }, '✨'), G.el('span', { class: 'spark s3' }, '⭐')),
          G.el('div', { class: 'hd-stamp' }, yes ? '❗' : '✔'),
          G.el('div', { class: 'hd-react' }, yes ? '😳' : '😌'),
          G.el('div', { class: 'hd-scan-t' }, t('hd.scan')),
          G.el('small', { class: 'hd-scan-skip' }, t('hd.skip'))));
      a.hidden = false;
      let finished = false, t1 = null, t2 = null;
      const fin = () => {
        if (finished) return; finished = true;
        clearTimeout(t1); clearTimeout(t2);
        a.hidden = true; a.innerHTML = ''; a.onclick = null;
        if (S === s) s.skip = null;
        res();
      };
      s.skip = fin; a.onclick = fin;
      requestAnimationFrame(() => a.classList.add('run'));
      t1 = setTimeout(() => a.classList.add('done'), Math.round(dur * 0.66));
      t2 = setTimeout(fin, dur);
      if (G.Audio.heartbeat) G.Audio.heartbeat();
    });
  }

  /* ---------- կոճակներ ---------- */
  function buttonsFor() {
    const { r, g, cv } = S;
    const out = r.energy <= 0;
    const groups = [];
    if (S.view === 'signs') {
      const sb = r.known.map(G.traitById).map((tr) => {
        const p = G.partById(tr.part), done = !!g.exam[tr.id];
        return { id: 'sign:' + tr.id, label: p.icon + ' ' + tr.title, sub: done ? t('inspect.checked') : '−1 ⚡', disabled: out || done, cls: done ? 'done' : '' };
      });
      groups.push({ title: t('inspect.title'), buttons: sb.concat([{ id: 'sback', label: t('b.back') }]) });
      return groups;
    }
    const roots = t('convo.root'), fol = t('convo.follow');
    const qb = cv.topic === null
      ? roots.map((l, i) => { const d = !!cv.done['t' + i]; return { id: 'topic:' + i, label: l, sub: d ? t('hd.asked') : '', disabled: d, cls: d ? 'done' : '' }; })
      : fol.map((l, j) => { const d = !!cv.done['t' + cv.topic + 'f' + j]; return { id: 'f:' + j, label: l, sub: d ? t('hd.asked') : '', disabled: d, cls: d ? 'done' : '' }; }).concat([{ id: 'another', label: t('convo.another') }]);
    groups.push({ title: t('hd.questions'), buttons: qb });
    const exDone = g.explainedDay === r.day;
    groups.push({ title: t('m.checkGrp'), buttons: [
      { id: 'inspect', label: t('inspect.btn'), sub: r.known.length ? t('inspect.sub') : t('inspect.none'), cls: 'good', disabled: out || !r.known.length },
      { id: 'explain', label: t('b.explain'), sub: exDone ? t('hd.asked') : '', disabled: exDone, cls: exDone ? 'done' : '' },
    ] });
    return groups;
  }

  function renderActs() {
    if (!S) return;
    const box = S.el.acts; box.innerHTML = '';
    S.map = {};
    let n = 0;
    buttonsFor().forEach((gr) => {
      const wrap = G.el('div', { class: 'grp' });
      if (gr.title) wrap.append(G.el('div', { class: 'grp-t' }, gr.title));
      const row = G.el('div', { class: 'row' });
      gr.buttons.forEach((b) => {
        let badge = null;
        if (!b.disabled) { n++; if (n <= 9) { S.map[n] = b.id; badge = G.el('i', { class: 'k' }, String(n)); } }
        row.append(G.el('button', { class: 'btn' + (b.cls ? ' ' + b.cls : ''), disabled: b.disabled ? 'disabled' : false, 'data-id': b.id, onclick: () => act(b.id) },
          badge, G.el('span', { class: 'lb' }, b.label), b.sub ? G.el('small', {}, b.sub) : null));
      });
      wrap.append(row);
      box.append(wrap);
    });
    box.classList.remove('busy');
  }

  /* ---------- գործողություններ ---------- */
  async function act(id) {
    const s = S;
    if (!s || s.busy) return;
    s.busy = true; s.el.acts.classList.add('busy');
    const { r, g, cv } = s;
    try {
      if (id.startsWith('topic:')) {
        const i = +id.slice(6), key = 't' + i;
        if (cv.done[key]) return;                       // նույն հարցը նույն օրը կրկին չի աշխատում
        const T = t('convo.g.' + g.id)[i];
        const useD = g.kind === 'double' && T.d && G.chance(0.55);
        cv.done[key] = true; cv.topic = i;
        await addEntry({ w: 'p', text: t('convo.root')[i] });
        if (S !== s) return;
        await addEntry({ w: 'h', text: useD ? T.d : T.h }, true);
      } else if (id.startsWith('f:')) {
        const j = +id.slice(2), key = 't' + cv.topic + 'f' + j;
        if (cv.topic === null || cv.done[key]) return;
        const T = t('convo.g.' + g.id)[cv.topic];
        const line = g.kind === 'double' && G.chance(0.5) ? G.pick(t('convo.dfollow')) : T.f[j];
        cv.done[key] = true; cv.topic = null;
        await addEntry({ w: 'p', text: t('convo.follow')[j] });
        if (S !== s) return;
        await addEntry({ w: 'h', text: line }, true);
      } else if (id === 'another') {
        cv.topic = null; G.Audio.back && G.Audio.back();
      } else if (id === 'inspect') {
        s.view = 'signs'; G.Audio.blip && G.Audio.blip();
      } else if (id === 'sback') {
        s.view = 'talk'; G.Audio.back && G.Audio.back();
      } else if (id === 'explain') {
        if (g.explainedDay === r.day) return;
        g.explainedDay = r.day;
        const data = G.guestData(g.id);
        const useD = g.kind === 'double' && data.ex.d && G.chance(0.8);
        await addEntry({ w: 'p', text: t('b.explain') });
        if (S !== s) return;
        await addEntry({ w: 'h', text: useD ? data.ex.d : data.ex.h }, true);
      } else if (id.startsWith('sign:')) {
        const tid = id.slice(5);
        if (g.exam[tid] || r.energy <= 0) return;       // նույն նշանը կրկին չի ստուգվում
        const tr = G.traitById(tid), p = G.partById(tr.part);
        r.energy--; G.UI.setHud();
        const yes = !!g.marks[tid];
        g.exam[tid] = true; g.examined = true;
        const obs = p.icon + ' ' + tr.title + ': ' + (yes ? tr.yes : tr.no);
        g.notes.push({ day: r.day, part: tr.part, text: obs, hit: yes });
        s.view = 'talk';
        G.Save.saveRun(r);
        await playScan(yes);                            // արդյունքն արդեն գրանցված է, եթե պատուհանը փակվի էլ
        if (S !== s) return;
        await addEntry({ w: 'c', tid, yes, cap: p.icon + ' ' + p.name + ' · ' + tr.title, text: obs });
        if (S !== s) return;
        await addEntry({ w: 'n', text: t('inspect.look') }, true);
      }
    } finally {
      if (S === s) { G.Save.saveRun(r); s.busy = false; renderActs(); }
    }
  }

  /* ---------- բացել / փակել ---------- */
  function open(r, g) {
    if (S) close();
    const cv = cvOf(r, g);
    const root = G.el('div', { id: 'hd', class: 'hd', role: 'dialog', 'aria-modal': 'true', 'aria-label': t('hd.aria', { name: g.name }) });
    const por = G.el('img', { class: 'hd-por', src: G.portraitFor(g.name) || g.sprite, alt: '' });
    const x = G.el('button', { class: 'hd-x icon', title: t('hd.close'), 'aria-label': t('hd.close'), onclick: () => close() }, '✕');
    const log = G.el('div', { class: 'hd-log' });
    const acts = G.el('div', { class: 'hd-acts' });
    const anim = G.el('div', { class: 'hd-anim', hidden: 'hidden' });
    const box = G.el('div', { class: 'hd-box' },
      G.el('header', { class: 'hd-head' }, por, G.el('b', { class: 'hd-name' }, g.name), x),
      log, acts, anim);
    root.append(box);
    root.addEventListener('pointerdown', (e) => { if (e.target === root) close(); });
    G.$('#app').append(root);
    let resolve;
    const done = new Promise((res) => (resolve = res));
    S = { r, g, cv, view: 'talk', busy: false, skip: null, map: {}, canvases: [], raf: 0, resolve, el: { root, log, acts, anim } };
    // վերջին խոսակցությունը՝ անմիջապես
    const old = cv.log.slice(); cv.log.length = 0;
    old.forEach((e) => { const n = makeNode(e); S.cv.log.push(e); log.append(n.wrap); n.textEl.textContent = e.text; });
    scrollDown();
    renderActs();
    log.addEventListener('click', () => { if (S && S.skip) S.skip(); });
    const first = !old.length;
    if (first) { S.busy = true; acts.classList.add('busy'); const s = S; addEntry({ w: 'n', text: t('convo.open', { name: g.name }) }, true).then(() => { if (S === s) { s.busy = false; renderActs(); } }); }
    G.Audio.blip && G.Audio.blip();
    return done;
  }

  function close() {
    if (!S) return;
    const s = S; S = null;
    if (s.skip) { try { s.skip(); } catch (e) { /* ignore */ } }
    cancelAnimationFrame(s.raf);
    s.el.root.remove();
    G.Audio.back && G.Audio.back();
    s.resolve();
  }

  /* Enter / Space՝ բաց թողնել տպագրությունը/անիմացիան, 1-9՝ կոճակներ (Esc-ը UI-ում է՝ փակում է վերևի պատուհանը) */
  document.addEventListener('keydown', (e) => {
    if (!S || G.$('#modal:not(.hidden)')) return;
    if ((e.key === 'Enter' || e.key === ' ') && S.skip) { e.preventDefault(); S.skip(); return; }
    if (/^[1-9]$/.test(e.key) && !S.busy && S.map[e.key]) { e.preventDefault(); act(S.map[e.key]); }
  });

  G.HeroDialog = { open, close, isOpen: () => !!S };
})();
