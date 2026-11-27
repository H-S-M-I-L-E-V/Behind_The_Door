/* audio.js — ձայնը ստեղծվում է WebAudio-ով (առանց ֆայլերի) */
(function () {
  const G = (window.G = window.G || {});
  let ctx = null, master = null, windNode = null, muted = false;

  function init() {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = muted ? 0 : 0.6;
      master.connect(ctx.destination);
    } catch (e) { ctx = null; }
  }
  function noise(sec) {
    const len = Math.floor(ctx.sampleRate * sec);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    return buf;
  }
  function tone(type, f0, f1, dur, vol, delay) {
    if (!ctx) return;
    const t = ctx.currentTime + (delay || 0);
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f0, t);
    if (f1) o.frequency.exponentialRampToValueAtTime(Math.max(1, f1), t + dur);
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g); g.connect(master);
    o.start(t); o.stop(t + dur + 0.02);
  }
  function burst(freq, q, dur, vol, delay, type) {
    if (!ctx) return;
    const t = ctx.currentTime + (delay || 0);
    const s = ctx.createBufferSource(); s.buffer = noise(dur);
    const f = ctx.createBiquadFilter(); f.type = type || 'bandpass'; f.frequency.value = freq; f.Q.value = q;
    const g = ctx.createGain();
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    s.connect(f); f.connect(g); g.connect(master);
    s.start(t);
  }

  G.Audio = {
    init,
    isMuted: () => muted,
    setMuted(m) { muted = m; if (master) master.gain.value = m ? 0 : 0.6; G.Save.set('muted', m); },
    knock() { init(); for (let i = 0; i < 3; i++) { tone('sine', 120, 55, 0.18, 0.7, i * 0.28); burst(300, 1, 0.08, 0.3, i * 0.28, 'lowpass'); } },
    blip() { init(); tone('square', 660, 880, 0.06, 0.08); },
    back() { init(); tone('square', 440, 330, 0.07, 0.07); },
    door() { init(); tone('sawtooth', 90, 160, 0.5, 0.12); tone('sawtooth', 95, 150, 0.5, 0.1, 0.05); burst(200, 0.8, 0.2, 0.2, 0.45, 'lowpass'); },
    shut() { init(); burst(150, 0.7, 0.25, 0.7, 0, 'lowpass'); tone('sine', 80, 40, 0.3, 0.6); },
    shot() { init(); burst(1800, 0.5, 0.35, 0.9); burst(120, 0.7, 0.5, 0.9, 0, 'lowpass'); tone('sine', 90, 30, 0.5, 0.7); },
    hit() { init(); tone('triangle', 300, 90, 0.25, 0.3); },
    heartbeat() { init(); tone('sine', 70, 45, 0.14, 0.7); tone('sine', 62, 40, 0.16, 0.6, 0.2); },
    stat() { init(); burst(2500, 0.4, 0.3, 0.2, 0, 'highpass'); },
    jingle() { init(); [392, 523, 659, 523].forEach((f, i) => tone('triangle', f, f, 0.22, 0.2, i * 0.18)); },
    sleep() { init(); [330, 262, 196].forEach((f, i) => tone('sine', f, f * 0.98, 0.9, 0.18, i * 0.5)); },
    good() { init(); [262, 330, 392, 523].forEach((f, i) => tone('triangle', f, f, 0.5, 0.2, i * 0.22)); },
    bad() { init(); [220, 185, 147, 110].forEach((f, i) => tone('sawtooth', f, f * 0.97, 0.6, 0.12, i * 0.3)); },
    wind(on) {
      init(); if (!ctx) return;
      if (on && !windNode) {
        const s = ctx.createBufferSource(); s.buffer = noise(3); s.loop = true;
        const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 500;
        const lfo = ctx.createOscillator(), lg = ctx.createGain();
        lfo.frequency.value = 0.15; lg.gain.value = 250; lfo.connect(lg); lg.connect(f.frequency); lfo.start();
        const g = ctx.createGain(); g.gain.value = 0.18;
        s.connect(f); f.connect(g); g.connect(master); s.start();
        windNode = { s, g, lfo };
      } else if (!on && windNode) {
        try { windNode.g.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.5); windNode.s.stop(ctx.currentTime + 0.6); windNode.lfo.stop(ctx.currentTime + 0.6); } catch (e) {}
        windNode = null;
      }
    },
  };
  muted = G.Save ? G.Save.get('muted', false) : false;
})();
