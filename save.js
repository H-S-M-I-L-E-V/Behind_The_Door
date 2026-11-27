/* save.js — localStorage (ավարտներ, ձայն, ընթացիկ խաղ) */
(function () {
  const G = (window.G = window.G || {});
  const K = 'dran_hetevum_v1';

  function read() {
    try { return JSON.parse(localStorage.getItem(K)) || {}; } catch (e) { return {}; }
  }
  function write(o) {
    try { localStorage.setItem(K, JSON.stringify(o)); } catch (e) { /* private mode */ }
  }
  G.Save = {
    get(key, def) { const o = read(); return key in o ? o[key] : def; },
    set(key, val) { const o = read(); o[key] = val; write(o); },
    unlockEnding(id) {
      const list = this.get('endings', []);
      if (!list.includes(id)) { list.push(id); this.set('endings', list); }
    },
    endings() { return this.get('endings', []); },
    saveRun(run) { this.set('run', run); },
    loadRun() { return this.get('run', null); },
    clearRun() { const o = read(); delete o.run; write(o); },
    hasRun() { return !!this.get('run', null); },
  };
})();
