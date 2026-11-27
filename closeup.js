/* closeup.js — «Զննել»-ի ժամանակ նշանի մոտիկ (close-up) պատկերը (pixel-art, անիմացված)
   Խաղացողը ՏԵՍՆՈՒՄ է նշանը և ինքն է որոշում՝ մարդ է, թե Կրկնակ։
   Closeup.show(traitId, yes, portraitSrc, captionText)  — yes=true՝ հյուրը ցույց է տալիս այդ նշանը */
(function () {
  const G = (window.G = window.G || {});
  const W = 200, H = 120;
  const SK = '#e2b08a', SKD = '#b9805c', SKL = '#f3cfae', PALE = '#efe6df';
  let c, iv = null, cur = null;

  const rect = (x, y, w, h, col) => { c.fillStyle = col; c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
  const ell = (x, y, rx, ry, col) => { c.fillStyle = col; c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); c.fill(); };
  const circ = (x, y, r, col) => ell(x, y, r, r, col);
  const line = (x1, y1, x2, y2, col, w) => { c.strokeStyle = col; c.lineWidth = w || 1; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); };
  const bg = (col) => rect(0, 0, W, H, col);
  function flakes(t, n) {
    c.fillStyle = 'rgba(230,240,255,.55)';
    for (let i = 0; i < n; i++) { const x = (i * 53 + t * 0.012 * (1 + i % 3)) % W, y = (i * 37 + t * 0.02 * (1 + i % 2)) % H; c.fillRect(Math.round(x), Math.round(y), 1, 1); }
  }

  /* աչք՝ open 0..1, pupil 'round'|'square', pr — բիբի չափ */
  function eye(cx, cy, open, pupil, pr, lashes) {
    const rx = 56, ry = 30;
    ell(cx, cy, rx + 8, ry + 12, SKD);
    c.save(); c.beginPath(); c.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2); c.clip();
    rect(cx - rx, cy - ry, rx * 2, ry * 2, '#f4f1ec');
    circ(cx, cy, 24, '#6b4423'); circ(cx, cy, 24, 'rgba(0,0,0,.0)');
    ell(cx, cy, 18, 18, '#8a5a30');
    if (pupil === 'square') rect(cx - pr, cy - pr, pr * 2, pr * 2, '#0a0a0c'); else circ(cx, cy, pr, '#0a0a0c');
    rect(cx - 12, cy - 12, 5, 4, 'rgba(255,255,255,.85)');
    // կոպ
    const lid = (1 - open) * ry * 2;
    if (lid > 0) rect(cx - rx - 2, cy - ry - 2, rx * 2 + 4, lid + 2, SK);
    c.restore();
    c.strokeStyle = '#4a2c18'; c.lineWidth = 2; c.beginPath(); c.ellipse(cx, cy, rx, ry, 0, Math.PI, Math.PI * 2); c.stroke();
    if (lashes) lashes(cx, cy - ry, rx);
  }
  function lashStrokes(cx, y, rx, frost, t) {
    for (let i = -6; i <= 6; i++) {
      const x = cx + i * (rx / 6.5), a = Math.abs(i) / 6, ty = y + a * a * 20 - 8;
      line(x, ty + 6, x + i * 0.8, ty - 8, '#2a1a10', 1.5);
      if (frost) { rect(x + i * 0.8 - 1, ty - 11, 3, 3, '#f2f8ff'); if (i % 2 === 0) rect(x + i * 0.8, ty - 14, 1, 3, '#cfe4ff'); }
    }
  }
  function hand(cx, cy, fingers, tint) {
    const col = tint || SK;
    rect(cx - 28, cy - 4, 56, 44, col);                           // ափ
    const n = fingers - 1, fw = Math.floor(56 / n);
    for (let i = 0; i < n; i++) { const fx = cx - 28 + i * fw; rect(fx + 1, cy - 38 + Math.abs(i - (n - 1) / 2) * 4, fw - 3, 36, col); rect(fx + 1, cy - 38 + Math.abs(i - (n - 1) / 2) * 4, fw - 3, 2, SKL); rect(fx + fw - 3, cy - 30, 1, 28, SKD); }
    rect(cx - 40, cy + 2, 14, 12, col); rect(cx - 44, cy - 6, 10, 14, col); // բութ մատ
    rect(cx - 28, cy + 36, 56, 6, SKD);
  }
  function mouthFace(open) {
    ell(100, 62, 46, 46, SK); ell(100, 52, 8, 6, SKD);          // քիթ
    rect(76, 82, 48, 6, '#b85a52'); rect(78, 88, 44, 8, '#c96a60');
    if (open) rect(82, 84, 36, 3, '#3a1010');
  }

  const DRAW = {
    no_steam(t, yes) { bg('#0d1a3a'); flakes(t, 26); mouthFace(true); if (!yes) puffs(t, '#eef4ff'); else { rect(130, 18, 3, 3, '#ff6b6b'); c.fillStyle = '#9fb2ff'; c.font = '10px monospace'; c.fillText('−40°', 140, 22); } },
    earth_smell(t, yes) { bg('#0d1a3a'); flakes(t, 18); mouthFace(true); puffs(t, yes ? '#7a5a38' : '#eef4ff', yes); },
    warm_hands(t, yes) {
      bg(yes ? '#2a1408' : '#0d1a3a'); const j = yes ? 0 : Math.round(Math.sin(t / 60) * 1.2);
      hand(100 + j, 62, 5, yes ? '#f0b08a' : '#b9c4e0');
      if (yes) { for (let i = 0; i < 4; i++) { const x = 60 + i * 24, ph = t / 220 + i; c.strokeStyle = 'rgba(255,170,80,.6)'; c.lineWidth = 2; c.beginPath(); c.moveTo(x, 20); for (let k = 0; k < 6; k++) c.lineTo(x + Math.sin(ph + k) * 4, 20 - k * 3); c.stroke(); } }
      else { flakes(t, 20); for (let i = 0; i < 8; i++) rect(64 + i * 10, 40 + (i % 3) * 14, 2, 2, '#f2f8ff'); }
    },
    six_fingers(t, yes) { bg('#10142b'); hand(100, 70, yes ? 6 : 5); },
    no_blink(t, yes) {
      bg('#0b1230'); const ph = (t % 2600) / 2600; let open = 1; if (!yes && ph > 0.9) open = Math.abs(ph - 0.95) / 0.05 * 0.9 + 0.1 * 0; if (!yes && ph > 0.9) open = Math.min(1, Math.abs(ph - 0.95) * 18);
      eye(100, 62, open, 'round', 9, (cx, y, rx) => lashStrokes(cx, y, rx, false, t));
    },
    dry_lashes(t, yes) { bg('#0d1a3a'); eye(100, 70, 0.55, 'round', 9, (cx, y, rx) => lashStrokes(cx, y + 12, rx, !yes, t)); flakes(t, 14); },
    square_pupils(t, yes) { bg('#0b1230'); const pr = 8 + Math.round(Math.sin(t / 500) * 2); eye(100, 62, 1, yes ? 'square' : 'round', pr, (cx, y, rx) => lashStrokes(cx, y, rx, false, t)); ell(24, 24, 14, 14, 'rgba(255,220,130,.35)'); circ(24, 24, 5, '#ffe9a8'); },
    dry_snow(t, yes) {
      bg('#0d1530'); rect(20, 54, 160, 70, '#2b2f3d'); rect(40, 40, 120, 20, '#2b2f3d'); rect(20, 54, 160, 3, '#3a3f52');
      if (yes) { for (let i = 0; i < 22; i++) { const x = 46 + (i * 29) % 108, y = 34 + (i * 7) % 14; ell(x, y, 8 + (i % 3) * 3, 4 + (i % 2) * 2, '#f4f8ff'); } if ((t / 300 | 0) % 2) rect(90, 32, 2, 2, '#fff'); }
      else { for (let i = 0; i < 9; i++) ell(50 + (i * 31) % 100, 50 + (i * 11) % 14, 7, 4, '#1c2030'); for (let i = 0; i < 5; i++) { const x = 56 + i * 24, y = 64 + ((t / 25 + i * 20) % 50); circ(x, y, 2, '#5f9bff'); } }
    },
    late_shadow(t, yes) {
      bg('#17140e'); rect(0, 92, W, 28, '#241d12'); circ(20, 18, 6, '#ffe9a8'); ell(20, 18, 16, 16, 'rgba(255,220,130,.18)');
      const lag = yes ? 480 : 40, fx = 100 + 50 * Math.sin(t / 650), sx = 100 + 50 * Math.sin((t - lag) / 650);
      ell(sx + 6, 102, 16, 5, 'rgba(0,0,0,.65)'); rect(sx - 2, 98, 16, 3, 'rgba(0,0,0,.65)');
      circ(fx, 40, 9, SK); rect(fx - 10, 49, 20, 34, '#3d5a80'); rect(fx - 8, 83, 6, 14, '#232b3a'); rect(fx + 2, 83, 6, 14, '#232b3a');
    },
    no_pulse(t, yes) {
      bg('#10142b'); rect(50, 0, 100, 120, SK); ell(100, 0, 46, 44, SKD); rect(96, 20, 8, 100, '#9a6a52'); line(100, 20, 100, 110, '#6d8cc0', 2);
      const beat = yes ? 0 : Math.pow(Math.max(0, Math.sin(t / 130)), 10);
      circ(100, 64, 4 + beat * 6, yes ? '#8a6a60' : '#c0392b');
      rect(112, 74, 22, 12, SKL); rect(112, 74, 22, 2, SK);                              // մատ
      c.strokeStyle = '#7dffa0'; c.lineWidth = 1.5; c.beginPath(); for (let x = 0; x < 120; x++) { const ph = ((x + t / 12) % 40); const y = yes ? 0 : (ph < 3 ? -10 : ph < 5 ? 14 : ph < 7 ? -3 : 0); if (x === 0) c.moveTo(40 + x, 108 + y); else c.lineTo(40 + x, 108 + y); } c.stroke();
    },
    pale_cheeks(t, yes) {
      bg('#0d1a3a'); flakes(t, 14); const face = yes ? PALE : SK; ell(100, 64, 62, 62, face);
      ell(70, 76, 14, 10, yes ? 'rgba(255,255,255,.45)' : 'rgba(215,70,70,.65)'); ell(130, 76, 14, 10, yes ? 'rgba(255,255,255,.45)' : 'rgba(215,70,70,.65)');
      circ(78, 54, 4, '#3a2418'); circ(122, 54, 4, '#3a2418'); ell(100, 66, 5, 4, yes ? '#d8c8c0' : SKD); rect(88, 90, 24, 3, '#a85a52');
    },
    humming(t, yes) {
      bg('#10142b'); ell(100, 76, 46, 40, SK); rect(78, 82, 44, 6, '#b85a52'); rect(80, 88, 40, 5, '#c96a60'); line(80, 85, 120, 85, '#6a2a28', 1);
      if (yes) { c.fillStyle = '#ffe08a'; c.font = 'bold 16px monospace'; for (let i = 0; i < 3; i++) { const age = ((t / 1400) + i / 3) % 1; c.globalAlpha = 1 - age; c.fillText(i % 2 ? '♫' : '♪', 70 + i * 24 + Math.sin(age * 6) * 4, 74 - age * 56); } c.globalAlpha = 1; }
      else { c.fillStyle = '#6a7aa6'; c.font = '12px monospace'; c.fillText('. . .', 88, 30); }
    },
    no_goosebumps(t, yes) {
      bg('#0d1a3a'); rect(16, 16, 168, 90, SK);
      if (!yes) { for (let y = 22; y < 100; y += 9) for (let x = 22 + ((y / 9) % 2) * 4; x < 178; x += 9) { circ(x, y, 2, SKL); rect(x, y + 2, 2, 1, SKD); } }
      else { for (let i = 0; i < 4; i++) rect(30 + i * 40, 30 + i * 6, 26, 3, 'rgba(255,255,255,.35)'); }
      flakes(t, 18);
    },
    echo_voice(t, yes) {
      bg('#0b1230'); const draw = (off, a, col) => { c.globalAlpha = a; c.strokeStyle = col; c.lineWidth = 3; c.beginPath(); for (let x = 0; x < W; x += 2) { const env = Math.sin(x / W * Math.PI) * 26, y = 60 + Math.sin((x - off) / 9 - t / 130) * env; if (x === 0) c.moveTo(x, y); else c.lineTo(x, y); } c.stroke(); c.globalAlpha = 1; };
      if (yes) { draw(34, 0.25, '#6fa8ff'); draw(17, 0.45, '#6fa8ff'); } draw(0, 1, '#bcd4ff');
    },
  };

  function puffs(t, col, dirty) {
    for (let i = 0; i < 5; i++) {
      const age = ((t / 1800) + i / 5) % 1, x = 112 + age * 60 + Math.sin(i * 2 + age * 5) * 4, y = 84 - age * 48, r = 5 + age * 14;
      c.globalAlpha = (1 - age) * 0.85; circ(x, y, r, col); c.globalAlpha = 1;
      if (dirty && i % 2 === 0) { c.globalAlpha = 1 - age; rect(x + 4, y + 6 + age * 10, 2, 2, '#4a3220'); c.globalAlpha = 1; }
    }
  }

  function frame() { if (!cur) return; try { DRAW[cur.id](performance.now() - cur.t0, cur.yes); } catch (e) { /* stub */ } }

  G.Closeup = {
    show(id, yes, portrait, caption) {
      const box = G.$('#closeup'), cv = G.$('#cuCanvas'); if (!box || !cv || !DRAW[id]) return;
      c = cv.getContext('2d'); cur = { id, yes: !!yes, t0: performance.now() };
      const p = G.$('#cuPortrait'); if (p) { if (portrait) { p.src = portrait; p.hidden = false; } else p.hidden = true; }
      G.$('#cuCap').textContent = caption || '';
      box.hidden = false;
      const st = G.$('#stage'); if (st) { const sw = st.clientWidth, sh = st.clientHeight; const w = Math.floor(Math.min(sw * 0.9, sh * 0.8 * 200 / 120)); cv.style.width = w + 'px'; cv.style.height = Math.floor(w * 120 / 200) + 'px'; }
      frame(); clearInterval(iv); iv = setInterval(frame, 50);
    },
    hide() { clearInterval(iv); iv = null; cur = null; const box = G.$('#closeup'); if (box) box.hidden = true; },
    draw(ctx, id, t, yes) { c = ctx; DRAW[id](t, yes); },
    visible() { const b = G.$('#closeup'); return !!(b && !b.hidden); },
    ids: Object.keys(DRAW),
  };
})();
