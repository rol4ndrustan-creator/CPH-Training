// Halaman masuk. Uji kata sandi yang benar hanya jalan bila SANDI diisi: SANDI='...' node tests/kunci.mjs
import { createRequire } from 'node:module';
import assert from 'node:assert';
const { chromium } = createRequire(import.meta.url)('playwright');
const base = process.env.URL || 'http://localhost:8080/', b = await chromium.launch();
for (const w of [1440, 390, 375]) {
  const p = await b.newPage({ viewport: { width: w, height: 844 } }), minta = [], salah = []; p.on('request', (r) => minta.push(r.url())); p.on('pageerror', (e) => salah.push(e.message)); p.on('console', (m) => m.type() === 'error' && salah.push(m.text()));
  await p.goto(base + '#kabar'); await p.waitForSelector('#sandi');
  assert(!await p.isVisible('header') && !await p.isVisible('main') && !await p.isVisible('footer')); assert(!minta.some((u) => /main\.js|content\//.test(u)), 'isi dimuat sebelum masuk');
  assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  await p.fill('#sandi', 'salah-sekali'); await p.keyboard.press('Enter'); await p.waitForFunction(() => /salah/.test(document.getElementById('ks').textContent)); assert(!await p.isVisible('main'));
  if (process.env.SANDI) {
    await p.fill('#sandi', process.env.SANDI + ' '); await p.keyboard.press('Enter'); await p.waitForSelector('html.siap'); assert(await p.isVisible('main') && p.url().endsWith('#kabar'));
    await p.reload(); await p.waitForSelector('html.siap'); await p.click('#keluar'); await p.waitForSelector('#sandi');
  }
  assert.deepEqual(salah, []); await p.close();
}
// Keluar otomatis: jam palsu, sesi dibuat dari hash
{
  const { HASH } = await import('../app/kunci-data.js'), c = await b.newContext(), mulai = Date.now(), menit = 60000;
  const buat = async (umur) => { const p = await c.newPage(); await p.clock.install({ time: mulai }); await p.goto(base + 'assets/img/logo.png'); await p.evaluate(([h, t]) => localStorage.setItem('cphMasuk', JSON.stringify({ h, t })), [HASH, mulai - umur]); await p.goto(base + '#kabar'); return p; };
  let p = await buat(61 * menit); await p.waitForSelector('#sandi'); assert(!await p.isVisible('main'), 'sesi lama harus ditolak'); await p.close();
  p = await buat(0); await p.waitForSelector('html.siap');
  await p.clock.fastForward(50 * menit); await p.keyboard.press('Shift'); await p.clock.fastForward(50 * menit); assert(await p.isVisible('main'), 'aktivitas harus memperpanjang sesi');
  const lain = await c.newPage(); await lain.clock.install({ time: mulai + 100 * menit }); await lain.goto(base); await lain.waitForSelector('html.siap');
  await p.clock.fastForward(61 * menit); await p.waitForSelector('#sandi'); await p.waitForFunction(() => /otomatis/.test(document.getElementById('ks').textContent)); assert(!await p.isVisible('main') && p.url().endsWith('#kabar'));
  await lain.waitForSelector('#sandi'); await c.close();
}
await b.close(); console.log(process.env.SANDI ? 'Lulus' : 'Lulus, tanpa uji kata sandi benar');
