/* scene.js — pixel-art ֆոնը (canvas 320×180) + հերոսների sprite-երի շերտ
   Scene.set('door'|'room'|'tv'|'sleep'), Scene.setGuests([...]) */
(function () {
  const G = (window.G = window.G || {});
  const W = 320, H = 180;
  let bg, fg, bctx, fctx, stage, layer;
  let name = 'sleep', t = 0, timer = null, tvStatic = 0, flashEl = null;
  const flakes = [];
  const stars = [];

  /* sprite-ների հարաբերական չափերը (1 = մեծահասակ) */
  const SPRITE_SCALE = {
    'narek_kid.png': 0.6, 'nune_violin.png': 0.58, 'heno.png': 0.95, 'narek_broom.png': 0.92,
    'vahagn.png': 0.8, 'heno2.png': 0.85, 'tigran.png': 0.95, 'duo.png': 1.0, 'trio.png': 0.95, 'harut_chair.png': 1.0,
  };

  function R(c, x, y, w, h, col) { c.fillStyle = col; c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); }
  function glow(c, x, y, rad, col, a) {
    const g = c.createRadialGradient(x, y, 0, x, y, rad);
    g.addColorStop(0, col.replace('A', a)); g.addColorStop(1, col.replace('A', 0));
    c.fillStyle = g; c.fillRect(x - rad, y - rad, rad * 2, rad * 2);
  }
  function seedFlakes(n) {
    flakes.length = 0;
    for (let i = 0; i < n; i++) flakes.push({ x: Math.random() * W, y: Math.random() * H, v: 0.4 + Math.random() * 1.2, s: Math.random() < 0.2 ? 2 : 1, d: Math.random() * 6 });
  }
  function drawFlakes(c, wind, alpha) {
    c.fillStyle = 'rgba(235,242,255,' + alpha + ')';
    flakes.forEach((f) => {
      f.y += f.v; f.x += wind + Math.sin(t / 15 + f.d) * 0.3;
      if (f.y > H) { f.y = -2; f.x = Math.random() * W; }
      if (f.x > W) f.x = 0; if (f.x < 0) f.x = W;
      c.fillRect(Math.round(f.x), Math.round(f.y), f.s, f.s);
    });
  }

  /* ------------------ DOOR (գիշեր, դուրսը) ------------------ */
  const OPEN = { x: 84, y: 10, w: 152, h: 170 };
  function drawDoorBG() {
    const c = bctx;
    const bands = ['#070b1c', '#0b1230', '#101a40', '#15224d', '#1b2c5a', '#243566'];
    bands.forEach((b, i) => R(c, 0, i * 24, W, 25, b));
    stars.forEach((s) => { if ((t + s.p) % 40 < 30) R(c, s.x, s.y, 1, 1, '#cfd8ff'); });
    // լուսին
    R(c, 255, 22, 14, 14, '#e8eefc'); R(c, 253, 24, 18, 10, '#e8eefc'); R(c, 257, 20, 10, 18, '#e8eefc');
    glow(c, 262, 29, 40, 'rgba(180,200,255,A)', 0.25);
    // հեռավոր տներ
    const hs = [[6, 112, 30, 28], [48, 120, 22, 20], [250, 108, 36, 32], [292, 118, 26, 22], [20, 126, 16, 14]];
    hs.forEach(([x, y, w, h], i) => {
      R(c, x, y, w, h, '#0c1226'); R(c, x - 2, y - 4, w + 4, 5, '#0a0f20');
      if ((i + Math.floor(t / 80)) % 3) R(c, x + 4, y + 8, 5, 5, '#f3c969');
    });
    // ծառեր
    [[0, 100], [300, 96]].forEach(([x, y]) => { R(c, x + 6, y, 3, 40, '#080d1a'); R(c, x, y - 12, 15, 14, '#0a1224'); R(c, x + 3, y - 20, 9, 10, '#0a1224'); });
    // ձյունածածկ գետին
    R(c, 0, 138, W, 42, '#bccbe6');
    for (let i = 0; i < 6; i++) R(c, 0, 138 + i * 7, W, 4, i % 2 ? '#a9b9d8' : '#c7d4ec');
    R(c, 0, 138, W, 2, '#e7efff');
    // լապտերի լույսը
    glow(c, 160, 24, 130, 'rgba(255,200,110,A)', 0.30 + Math.sin(t / 7) * 0.03);
    glow(c, 160, 150, 90, 'rgba(255,215,140,A)', 0.20);
  }
  function drawDoorFG() {
    const c = fctx;
    c.clearRect(0, 0, W, H);
    // պատ
    R(c, 0, 0, W, H, '#25160f');
    for (let x = 0; x < W; x += 12) R(c, x, 0, 1, H, '#1b0f0a');
    for (let y = 0; y < H; y += 30) R(c, 0, y, W, 1, '#1b0f0a');
    // անցք
    c.clearRect(OPEN.x, OPEN.y, OPEN.w, OPEN.h);
    // շրջանակ
    const fr = '#7a5232', fd = '#4a2f1c';
    R(c, OPEN.x - 6, OPEN.y - 6, OPEN.w + 12, 6, fr); R(c, OPEN.x - 6, OPEN.y - 6, 6, OPEN.h + 6, fr);
    R(c, OPEN.x + OPEN.w, OPEN.y - 6, 6, OPEN.h + 6, fr);
    R(c, OPEN.x - 6, OPEN.y - 1, OPEN.w + 12, 1, fd);
    R(c, OPEN.x - 6, OPEN.y + 2, OPEN.w + 12, 1, '#9b6c43');
    // դռան թև (կիսաբաց)
    c.fillStyle = '#3a2416';
    c.beginPath(); c.moveTo(OPEN.x, OPEN.y); c.lineTo(OPEN.x + 22, OPEN.y + 8); c.lineTo(OPEN.x + 22, OPEN.y + OPEN.h - 6); c.lineTo(OPEN.x, OPEN.y + OPEN.h); c.closePath(); c.fill();
    c.fillStyle = '#4b2f1d';
    c.beginPath(); c.moveTo(OPEN.x + 4, OPEN.y + 20); c.lineTo(OPEN.x + 18, OPEN.y + 25); c.lineTo(OPEN.x + 18, OPEN.y + 70); c.lineTo(OPEN.x + 4, OPEN.y + 75); c.closePath(); c.fill();
    // շղթա
    for (let i = 0; i < 6; i++) R(c, OPEN.x + 22 + i * 4, OPEN.y + 78 + (i % 2), 3, 2, '#9aa3ad');
    R(c, OPEN.x + 22, OPEN.y + 76, 3, 5, '#6c747d');
    // լապտեր
    R(c, 156, 4, 8, 3, '#222'); R(c, 158, 7, 4, 6, '#f6d27a'); R(c, 156, 13, 8, 2, '#222');
    glow(c, 160, 11, 18, 'rgba(255,220,130,A)', 0.55 + Math.sin(t / 5) * 0.08);
  }

  /* ------------------ ROOM (ցերեկ, տան ներսում) ------------------ */
  function drawRoomBG() {
    const c = bctx;
    // պատ
    for (let x = 0; x < W; x += 10) R(c, x, 0, 10, 124, (x / 10) % 2 ? '#654530' : '#5b3d29');
    for (let x = 0; x < W; x += 10) R(c, x, 0, 1, 124, '#3d2819');
    R(c, 0, 108, W, 16, '#3f2a1b'); R(c, 0, 108, W, 1, '#7a573a'); // պլինտուս
    // հատակ
    R(c, 0, 124, W, 56, '#4a3322');
    for (let y = 124; y < H; y += 9) R(c, 0, y, W, 1, '#2f2014');
    for (let y = 124, k = 0; y < H; y += 9, k++) for (let x = (k % 2) * 20; x < W; x += 40) R(c, x, y, 1, 9, '#2f2014');
    // պատուհան
    R(c, 28, 16, 62, 64, '#2b1b10');
    R(c, 32, 20, 54, 56, '#a9c0de'); R(c, 32, 20, 54, 20, '#bcd0e8');
    for (let i = 0; i < 18; i++) R(c, 34 + ((i * 17) % 50), 22 + ((i * 29) % 52), 2, 2, '#e8f2ff'); // սառնամանիք
    R(c, 58, 20, 3, 56, '#2b1b10'); R(c, 32, 46, 54, 3, '#2b1b10');
    R(c, 26, 78, 66, 4, '#7a573a');
    glow(c, 60, 50, 80, 'rgba(190,215,255,A)', 0.18);
    // վառարան
    R(c, 262, 66, 40, 58, '#1c1c22'); R(c, 262, 66, 40, 3, '#3a3a44');
    R(c, 268, 76, 28, 22, '#0a0a0c');
    const fl = 0.7 + Math.sin(t / 3) * 0.15 + Math.sin(t / 5.3) * 0.1;
    R(c, 272, 88, 20, 8, `rgba(255,${120 + (fl * 60) | 0},30,0.95)`);
    R(c, 276, 84, 12, 6, `rgba(255,${180 + (fl * 40) | 0},60,0.95)`);
    R(c, 279, 80, 6, 5, '#ffd36b');
    R(c, 276, 40, 8, 28, '#26262d'); R(c, 274, 38, 12, 3, '#3a3a44');
    glow(c, 282, 100, 80, 'rgba(255,140,50,A)', 0.22 * fl);
    // դարակ + թեյնիկ
    R(c, 110, 54, 56, 3, '#3a2616'); R(c, 118, 40, 14, 14, '#9aa5b3'); R(c, 120, 36, 10, 4, '#7d8896'); R(c, 132, 44, 6, 3, '#9aa5b3');
    R(c, 142, 44, 8, 10, '#c9794a'); R(c, 152, 46, 8, 8, '#d8d2c0');
    // լամպ
    R(c, 159, 0, 2, 22, '#111'); R(c, 154, 22, 12, 6, '#c9b78a'); R(c, 156, 28, 8, 4, '#ffe9a8');
    glow(c, 160, 30, 150, 'rgba(255,215,130,A)', 0.28 + Math.sin(t / 9) * 0.02);
    // սեղան-ստվեր հատակին
    R(c, 0, 172, W, 8, 'rgba(0,0,0,0.25)');
  }
  function drawRoomFG() { fctx.clearRect(0, 0, W, H); }


  /* ------------------ ՆՈՐ ՍԵՆՅԱԿՆԵՐ ------------------ */
  function drawKitchenBG() {
    const c = bctx, r = G.run || {};
    R(c, 0, 0, W, 124, '#cdbf9c');
    for (let x = 0; x < W; x += 16) for (let y = 0; y < 100; y += 16) R(c, x, y, 15, 15, ((x + y) / 16) % 2 ? '#d8cba9' : '#cfc19d');
    R(c, 0, 100, W, 24, '#8a6a47'); R(c, 0, 100, W, 2, '#5b4027');
    R(c, 0, 124, W, 56, '#5a4129'); for (let y = 124; y < H; y += 9) R(c, 0, y, W, 1, '#3a2817');
    // պատուհան
    R(c, 214, 18, 56, 50, '#3b2a1a'); R(c, 218, 22, 48, 42, '#8fb2d8'); R(c, 240, 22, 3, 42, '#3b2a1a'); R(c, 218, 41, 48, 3, '#3b2a1a');
    glow(c, 242, 44, 70, 'rgba(190,215,255,A)', 0.16);
    // վերևի դարակ
    R(c, 20, 40, 120, 4, '#5b4027'); [[28, '#a35a3c'], [48, '#6b8f5b'], [70, '#c9a24a'], [96, '#8a6ab0'], [118, '#cfd8e0']].forEach(([x, col]) => { R(c, x, 26, 14, 14, col); R(c, x + 2, 23, 10, 3, '#2a2a2a'); });
    // վառարան + թեյնիկ
    R(c, 150, 76, 54, 48, '#2b2b32'); R(c, 150, 74, 54, 4, '#44444e'); R(c, 158, 86, 38, 30, '#16161a');
    const fl = 0.7 + Math.sin(t / 3) * 0.2; R(c, 166, 100, 22, 8, `rgba(255,${130 + (fl * 50) | 0},30,0.95)`);
    R(c, 162, 62, 22, 12, '#9aa5b3'); R(c, 160, 66, 4, 3, '#9aa5b3'); R(c, 170, 58, 6, 4, '#7d8896');
    for (let i = 0; i < 3; i++) { const y = 50 - ((t / 2 + i * 9) % 26); R(c, 164 + Math.sin((t + i * 7) / 5) * 3, y, 3, 3, 'rgba(235,242,255,' + (0.5 - (50 - y) / 60) + ')'); }
    // սեղանիկ + թեյի սունկի ապակե ամանը
    R(c, 20, 86, 100, 8, '#7a573a'); R(c, 24, 94, 6, 30, '#5b4027'); R(c, 108, 94, 6, 30, '#5b4027');
    R(c, 42, 54, 32, 32, 'rgba(210,180,100,0.55)'); R(c, 40, 52, 36, 4, '#cfd8e0'); R(c, 42, 54, 32, 32, 'rgba(210,180,100,0.35)');
    R(c, 46, 66, 24, 10, '#e0c88a'); R(c, 50, 64, 16, 4, '#efd9a0');
    if (r.fedDay === r.day) glow(c, 58, 70, 30, 'rgba(255,220,120,A)', 0.35);
    // պատուհանի լույս/լամպ
    glow(c, 160, 24, 140, 'rgba(255,215,130,A)', 0.20);
    R(c, 0, 172, W, 8, 'rgba(0,0,0,0.25)');
  }
  function drawBathBG() {
    const c = bctx, r = G.run || {};
    R(c, 0, 0, W, H, '#b9d0d6');
    for (let x = 0; x < W; x += 16) R(c, x, 0, 1, 130, '#9bb4bb');
    for (let y = 0; y < 130; y += 16) R(c, 0, y, W, 1, '#9bb4bb');
    R(c, 0, 126, W, 54, '#7d9199'); for (let x = 0; x < W; x += 24) R(c, x, 126, 1, 54, '#667a82');
    // հայելի
    R(c, 118, 20, 84, 62, '#5b4027'); R(c, 122, 24, 76, 54, '#cfe3ea');
    R(c, 128, 30, 30, 4, 'rgba(255,255,255,0.65)'); R(c, 126, 40, 4, 20, 'rgba(255,255,255,0.45)');
    // լվացարան
    R(c, 124, 96, 72, 10, '#e9eef0'); R(c, 140, 106, 40, 20, '#d4dbde'); R(c, 156, 82, 8, 14, '#9aa5b3'); R(c, 152, 80, 16, 4, '#9aa5b3');
    // լոգարան
    R(c, 222, 98, 92, 40, '#eef3f5'); R(c, 222, 98, 92, 4, '#c4ced2'); R(c, 226, 138, 8, 8, '#8a8a8a'); R(c, 302, 138, 8, 8, '#8a8a8a');
    // սրբիչ
    R(c, 30, 40, 6, 4, '#555'); R(c, 24, 44, 24, 34, r.selfClean && (r.selfClean.hands || r.selfClean.skin) ? '#e9eef0' : '#c9a24a');
    glow(c, 160, 14, 140, 'rgba(255,255,255,A)', 0.18 + Math.sin(t / 11) * 0.02);
    R(c, 0, 172, W, 8, 'rgba(0,0,0,0.2)');
  }
  function drawCellarBG() {
    const c = bctx, r = G.run || {};
    R(c, 0, 0, W, H, '#1a1714');
    for (let y = 0; y < 130; y += 12) for (let x = ((y / 12) % 2) * 12; x < W; x += 24) { R(c, x, y, 22, 10, '#26211c'); R(c, x, y + 10, 22, 1, '#0f0d0b'); }
    R(c, 0, 130, W, 50, '#2c241c'); for (let x = 0; x < W; x += 20) R(c, x, 130, 1, 50, '#1b150f');
    // աստիճաններ
    for (let i = 0; i < 7; i++) R(c, 6 + i * 6, 20 + i * 14, 40 - i * 6 + 6, 6, '#6b4a2e');
    R(c, 0, 14, 14, 4, '#3a2616');
    // դարակ
    R(c, 220, 60, 90, 4, '#4a321d'); [[226, '#6b8f5b'], [244, '#a35a3c'], [262, '#c9a24a'], [284, '#8a6ab0']].forEach(([x, col]) => { R(c, x, 46, 14, 14, col); });
    // խողովակ
    R(c, 0, 110, W, 5, '#3a3d44'); R(c, 100, 105, 6, 15, '#4a4d54');
    // պատի ճեղք՝ փորելու առաջընթաց
    const d = r.dig || 0;
    if (d > 0) { R(c, 150, 70, 4 + d * 8, 40 + d * 6, '#0b0908'); R(c, 148, 68, 4 + d * 8 + 4, 3, '#3a322a'); }
    if (d >= 4) { R(c, 140, 66, 52, 80, '#000'); glow(c, 166, 110, 50, 'rgba(255,200,120,A)', 0.12); }
    // կատու
    if (r.cat) { R(c, 124, 150, 12, 8, '#d9d2c4'); R(c, 132, 146, 6, 6, '#d9d2c4'); R(c, 132, 144, 2, 3, '#d9d2c4'); R(c, 136, 144, 2, 3, '#d9d2c4'); R(c, 120, 148, 4, 8, '#d9d2c4'); if ((t >> 4) % 2) R(c, 133, 148, 1, 1, '#2a2a2a'); }
    // լամպ (թույլ)
    R(c, 100, 0, 2, 26, '#111'); R(c, 96, 26, 10, 5, '#b8a77a'); R(c, 98, 31, 6, 3, '#ffe9a8');
    glow(c, 101, 34, 110, 'rgba(255,200,110,A)', 0.20 + Math.sin(t / 4) * 0.03);
  }
  function drawHallBG() {
    const c = bctx, r = G.run || {};
    for (let x = 0; x < W; x += 10) R(c, x, 0, 10, 126, (x / 10) % 2 ? '#5a4030' : '#503826');
    R(c, 0, 126, W, 54, '#3c2a1e'); R(c, 0, 126, W, 2, '#241810');
    // դուռ
    R(c, 40, 20, 78, 110, '#2e1d12'); R(c, 46, 26, 66, 104, '#4b2f1d'); R(c, 52, 34, 20, 30, '#3a2416'); R(c, 86, 34, 20, 30, '#3a2416'); R(c, 52, 72, 20, 44, '#3a2416'); R(c, 86, 72, 20, 44, '#3a2416');
    R(c, 100, 82, 6, 6, '#c9b06a'); R(c, 80, 24, 8, 8, '#111'); R(c, 82, 26, 4, 4, '#87a5c8');
    for (let i = 0; i < 4; i++) R(c, 108 + i * 3, 70 + (i % 2), 3, 2, '#9aa3ad');
    // պատուհան
    R(c, 192, 22, 78, 76, '#2b1b10'); R(c, 197, 27, 68, 66, '#8fb2d8'); R(c, 229, 27, 3, 66, '#2b1b10'); R(c, 197, 58, 68, 3, '#2b1b10');
    stars.slice(0, 20).forEach((s) => { if ((t + s.p) % 40 < 30) R(c, 199 + (s.x % 64), 29 + (s.y % 28), 1, 1, '#cfd8ff'); });
    flakes.slice(0, 40).forEach((f) => { R(c, 199 + (f.x % 64), 29 + ((f.y + t * f.v) % 62), 1, 1, '#ffffff'); });
    glow(c, 232, 60, 90, 'rgba(160,190,255,A)', 0.14);
    // կախիչ + վերարկու
    R(c, 140, 40, 28, 3, '#3a2616'); R(c, 146, 43, 14, 44, '#6a3b3b'); R(c, 148, 43, 10, 6, '#7a4848');
    // գորգ
    R(c, 60, 150, 140, 20, '#7a2f2f'); R(c, 64, 153, 132, 14, '#a04646');
    // գաղտնի անցումի փեղկ
    if ((r.dig || 0) >= 4) { R(c, 240, 140, 52, 28, '#000'); R(c, 238, 138, 56, 3, '#6b4a2e'); }
    glow(c, 160, 20, 140, 'rgba(255,215,130,A)', 0.20);
    R(c, 0, 172, W, 8, 'rgba(0,0,0,0.25)');
  }

  /* ------------------ TV ------------------ */
  const TV = { x: 70, y: 12, w: 180, h: 150, sx: 90, sy: 26, sw: 140, sh: 106 };
  function drawTVBG() {
    const c = bctx;
    R(c, 0, 0, W, H, '#0b0a12');
    R(c, 0, 150, W, 30, '#171221');
    glow(c, 160, 90, 150, 'rgba(120,180,255,A)', 0.20 + Math.random() * 0.03);
    // էկրանի հիմք
    R(c, TV.sx, TV.sy, TV.sw, TV.sh, '#1c2b3c');
    for (let y = 0; y < TV.sh; y += 2) R(c, TV.sx, TV.sy + y, TV.sw, 1, 'rgba(0,0,0,0.25)');
    if (tvStatic > 0) {
      tvStatic--;
      for (let i = 0; i < 260; i++) R(c, TV.sx + Math.random() * TV.sw, TV.sy + Math.random() * TV.sh, 2, 1, Math.random() < 0.5 ? '#dfe6ee' : '#44505e');
    }
  }
  function drawTVFG() {
    const c = fctx;
    c.clearRect(0, 0, W, H);
    R(c, TV.x, TV.y, TV.w, TV.h, '#3a3042'); R(c, TV.x + 4, TV.y + 4, TV.w - 8, TV.h - 8, '#2a2231');
    c.clearRect(TV.sx - 3, TV.sy - 3, TV.sw + 6, TV.sh + 6);
    R(c, TV.sx - 4, TV.sy - 4, TV.sw + 8, 2, '#0e0b12'); R(c, TV.sx - 4, TV.sy + TV.sh + 2, TV.sw + 8, 2, '#0e0b12');
    R(c, TV.sx - 4, TV.sy - 4, 2, TV.sh + 8, '#0e0b12'); R(c, TV.sx + TV.sw + 2, TV.sy - 4, 2, TV.sh + 8, '#0e0b12');
    // կոճակներ
    R(c, TV.x + 14, TV.y + TV.h - 18, 6, 6, '#8a7a5a'); R(c, TV.x + 26, TV.y + TV.h - 18, 6, 6, '#8a7a5a');
    R(c, TV.x + TV.w - 40, TV.y + TV.h - 16, 26, 3, '#111');
    // ոտքեր
    R(c, TV.x + 20, TV.y + TV.h, 8, 8, '#1a1520'); R(c, TV.x + TV.w - 28, TV.y + TV.h, 8, 8, '#1a1520');
    // ալեհավաք
    R(c, 150, 2, 2, 12, '#888'); R(c, 170, 0, 2, 14, '#888');
    // բանալի գիծ (տեքստի տեղ)
    R(c, TV.sx, TV.sy + TV.sh - 14, TV.sw, 14, 'rgba(160,20,30,0.85)');
    c.fillStyle = '#fff'; c.font = '9px monospace'; c.textBaseline = 'middle';
    c.fillText('NEWS  •  LIVE', TV.sx + 6, TV.sy + TV.sh - 7);
    // արտացոլում
    c.fillStyle = 'rgba(255,255,255,0.05)';
    c.beginPath(); c.moveTo(TV.sx, TV.sy); c.lineTo(TV.sx + 60, TV.sy); c.lineTo(TV.sx, TV.sy + 60); c.fill();
  }

  /* ------------------ SLEEP ------------------ */
  function drawSleepBG() {
    R(bctx, 0, 0, W, H, '#03050c');
    stars.forEach((s) => { if ((t + s.p) % 60 < 45) R(bctx, s.x, s.y, 1, 1, '#9fb0e8'); });
    glow(bctx, 160, 90, 120, 'rgba(60,80,160,A)', 0.10);
  }

  /* ------------------ ցիկլ ------------------ */
  function tick() {
    t++;
    if (!bctx) return;
    if (name === 'door') { drawDoorBG(); drawFlakes(bctx, 1.1, 0.9); R(bctx, 0, 100, W, 80, 'rgba(160,180,220,0.04)'); if (t % 3 === 0 || !G._doorFG) { drawDoorFG(); G._doorFG = true; } }
    else if (name === 'room') { drawRoomBG(); if (G._roomFG !== true) { drawRoomFG(); G._roomFG = true; } }
    else if (name === 'tv') { drawTVBG(); if (G._tvFG !== true) { drawTVFG(); G._tvFG = true; } }
    else if (name === 'kitchen') { drawKitchenBG(); if (G._rFG !== true) { fctx.clearRect(0, 0, W, H); G._rFG = true; } }
    else if (name === 'bath') { drawBathBG(); if (G._rFG !== true) { fctx.clearRect(0, 0, W, H); G._rFG = true; } }
    else if (name === 'cellar') { drawCellarBG(); if (G._rFG !== true) { fctx.clearRect(0, 0, W, H); G._rFG = true; } }
    else if (name === 'hall') { drawHallBG(); if (G._rFG !== true) { fctx.clearRect(0, 0, W, H); G._rFG = true; } }
    else if (name === 'sleep') { drawSleepBG(); drawFlakes(bctx, 0.3, 0.35); if (G._slFG !== true) { fctx.clearRect(0, 0, W, H); G._slFG = true; } }
  }

  function applyClip() {
    layer.className = 'sprites ' + name;
  }

  function resize() {
    if (!stage) return;
    const wrap = stage.parentElement;
    const cs = getComputedStyle(wrap);
    const pw = (parseFloat(cs.paddingLeft) || 0) + (parseFloat(cs.paddingRight) || 0);
    const ph = (parseFloat(cs.paddingTop) || 0) + (parseFloat(cs.paddingBottom) || 0);
    const availW = wrap.clientWidth - pw, availH = wrap.clientHeight - ph;
    if (availW <= 0) return; // էկրանը թաքնված է
    const narrow = window.innerWidth < 900;
    let w = availW;
    if (!narrow && availH > 0) w = Math.min(availW, availH * 16 / 9);
    w = Math.max(160, Math.floor(w));
    const h = Math.floor(w * 9 / 16);
    stage.style.width = w + 'px';
    stage.style.height = h + 'px';
    stage.style.setProperty('--H', (h - 4) + 'px');
  }

  G.Scene = {
    resize,
    init() {
      stage = G.$('#stage'); bg = G.$('#bg'); fg = G.$('#fg'); layer = G.$('#sprites'); flashEl = G.$('#flash');
      bctx = bg.getContext('2d'); fctx = fg.getContext('2d');
      for (let i = 0; i < 60; i++) stars.push({ x: Math.random() * W, y: Math.random() * 110, p: Math.floor(Math.random() * 60) });
      seedFlakes(110);
      if (window.ResizeObserver) new ResizeObserver(resize).observe(stage.parentElement);
      window.addEventListener('resize', resize);
      window.addEventListener('orientationchange', () => setTimeout(resize, 200));
      resize();
      if (!timer) timer = setInterval(tick, 50);
    },
    set(n) {
      [bg, layer, fg].forEach((el) => { if (!el) return; el.classList.remove('fadein'); void el.offsetWidth; el.classList.add('fadein'); });
      name = n; G._doorFG = G._roomFG = G._tvFG = G._slFG = G._rFG = false;
      applyClip(); resize();
      if (n === 'tv') tvStatic = 14;
    },
    staticBurst(n) { tvStatic = n || 10; },
    flash(cls) {
      if (!flashEl) return;
      flashEl.className = 'flash ' + (cls || 'white'); void flashEl.offsetWidth; flashEl.className = 'flash ' + (cls || 'white') + ' on';
    },
    shake() { stage.classList.remove('shake'); void stage.offsetWidth; stage.classList.add('shake'); },
    clearGuests() { layer.innerHTML = ''; },
    /* items: [{id, sprite, name, x(0..1), scale, dim, onClick, selected}] */
    setGuests(items, opts) {
      opts = opts || {};
      layer.innerHTML = '';
      items.forEach((it) => {
        const sc = (it.scale || 1) * (SPRITE_SCALE[it.sprite] || 1) * (opts.shrink || 1);
        const d = G.el('div', { class: 'gsp' + (it.selected ? ' sel' : '') + (it.onClick ? ' click' : '') + (it.dim ? ' dim' : '') + (it.cls ? ' ' + it.cls : ''), 'data-id': it.id },
          G.el('img', { src: it.sprite, alt: it.name || '', draggable: 'false' }),
          it.name && opts.plates !== false ? G.el('span', { class: 'plate' }, it.name) : null);
        d.style.left = (it.x * 100) + '%';
        d.style.setProperty('--sc', sc);
        if (it.onClick) d.addEventListener('click', () => it.onClick(it));
        layer.appendChild(d);
      });
    },
    spriteEl(id) { return layer.querySelector('[data-id="' + id + '"]'); },
    layout(n) {
      // n հոգու համար x դիրքեր (room)
      if (n <= 0) return [];
      if (n === 1) return [0.5];
      const a = 0.17, b = 0.78;
      return Array.from({ length: n }, (_, i) => a + (b - a) * (i / (n - 1)));
    },
  };
})();
