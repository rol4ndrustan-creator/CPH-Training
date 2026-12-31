// Pintu masuk sederhana dengan satu kata sandi bersama. Ini menahan pengunjung biasa, bukan pengamanan data:
// berkas isi dan repositori tetap bisa dibuka langsung. Jangan menaruh materi rahasia di sini.
import { GARAM, HASH } from './kunci-data.js';
import { hash } from './kunci-hash.js';
const K = 'cphMasuk', akar = document.documentElement, f = document.getElementById('kunci'), i = document.getElementById('sandi'), o = f.querySelector('output'), b = f.querySelector('[type=submit]');
const BATAS = 60 * 60 * 1000; // keluar otomatis setelah satu jam tanpa aktivitas
let sesi = null, catat = 0;
const tulis = () => { sesi = { h: HASH, t: Date.now() }; catat = sesi.t; try { localStorage.setItem(K, JSON.stringify(sesi)); } catch { /* sesi hanya untuk tab ini */ } };
const berlaku = () => { let s = sesi; try { s = JSON.parse(localStorage.getItem(K)); } catch { /* pakai sesi di memori */ } const d = Date.now() - s?.t; return s?.h === HASH && d > -60000 && d < BATAS; };
const keluar = (otomatis) => { akar.classList.add('terkunci'); sesi = null; try { localStorage.removeItem(K); if (otomatis) sessionStorage.setItem('cphHabis', '1'); } catch { /* penyimpanan dimatikan */ } location.reload(); };
const periksa = () => { if (sesi && !berlaku()) keluar(true); };
// Waktu dicek dulu sebelum aktivitas dicatat, supaya HP yang lama terkunci tidak lanjut hanya karena disentuh.
const aktif = () => { if (!sesi) return; if (!berlaku()) keluar(true); else if (Date.now() - catat > 15000) tulis(); };
const buka = () => {
  tulis(); akar.classList.remove('terkunci'); f.remove();
  for (const n of ['pointerdown', 'keydown', 'scroll', 'hashchange']) addEventListener(n, aktif, { capture: true, passive: true });
  for (const n of ['focus', 'pageshow', 'storage']) addEventListener(n, periksa);
  document.addEventListener('visibilitychange', periksa); setInterval(periksa, 15000);
  return import('./main.js').catch((e) => { console.error(e); document.getElementById('m').innerHTML = '<p class="w pg">Konten tidak dapat dimuat. Periksa koneksi internet, lalu muat ulang halaman ini.</p>'; });
};
document.getElementById('keluar').onclick = () => keluar(false);
if (berlaku()) buka();
else {
  try { if (sessionStorage.getItem('cphHabis')) { o.textContent = 'Anda keluar otomatis setelah 1 jam tanpa aktivitas. Silakan masuk kembali.'; sessionStorage.removeItem('cphHabis'); } } catch { /* penyimpanan dimatikan */ }
  f.hidden = false; i.focus();
  document.getElementById('lihat').onchange = (e) => { i.type = e.target.checked ? 'text' : 'password'; };
  f.onsubmit = async (e) => {
    e.preventDefault(); b.disabled = true; o.textContent = 'Memeriksa…';
    try {
      if (await hash(i.value.trim(), GARAM) === HASH) { await buka(); document.getElementById('m').focus(); return; }
      o.textContent = 'Kata sandi salah. Periksa huruf besar dan simbolnya.'; i.setAttribute('aria-invalid', 'true'); i.select();
    } catch (x) { console.error(x); o.textContent = 'Browser ini tidak mendukung pemeriksaan kata sandi. Gunakan Chrome atau Safari versi terbaru.'; }
    b.disabled = false;
  };
}
