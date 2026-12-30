// Pintu masuk sederhana dengan satu kata sandi bersama. Ini menahan pengunjung biasa, bukan pengamanan data:
// berkas isi dan repositori tetap bisa dibuka langsung. Jangan menaruh materi rahasia di sini.
import { GARAM, HASH } from './kunci-data.js';
import { hash } from './kunci-hash.js';
const K = 'cphMasuk', akar = document.documentElement, f = document.getElementById('kunci'), i = document.getElementById('sandi'), o = f.querySelector('output'), b = f.querySelector('[type=submit]');
const ingat = () => { try { return localStorage.getItem(K); } catch { return null; } };
const buka = () => { akar.classList.remove('terkunci'); f.remove(); return import('./main.js').catch((e) => { console.error(e); document.getElementById('m').innerHTML = '<p class="w pg">Isi belum bisa dimuat. Periksa koneksi, lalu muat ulang halaman ini.</p>'; }); };
document.getElementById('keluar').onclick = () => { try { localStorage.removeItem(K); } catch { /* penyimpanan dimatikan */ } location.reload(); };
if (ingat() === HASH) buka();
else {
  f.hidden = false; i.focus();
  document.getElementById('lihat').onchange = (e) => { i.type = e.target.checked ? 'text' : 'password'; };
  f.onsubmit = async (e) => {
    e.preventDefault(); b.disabled = true; o.textContent = 'Memeriksa…';
    try {
      if (await hash(i.value.trim(), GARAM) === HASH) { try { localStorage.setItem(K, HASH); } catch { /* masuk untuk kunjungan ini saja */ } await buka(); document.getElementById('m').focus(); return; }
      o.textContent = 'Kata sandi salah. Periksa huruf besar dan simbolnya.'; i.setAttribute('aria-invalid', 'true'); i.select();
    } catch (x) { console.error(x); o.textContent = 'Browser ini tidak bisa memeriksa kata sandi. Coba Chrome atau Safari terbaru.'; }
    b.disabled = false;
  };
}
