// Browser menyimpan berkas lama sampai 10 menit atau lebih. Bandingkan dengan server, lalu tawarkan versi baru.
let akhir = 0, baru = false;
const awal = Date.now();
const muat = () => { try { sessionStorage.setItem('cphVersi', Date.now()); } catch { /* penyimpanan dimatikan */ } location.reload(); };
async function cek() {
  if (baru || Date.now() - akhir < 600000) return; akhir = Date.now();
  const akar = new URL('.', document.baseURI).href, a = new Set([location.href.split('#')[0], ...performance.getEntriesByType('resource').map((r) => r.name).filter((u) => u.startsWith(akar) && /\.(js|css|json)$/.test(u))]);
  const ambil = (u, cache) => fetch(u, { cache }).then((r) => (r.ok ? r.text() : Promise.reject(r.status)));
  try { baru = (await Promise.all([...a].map(async (u) => (await ambil(u, 'force-cache')) !== (await ambil(u, 'no-cache'))))).some(Boolean); } catch { return; }
  if (!baru) return;
  let lalu = 0; try { lalu = +sessionStorage.getItem('cphVersi'); } catch { /* abaikan */ }
  if (Date.now() - awal < 12000 && scrollY < 80 && Date.now() - lalu > 60000) { muat(); return; }
  const d = document.createElement('div'); d.className = 'vbr'; d.setAttribute('role', 'status'); d.innerHTML = 'Versi baru tersedia. <button type="button">Muat ulang</button>'; d.querySelector('button').onclick = muat; document.body.append(d);
}
setTimeout(cek, 1500); setInterval(cek, 660000); document.addEventListener('visibilitychange', () => { if (!document.hidden) cek(); });
