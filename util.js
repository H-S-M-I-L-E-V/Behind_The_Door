/* util.js — փոքր օգնական ֆունկցիաներ (DOM, պատահականություն, սպասում) */
(function () {
  const G = (window.G = window.G || {});
  G.$ = (s, r) => (r || document).querySelector(s);
  G.$$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  G.el = function (tag, attrs, ...kids) {
    const e = document.createElement(tag);
    for (const k in attrs || {}) {
      const v = attrs[k];
      if (k === 'class') e.className = v;
      else if (k === 'html') e.innerHTML = v;
      else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
      else if (v !== false && v != null) e.setAttribute(k, v);
    }
    kids.flat().forEach((c) => c != null && e.append(c.nodeType ? c : document.createTextNode(c)));
    return e;
  };
  G.rand = () => Math.random();
  G.rint = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  G.chance = (p) => Math.random() < p;
  G.pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  G.shuffle = (arr) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  G.clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  G.sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  G.clone = (o) => JSON.parse(JSON.stringify(o));
})();
