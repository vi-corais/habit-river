// Vozes da baleia, geradas na hora. Cada uma acompanha a animação: ela sobe em 0,6 s, esguicha entre 0,8 e 2,4 s e some aos 3,2 s.
window.WHALE = (() => {
  // Eco de mar aberto: ruído que some devagar, sem agudos.
  const sea = (c, secs) => { const n = Math.ceil(c.sampleRate * secs), b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0); let s = 11, low = 0; for (let i = 0; i < n; i++) { s = (s * 16807) % 2147483647; low += ((s / 1073741823.5 - 1) - low) * .22; d[i] = low * Math.pow(1 - i / n, 2.6); } return b; };
  const space = (c, out, wet) => { const dry = c.createGain(), v = c.createConvolver(), w = c.createGain(); v.buffer = sea(c, 1.9); w.gain.value = wet; dry.connect(out); dry.connect(v); v.connect(w); w.connect(out); return dry; };
  const line = (param, t, d, pts, k = 1) => pts.forEach(([p, v], i) => (i ? param.linearRampToValueAtTime(v * k, t + p * d) : param.setValueAtTime(v * k, t)));
  // Voz: um som encorpado passando por uma "boca" que abre e fecha, para soar como canto e não como apito.
  const voice = (c, out, t, d, pitch, mouth, loud, vol, wobble) => {
    const g = c.createGain(), lip = c.createBiquadFilter(), chest = c.createBiquadFilter(), low = c.createGain(), vib = c.createOscillator(), deep = c.createGain();
    line(g.gain, t, d, loud, vol); const deepSea = c.createBiquadFilter(); deepSea.type = 'lowpass'; deepSea.frequency.value = 1200; g.connect(deepSea); deepSea.connect(out);
    lip.type = 'bandpass'; lip.Q.value = 2.2; line(lip.frequency, t, d, mouth); chest.type = 'lowpass'; chest.frequency.value = 330; low.gain.value = .5; lip.connect(g); chest.connect(low); low.connect(g);
    vib.frequency.value = wobble[0]; deep.gain.value = wobble[1]; vib.connect(deep); vib.start(t); vib.stop(t + d + .05);
    [[1, .5], [1.004, .35]].forEach(([k, v]) => { const o = c.createOscillator(), m = c.createGain(); o.type = 'sawtooth'; m.gain.value = v; line(o.frequency, t, d, pitch, k); deep.connect(o.detune); o.connect(m); m.connect(lip); m.connect(chest); o.start(t); o.stop(t + d + .05); });
  };
  const blow = (c, out, t, d, vol, hz) => { const n = Math.ceil(c.sampleRate * d), b = c.createBuffer(1, n, c.sampleRate), x = b.getChannelData(0); let s = 7; for (let i = 0; i < n; i++) { s = (s * 16807) % 2147483647; x[i] = s / 1073741823.5 - 1; } const src = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); src.buffer = b; f.type = 'bandpass'; f.Q.value = .6; line(f.frequency, t, d, [[0, hz * .6], [.12, hz * 1.5], [1, hz * .7]]); line(g.gain, t, d, [[0, 0], [.08, 1], [.35, .55], [1, 0]], vol); src.connect(f); f.connect(g); g.connect(out); src.start(t); };
  return {
    chamado: { level: 0.45, play(c, at, out) { const s = space(c, out, .5); voice(c, s, at + .12, 2.7, [[0, 128], [.22, 205], [.5, 222], [.72, 176], [1, 104]], [[0, 300], [.3, 520], [.55, 600], [1, 260]], [[0, 0], [.16, .9], [.55, 1], [1, 0]], 1, [3.2, 14]); blow(c, s, at + .8, 1, .06, 1300); } },
    lamento: { level: 0.41, play(c, at, out) { const s = space(c, out, .6); voice(c, s, at + .1, 1.35, [[0, 180], [.45, 262], [1, 340]], [[0, 330], [1, 760]], [[0, 0], [.25, .8], [.8, .9], [1, 0]], .9, [4, 16]); voice(c, s, at + 1.3, 1.75, [[0, 345], [.25, 392], [.6, 262], [1, 146]], [[0, 800], [.3, 900], [1, 320]], [[0, 0], [.12, .95], [.55, 1], [1, 0]], 1, [4.6, 20]); } },
    sopro: { level: 0.4, play(c, at, out) { const s = space(c, out, .35); voice(c, s, at + .08, .85, [[0, 98], [.4, 138], [1, 112]], [[0, 300], [.5, 480], [1, 300]], [[0, 0], [.25, 1], [.6, .9], [1, 0]], .9, [3, 10]); blow(c, s, at + .8, 1.5, .55, 1500); voice(c, s, at + 1.7, 1.35, [[0, 150], [.3, 168], [1, 92]], [[0, 460], [1, 260]], [[0, 0], [.25, .8], [.5, .8], [1, 0]], .8, [3, 12]); } }
  };
})();
