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
await b.close(); console.log(process.env.SANDI ? 'Lulus' : 'Lulus, tanpa uji kata sandi benar');
