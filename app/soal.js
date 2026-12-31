// Lima soal acak setiap hari. Soal yang salah kembali besok, lalu berjarak makin panjang sampai diingat.
// Catatan disimpan di perangkat ini saja: cphSoal = { s: { idSoal: [tahap, tanggalMuncul] }, d: { tanggal: { q: [idSoal], j: { idSoal: 1|0 } } }, r: [runtun, tanggalTerakhir] }
import { MODUL, UNITMATERI, DIVISI } from './data.js';
import { GAMBARSOAL } from '../content/gambar-soal.js';
import { kode } from '../content/jalur.js';
export const JUMLAH = 5;
const JARAK = [1, 3, 7, 14, 30], HAFAL = JARAK.length - 1;
// Kunci soal dari teksnya, jadi catatan tetap cocok walau urutan soal berubah.
const sidik = (t) => { let h = 5381; for (const c of t) h = (h * 33 ^ c.charCodeAt()) >>> 0; return h.toString(36); };
// Soal materi produk dikelompokkan per kategori supaya tidak mendominasi latihan harian.
const KEL = Object.fromEntries(DIVISI.map((d) => [d.id, { id: 'materi-' + d.id, t: `Materi Produk ${d.n}`, d }]));
export const BANK = [...MODUL.flatMap((m) => m.hari.flatMap((d, i) => (d.b || []).filter((b) => b[1] === 'QUIZ').flatMap((b) => b[3].map(([t, o, a, w]) => ({ id: `${d.id}:${sidik(t)}`, h: d.id, n: i + 1, m, t, o, a, w }))))), ...UNITMATERI.flatMap((u) => u.q.map(([t, o, a, w]) => ({ id: `materi/${u.id}:${sidik(t)}`, h: 'materi/' + u.id, u, m: KEL[u.c], t, o, a, w })))];
export const judul = (q) => q.u ? q.u.t : `${kode(q.m.id, q.n)}. ${q.m.hari[q.n - 1].t}`;
// Gambar per soal, menurut urutan soal di pelajaran atau materinya.
for (const h of new Set(BANK.map((q) => q.h))) BANK.filter((q) => q.h === h).forEach((q, i) => { q.g = GAMBARSOAL[h]?.[i]; });
const PETA = new Map(BANK.map((q) => [q.id, q]));
export const soal = (id) => PETA.get(id);
export const idSoal = (h, t) => `${h}:${sidik(t)}`;

export const tanggal = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const geser = (t, n) => { const [y, m, d] = t.split('-').map(Number); return tanggal(new Date(y, m - 1, d + n)); };
export const acak = (a, r = Math.random) => { const x = [...a]; for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; } return x; };
export const kosong = (c) => ({ s: c?.s || {}, d: c?.d || {}, r: c?.r || [0, ''] });

// Benar pada percobaan pertama: muncul lagi 30 hari kemudian. Salah: besok, lalu 3, 7, 14, dan 30 hari.
export function catat(c, id, benar, hari) {
  const l = c.s[id];
  if (!benar) c.s[id] = [0, geser(hari, 1)];
  else if (!l) c.s[id] = [HAFAL, geser(hari, 30)];
  else if (l[1] <= hari) { const t = Math.min(l[0] + 1, HAFAL); c.s[id] = [t, geser(hari, JARAK[t])]; }
}
// Paling banyak tiga soal ulangan yang jatuh tempo, sisanya acak dengan mengutamakan yang belum pernah dijawab.
export function pilih(c, hari, lewati = [], r = Math.random) {
  const ada = BANK.filter((q) => !lewati.includes(q.id)), tahap = (q) => c.s[q.id];
  const ulang = acak(ada.filter((q) => tahap(q) && tahap(q)[0] < HAFAL && tahap(q)[1] <= hari), r).sort((a, b) => tahap(a)[1].localeCompare(tahap(b)[1])).slice(0, 3);
  const sisa = ada.filter((q) => !ulang.includes(q));
  const baru = acak(sisa.filter((q) => !tahap(q)), r), lama = acak(sisa.filter((q) => tahap(q)), r).sort((a, b) => tahap(a)[1].localeCompare(tahap(b)[1]));
  const hasil = [...ulang];
  // Dahulukan satu soal per modul supaya topiknya bercampur.
  for (const [urut, batas] of [[baru, 1], [baru, JUMLAH], [lama, 1], [lama, JUMLAH]]) for (const q of urut) if (hasil.length < JUMLAH && !hasil.includes(q) && hasil.filter((x) => x.m === q.m).length < batas) hasil.push(q);
  return acak(hasil, r).map((q) => q.id);
}
export function hariIni(c, hari, r) {
  const s = c.d[hari];
  if (s && s.q.length === JUMLAH && s.q.every(soal)) return s;
  for (const k of Object.keys(c.d)) if (k < geser(hari, -30)) delete c.d[k];
  return (c.d[hari] = { q: pilih(c, hari, [], r), j: {} });
}
export const beres = (s) => !!s && s.q.every((id) => id in s.j);
export const nilai = (s) => s.q.filter((id) => s.j[id]).length;
export const runtun = (c, hari) => (c.r[1] === hari || c.r[1] === geser(hari, -1) ? c.r[0] : 0);
export function tutup(c, hari) { if (c.r[1] !== hari) c.r = [runtun(c, hari) + 1, hari]; }

