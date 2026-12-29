// Mide los temas sin sonar: pico, volumen medio (dB), graves/medios/agudos y silencios. Con --wav carpeta los guarda para escucharlos.
// Uso: node tools/musica.mjs [--wav carpeta]
import { createRequire } from 'node:module'; import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
const { chromium } = createRequire(import.meta.url)('playwright'), i = process.argv.indexOf('--wav'), dir = i > 0 ? process.argv[i + 1] : '';
const src = readFileSync(new URL('../src/audio.js', import.meta.url), 'utf8'), b = await chromium.launch(); if (dir) mkdirSync(dir, { recursive: true });
const names = ['portada', 'taller', 'destileria', 'vuelo', 'batalla', 'jefe', 'relato', 'final', 'jardin', 'caida', 'bucle', ...Array.from({ length: 10 }, (_, n) => 'nave' + (n + 1))]; let bad = 0;
const one = async n => {
  const p = await b.newPage(); await p.setContent('<p>'); await p.addScriptTag({ content: src });
  const r = await p.evaluate(async ([n, wav]) => {
    const sec = wav ? 75 : 40, a = await DE.audio.measure(n, sec), L = a.getChannelData(0), Q = a.getChannelData(1), N = L.length; let pk = 0, sq = 0, lo = 0, hi = 0, lp = 0, hp = 0, quiet = 0; const W = 32000; let w = 0;
    for (let i = 0; i < N; i++) { const s = (L[i] + Q[i]) / 2; pk = Math.max(pk, Math.abs(L[i]), Math.abs(Q[i])); sq += s * s; lp += (s - lp) * .04; hp += (s - hp) * .45; lo += lp * lp; hi += (s - hp) ** 2; w += s * s; if (i % W === W - 1) { if (Math.sqrt(w / W) < .002 && i > W * 2 && i < N - W * 2) quiet++; w = 0; } }
    let out = null; if (wav) { const v = new DataView(new ArrayBuffer(44 + N * 4)), T = (o, s) => [...s].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0))); T(0, 'RIFF'); v.setUint32(4, 36 + N * 4, true); T(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 2, true); v.setUint32(24, 32000, true); v.setUint32(28, 128000, true); v.setUint16(32, 4, true); v.setUint16(34, 16, true); T(36, 'data'); v.setUint32(40, N * 4, true); for (let i = 0; i < N; i++) { const f = Math.min(1, (N - i) / 96000); v.setInt16(44 + i * 4, L[i] * f * 32767, true); v.setInt16(46 + i * 4, Q[i] * f * 32767, true); } const u = new Uint8Array(v.buffer); let s = ''; for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode.apply(null, u.subarray(i, i + 32768)); out = btoa(s); }
    return { pk, db: 10 * Math.log10(sq / N), lo: lo / sq, hi: hi / sq, quiet, t: DE.audio.title(n), out };
  }, [n, !!dir]);
  await p.close(); const fail = r.pk > .99 || r.db < -34 || r.db > -12 || r.quiet > 0; if (fail) bad++; if (r.out) writeFileSync(`${dir}/${String(names.indexOf(n) + 1).padStart(2, '0')}-${r.t}.wav`, Buffer.from(r.out, 'base64'));
  return `${fail ? '✕' : '✓'} ${n.padEnd(11)} pico ${r.pk.toFixed(2)} · ${r.db.toFixed(1)} dB · graves ${(r.lo * 100).toFixed(0)} % · agudos ${(r.hi * 100).toFixed(0)} % · «${r.t}»`;
};
for (let k = 0; k < names.length; k += 6) console.log((await Promise.all(names.slice(k, k + 6).map(one))).join('\n'));
await b.close(); console.log(bad ? 'RESULTADO: ' + bad + ' temas por revisar' : 'RESULTADO: OK'); process.exit(bad ? 1 : 0);
