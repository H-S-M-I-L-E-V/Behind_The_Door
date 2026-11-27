/* screens.js — Գլխավոր էջ, ավարտի էկրան, ավարտների ցանկ, ձյան անիմացիա */
(function () {
  const G = (window.G = window.G || {});

  function snow(canvas) {
    const c = canvas.getContext('2d');
    let flakes = [], raf = null;
    function fit() { canvas.width = canvas.clientWidth || innerWidth; canvas.height = canvas.clientHeight || innerHeight; }
    function seed() { flakes = Array.from({ length: 120 }, () => ({ x: Math.random() * canvas.width, y: Math.random() * canvas.height, v: .4 + Math.random() * 1.3, s: Math.random() < .2 ? 3 : 2, d: Math.random() * 6 })); }
    function loop() {
      if (!canvas.offsetParent) { raf = requestAnimationFrame(loop); return; }
      if (canvas.width !== canvas.clientWidth) { fit(); seed(); }
      c.clearRect(0, 0, canvas.width, canvas.height);
      c.fillStyle = 'rgba(235,242,255,.8)';
      const t = performance.now() / 1000;
      flakes.forEach((f) => { f.y += f.v; f.x += Math.sin(t + f.d) * .4 + .5; if (f.y > canvas.height) { f.y = -4; f.x = Math.random() * canvas.width; } if (f.x > canvas.width) f.x = 0; c.fillRect(f.x | 0, f.y | 0, f.s, f.s); });
      raf = requestAnimationFrame(loop);
    }
    fit(); seed(); loop();
  }

  const HEROES = ['ashot.png', 'harut_chair.png', 'nune.png', 'mari.png', 'shamshyan.png', 'mariana.png', 'narek_broom.png', 'heno.png', 'syuzi.png', 'tigran.png', 'narek_b.png', 'vahagn.png'];

  const t = (k, v) => G.t(k, v);

  G.Screens = {
    initTitle() {
      snow(G.$('#titleSnow')); snow(G.$('#endSnow'));
      const row = G.$('#titleRow'); row.innerHTML = '';
      HEROES.forEach((h) => row.append(G.el('img', { src: h, alt: '' })));
      setInterval(() => {
        const imgs = G.$$('#titleRow img'); if (!imgs.length) return;
        imgs.forEach((i) => i.classList.remove('lit'));
        if (G.chance(0.5)) G.pick(imgs).classList.add('lit');
      }, 2600);
      this.renderMenu(); this.renderLangRow();
    },
    renderLangRow() {
      const row = G.$('#langRow'); if (!row) return; row.innerHTML = '';
      G.LANGS.forEach((l) => row.append(G.el('button', { class: 'btn opt' + (G.lang() === l.code ? ' primary' : ''), onclick: () => G.setLang(l.code) }, l.name)));
    },
    renderMenu() {
      const m = G.$('#menuBtns'); m.innerHTML = '';
      const add = (label, cls, fn) => m.append(G.el('button', { class: 'btn ' + cls, onclick: () => { G.Audio.init(); fn(); } }, label));
      if (G.Save.hasRun()) add(t('m.continue'), 'primary', () => G.Game.resume());
      add(G.Save.hasRun() ? t('m.new') : t('m.start'), G.Save.hasRun() ? '' : 'primary', async () => {
        if (G.Save.hasRun() && (await G.UI.modal(t('m.new'), t('m.newWarn'), [{ id: 'y', label: t('m.newYes'), cls: 'bad' }, { id: 'n', label: t('m.cancel') }])) !== 'y') return;
        G.Save.clearRun(); G.Game.start();
      });
      add(t('m.how'), '', () => G.UI.howto());
      add(t('m.heroes'), '', () => this.heroes());
      add(t('m.endings', { a: G.Save.endings().length, b: G.ENDING_COUNT }), '', () => this.gallery());
      add(t('m.settings'), '', () => G.UI.settings());
    },
    heroes() {
      // բոլոր հերոսները՝ ըստ sprite-ների (յուրաքանչյուր նկար = մեկ դեմք)
      const cards = [];
      G.GUESTS.forEach((g) => cards.push({ name: g.name, role: t('heroes.role_guest'), imgs: Array.from(new Set(g.sprites)) }));
      cards.push({ name: G.DUO.name, role: t('heroes.role_believers'), imgs: ['duo.png'] });
      cards.push({ name: t('volunteers.name'), role: t('heroes.role_volunteers'), imgs: ['trio.png'] });
      cards.push({ name: t('committee.abbr'), role: t('heroes.role_kchs'), imgs: ['trio.png'] });
      cards.push({ name: G.INTRUDER.name, role: t('heroes.role_hunter'), imgs: ['vahagn.png'] });
      cards.push({ name: G.HOST.name, role: t('heroes.role_host'), imgs: ['shamshyan.png'] });
      const total = cards.reduce((n, c) => n + c.imgs.length, 0);
      const box = G.el('div', {}, G.el('p', { class: 'dim' }, t('heroes.sub', { n: total })));
      const grid = G.el('div', { class: 'cast' });
      cards.forEach((c) => grid.append(G.el('div', { class: 'card' }, G.el('div', { class: 'imgs' }, c.imgs.map((i) => G.el('img', { src: i, alt: c.name }))), G.el('b', {}, c.name), G.el('small', {}, c.role))));
      box.append(grid);
      return G.UI.modal(t('heroes.title'), box);
    },
    gallery() {
      const got = G.Save.endings();
      const box = G.el('div', { class: 'gal' });
      Object.values(G.ENDINGS).sort((a, b) => a.n - b.n).forEach((e) => {
        const ok = got.includes(e.id);
        box.append(G.el('div', { class: 'g ' + (ok ? 'ok ' + (e.good ? 'good' : 'bad') : 'lock') }, G.el('b', {}, t('gal.n', { n: e.n })), ok ? G.ending(e.id).title : '???'));
      });
      return G.UI.modal(t('gal.title', { a: got.length, b: G.ENDING_COUNT }), box);
    },
    showEnd(id, r) {
      const e = G.ending(id);
      G.UI.show('screen-end');
      e.good ? G.Audio.good() : G.Audio.bad();
      const badge = G.$('#endBadge'); badge.textContent = t(e.good ? 'end.good' : 'end.bad') + ' · ' + e.n + '/' + G.ENDING_COUNT; badge.className = 'badge ' + (e.good ? 'good' : 'bad');
      G.$('#endTitle').textContent = e.title;
      const survivors = Object.values(r.guests).filter((g) => g.inside && !g.dead && !g.fled);
      const art = G.$('#endArt'); art.innerHTML = '';
      if (id === 'alone' || id === 'hunter') art.append(G.el('img', { src: 'vahagn.png' }));
      else if (id === 'ritual') art.append(G.el('img', { src: 'duo.png' }));
      else if (id === 'evac' || id === 'evac_bad' || id === 'recruit') art.append(G.el('img', { src: 'trio.png' }));
      else if (id === 'frozen') { /* դատարկ */ }
      else survivors.forEach((g) => art.append(G.el('img', { src: g.sprite, class: survivors.length > 3 ? 'small' : (id === 'overrun' ? 'dark' : '') })));
      const txt = G.$('#endText'); txt.innerHTML = '';
      e.text.forEach((p) => txt.append(G.el('p', {}, p)));
      const sv = G.$('#endSurv'); sv.innerHTML = '';
      const humans = survivors.filter((g) => g.kind === 'human');
      if (['spring', 'warm', 'evac', 'tunnel'].includes(id)) humans.forEach((g) => sv.append(G.el('div', {}, '• ' + G.guestData(g.id).end)));
      else if (id === 'fake' || id === 'tunnel_bad') {
        humans.forEach((g) => sv.append(G.el('div', {}, '• ' + G.guestData(g.id).end)));
        survivors.filter((g) => g.kind === 'double').forEach((g) => sv.append(G.el('div', {}, '• ' + t('end.fakeLine', { name: g.name }))));
      }
      const st = G.$('#endStats'); st.innerHTML = '';
      [
        t('st.day', { n: Math.min(r.day, G.DAYS), max: G.DAYS }),
        t('st.alive', { n: G.peopleCount(humans) }),
        t('st.killedH', { n: r.killedHumans }), t('st.killedD', { n: r.killedDoubles }),
        t('st.lost', { n: r.humansFrozen }), t('st.night', { n: r.nightKills }),
        t('st.tan', { n: r.tanDrunk }),
      ].forEach((c) => st.append(G.el('span', { class: 'chip' }, c)));
      const b = G.$('#endBtns'); b.innerHTML = '';
      b.append(G.el('button', { class: 'btn primary', onclick: () => { G.Save.clearRun(); location.reload(); } }, t('end.again')));
      b.append(G.el('button', { class: 'btn', onclick: () => G.Screens.gallery() }, t('m.endings', { a: G.Save.endings().length, b: G.ENDING_COUNT })));
    },
  };
})();
