// Pakai: node tests/soal.mjs [layar|alur]
// Lima soal hari ini: aturan pemilihan dan jadwal ulang, lalu alur di browser dengan tanggal palsu.
import { HASH } from '../app/kunci-data.js';
import { createRequire } from 'module'; import assert from 'assert';
const { chromium } = createRequire(import.meta.url)('playwright');
const base = process.env.URL || 'http://localhost:8080/', b = await chromium.launch(); let bad = 0;
const uji = async (n, f) => { try { await f(); console.log('ok', n); } catch (e) { bad++; console.log('GAGAL', n, e.message.slice(0, 400)); } };
const masuk = (p, t) => p.addInitScript(([h, t]) => { if (location.protocol !== 'about:') { localStorage.setItem('cphMasuk', JSON.stringify({ h, t })); localStorage.setItem('cphJalur', '"b2b"'); } }, [HASH, +new Date(t)]);
const buka = async (w, h) => { const c = await b.newContext({ viewport: { width: w, height: h }, reducedMotion: 'reduce' }), p = await c.newPage(); p.on('pageerror', (e) => { bad++; console.log('GAGAL', e.message); }); await p.clock.install({ time: new Date('2027-01-04T09:00:00') }); await masuk(p, '2027-01-04T09:00:00'); await p.addInitScript(() => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t, ...a) { return /webgl/.test(t) ? null : g.call(this, t, ...a); }; }); return p; };
const bagian = process.argv[2], layar = async () => Promise.all([[1440, 900], [768, 1024], [390, 844], [375, 667]].map(([w, h]) => uji(`muat di layar ${w}`, async () => {
  const x = await buka(w, h); await x.goto(base + '#home'); await x.waitForSelector('html.siap');
  // Pakai lima soal terpanjang supaya kasus terberat selalu teruji.
  await x.evaluate(async () => { const m = await import(new URL('app/soal.js', document.baseURI).href), pj = (q) => q.t.length + q.o.join('').length + q.w.length + q.o.length * 40; localStorage.setItem('cphSoal', JSON.stringify({ d: { [m.tanggal()]: { q: [...m.BANK].sort((a, b) => pj(b) - pj(a)).slice(0, 5).map((q) => q.id), j: {} } } })); location.hash = 'soal'; });
  await x.waitForSelector('.sq'); const lebih = [];
  const cek = async (n) => { const r = await x.evaluate(() => [document.documentElement.scrollWidth - innerWidth, Math.min(...[...document.querySelectorAll('.soal button')].map((e) => e.offsetHeight))]); if (r[0] > 0 || r[1] < 44) lebih.push([n, ...r]); };
  for (let i = 0; i < 5; i++) { await cek('soal'); await x.locator('[data-sq]').first().click(); await cek('jawab'); await x.waitForFunction(() => { const y = document.querySelector('[data-sn]').getBoundingClientRect(), n = document.querySelector('.nv').getBoundingClientRect(); return y.top >= 0 && y.bottom <= (n.top > innerHeight / 2 ? n.top : innerHeight); }, null, { timeout: 2500 }).catch(() => lebih.push('tombol tertutup atau di luar layar')); await x.click('[data-sn]'); }
  await cek('hasil'); if (process.env.FOTO) await x.screenshot({ path: `${process.env.FOTO}/hasil${w}.png` }); assert.deepEqual(lebih, []); await x.context().close();

})));
if (bagian !== 'alur') await layar();
if (bagian !== 'layar') {
const p = await buka(1280, 900); p.setDefaultTimeout(6000);
const ke = async (h, t) => { if (t) { await masuk(p, t); await p.clock.setSystemTime(new Date(t)); } await p.goto('about:blank'); await p.goto(base + '#' + h); await p.waitForSelector('html.siap'); };
const C = () => p.evaluate(() => JSON.parse(localStorage.getItem('cphSoal')));
const jawab = async (benar) => { const id = await p.getAttribute('.sqj', 'data-id'); const a = await p.evaluate(async (i) => (await import(new URL('app/soal.js', document.baseURI).href)).soal(i).a, id); const x = benar ? `[data-sq="${a}"]` : `[data-sq]:not([data-sq="${a}"])`; await p.locator(x).first().click(); return id; };
await ke('home');
await uji('bank soal: unik, lengkap, tanpa markup', async () => { const r = await p.evaluate(async () => { const m = await import(new URL('app/soal.js', document.baseURI).href); return { n: m.BANK.length, u: new Set(m.BANK.map((q) => q.id)).size, x: m.BANK.filter((q) => /[<>&]/.test(q.t) || !(q.a in q.o) || !q.w || new Set(q.o).size !== q.o.length).map((q) => q.t) }; }); assert(r.n >= 120); assert.equal(r.n, r.u); assert.deepEqual(r.x, []); });
await uji('setiap soal punya gambar sendiri yang termuat', async () => { const r = await p.evaluate(async () => { const m = await import(new URL('app/soal.js', document.baseURI).href), g = [...new Set(m.BANK.map((q) => q.g))]; const x = await Promise.all(g.filter(Boolean).map(async (i) => (await fetch(`assets/img/${i}.webp`, { method: 'HEAD' })).ok ? 0 : i)); return { tanpa: m.BANK.filter((q) => !q.g).map((q) => q.id), hilang: x.filter(Boolean), coolant: m.BANK.filter((q) => /coolant/i.test(q.t)).map((q) => q.g) }; }); assert.deepEqual([r.tanpa, r.hilang], [[], []]); assert(r.coolant.length && r.coolant.every((g) => /coolant/.test(g))); });
await uji('aturan: 300 hari, yang salah kembali, tidak berulang sebelum bank habis', async () => {
  const r = await p.evaluate(async () => {
    const m = await import(new URL('app/soal.js', document.baseURI).href), e = [];
    const c = m.kosong(null); let h = '2027-01-01'; const lihat = new Set(), set = new Set();
    for (let i = 0; i < m.BANK.length / 5; i++) { const s = m.hariIni(c, h); if (s.q.length !== 5 || new Set(s.q).size !== 5) e.push('jumlah ' + h); if (m.hariIni(c, h) !== s) e.push('berubah dalam sehari'); s.q.forEach((q) => { if (lihat.has(q)) e.push('terulang ' + h); lihat.add(q); s.j[q] = 1; m.catat(c, q, true, h); }); set.add(s.q.join()); h = m.geser(h, 1); }
    if (lihat.size !== m.BANK.length || set.size !== m.BANK.length / 5) e.push('cakupan ' + lihat.size);
    for (let i = 0; i < 276; i++) { const s = m.hariIni(c, h); if (new Set(s.q).size !== 5) e.push('jumlah2 ' + h); s.q.forEach((q) => { const ok = Math.random() > .4; s.j[q] = ok ? 1 : 0; m.catat(c, q, ok, h); }); h = m.geser(h, 1); }
    if (Object.keys(c.d).length > 32) e.push('catatan menumpuk');
    const d = m.kosong(null), q = m.BANK[0].id, urut = []; let t = '2027-01-01'; m.catat(d, q, false, t); for (let i = 0; i < 4; i++) { t = d.s[q][1]; urut.push(t); if (i < 1 && !m.pilih(d, t).includes(q)) e.push('yang salah tidak kembali'); m.catat(d, q, true, t); m.catat(d, q, true, t); } urut.push(d.s[q][1]);
    const k = m.kosong(null); m.BANK.slice(0, 20).forEach((x) => m.catat(k, x.id, false, '2027-01-01')); const n = m.pilih(k, '2027-01-02').filter((x) => k.s[x]).length;
    return { e, urut, n, g: [m.geser('2027-12-31', 1), m.geser('2028-02-28', 1)] };
  });
  assert.deepEqual(r.e, []); assert.deepEqual(r.urut, ['2027-01-02', '2027-01-05', '2027-01-12', '2027-01-26', '2027-02-25']); assert.equal(r.n, 3); assert.deepEqual(r.g, ['2028-01-01', '2028-02-29']);
});
let salah1, set1;
await uji('mengerjakan lima soal, dilanjutkan setelah ditutup', async () => {
  await p.evaluate(() => localStorage.removeItem('cphSoal')); await ke('home'); await p.click('.sl5'); await p.waitForSelector('.sq'); set1 = (await C()).d['2027-01-04'].q;
  salah1 = await jawab(false); assert(/Kurang tepat/.test(await p.innerText('.sqj'))); assert.equal(await p.locator('.sqo .y').count(), 1); assert.equal(await p.evaluate(() => document.activeElement.textContent), 'Soal berikutnya');
  await p.keyboard.press('Enter'); await jawab(true); await ke('home'); assert(/Lanjutkan dari soal 3/.test(await p.innerText('.sl5'))); await ke('soal'); assert(/Soal 3 dari 5/.test(await p.innerText('.sqh')));
  for (let i = 0; i < 3; i++) { await jawab(true); await p.click('[data-sn]'); }
  assert(/4\s*dari 5/.test(await p.innerText('.cin'))); assert.equal(await p.locator('.slh li').count(), 1); await ke('home'); assert(/4 dari 5 benar/.test(await p.innerText('.sl5')));
});
await uji('latihan tambahan berbeda dan tidak mengubah nilai', async () => { await ke('soal'); await p.click('[data-sl]'); const id = await p.getAttribute('.sqj', 'data-id'); assert(!set1.includes(id)); for (let i = 0; i < 5; i++) { await jawab(true); await p.click('[data-sn]'); } assert(/tidak memengaruhi/.test(await p.innerText('.skr'))); const c = await C(); assert.equal(Object.values(c.d['2027-01-04'].j).reduce((a, x) => a + x), 4); assert.equal(c.r[0], 1); });
await uji('besok: soal baru, yang salah kembali, hari berturut-turut', async () => {
  await ke('home', '2027-01-05T08:00:00'); await ke('soal'); const q = (await C()).d['2027-01-05'].q; assert(q.includes(salah1)); assert.equal(q.filter((x) => set1.includes(x)).length, 1);
  for (let i = 0; i < 5; i++) { await jawab(true); await p.click('[data-sn]'); } assert(/2 hari berturut-turut/.test(await p.innerText('.skr'))); assert.equal(await p.locator('.pkn .ok').count(), 2);
  await ke('home', '2027-01-08T08:00:00'); assert(!/berturut/.test(await p.innerText('.sl5')));
});
await uji('lewat tengah malam: jawaban masuk ke hari asalnya', async () => { await ke('soal', '2027-01-09T23:58:00'); for (let i = 0; i < 4; i++) { await jawab(true); await p.click('[data-sn]'); } await p.clock.setSystemTime(new Date('2027-01-10T00:03:00')); await jawab(true); await p.click('[data-sn]'); assert(/5\s*dari 5/.test(await p.innerText('.cin'))); const c = await C(); assert.equal(Object.keys(c.d['2027-01-09'].j).length, 5); });
await uji('salah di kuis modul muncul besok', async () => { await p.evaluate(() => localStorage.removeItem('cphSoal')); await ke('ban1-1', '2027-02-01T08:00:00'); await p.locator('.q').first().locator(`[data-o]:not([data-o="${await p.locator('.q').first().getAttribute('data-a')}"])`).first().click(); const s = (await C()).s; assert.equal(Object.keys(s).length, 1); assert.deepEqual(Object.values(s)[0], [0, '2027-02-02']); await ke('soal', '2027-02-02T08:00:00'); assert((await C()).d['2027-02-02'].q.includes(Object.keys(s)[0])); });
await uji('catatan rusak atau soal yang dihapus tidak merusak halaman', async () => { await p.evaluate(() => localStorage.setItem('cphSoal', JSON.stringify({ s: { 'hilang-1:x': [0, '2027-01-01'] }, d: { '2027-02-02': { q: ['hilang-1:x', 'a', 'b', 'c', 'd'], j: {} } } }))); await ke('soal'); assert(/Soal 1 dari 5/.test(await p.innerText('.sqh'))); });
}
await b.close(); console.log(bad ? bad + ' gagal' : 'Lulus'); process.exit(bad ? 1 : 0);
