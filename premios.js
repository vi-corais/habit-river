// Recompensas de quem encontra os 12 segredos: a orquestra do rio e o cartão-postal.
window.PREMIOS = (() => {
  let ctx, out; const cache = {}, ringing = {};
  // ---------- peças ----------
  const tone = (c, dst, at, hz, to, slide, peak, rise, fall, type) => { const o = c.createOscillator(), g = c.createGain(); o.type = type || 'sine'; o.frequency.setValueAtTime(hz, at); if (to) o.frequency.exponentialRampToValueAtTime(to, at + slide); g.gain.setValueAtTime(.0001, at); g.gain.exponentialRampToValueAtTime(peak, at + rise); g.gain.exponentialRampToValueAtTime(.0001, at + rise + fall); o.connect(g); g.connect(dst); o.start(at); o.stop(at + rise + fall + .03); };
  // Ar: ruído filtrado que segue uma curva de força. Com "rasp", treme como garganta ou dobradiça.
  const air = (c, dst, at, secs, type, hz, to, q, loud, rasp) => {
    const n = Math.ceil(c.sampleRate * secs), b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0); let seed = 7; for (let i = 0; i < n; i++) { seed = (seed * 16807) % 2147483647; d[i] = seed / 1073741823.5 - 1; }
    const src = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(), r = c.createGain(); src.buffer = b; f.type = type; f.Q.value = q; f.frequency.setValueAtTime(hz, at); f.frequency.linearRampToValueAtTime(to, at + secs);
    loud.forEach(([p, v], i) => (i ? g.gain.linearRampToValueAtTime(v, at + p * secs) : g.gain.setValueAtTime(v, at)));
    if (rasp) { const l = c.createOscillator(), m = c.createGain(); l.type = 'sawtooth'; l.frequency.setValueAtTime(rasp[0], at); l.frequency.linearRampToValueAtTime(rasp[1], at + secs); r.gain.value = .5; m.gain.value = .5; l.connect(m); m.connect(r.gain); l.start(at); l.stop(at + secs); }
    src.connect(f); f.connect(r); r.connect(g); g.connect(dst); src.start(at);
  };
  // Voz de desenho: uma corda vocal passando por duas ressonâncias, que dão a vogal
  const say = (c, dst, at, secs, pitch, mouth, loud, vol) => { const g = c.createGain(), o = c.createOscillator(); o.type = 'sawtooth'; pitch.forEach(([p, v], i) => (i ? o.frequency.linearRampToValueAtTime(v, at + p * secs) : o.frequency.setValueAtTime(v, at))); loud.forEach(([p, v], i) => (i ? g.gain.linearRampToValueAtTime(v * vol, at + p * secs) : g.gain.setValueAtTime(v * vol, at))); mouth.forEach((hz, i) => { const f = c.createBiquadFilter(), m = c.createGain(); f.type = 'bandpass'; f.frequency.value = hz; f.Q.value = 4; m.gain.value = i ? .4 : 1; o.connect(f); f.connect(m); m.connect(g); }); g.connect(dst); o.start(at); o.stop(at + secs + .02); };
  // Gravação do app. "from" pula um começo muito lento.
  const tape = (id, level, from = 0) => async (c, dst, at) => {
    if (!cache[id]) { const s = atob(window.RIVER_SOUNDS[id]), b = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i); cache[id] = c.decodeAudioData(b.buffer); }
    const n = c.createBufferSource(), g = c.createGain(), buffer = await cache[id], t = Math.max(at, c.currentTime); n.buffer = buffer; g.gain.setValueAtTime(from ? .0001 : level, t); if (from) g.gain.linearRampToValueAtTime(level, t + .12); n.connect(g); g.connect(dst); n.start(t, from);
  };
  const drop = tape('gota', .18), wave = tape('onda', .2, .4);
  // ---------- uma voz para cada segredo ----------
  const VOICES = {
    // Amanhecer: um acorde quente que sobe e se abre
    sun: (c, d, at) => [[523.3, 0], [659.3, .08], [784, .16], [1046.5, .25]].forEach(([hz, w]) => { tone(c, d, at + w, hz, 0, 0, .085, .012, .9, 'triangle'); tone(c, d, at + w, hz / 2, 0, 0, .05, .04, 1.1); }),
    // Anoitecer: o mesmo acorde, descendo
    sunset: (c, d, at) => [[1046.5, 0], [784, .09], [622.3, .18], [523.3, .29]].forEach(([hz, w]) => { tone(c, d, at + w, hz, 0, 0, .075, .012, .8, 'triangle'); tone(c, d, at + w, hz / 2, 0, 0, .05, .04, 1.1); }),
    boat: tape('sino', .16),
    // Respingo e a onda que vem atrás
    sea: (c, d, at) => { drop(c, d, at); wave(c, d, at + .05); }, gull: tape('gaivota', .1),
    // Hastes que abrem, "tec tec", e o reflexo da lente
    shades: (c, d, at) => { [[0, 1], [.12, 1.18]].forEach(([w, k]) => { air(c, d, at + w, .03, 'bandpass', 2600 * k, 2000 * k, 1.4, [[0, .55], [1, 0]]); tone(c, d, at + w, 1250 * k, 820 * k, .02, .1, .001, .045, 'triangle'); }); [[2793, .27, .05], [4186, .31, .035]].forEach(([hz, w, v]) => tone(c, d, at + w, hz, 0, 0, v, .002, .5)); },
    // Bolhas subindo
    fish: (c, d, at) => [[420, 0], [560, .11], [480, .2], [760, .31]].forEach(([hz, w]) => tone(c, d, at + w, hz, hz * 2.1, .07, .17, .006, .085)),
    // Dobradiça que range e moedas que tilintam
    chest: (c, d, at) => { air(c, d, at, .5, 'bandpass', 620, 1150, 7, [[0, 0], [.15, 1.3], [.8, 1.6], [1, 0]], [21, 46]); tone(c, d, at + .5, 190, 120, .05, .16, .003, .1); [0, .06, .1, .17, .22, .31, .39, .5].forEach((w, i) => { const hz = [3136, 3951, 3520, 4699, 3322, 4186, 5274, 3729][i], v = .05 * (1 - i * .07); tone(c, d, at + .5 + w, hz, 0, 0, v, .001, .16); tone(c, d, at + .5 + w, hz * 1.52, 0, 0, v * .5, .001, .09); }); },
    // A tampa que volta e bate
    chestShut: (c, d, at) => { air(c, d, at, .3, 'bandpass', 1100, 640, 7, [[0, 0], [.2, 1.3], [.8, 1.2], [1, 0]], [44, 26]); tone(c, d, at + .3, 210, 95, .06, .34, .003, .16); air(c, d, at + .3, .05, 'bandpass', 900, 500, 1, [[0, .5], [1, 0]]); },
    // Acordada no susto: o olho salta, "hã?", e um resmungo antes de voltar a dormir
    nap: (c, d, at) => { tone(c, d, at + .02, 420, 980, .05, .12, .004, .07); say(c, d, at + .1, .24, [[0, 170], [.35, 215], [1, 345]], [620, 1250], [[0, 0], [.15, 1], [.7, .9], [1, 0]], .48); say(c, d, at + .55, .62, [[0, 175], [.25, 160], [1, 98]], [270, 900], [[0, 0], [.12, .9], [.55, .7], [1, 0]], .95); air(c, d, at + 1.02, .26, 'bandpass', 1500, 800, .8, [[0, 0], [.2, .16], [1, 0]]); },
    // Rolha que salta e o líquido dentro
    bottle: (c, d, at) => { tone(c, d, at, 290, 1050, .045, .32, .004, .06); air(c, d, at + .035, .06, 'bandpass', 1500, 900, .8, [[0, .5], [1, 0]]); [[330, .2], [400, .32], [300, .45]].forEach(([hz, w]) => tone(c, d, at + w, hz, hz * 1.55, .08, .14, .012, .09)); }
  };
  // Estrela, farol e baleia usam exatamente a voz que têm na página.
  const learn = (id, play, level) => { VOICES[id] = (c, d, at) => { const g = c.createGain(); g.gain.value = level; g.connect(d); play(c, at, g); }; };
  async function note(id) {
    try {
      if (!ctx) { ctx = new (window.AudioContext || window.webkitAudioContext)(); out = ctx.createDynamicsCompressor(); out.threshold.value = -10; out.connect(ctx.destination); }
      if (ctx.state === 'suspended') await ctx.resume();
      const now = ctx.currentTime, g = ctx.createGain(); g.connect(out);
      // Tocar a mesma boia de novo recomeça a voz dela, sem empilhar.
      if (ringing[id]) { ringing[id].gain.setValueAtTime(1, now); ringing[id].gain.linearRampToValueAtTime(0, now + .05); }
      ringing[id] = g; VOICES[id](ctx, g, now + .005);
    } catch (e) { /* sem áudio neste navegador */ }
  }
  // Transforma o cartão desenhado na página em PNG, com as cores do momento. Os textos vão por cima, para usar a fonte certa.
  async function image(svg, scale = 3) {
    const w = 600, h = 400, look = getComputedStyle(svg), copy = svg.cloneNode(true), texts = [...copy.querySelectorAll('text')];
    texts.forEach((t) => t.remove()); copy.setAttribute('xmlns', 'http://www.w3.org/2000/svg'); copy.setAttribute('width', w * scale); copy.setAttribute('height', h * scale); copy.removeAttribute('style'); copy.removeAttribute('class');
    const paint = (v) => v.replace(/var\((--[\w-]+)\)/g, (_, k) => look.getPropertyValue(k).trim());
    const pic = new Image(); pic.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(paint(new XMLSerializer().serializeToString(copy))); await pic.decode();
    await document.fonts.ready;
    const c = document.createElement('canvas'), x = c.getContext('2d'); c.width = w * scale; c.height = h * scale; x.drawImage(pic, 0, 0, c.width, c.height); x.scale(scale, scale);
    texts.forEach((t) => { x.font = '900 ' + t.getAttribute('font-size') + 'px Nunito, sans-serif'; x.fillStyle = paint(t.getAttribute('fill')); x.textAlign = t.getAttribute('text-anchor') === 'middle' ? 'center' : 'left'; x.fillText(t.textContent, +t.getAttribute('x'), +t.getAttribute('y')); });
    return new Promise((ok) => c.toBlob(ok, 'image/png'));
  }
  const save = (blob) => { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'segredos-do-habit-river.png'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); };
  return { note, learn, image, save, VOICES };
})();