export default function halamanSoal({ M, $, esc, img, baca, simpan, warna, ik, gambar }) {
  let latih = null, hariTampil = '', cadangan = null; // cadangan dipakai saat browser menolak penyimpanan
  const ambil = () => kosong(baca('cphSoal', cadangan)), taruh = (c) => { cadangan = c; simpan('cphSoal', c); };
  const data = () => { const c = ambil(), h = tanggal(), s = hariIni(c, h); hariTampil = h; taruh(c); return { c, h, s }; };
  const titik = (s, now) => `<ol class="ttk" aria-hidden="true">${s.q.map((id) => `<li class="${id in s.j ? (s.j[id] ? 'ok' : 'no') : id === now ? 'kini' : ''}"></li>`).join('')}</ol>`;
  const sumber = (q) => `<a class="smb" href="#${q.h}">${q.u ? `Materi ${q.u.t}` : `${kode(q.m.id, q.n)}. ${q.m.t}`}</a>`;
  const kunci = (q) => `<li style="${warna(q.m.d)}"><b>${q.t}</b><span><strong>${q.o[q.a]}.</strong> ${q.w}</span>${sumber(q)}</li>`;
  function pekan(c, h) {
    return `<ol class="pkn" aria-label="Hasil tujuh hari terakhir">${[-6, -5, -4, -3, -2, -1, 0].map((n) => { const t = geser(h, n), s = c.d[t], ok = beres(s), v = ok ? nilai(s) : 0, [y, b, d] = t.split('-').map(Number); return `<li class="${ok ? 'ok' : ''}${n ? '' : ' kini'}"><i style="--w:${v / JUMLAH * 100}%"></i><b>${ok ? v : '-'}</b><small>${n ? new Date(y, b - 1, d).toLocaleDateString('id-ID', { weekday: 'short' }) : 'Hari ini'}</small></li>`; }).join('')}</ol>`;
  }
  function tanya(s, id) {
    const q = soal(id), n = s.q.indexOf(id) + 1;
    M.innerHTML = `<div class="w pg soal" style="${warna(q.m.d)}"><div class="sqh"><h1>${latih ? 'Latihan Tambahan' : 'Latihan Soal Harian'}</h1><span>Soal ${n} dari ${s.q.length}</span>${titik(s, id)}</div><section class="sq"><div class="sqf">${img(q.g || (q.u ? q.u.img : gambar(q.h)))}</div><div class="sqt"><p class="dv">${q.m.t}</p><h2 tabindex="-1">${q.t}</h2><div class="sqo">${acak(q.o.map((o, j) => [o, j])).map(([o, j]) => `<button type="button" data-sq="${j}">${o}</button>`).join('')}</div><div class="sqj" role="status" data-id="${id}"></div></div></section></div>`;
  }
  function hasil(c, h, s) {
    const v = nilai(s), salah = s.q.filter((id) => !s.j[id]).map(soal), r = runtun(c, h);
    M.innerHTML = `<div class="w pg soal"><div class="sqh"><h1>${latih ? 'Latihan Tambahan' : 'Latihan Soal Harian'}</h1>${titik(s)}</div><div class="hsl"><section class="skr"><div class="cin" style="--v:${v / s.q.length * 100}" role="img" aria-label="${v} dari ${s.q.length} benar"><b>${v}<small>dari ${s.q.length}</small></b></div><h2 tabindex="-1">${v === s.q.length ? 'Semua Jawaban Benar' : v > 2 ? 'Hasil Cukup Baik' : 'Perlu Dipelajari Kembali'}</h2><p>${latih ? 'Latihan tambahan tidak memengaruhi nilai hari ini.' : r > 1 ? `Anda telah berlatih ${r} hari berturut-turut. Lima soal baru tersedia besok.` : 'Lima soal baru tersedia besok.'}</p>${pekan(c, h)}<p class="sqa"><button type="button" class="nx" data-sl>Kerjakan 5 soal lain</button><a href="#home">Kembali ke daftar modul</a></p></section><section class="slh">${salah.length ? `<h2>Pembahasan</h2><p>Soal berikut akan muncul kembali mulai besok sampai Anda menjawabnya dengan benar.</p><ul>${salah.map(kunci).join('')}</ul>` : `<h2>Kunci Hari Ini</h2><ul>${s.q.map(soal).map(kunci).join('')}</ul>`}</section></div></div>`;
  }
  function tampil(pindah) {
    const { c, h, s: hari } = data();
    const s = latih || hari, id = s.q.find((x) => !(x in s.j));
    if (id) tanya(s, id); else hasil(c, h, s);
    if (pindah) { scrollTo(0, 0); $('.soal h2')?.focus({ preventScroll: true }); }
  }
  return {
    soal() { latih = null; tampil(); },
    // Soal dan jawaban pada hari yang sama harus masuk ke tanggal yang sama, walau dijawab lewat tengah malam.
    jawab(b) {
      const o = $('.sqj'), id = o.dataset.id, q = soal(id), c = ambil(), s = latih || c.d[hariTampil]; if (!s || id in s.j) return;
      const benar = +b.dataset.sq === q.a; s.j[id] = benar ? 1 : 0; catat(c, id, benar, tanggal());
      if (!latih && beres(s)) tutup(c, hariTampil); taruh(c);
      for (const x of M.querySelectorAll('[data-sq]')) { x.disabled = true; if (+x.dataset.sq === q.a) x.className = 'y'; } if (!benar) b.className = 'n';
      const t = $('.ttk .kini'); if (t) t.className = benar ? 'ok' : 'no';
      o.innerHTML = `<p><b>${benar ? 'Benar.' : 'Kurang tepat.'}</b> ${q.w}</p>${benar ? '' : '<p class="fine">Soal ini akan muncul kembali mulai besok.</p>'}<p class="sqa"><button type="button" class="nx" data-sn>${beres(s) ? 'Lihat hasil' : 'Soal berikutnya'}</button>${sumber(q)}</p>`;
      $('[data-sn]').focus({ preventScroll: true }); o.scrollIntoView({ block: 'nearest' });
    },
    // Hasil hari yang baru lewat tengah malam tetap ditampilkan sebelum set baru dibuat.
    lanjut() { const c = ambil(), s = c.d[hariTampil]; if (!latih && hariTampil !== tanggal() && beres(s)) { hasil(c, hariTampil, s); scrollTo(0, 0); } else tampil(true); },
    latihan() { const { c, h, s } = data(); latih = { q: pilih(c, h, [...s.q, ...(latih?.q || [])]), j: {} }; tampil(true); },
    dariMateri(h, t, benar) { const c = ambil(); catat(c, idSoal(h, t), benar, tanggal()); taruh(c); },
    runtun: () => { const { c, h } = data(); return runtun(c, h); },
    basi: () => hariTampil && hariTampil !== tanggal(),
    kartu() {
      const { c, h, s } = data(), n = Object.keys(s.j).length, r = runtun(c, h);
      return `<li><a class="sl5" href="#soal"><i class="lsi">${ik(beres(s) ? 'cek' : 'uji')}</i><span class="lst"><b>${beres(s) ? `Soal harian: ${nilai(s)} dari ${s.q.length} benar` : n ? `Lanjutkan dari soal ${n + 1}` : 'Kerjakan 5 Soal Harian'}</b><small>${beres(s) ? 'Lima soal baru tersedia besok.' : 'Sekitar 2 menit.'}${r > 1 ? ` ${r} hari berturut-turut.` : ''}</small></span>${ik('masuk')}</a></li>`;
    },
  };
}
