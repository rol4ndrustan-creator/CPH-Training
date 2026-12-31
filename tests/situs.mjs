// Pemeriksaan browser: setiap halaman di empat lebar layar, tanpa galat konsol, gambar rusak, atau geseran samping.
// Pakai: npm start (terminal lain), lalu npm test [lebar...]
import { HASH } from '../app/kunci-data.js';
import { createRequire } from 'module';
const require = createRequire(import.meta.url); const { chromium } = require('playwright');
const base = process.env.URL || 'http://localhost:8080/', W = process.argv.slice(2).map(Number); if (!W.length) W.push(1440, 768, 390, 375);
const b = await chromium.launch(); let bad = 0;
const fail = (...a) => { bad++; console.log('GAGAL', ...a); };
await Promise.all(W.map(async (w) => {
  const p = await b.newPage({ viewport: { width: w, height: w < 700 ? 844 : 900 } }); await p.addInitScript((h) => { localStorage.setItem('cphMasuk', JSON.stringify({ h, t: Date.now() })); localStorage.setItem('cphJalur', '"b2b"'); }, HASH);
  await p.addInitScript(() => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t, ...a) { return /webgl/.test(t) ? null : g.call(this, t, ...a); }; }); // 3D diuji terpisah
  let at = ''; p.on('console', (m) => m.type() === 'error' && fail(w, at, m.text())); p.on('pageerror', (e) => fail(w, at, e.message)); p.on('response', (r) => r.status() > 399 && fail(w, at, r.status(), r.url()));
  await p.goto(base); await p.waitForSelector('html.siap');
  const R = await p.evaluate(async () => { const d = await import(new URL('app/data.js', document.baseURI).href), SM = (await import(new URL('content/simulasi.js', document.baseURI).href)).default.map((x) => x.id); return ['home', 'latihan', 'cari', 'progres', 'hitung/pelumas', 'hitung/ban', 'hitung/nilai', ...d.MODUL.filter((m) => m.hari[0].b).flatMap((m) => ['modul/' + m.id, 'tes/' + m.id, `buku/${m.id}`, `praktik/${m.id}/1`, `praktik/${m.id}/2`]), ...SM.map((x) => 'simulasi/' + x), 'materi', ...d.UNITMATERI.map((u) => 'materi/' + u.id), 'soal', 'cara', 'istilah', 'kembang/truk', 'kembang/tambang', 'produk/cb332', 'kembang/alat', 'kembang/lv', 'kembang/mobil', 'tanya', 'tanya/gemuk', 'ban', 'unit', 'produk', 'skenario', 'hitung', 'kredit', 'pasar', 'ev', 'kabar', 'mobil', 'aki', ...d.KABAR.kabar.map((x) => 'kabar/' + x.id), ...d.MOBIL.flatMap((c) => c.ban.map((_, i) => `mobil/${c.id}/${i}`)), ...d.TIPEAKI.map((t) => 'aki/' + t.k), 'ban/265%2F65R17', ...d.MODUL.flatMap((m) => m.hari.map((h) => h.id)), ...d.UNIT.flatMap((u) => [...u.p, ...(u.ban ? [1] : [])].map((_, i) => `unit/${u.id}/${i}`)), ...d.PRODUK.map((x) => 'produk/' + x.id), ...[...d.SKENARIO, ...d.KASUS].map((x) => 'skenario/' + x.id)]; });
  for (at of R) {
    const r = await p.evaluate(async (h) => { location.hash = h; await new Promise((r) => setTimeout(r, 25)); const o = []; { if (document.documentElement.scrollWidth > innerWidth) o.push('geser samping ' + document.documentElement.scrollWidth); for (const e of document.querySelectorAll('#m a,#m button')) if (e.offsetWidth && !e.textContent.trim() && !e.getAttribute('aria-label') && !e.querySelector('img')) o.push('tautan kosong ' + e.outerHTML.slice(0, 80)); } if (/undefined|NaN|\[object/.test(document.querySelector('#m').innerText)) o.push('teks rusak'); if (!document.querySelector('#m h1')) o.push('tanpa h1'); return o; }, at);
    r.forEach((x) => fail(w, at, x));
  }
  console.log(w, R.length, 'halaman'); await p.close();
}));
await b.close(); console.log(bad ? bad + ' masalah' : 'Lulus'); process.exit(bad ? 1 : 0);
