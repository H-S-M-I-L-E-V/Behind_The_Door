/* ui.js — տեքստային պատուհան, կոճակներ, HUD, մոդալ, կարգավորումներ */
(function () {
  const G = (window.G = window.G || {});
  const t = (k, v) => G.t(k, v);
  let typing = null;
  let pending = null;
  let toastT = null;

  function say(text, opts) {
    opts = opts || {};
    const sp = G.$('#speaker'), tx = G.$('#text');
    sp.textContent = opts.speaker || '';
    sp.className = opts.speaker ? 'speaker on' : 'speaker';
    const pt = G.$('#portrait'), src = opts.speaker ? G.portraitFor(opts.speaker) : null;
    if (pt) { if (src) { if (pt.getAttribute('src') !== src) pt.src = src; pt.hidden = false; } else pt.hidden = true; }
    tx.className = opts.cls || '';
    return new Promise((res) => {
      if (typing) typing.finish();
      const spd = opts.speed != null ? opts.speed : G.speed();
      if (opts.instant || spd === 0) { tx.textContent = text; res(); return; }
      tx.textContent = ''; if (tx.parentElement) tx.parentElement.scrollTop = 0;
      let i = 0;
      const chars = Array.from(text);
      const iv = setInterval(() => {
        i += 1 + (chars.length > 120 ? 1 : 0);
        tx.textContent = chars.slice(0, i).join('');
        const dt = tx.parentElement; if (dt) dt.scrollTop = dt.scrollHeight;
        if (i % 3 === 0 && !opts.mute) G.Audio.blip && G.Audio.blip();
        if (i >= chars.length) finish();
      }, spd);
      function finish() {
        if (!typing || typing.iv !== iv) return;
        clearInterval(iv); typing = null;
        tx.textContent = text;
        res();
      }
      typing = { iv, finish: () => { clearInterval(iv); typing = null; tx.textContent = text; res(); } };
    });
  }

  function render(groups) {
    const box = G.$('#actions');
    box.innerHTML = '';
    let n = 0;
    const map = {};
    const ids = {};
    groups.forEach((gr) => {
      const wrap = G.el('div', { class: 'grp' + (gr.cls ? ' ' + gr.cls : '') });
      if (gr.title) wrap.append(G.el('div', { class: 'grp-t' }, gr.title));
      const row = G.el('div', { class: 'row' });
      gr.buttons.forEach((b) => {
        let badge = null;
        if (!b.disabled) ids[b.id] = true;
        if (!b.disabled) { n++; if (n <= 9) { map[n] = b.id; badge = G.el('i', { class: 'k' }, String(n)); } }
        const btn = G.el('button', {
          class: 'btn' + (b.cls ? ' ' + b.cls : ''), disabled: b.disabled ? 'disabled' : false,
          onclick: () => resolve(b.id),
        }, badge, G.el('span', { class: 'lb' }, b.label), b.sub ? G.el('small', {}, b.sub) : null);
        row.append(btn);
      });
      wrap.append(row);
      box.append(wrap);
    });
    render.lastIds = ids;
    return map;
  }

  function resolve(id) {
    if (!pending) return;
    const p = pending; pending = null;
    G.$('#actions').classList.add('busy');
    if (typing) typing.finish();
    p.res(id);
  }

  function choose(opts) {
    const groups = opts.length && opts[0].buttons ? opts : [{ buttons: opts }];
    return new Promise((res) => {
      const map = render(groups);
      G.$('#actions').classList.remove('busy');
      pending = { res, map, ids: render.lastIds };
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const m = G.$('#modal:not(.hidden)');
      if (m) { const bs = G.$$('#mBtns .btn'); const b = bs.find((x) => ['ok', 'n', 'back'].includes(x.getAttribute('data-id'))) || bs[bs.length - 1]; if (b) b.click(); return; }
      if (G.HeroDialog && G.HeroDialog.isOpen()) { e.preventDefault(); G.HeroDialog.close(); return; }
    }
    if (!pending || G.$('#modal:not(.hidden)')) return;
    if (/^[1-9]$/.test(e.key) && pending.map[e.key]) resolve(pending.map[e.key]);
    else if ((e.key === 'Enter' || e.key === ' ') && Object.keys(pending.map).length === 1) { e.preventDefault(); resolve(pending.map[1]); }
  });

  G.UI = {
    say,
    choose,
    resolveChoice(id) { if (pending && pending.ids && pending.ids[id]) resolve(id); },
    hasPending: () => !!pending,
    async tell(text, opts) {
      await say(text, opts);
      await choose([{ id: 'ok', label: (opts && opts.next) || t('ui.cont'), cls: 'primary' }]);
      G.Audio.back && G.Audio.back();
    },
    async confirm(text, yes, no, opts) {
      await say(text, opts);
      const c = await choose([{ id: 'y', label: yes || t('ui.yes'), cls: 'bad' }, { id: 'n', label: no || t('ui.no') }]);
      return c === 'y';
    },
    clearActions() { G.$('#actions').innerHTML = ''; pending = null; },
    setNotes(title, lines) {
      const n = G.$('#notes');
      n.innerHTML = '';
      if (!lines || !lines.length) { n.className = ''; return; }
      n.className = 'on';
      if (title) n.append(G.el('div', { class: 'nt' }, title));
      lines.forEach((l) => n.append(G.el('div', { class: 'nl ' + (l.cls || '') }, l.icon ? G.el('b', {}, l.icon + ' ') : null, l.text)));
    },
    banner(text, ms) {
      const b = G.$('#banner');
      b.textContent = text; b.className = 'on';
      return G.sleep(ms || 1600).then(() => { b.className = ''; });
    },
    show(id) {
      G.$$('.screen').forEach((s) => s.classList.toggle('active', s.id === id));
      const tt = G.$('#toast'); if (tt) tt.className = '';
      if (id === 'screen-game' && G.Scene && G.Scene.resize) setTimeout(G.Scene.resize, 0);
    },
    toast(text) {
      const el = G.$('#toast'); el.textContent = text; el.className = 'on';
      clearTimeout(toastT); toastT = setTimeout(() => (el.className = ''), 2200);
    },
    setHud() {
      const r = G.run; if (!r) return;
      G.$('#hudPhase').textContent = t('phase.' + r.phase);
      const e = G.$('#hudEnergy'); e.innerHTML = '';
      const max = Math.max(G.BASE_ENERGY, r.energy);
      for (let i = 0; i < max; i++) e.append(G.el('i', { class: 'pip' + (i < r.energy ? ' on' : '') }));
      G.$('#hudMoney').textContent = t('hud.money', { n: r.money });
      G.$('#hudInside').textContent = '🏠 ' + G.peopleCount(G.inside(r));
      G.$('#btnMute').textContent = G.Audio.isMuted() ? '🔇' : '🔊';
      G.UI.renderSigns();
    },
    renderSigns() {
      const r = G.run, box = G.$('#signs'); if (!box) return;
      if (!r || !r.known.length) { box.hidden = true; return; }
      box.hidden = false; box.title = t('signs.tip'); box.innerHTML = '';
      box.append(G.el('span', { class: 'sl' }, t('signs.label')));
      r.known.slice(-4).reverse().forEach((id) => { const tr = G.traitById(id), p = G.partById(tr.part); box.append(G.el('span', { class: 'sg' }, p.icon + ' ' + tr.title)); });
      if (r.known.length > 4) box.append(G.el('span', { class: 'sg more' }, '+' + (r.known.length - 4)));
    },
    modal(title, bodyNode, buttons) {
      return new Promise((res) => {
        G.$('#mTitle').textContent = title;
        const b = G.$('#mBody'); b.innerHTML = '';
        if (typeof bodyNode === 'string') b.innerHTML = bodyNode; else if (bodyNode) b.append(bodyNode);
        const bt = G.$('#mBtns'); bt.innerHTML = '';
        (buttons || [{ id: 'ok', label: t('ui.close') }]).forEach((x) => bt.append(G.el('button', { class: 'btn ' + (x.cls || ''), 'data-id': x.id, onclick: () => { G.$('#modal').classList.add('hidden'); res(x.id); } }, x.label)));
        G.$('#modal').classList.remove('hidden');
      });
    },
    journal() {
      const r = G.run;
      const box = G.el('div', { class: 'journal' });
      box.append(G.el('h3', {}, t('j.known')));
      if (!r || !r.known.length) box.append(G.el('p', { class: 'dim' }, t('j.none')));
      else r.known.forEach((id, i) => {
        const tr = G.traitById(id); const p = G.partById(tr.part);
        box.append(G.el('div', { class: 'jr' }, G.el('b', {}, t('j.dayLabel', { n: i + 1, icon: p.icon, part: p.name })), tr.title + '. ', G.el('span', { class: 'dim' }, tr.news)));
      });
      if (r) {
        box.append(G.el('h3', {}, t('j.guests')));
        const list = Object.values(r.guests).filter((g) => (g.notes.length || Object.keys(g.asked).length) && !g.dead && !g.fled && !g.refused);
        if (!list.length) box.append(G.el('p', { class: 'dim' }, t('j.noNotes')));
        list.forEach((g) => {
          box.append(G.el('h4', {}, g.name + (g.inside ? t('j.inside') : '')));
          G.QUESTIONS.forEach((q, i) => { if (g.asked[i]) box.append(G.el('div', { class: 'jr n' }, '💬 ' + g.asked[i])); });
          g.notes.slice(-14).forEach((n) => box.append(G.el('div', { class: 'jr n ' + (n.hit ? 'hit' : '') }, (n.hit ? '⚠ ' : '· ') + n.text)));
        });
        if (r.selfNotes.length) {
          box.append(G.el('h4', {}, t('j.you')));
          r.selfNotes.slice(-8).forEach((n) => box.append(G.el('div', { class: 'jr n ' + (n.hit ? 'hit' : '') }, (n.hit ? '⚠ ' : '· ') + n.text)));
        }
      }
      return G.UI.modal(t('j.title'), box, [{ id: 'ok', label: t('ui.close'), cls: 'primary' }]);
    },
    howto() {
      return G.UI.modal(t('how.title'), t('how.body', { days: G.DAYS }), [{ id: 'ok', label: t('how.ok'), cls: 'primary' }]);
    },
    /* կարգավորումներ՝ լեզու, ձայն, տեքստի արագություն */
    settings() {
      const body = G.el('div', { class: 'settings' });
      function build() {
        body.innerHTML = '';
        G.$('#mTitle').textContent = t('set.title');
        body.append(G.el('h4', {}, '🔠 ' + t('set.size')));
        const zr = G.el('div', { class: 'opts' });
        ['normal', 'large'].forEach((k) => zr.append(G.el('button', { class: 'btn opt' + (G.Save.get('size', 'normal') === k ? ' primary' : ''), onclick: () => { G.Save.set('size', k); G.applySize(); build(); } }, t('set.size_' + k))));
        body.append(zr);
        body.append(G.el('h4', {}, '🌐 ' + t('set.lang')));
        const lr = G.el('div', { class: 'opts' });
        G.LANGS.forEach((l) => lr.append(G.el('button', { class: 'btn opt' + (G.lang() === l.code ? ' primary' : ''), onclick: () => { G.setLang(l.code); build(); } }, l.name)));
        body.append(lr);
        body.append(G.el('h4', {}, '🔊 ' + t('set.sound')));
        const sr = G.el('div', { class: 'opts' });
        [[false, 'set.on'], [true, 'set.off']].forEach(([m, k]) => sr.append(G.el('button', { class: 'btn opt' + (G.Audio.isMuted() === m ? ' primary' : ''), onclick: () => { G.Audio.setMuted(m); G.UI.setHud(); build(); } }, t(k))));
        body.append(sr);
        body.append(G.el('h4', {}, '⏩ ' + t('set.speed')));
        const tr = G.el('div', { class: 'opts' });
        Object.keys(G.SPEEDS).forEach((k) => tr.append(G.el('button', { class: 'btn opt' + (G.Save.get('speed', 'normal') === k ? ' primary' : ''), onclick: () => { G.Save.set('speed', k); build(); } }, t('set.speed_' + k))));
        body.append(tr);
      }
      build();
      return G.UI.modal(t('set.title'), body, [{ id: 'ok', label: t('ui.close'), cls: 'primary' }]);
    },
  };

  document.addEventListener('click', (e) => {
    if (typing && e.target.closest && e.target.closest('#dialog')) typing.finish();
  });
})();
