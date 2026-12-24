/* ============================================================
   DOC ELEMENT · SONIDO Y MÚSICA (v4.1): todo se compone y se sintetiza aquí, sin archivos ni música ajena.
   - Un motivo recorre todo el juego («la serpiente»: la, mi, re, do, si… y vuelve a la). Cambia de tono, de modo y de
     instrumento según la escena; en el final suena en mayor.
   - Cada escena tiene su tema (TH). La nave tiene una variante por temporada (SEAS). Los temas se cruzan con un fundido.
   - Las capas entran y salen por secciones de 4 compases (plan), para que no canse.
   - Volúmenes: S.set.vm (música) y S.set.vs (efectos), de 0 a 10; mus y snd los apagan.
   ============================================================ */
'use strict';
window.DE = window.DE || {};
DE.audio = (function () {
const hz = n => 440 * Math.pow(2, (n - 69) / 12), m = (r, ...n) => [r, n];
/* progresiones de 4 compases: acordes [raíz, notas] y melodía [paso, nota, duración] en semitonos desde la tónica */
const PR = {
  serp: { ch: [m(0, 0, 3, 7, 10), m(8, 0, 4, 7, 11), m(3, 0, 4, 7, 11), m(10, 0, 4, 7, 9)], me: [[0, 0, 4], [4, 7, 4], [8, 5, 4], [12, 3, 4], [16, 2, 6], [24, 0, 7], [32, 3, 4], [36, 7, 4], [40, 10, 4], [44, 7, 4], [48, 5, 7], [56, 2, 8]] },
  honda: { ch: [m(0, 0, 3, 7, 14), m(5, 0, 3, 7, 10), m(8, 0, 4, 7, 11), m(7, 0, 4, 7, 10)], me: [[0, 7, 6], [8, 3, 4], [12, 5, 4], [16, 0, 7], [24, 5, 6], [32, 3, 6], [40, 0, 4], [44, 3, 4], [48, 2, 7], [56, -1, 8]] },
  dorica: { ch: [m(0, 0, 3, 7, 10), m(5, 0, 4, 7, 9), m(3, 0, 4, 7, 11), m(10, 0, 4, 7, 14)], me: [[0, 0, 3], [3, 3, 3], [6, 7, 6], [16, 9, 6], [24, 5, 6], [32, 7, 4], [36, 10, 4], [40, 7, 6], [48, 5, 4], [52, 2, 4], [56, 5, 8]] },
  mayor: { ch: [m(0, 0, 4, 7, 14), m(7, 0, 4, 7, 9), m(9, 0, 3, 7, 10), m(5, 0, 4, 7, 11)], me: [[0, 0, 4], [4, 7, 4], [8, 5, 4], [12, 4, 4], [16, 2, 7], [24, -1, 7], [32, 0, 4], [36, 4, 4], [40, 9, 4], [44, 7, 4], [48, 5, 7], [56, 9, 8]] },
  suena: { ch: [m(5, 0, 4, 7, 11), m(0, 0, 4, 7, 11), m(7, 0, 5, 7, 9), m(9, 0, 3, 7, 10)], me: [[0, 12, 4], [6, 9, 4], [12, 7, 4], [16, 4, 8], [28, 7, 4], [32, 2, 4], [38, 7, 4], [44, 11, 4], [48, 9, 8], [60, 4, 4]] },
  guerra: { ch: [m(0, 0, 3, 7, 12), m(8, 0, 4, 7, 12), m(5, 0, 3, 7, 12), m(7, 0, 4, 7, 10)], me: [[0, 0, 3], [3, 0, 2], [6, 7, 4], [12, 5, 4], [16, 3, 3], [19, 3, 2], [22, 8, 4], [28, 7, 4], [32, 5, 3], [35, 8, 3], [38, 12, 5], [44, 8, 4], [48, 7, 6], [54, 11, 6], [60, 7, 4]] }
};
/* tema: pulso, tónica (MIDI), progresión, mezcla de capas [pad, arp, bajo, melodía, percusión] y plan de secciones */
const TH = {
  portada: { n: 'A la deriva', bpm: 62, k: 57, p: 'serp', pad: 1, arp: 'lento', bass: 'larga', lead: 'piano', rv: .55, plan: ['p', 'pm', 'pa', 'pam', 'pabm', 'pab', 'pm', 'pa'] },
  nave: { n: 'La Ouroboros', bpm: 78, k: 57, p: 'serp', pad: .8, arp: 'suave', bass: 'paso', lead: 'electrico', dr: 'lofi', rv: .32, plan: ['pa', 'pab', 'pabd', 'pabdm', 'pabdm', 'pbd', 'pam', 'pabd'] },
  taller: { n: 'Átomo por átomo', bpm: 88, k: 60, p: 'mayor', pad: .55, arp: 'marimba', bass: 'paso', lead: 'campana', dr: 'cepillo', rv: .26, plan: ['pa', 'pab', 'pabd', 'pabd', 'pabdm', 'pabd', 'pa', 'pabm'] },
  destileria: { n: 'Gota a gota', bpm: 72, k: 65, p: 'suena', pad: .7, arp: 'gotas', bass: 'larga', lead: 'campana', rv: .5, plan: ['pa', 'pab', 'pabm', 'pab', 'pam', 'pa'] },
  vuelo: { n: 'Entre las rocas', bpm: 116, k: 57, p: 'dorica', pad: .5, arp: 'motor', bass: 'corcheas', lead: 'sinte', dr: 'marcha', rv: .24, plan: ['abd', 'pabd', 'pabdm', 'pabdm', 'pabd', 'pabdm'] },
  batalla: { n: 'Reacción violenta', bpm: 132, k: 52, p: 'guerra', pad: .5, arp: 'motor', bass: 'corcheas', lead: 'sinte', dr: 'marcha', rv: .18, plan: ['bd', 'abd', 'abdm', 'pabdm', 'pabd', 'pabdm'] },
  jefe: { n: 'Lo que no quiere ser entendido', bpm: 144, k: 50, p: 'guerra', pad: .8, arp: 'motor', bass: 'galope', lead: 'sinte', dr: 'doble', rv: .22, plan: ['pbd', 'pabdm', 'pabdm', 'pabd', 'pabdm'] },
  relato: { n: 'ÉTER habla', bpm: 58, k: 55, p: 'honda', pad: .9, arp: 'lento', bass: 'larga', lead: 'piano', rv: .6, plan: ['p', 'pa', 'pam', 'pm', 'pab', 'pabm'] },
  final: { n: 'Disolución', bpm: 54, k: 62, p: 'mayor', pad: 1, arp: 'lento', bass: 'larga', lead: 'piano', rv: .7, plan: ['p', 'pm', 'pam', 'pabm', 'pabm', 'pam', 'pm', 'p'] }
};
/* la nave cambia con la temporada: [nombre, tónica, progresión, pulso, melodía] */
const SEAS = [['La Ouroboros', 57, 'serp', 78, 'electrico'], ['Botica', 60, 'mayor', 82, 'electrico'], ['Doble hélice', 62, 'dorica', 84, 'campana'], ['Lo vivo', 55, 'suena', 76, 'electrico'], ['Tesis', 59, 'serp', 86, 'sinte'],
  ['Génesis', 53, 'suena', 72, 'campana'], ['Los huecos de la tabla', 57, 'dorica', 88, 'electrico'], ['La isla', 52, 'honda', 80, 'sinte'], ['Contacto', 61, 'suena', 74, 'campana'], ['Se van despidiendo', 55, 'honda', 64, 'piano']];
/* arpegios: [cada cuántos pasos, orden de notas del acorde, octava, volumen, duración] */
const ARP = { lento: [4, [0, 2, 1, 3], 12, .2, 7], suave: [2, [0, 2, 3, 1, 2, 0, 3, 2], 12, .17, 3], marimba: [2, [0, 1, 2, 3, 2, 1, 3, 2], 12, .26, 2], gotas: [3, [3, 1, 2, 0, 3], 24, .2, 5], motor: [1, [0, 0, 2, 0, 3, 0, 2, 1], 12, .13, 1] };
const DR = { // [paso, pieza, volumen] en un compás
  lofi: [[0, 'k', .7], [7, 'k', .35], [10, 'k', .5], [8, 'r', .4], [2, 'h', .12], [4, 'h', .2], [6, 'h', .12], [10, 'h', .12], [12, 'h', .2], [14, 'h', .16]],
  cepillo: [[0, 'k', .45], [8, 'k', .35], [4, 'r', .25], [12, 'r', .28], [2, 'h', .12], [6, 'h', .12], [10, 'h', .12], [14, 'h', .14]],
  marcha: [[0, 'k', .9], [4, 'k', .8], [8, 'k', .9], [12, 'k', .8], [4, 's', .5], [12, 's', .55], [2, 'h', .22], [6, 'h', .22], [10, 'h', .22], [14, 'h', .26]],
  doble: [[0, 'k', 1], [3, 'k', .6], [6, 'k', .7], [8, 'k', 1], [11, 'k', .6], [4, 's', .6], [12, 's', .65], [15, 's', .25], [0, 'h', .2], [2, 'h', .26], [4, 'h', .2], [6, 'h', .26], [8, 'h', .2], [10, 'h', .26], [12, 'h', .2], [14, 'h', .3]]
};
/* ---------- instrumentos sobre un contexto cualquiera (también sirve para medir sin sonar) ---------- */
function rig(c, out) {
  const R = c.sampleRate, noise = c.createBuffer(1, R, R), nd = noise.getChannelData(0); let sd = 7; for (let i = 0; i < R; i++) { sd = (sd * 16807) % 2147483647; nd[i] = sd / 1073741823.5 - 1; }
  const ir = c.createBuffer(2, R * 2.2 | 0, R); for (let q = 0; q < 2; q++) { const d = ir.getChannelData(q); let lp = 0; for (let i = 0; i < d.length; i++) { const k = i / d.length; lp += (nd[(i * (q + 1) + q * 991) % R] - lp) * (.55 - .4 * k); d[i] = lp * Math.pow(1 - k, 2.6); } }
  const rev = c.createConvolver(); rev.buffer = ir; const rg = c.createGain(); rg.gain.value = .9; rev.connect(rg).connect(out);
  const env = (g, t, a, v, d) => { g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + a + d); };
  const osc = (f, type, t, end, to, det) => { const o = c.createOscillator(); o.type = type; o.frequency.value = f; if (det) o.detune.value = det; o.connect(to); o.start(t); o.stop(end); return o; };
  const I = {
    piano(f, t, d, v, to) { const g = c.createGain(), h = c.createGain(), l = c.createBiquadFilter(); l.type = 'lowpass'; l.frequency.setValueAtTime(Math.min(6000, f * 7), t); l.frequency.exponentialRampToValueAtTime(Math.max(300, f * 1.6), t + 1.2); env(g, t, .008, v, Math.max(1.4, d * 1.5)); env(h, t, .004, v * .28, .5); const e = t + Math.max(1.4, d * 1.5) + .1; osc(f, 'triangle', t, e, l); osc(f * 2, 'sine', t, e, h); l.connect(g); g.connect(to); h.connect(to); },
    electrico(f, t, d, v, to) { const g = c.createGain(), mo = c.createGain(), e = t + Math.max(.9, d * 1.3) + .1, o = osc(f, 'sine', t, e, g); mo.gain.setValueAtTime(f * 1.1, t); mo.gain.exponentialRampToValueAtTime(f * .08, t + .5); osc(f * 2, 'sine', t, e, mo); mo.connect(o.frequency); env(g, t, .01, v, Math.max(.9, d * 1.3)); g.connect(to); },
    campana(f, t, d, v, to) { const g = c.createGain(), h = c.createGain(), e = t + 1.9; env(g, t, .005, v * .8, 1.7); env(h, t, .003, v * .22, .7); osc(f, 'sine', t, e, g); osc(f * 2.76, 'sine', t, e, h); g.connect(to); h.connect(to); },
    sinte(f, t, d, v, to) { const g = c.createGain(), l = c.createBiquadFilter(), e = t + d + .25; l.type = 'lowpass'; l.Q.value = 3; l.frequency.setValueAtTime(700, t); l.frequency.linearRampToValueAtTime(2300, t + .08); l.frequency.linearRampToValueAtTime(1100, t + d); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v * .55, t + .02); g.gain.setValueAtTime(v * .5, t + d * .8); g.gain.linearRampToValueAtTime(.0001, t + d + .2); osc(f, 'sawtooth', t, e, l, -6); osc(f, 'square', t, e, l, 7); l.connect(g); g.connect(to); },
    toque(f, t, d, v, to) { const g = c.createGain(); env(g, t, .004, v, d); osc(f, 'triangle', t, t + d + .05, g); g.connect(to); },
    bajo(f, t, d, v, to) { const g = c.createGain(), l = c.createBiquadFilter(); l.type = 'lowpass'; l.frequency.setValueAtTime(520, t); l.frequency.exponentialRampToValueAtTime(170, t + d); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + .015); g.gain.setValueAtTime(v * .8, t + d * .7); g.gain.linearRampToValueAtTime(.0001, t + d); osc(f, 'triangle', t, t + d + .05, l); osc(f, 'sawtooth', t, t + d + .05, l).detune.value = 4; l.connect(g); g.connect(to); },
    pad(fs, t, d, v, to) { const l = c.createBiquadFilter(), g = c.createGain(); l.type = 'lowpass'; l.Q.value = .6; l.frequency.setValueAtTime(420, t); l.frequency.linearRampToValueAtTime(1050, t + d * .5); l.frequency.linearRampToValueAtTime(420, t + d + .8); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + Math.min(1.1, d * .4)); g.gain.setValueAtTime(v, t + d * .85); g.gain.linearRampToValueAtTime(.0001, t + d + .9); fs.forEach((f, i) => { osc(f, 'sawtooth', t, t + d + 1, l, -5 + i * 3); osc(f, 'triangle', t, t + d + 1, l, 6 - i * 2); }); l.connect(g); g.connect(to); },
    dr(k, t, v, to) {
      if (k === 'k') { const g = c.createGain(), o = osc(110, 'sine', t, t + .3, g); o.frequency.setValueAtTime(130, t); o.frequency.exponentialRampToValueAtTime(42, t + .12); env(g, t, .002, v * .9, .24); g.connect(to); return; }
      const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = noise; f.type = k === 'h' ? 'highpass' : 'bandpass'; f.frequency.value = k === 'h' ? 7000 : k === 's' ? 1900 : 1100; f.Q.value = k === 'h' ? .5 : .8; env(g, t, .001, v * (k === 'h' ? .5 : .9), k === 'h' ? .05 : k === 's' ? .16 : .08); s.connect(f).connect(g).connect(to); s.start(t, (t * 7.3) % .6, .3);
      if (k === 's') { const q = c.createGain(); env(q, t, .001, v * .4, .09); osc(190, 'triangle', t, t + .12, q); q.connect(to); }
    }
  };
  return { I, rev };
}
/* ---------- un tema en marcha: play(paso, tiempo) agenda un dieciseisavo ---------- */
function voice(c, rg, out, th) {
  const g = c.createGain(), wet = c.createGain(), dl = c.createDelay(1), df = c.createGain(); g.connect(out); wet.gain.value = th.rv; g.connect(wet); wet.connect(rg.rev);
  const sp = 60 / th.bpm / 4, P = PR[th.p], A = ARP[th.arp]; dl.delayTime.value = Math.min(.95, sp * 3); df.gain.value = .28; const sn = c.createGain(); sn.gain.value = .3; sn.connect(dl); dl.connect(df); df.connect(dl); dl.connect(g);
  const rnd = n => { const q = Math.sin(n * 12.9898 + th.k) * 43758.5453; return q - Math.floor(q); };
  return { g, sp, play(s, t) {
    const bar = Math.floor(s / 16), b4 = bar % 4, st = s % 16, st4 = s % 64, on = th.plan[Math.floor(bar / 4) % th.plan.length], [rt, no] = P.ch[b4], has = k => on.includes(k), hum = (rnd(s) - .5) * .012, I = rg.I;
    if (has('p') && st === 0) I.pad(no.map((n, i) => hz(th.k + ((rt + n) % 12) + (i > 2 ? 12 : 0))), t, sp * 16, .055 * th.pad, g);
    if (has('b')) { const lo = th.k + rt - (th.k + rt > 62 ? 24 : 12) - (th.k + rt > 74 ? 12 : 0) - 0, f = hz(lo > 50 ? lo - 12 : lo), q = th.bass;
      if (q === 'larga') { if (st === 0) I.bajo(f, t, sp * 14, .26, g); }
      else if (q === 'paso') { if (st === 0) I.bajo(f, t, sp * 6, .3, g); else if (st === 7) I.bajo(f, t, sp * 2, .18, g); else if (st === 10) I.bajo(f * 1.4983, t, sp * 4, .22, g); }
      else if (q === 'corcheas') { if (st % 2 === 0) I.bajo(st === 14 ? f * 2 : f, t, sp * 1.7, st % 4 ? .24 : .32, g); }
      else if (st % 4 !== 1) I.bajo(f, t, sp * .9, st % 4 ? .24 : .34, g); }
    if (has('a') && s % A[0] === 0) { const i = Math.floor(s / A[0]), n = no[A[1][i % A[1].length]]; if (th.arp === 'motor' || rnd(s * 3) > .14) { const f = hz(th.k + rt % 12 + n + A[2] - 12 + (rnd(i) > .82 && th.arp !== 'motor' ? 12 : 0)), v = A[3] * (.75 + rnd(s + 5) * .4), q = th.arp; (q === 'gotas' ? I.campana : q === 'lento' ? I.piano : I.toque)(f, t + Math.max(0, hum), sp * A[4] * 1.4, v, g); if (q !== 'motor') I.toque(f, t, sp, v * .5, sn); } }
    if (has('m')) P.me.forEach(([p, n, d]) => { if (p === st4) { const f = hz(th.k + n + 12); I[th.lead](f, t + Math.max(0, hum), sp * d, th.lead === 'sinte' ? .22 : .3, g); I.toque(f, t, sp * 2, .1, sn); } });
    if (has('d') && th.dr) DR[th.dr].forEach(([p, k, v]) => { if (p === st) I.dr(k, t, v * .34 * (.9 + rnd(s + p) * .2), g); });
  } };
}
const theme = name => { const q = /^nave(\d+)$/.exec(name); if (!q) return TH[name] || TH.nave; const s = SEAS[(+q[1] - 1) % 10] || SEAS[0]; return Object.assign({}, TH.nave, { n: s[0], k: s[1], p: s[2], bpm: s[3], lead: s[4], dr: +q[1] === 10 ? '' : 'lofi' }); };
/* ---------- salida: música y efectos por separado, con limitador ---------- */
let C = null, MB = null, SB = null, RG = null, SR = null, cur = null, name = '', want = 'portada', step = 0, next = 0, timer = 0, set = () => ({}), allow = () => false, solo = '';
const lvl = v => Math.pow(Math.max(0, Math.min(10, v == null ? 7 : v)) / 10, 1.6);
function open() {
  if (C) return C; const X = window.AudioContext || window.webkitAudioContext; if (!X) return null; C = new X({ latencyHint: 'balanced' });
  const lim = C.createDynamicsCompressor(); lim.threshold.value = -10; lim.knee.value = 8; lim.ratio.value = 6; lim.attack.value = .004; lim.release.value = .18; lim.connect(C.destination);
  MB = C.createGain(); SB = C.createGain(); MB.connect(lim); SB.connect(lim); RG = rig(C, MB); volume(); return C;
}
function volume() { if (!C) return; const s = set(); MB.gain.setTargetAtTime(s.mus ? lvl(s.vm) * 1.35 : 0, C.currentTime, .05); SB.gain.setTargetAtTime(s.snd ? lvl(s.vs) * 1.5 : 0, C.currentTime, .03); }
function sched() {
  if (!C || C.state !== 'running') return; const w = solo || want;
  if (w !== name || !cur) { const t = C.currentTime; if (cur) { const o = cur; o.g.gain.cancelScheduledValues(t); o.g.gain.setTargetAtTime(0, t, .45); setTimeout(() => { try { o.g.disconnect(); } catch (e) { } }, 2600); } name = w; cur = voice(C, RG, MB, theme(w)); cur.g.gain.setValueAtTime(0, t); cur.g.gain.linearRampToValueAtTime(1, t + (/batalla|jefe|vuelo/.test(w) ? .3 : 1.8)); step = 0; next = t + .12; }
  if (next < C.currentTime - .3) next = C.currentTime + .05; // volvió de una pausa: no se amontonan notas
  while (next < C.currentTime + .42) { cur.play(step++, next); next += cur.sp; }
}
function start() { if (!allow() || !set().mus && !set().snd) return; try { if (!open()) return; if (C.state !== 'running') C.resume(); if (set().mus && !timer) timer = setInterval(sched, 130); } catch (e) { } }
function stop() { clearInterval(timer); timer = 0; if (cur) { try { cur.g.gain.setTargetAtTime(0, C.currentTime, .15); const o = cur; setTimeout(() => { try { o.g.disconnect(); } catch (e) { } }, 900); } catch (e) { } } cur = null; name = ''; }
function sleep() { clearInterval(timer); timer = 0; if (C && C.state === 'running') C.suspend().catch(() => { }); }
/* ---------- efectos: [notas MIDI, separación, instrumento, duración, volumen] ---------- */
const FX = { tap: [[84], 0, 'toque', .06, .1], bond: [[79, 86], .045, 'campana', .2, .2], ok: [[72, 76, 79], .07, 'electrico', .3, .24], bad: [[52, 46], .1, 'sinte', .12, .26], hit: [[64, 57], .035, 'toque', .09, .3], crit: [[88, 93, 100], .045, 'campana', .2, .26], heal: [[67, 74, 79], .08, 'electrico', .4, .2], pour: [[74, 79, 77], .05, 'toque', .12, .14], win: [[69, 76, 74, 72, 76, 81], .1, 'campana', .5, .3], lose: [[69, 65, 62, 57], .16, 'electrico', .6, .26], boom: [[], 0, '', 0, 0], fuse: [[45, 57, 69, 81, 88], .06, 'electrico', .5, .26] };
function sfx(k) {
  const q = FX[k]; if (!q || !allow() || !set().snd) return;
  try { if (!open()) return; if (C.state !== 'running') C.resume(); const t = C.currentTime + .005; if (k === 'boom' || k === 'fuse') { RG.I.dr('k', t, k === 'boom' ? .9 : .5, SB); RG.I.dr('s', t, k === 'boom' ? .55 : .2, SB); } q[0].forEach((n, i) => RG.I[q[2]](hz(n), t + i * q[1], q[3], q[4], SB)); } catch (e) { }
}
/* mide un tema sin sonar: pico, volumen medio y equilibrio (lo usa tools/musica.mjs) */
async function measure(nm, sec) { const O = new OfflineAudioContext(2, 32000 * sec, 32000), bus = O.createGain(); bus.gain.value = lvl(7) * 1.35; const lim = O.createDynamicsCompressor(); lim.threshold.value = -10; lim.ratio.value = 6; bus.connect(lim).connect(O.destination); const r = rig(O, bus), v = voice(O, r, bus, theme(nm)); for (let s = 0, t = .05; t < sec - 1; s++, t += v.sp) v.play(s, t); return O.startRendering(); }
return { init: (s, a) => { set = s; allow = a; }, start, stop, sleep, sfx, volume, measure, go: n => { want = n; }, solo: n => { solo = n || ''; start(); }, now: () => name, solo_: () => solo, TH, SEAS, title: n => theme(n).n, get on() { return !!timer; } };
})();
