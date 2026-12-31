// Alur belajar: jalur, halaman modul, buku materi, tes akhir, latihan percakapan, dan progres.
import { MODUL, SKENARIO, KASUS, MOBIL, PRODUK, CARA, adegan } from './data.js';
import { JALUR, TUJUAN, LULUS, SOALTES, kode, pakaiJalur } from '../content/jalur.js';
import BUKU from '../content/buku.js';
import SIMULASI from '../content/simulasi.js';
import HF from '../content/hafal.js';
import { PRAKTIK, BABBUKU, susunHafal } from '../content/susunan.js';
import PANGGUNG from './panggung.js';
import { BANK, soal, acak, judul } from './soal.js';
import { ik, baris as brs, daftar } from './ikon.js';

const SIM = SIMULASI.map(adegan);
export const HAFAL = Object.fromEntries(MODUL.filter((m) => m.hari[0].b).flatMap((m) => m.hari.map((d) => [d.id, susunHafal(HF, d)])));

export default function belajar({ M, $, esc, img, baca, simpan, warna, S5, selesai, MT }) {
  const abjad = (a, b) => (kode(a.id) || 'Z').localeCompare(kode(b.id) || 'Z');
  const kecil = (t) => t[0].toLowerCase() + t.slice(1);
  const mod = (id) => MODUL.find((m) => m.id === id), adaBuku = (id) => BUKU[id]?.length;
  const tes = () => baca('cphTes', {}), sim = () => baca('cphSim', {}), jalur = () => { const j = baca('cphJalur', null); return Object.hasOwn(JALUR, j) ? j : null; };
  pakaiJalur(jalur());
  const hariOk = (m) => m.hari.filter((h) => selesai()[h.id]).length;
  const lulus = (m) => (tes()[m.id]?.n || 0) >= LULUS, tuntas = (m) => hariOk(m) === m.hari.length && lulus(m);
  const pelajaran = (m) => { const i = m.hari.findIndex((h) => !selesai()[h.id]); return i < 0 ? null : { h: m.hari[i].id, m, i, d: m.hari[i] }; };
  // Tugas berikutnya: lanjutkan modul yang terakhir dibuka bila ada di jalur, kalau tidak ikuti urutan jalur.
  const tugas = (j) => {
    const a = baca('cphAkhir', '').split('-')[0], urut = JALUR[j].m, ids = urut.includes(a) && !tuntas(mod(a)) && hariOk(mod(a)) ? [a, ...urut] : urut, m = ids.map(mod).find((x) => !tuntas(x));
    return m && (pelajaran(m) || { m, tes: 1, h: 'tes/' + m.id });
  };
  const simModul = (id) => { const p = SIM.filter((s) => s.m.split('-')[0] === id); return p.length ? p : SIM.filter((s) => s.m.split('-')[0].slice(0, -1) === id.slice(0, -1)); }, bintang = (s) => { const n = sim()[s.id]; return n === undefined ? '' : `<span class="nil">${n}%</span>`; };
  const kartuSim = (s) => `<a class="ksm" href="#simulasi/${s.id}">${img(s.img)}<span><b>${s.t}</b><small>${s.o}, ${kecil(s.j)}</small></span>${bintang(s)}</a>`;
  const titik = (m) => `<span class="ttk6" role="img" aria-label="${hariOk(m)} dari ${m.hari.length} pelajaran selesai, tes ${lulus(m) ? 'lulus' : 'belum lulus'}">${m.hari.map((h) => `<i class="${selesai()[h.id] ? 'ok' : ''}"></i>`).join('')}<i class="ts${lulus(m) ? ' ok' : ''}"></i></span>`;
  const status = (m) => tuntas(m) ? 'Lulus' : hariOk(m) === m.hari.length ? 'Tersisa tes akhir' : hariOk(m) || tes()[m.id] ? `${hariOk(m)} dari ${m.hari.length} pelajaran` : 'Belum dimulai';
  const pilihJalur = (judul) => `<div class="pjl"><h1>${judul}</h1><p class="ld">Program menentukan urutan modul yang disarankan. Semua modul tetap dapat dibuka dan program dapat diganti kapan saja.</p><div class="pj3">${Object.entries(JALUR).map(([k, j]) => `<button type="button" data-jl="${k}"${jalur() === k ? ' aria-current="true"' : ''}>${img('a-j-' + k)}<b>${j.t}</b><span>${j.s}</span><small>${j.tahap.length} tahap, ${j.m.length} modul, ${j.m.reduce((a, x) => a + mod(x).hari.length, 0)} pelajaran</small></button>`).join('')}</div></div>`;

  const langkah = `<ul class="lgh" aria-label="Alur pembelajaran">${[['Pelajari Materi', 'Pelajari inti materi, sekitar 10 sampai 20 menit per pelajaran. Penjelasan lengkap tersedia di Buku Materi.'], ['Praktikkan', 'Coba praktik interaktif, lalu berlatih menjawab pelanggan melalui simulasi.'], ['Ikuti Tes Akhir', `Setiap modul ditutup dengan ${SOALTES} soal. Nilai kelulusan minimal ${LULUS} jawaban benar.`], ['Lanjut ke Modul Berikutnya', 'Ikuti urutan modul sesuai program yang Anda pilih.']].map(([a, b]) => `<li><b>${a}</b><span>${b}</span></li>`).join('')}</ul>`;

  // ---------- Tes akhir: 10 dari 15 soal modul, tanpa jawaban di tengah jalan
  let T = null;
  const mulaiTes = (id) => { T = { id, q: acak(BANK.filter((q) => q.m.id === id)).slice(0, SOALTES).map((q) => ({ id: q.id, o: acak(q.o.map((_, i) => i)) })), j: [] }; };
  function halTes(m) {
    const k = T.j.length, n = T.q.length;
    if (k < n) {
      const q = soal(T.q[k].id);
      M.innerHTML = `<div class="w pg soal tes" style="${warna(m.d)}"><div class="sqh"><h1>Tes Akhir ${m.t}</h1><span>Soal ${k + 1} dari ${n}</span><span class="pgs in" aria-hidden="true"><i style="--w:${k / n * 100}%"></i></span></div><div class="ts1"><h2 tabindex="-1">${q.t}</h2><div class="sqo">${T.q[k].o.map((i) => `<button type="button" data-ts="${i}">${q.o[i]}</button>`).join('')}</div><p class="fine">Pembahasan ditampilkan setelah semua soal dijawab.</p></div></div>`; return;
    }
    const q = T.q.map((x) => soal(x.id)), ok = q.map((x, i) => T.j[i] === x.a), v = ok.filter(Boolean).length, lls = v >= LULUS, salah = q.filter((_, i) => !ok[i]), ul = [...new Set(salah.map((x) => x.h))].sort();
    const L = jalur() && tugas(jalur()), lain = L && L.m !== m ? L : null, kurang = m.hari.length - hariOk(m);
    M.innerHTML = `<div class="w pg soal tes" style="${warna(m.d)}"><div class="sqh"><h1>Tes Akhir ${m.t}</h1></div><div class="hsl"><section class="skr"><div class="cin" style="--v:${v / n * 100}" role="img" aria-label="${v} dari ${n} benar"><b>${v}<small>dari ${n}</small></b></div><h2 tabindex="-1">${lls ? 'Lulus' : 'Belum Lulus'}</h2><p>${lls ? (kurang ? `Anda lulus tes ini. Masih ada ${kurang} pelajaran yang belum diselesaikan pada modul ini.` : 'Selamat, Anda telah menyelesaikan modul ini. Soal yang dijawab salah akan muncul kembali di latihan harian.') : `Nilai kelulusan minimal ${LULUS} dari ${n}. Pelajari kembali materi yang disarankan, lalu ulangi tes. Soal akan diacak kembali.`}</p><p class="sqa">${lls ? (lain ? `<a class="nx" href="#${lain.h}">Lanjut: ${lain.m.t}</a>` : '<a class="nx" href="#home">Kembali ke daftar modul</a>') : `<a class="nx" href="#${ul[0]}">Pelajari kembali</a>`}<button type="button" data-tu>Ulangi tes</button></p></section><section class="slh">${salah.length ? `<h2>Materi yang Perlu Dipelajari Kembali</h2><p>${ul.map((h) => { return `<a href="#${h}">${kode(m.id, m.hari.findIndex((x) => x.id === h) + 1)}. ${m.hari.find((x) => x.id === h).t}</a>`; }).join(', ')}</p><ul>${salah.map((x) => `<li><b>${x.t}</b><span>${x.o[x.a]}</span><p>${x.w}</p></li>`).join('')}</ul>` : '<h2>Semua Jawaban Benar</h2><p>Tidak ada materi yang perlu dipelajari kembali.</p>'}</section></div></div>`;
  }

  // ---------- Simulasi percakapan
  let P = null;
  function halSim() {
    const { s, j, u } = P, k = j.length, n = s.l.length, hati = 40 + j.reduce((a, x) => a + [-15, 3, 15][x[1]], 0), nilai = j.reduce((a, x) => a + x[1], 0);
    const riwayat = s.l.slice(0, k).map((l, i) => `<li class="P">${img(s.tokoh)}<b>${s.o}</b><p>${l[0]}</p></li><li class="S">${img('o-man-technologist')}<b>Anda</b><p>${j[i][0]}</p></li><li class="P rx">${img(s.tokoh)}<b>${s.o}</b><p>${j[i][2]}</p></li><li class="C v${j[i][1]}"><b>${['Kurang tepat', 'Cukup baik, masih dapat ditingkatkan', 'Tepat'][j[i][1]]}</b><p>${j[i][3]}</p></li>`);
    const pct = Math.round(nilai / (2 * n) * 100), habis = k === n, lemah = s.l.map((l, i) => [l, j[i]]).filter((x) => x[1] && x[1][1] < 2);
    M.innerHTML = `<div class="w pg smp"><div class="smk">${img(s.img)}<h1><a href="#latihan">Praktik Penjualan</a>${s.t}</h1><p><b>${s.o}</b>, ${kecil(s.j)}</p><p>${s.s}</p><div class="hti"><span>Tingkat kepercayaan pelanggan</span><i class="${hati < 35 ? 'k' : hati > 60 ? 'y' : ''}" style="--w:${Math.max(6, Math.min(100, hati))}%"></i></div><p class="fine">Tokoh dan situasi ini rekaan untuk keperluan latihan.</p></div><div class="smd"><ol class="dg" aria-live="polite">${riwayat.join('')}${habis ? '' : `<li class="P" id="kini">${img(s.tokoh)}<b>${s.o}</b><p>${s.l[k][0]}</p></li>`}</ol>${habis ? `<section class="smh" id="kini"><h2 tabindex="-1">${pct > 84 ? 'Sangat Baik' : pct > 54 ? 'Cukup Baik' : 'Perlu Latihan Lagi'}</h2><p>Nilai <b>${pct}%</b>${lemah.length ? '' : '. Semua jawaban Anda tepat.'}</p>${lemah.length ? `<h3>Jawaban yang Disarankan</h3><ul>${lemah.map(([l]) => `<li><span>${l[0]}</span><b>${l[1].find((x) => x[1] === 2)[0]}</b></li>`).join('')}</ul>` : ''}<p class="sqa"><button type="button" class="nx" data-smu>Ulangi simulasi</button><a href="#latihan">Pilih simulasi lain</a><a href="#${s.m}">Pelajari materi terkait</a></p></section>` : `<div class="smo" role="group" aria-label="Pilih jawaban Anda"><h2>Bagaimana Anda Menjawab?</h2>${u[k].map((i) => `<button type="button" data-sm="${i}">${s.l[k][1][i][0]}</button>`).join('')}</div>`}</div></div>`;
  }
  const mulaiSim = (s) => { P = { s, j: [], u: s.l.map((l) => acak(l[1].map((_, i) => i))) }; };

  const polos = (d) => d.b.map((b) => (b[1] === 'QUIZ' ? 'x'.repeat(260 * b[3].length) : b[1].replace(/<svg.*?<\/svg>/gs, '').replace(/<[^>]+>/g, ''))).join('');
  const menit = (d) => Math.max(10, Math.round(polos(d).length / 420 / 5) * 5);
  const praktik = (m) => (PRAKTIK[m.id] || []).map(([p, t, k, i], n) => ({ h: p[0] === '#' ? p.slice(1) : `praktik/${m.id}/${n + 1}`, p, t, k, i }));
  const isiModul = (m) => `${m.hari.length} pelajaran, ${praktik(m).length} praktik`;
  const program = () => `<div class="seg jlp" role="group" aria-label="Ganti program">${[['b2b', 'Armada dan Alat Berat'], ['b2c', 'Mobil dan Toko'], ['semua', 'Lengkap']].map(([k, t]) => `<button type="button" data-jl="${k}" aria-pressed="${jalur() === k}">${t}</button>`).join('')}</div>`;

  const V = {
    home() {
      const j = jalur(); if (!j) { M.innerHTML = `<div class="w pg"><p class="slm">Selamat datang di Pusat Pelatihan Sales CPH</p>${pilihJalur('Pilih Program Pelatihan Anda')}<h2 class="slg">Alur Pembelajaran</h2>${langkah}</div>`; return; }
      const J = JALUR[j], L = tugas(j), ms = J.m.map(mod), H = HAFAL[L && !L.tes ? L.h : `${(L?.m || ms[0]).id}-1`], lain = MODUL.filter((m) => !J.m.includes(m.id)).sort(abjad), sm = (L && simModul(L.m.id)[0]) || SIM.find((s) => !(sim()[s.id] > 84)) || SIM[0], d = (L?.m || ms[0]).d;
      const tot = ms.reduce((a, m) => a + m.hari.length, 0), sudah = ms.reduce((a, m) => a + hariOk(m), 0), n = ms.filter(tuntas).length;
      const baris = (m) => {
        const kini = L?.m === m, ok = tuntas(m);
        const li = (h, no, t, k, kls = '') => `<li><a href="#${h}" class="${kls}"><i>${no}</i><span><b>${t}</b>${k ? `<small>${k}</small>` : ''}</span>${kls === 'ok' ? ik('cek') : ''}</a></li>`;
        return `<li class="mdr${ok ? ' ok' : kini ? ' kini' : ''}" style="${warna(m.d)}"><details name="modul"><summary><span class="mf">${img(m.img)}<i class="no">${kode(m.id)}</i></span><span class="mj"><b>${m.t}</b><small>${isiModul(m)}</small><span class="ms${hariOk(m) || tes()[m.id] ? ' jln' : ''}">${titik(m)}<em>${ok ? ik('cek') : ''}${status(m)}</em></span></span>${ik('buka')}</summary><ol class="pll">${m.hari.map((h, i) => li(h.id, kode(m.id, i + 1), h.t, L?.h === h.id ? (sudah ? 'Lanjutkan dari pelajaran ini' : 'Mulai dari pelajaran ini') : '', selesai()[h.id] ? 'ok' : L?.h === h.id ? 'di' : '')).join('')}${praktik(m).map((x) => li(x.h, ik('latih'), x.t, 'Praktik', 'pk')).join('')}${li('tes/' + m.id, ik('uji'), 'Tes Akhir', `${SOALTES} soal, minimal ${LULUS} benar`, lulus(m) ? 'ok' : hariOk(m) === m.hari.length ? 'tsa' : '')}</ol><p class="mdl2"><a href="#modul/${m.id}">Tentang modul ini</a>${adaBuku(m.id) ? `<a href="#buku/${m.id}">Buku Materi</a>` : ''}</p></details></li>`;
      };
      M.innerHTML = `<div class="w pg blj"><header class="bh1"><div><h1>Pusat Pelatihan Sales CPH</h1><p>Pelajari modul sesuai urutan, praktikkan, lalu ikuti tes akhirnya.</p></div>${program()}</header>
<div class="bh2"><section class="blh" style="${warna(d)}"><div class="blt">${L ? `<a class="lj" href="#${L.h}"><span class="lj1">${sudah || L.tes ? 'Lanjutkan pelajaran' : 'Mulai pelajaran pertama'}</span><b>${L.tes ? `Tes Akhir ${L.m.t}` : `${kode(L.m.id, L.i + 1)}. ${L.d.t}`}</b><small>${L.tes ? `${SOALTES} soal, nilai kelulusan minimal ${LULUS} benar.` : `Modul ${kode(L.m.id)}, ${L.m.t}. Sekitar ${menit(L.d)} menit.`}</small><i class="bul">${ik('lanjut')}</i></a>` : '<div class="lj" style="--c:var(--ok);--on:#fff"><span class="lj1">Program selesai</span><b>Anda Telah Menyelesaikan Semua Modul</b><small>Lanjutkan soal harian untuk menjaga pemahaman, atau pilih program lain.</small></div>'}<div class="bpr"><span class="pgs in" aria-hidden="true"><i style="--w:${sudah / tot * 100}%"></i></span><b>${sudah} dari ${tot} pelajaran, ${n} dari ${ms.length} modul lulus</b></div></div><div class="v3" data-scene="${H.s}">${img(H.i)}</div></section>
<aside class="rtn"><h2>Latihan Hari Ini</h2><ul class="ls">${S5.kartu()}${brs('simulasi/' + sm.id, sm.img, sm.t, `Simulasi dengan ${sm.o}`)}${brs('tanya', 'a-w-1', 'Checklist Kunjungan')}${brs('istilah', 'a-c-istilah', 'Kamus Istilah Lapangan')}</ul></aside></div>
<section class="prj" style="--n:${J.tahap.length}" aria-label="Alur program ${J.t}">${J.tahap.map(([t, hasil, ids], k) => { const a = ids.map(mod), x = a.filter(tuntas).length; return `<section class="thp${x === a.length ? ' ok' : a.includes(L?.m) ? ' kini' : ''}"><header><h2><span>Tahap ${k + 1}</span>${t}</h2><p>${hasil}</p></header><ol class="jlu">${a.map(baris).join('')}</ol></section>`; }).join('')}</section>
<section class="mtb"><div class="sh"><h2><a href="#materi">Materi Produk per Merek</a></h2><span>Pelajari sesuai merek yang Anda jual</span></div>${MT.ringkas()}</section>
${lain.length ? `<section class="lnm"><h2>Modul di Luar Program Anda</h2><p>${lain.map((m) => m.hari[0].b ? `<a href="#modul/${m.id}"><i class="no" style="${warna(m.d)}">${kode(m.id)}</i>${m.t}</a>` : `<a href="#${m.id}-1">${m.t}</a>`).join('')}</p></section>` : ''}</div>`;
    },
    modul(id) {
      const m = mod(id); if (!m || !m.hari[0].b) { V.home(); return; }
      const L = pelajaran(m), t = tes()[m.id], sm = simModul(m.id), sk = SKENARIO.filter((s) => s.m?.split('-')[0] === m.id);
      const pakai = new Set(), gbr = (h) => { const a = [...h.b.map((b) => (typeof b[1] === 'string' ? b[1] : '')).join('').matchAll(/assets\/img\/([\w-]+)\.webp/g)].map((x) => x[1]), g = [HAFAL[h.id].i, ...a].find((x) => !pakai.has(x)) || HAFAL[h.id].i; pakai.add(g); return g; };
      M.innerHTML = `<div class="w pg mdl" style="${warna(m.d)}"><header class="mdh"><div><p class="kt"><a href="#home">Daftar modul</a></p><h1><i class="no">${kode(m.id)}</i>${m.t}</h1><p class="ld">${m.s}</p><h2>Tujuan Pembelajaran</h2><ul class="tj">${TUJUAN[m.id].map((x) => `<li>${ik('cek')}${x}</li>`).join('')}</ul><a class="nx" href="#${L ? L.h : 'tes/' + m.id}">${L ? `${hariOk(m) ? 'Lanjutkan' : 'Mulai'} pelajaran ${kode(m.id, L.i + 1)}` : lulus(m) ? 'Ulangi tes akhir' : 'Ikuti tes akhir'}${ik('lanjut')}</a></div><div class="v3" data-scene="${HAFAL[m.id + '-1'].s}">${img(HAFAL[m.id + '-1'].i)}</div></header>
<div class="md2"><section class="lkh"><h2>Alur Belajar Modul Ini</h2><ol>${[...m.hari.map((h, i) => ({ h: h.id, g: gbr(h), j: `Pelajaran ${kode(m.id, i + 1)}`, w: `${menit(h)} menit`, t: h.t, k: h.s, ok: selesai()[h.id], di: L?.h === h.id })), ...praktik(m).map((x) => ({ h: x.h, g: x.i, j: 'Praktik', w: 'Interaktif', t: x.t, k: x.k, x: 'pk' })), ...sm.slice(0, 2).map((x) => ({ h: 'simulasi/' + x.id, g: x.img, j: 'Simulasi', w: '3 menit', t: x.t, k: `${x.o}, ${kecil(x.j)}`, ok: sim()[x.id] !== undefined, x: 'sm' })), { h: 'tes/' + m.id, j: 'Tes Akhir', w: `${SOALTES} soal`, t: 'Uji Kelulusan Modul', k: t ? `Nilai terbaik ${t.n} dari ${SOALTES}. Minimal ${LULUS} benar.` : `Nilai kelulusan minimal ${LULUS} benar.`, ok: lulus(m), x: 'ts' }].map((x) => `<li><a href="#${x.h}" class="${x.x || 'pj'}${x.ok ? ' ok' : ''}${x.di ? ' di' : ''}"><span class="lkg">${x.g ? img(x.g) : ik('uji')}</span><span class="lkt"><em>${x.j}<span>${x.ok ? 'Selesai' : x.w}</span></em><b>${x.t}</b><small>${x.k}</small></span></a></li>`).join('')}</ol></section>
<aside>${adaBuku(m.id) ? `<a class="bkc" href="#buku/${m.id}"><span class="bkv" aria-hidden="true"><i>${kode(m.id)}</i>${m.t}</span><span><b>Buku Materi</b><small>Referensi lengkap dalam satu halaman: semua penjelasan, tabel, dan ringkasan. Buka saat Anda perlu mencari jawaban.</small></span></a>` : ''}
<h2>Contoh Percakapan</h2><ul class="skl">${sk.map((s) => `<li><a href="#skenario/${s.id}">${s.t}</a></li>`).join('')}</ul></aside></div></div>`;
    },
    praktik(id, n) {
      const m = mod(id), A = m && praktik(m), k = Math.max((+n || 1) - 1, 0), x = A?.[k], G = x && PANGGUNG[x.p]; if (!G) { V.home(); return; }
      const L = A[k + 1] || (simModul(id)[0] && { h: 'simulasi/' + simModul(id)[0].id, t: `Simulasi: ${simModul(id)[0].t}` }) || { h: 'tes/' + id, t: 'Tes akhir' };
      M.innerHTML = `<div class="w pg mtr ${G.cls}" style="${warna(m.d)}"><p class="kt"><a href="#modul/${id}">Modul ${kode(id)}. ${m.t}</a><span>Praktik ${A.length > 1 ? `${k + 1} dari ${A.length}` : ''}</span></p><header class="mta"><h1>${x.t}</h1><p class="ld">${x.k}. Praktik ini tidak dinilai dan boleh diulang.</p></header><div class="pgg">${G.html()}</div><div class="lgk"><a href="#materi/${x.p}">Materi produk terkait</a><a class="nx" href="#${L.h}">${L.t}${ik('lanjut')}</a></div></div>`;
      MT.pasang(G);
    },
    // Buku Materi: referensi lengkap satu modul dalam satu halaman, dengan daftar isi dan pencarian.
    buku(id) {
      const m = mod(id), B = BUKU[id]; if (!m || !B) { V.home(); return; }
      if ($('.buk')?.dataset.m === id) return;
      const bab = m.hari.map((h, i) => ({ h, no: kode(m.id, i + 1), hal: B.map((b, j) => [b, j]).filter(([, j]) => h.dari.includes(BABBUKU[id][j])) }));
      const isi = (h) => h.b.map((b, j) => (b[1] === 'QUIZ' || b[2] === 'key' || b[2] === 'rec' ? '' : `<section class="b${b[2] === 'say' ? ' say' : /^Kesalahan/.test(b[0]) ? ' salah' : ''}${/<table|data-alat|class="ft|<svg/.test(b[1]) ? ' lbr2' : ''}" id="${h.id}-b${j}"><h3>${b[0]}</h3>${b[1]}</section>`)).join('');
      M.innerHTML = `<div class="w pg buk" data-m="${id}" style="${warna(m.d)}"><nav class="bki" aria-label="Daftar isi buku"><p class="kt"><a href="#modul/${id}">Modul ${kode(id)}</a></p><label for="bkq">Cari dalam buku ini</label><input id="bkq" class="f" type="search" autocomplete="off" placeholder="Contoh: tekanan"><p id="bkn" role="status"></p><ol>${bab.map((x) => `<li><a href="#buku/${id}/${x.h.id}"><i>${x.no}</i>${x.h.t}</a></li>`).join('')}</ol></nav>
<article class="bkb"><header><h1>Buku Materi ${m.t}</h1><p class="ld">Referensi lengkap untuk dibaca kapan saja. Untuk belajar bertahap, mulai dari <a href="#modul/${id}">pelajaran</a>.</p></header>
<section class="bkr"><h2>Ringkasan Penting</h2><dl>${m.hari.flatMap((h) => HAFAL[h.id].w).map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></section>
${bab.map((x) => { const k = x.h.b.find((b) => b[2] === 'key'); return `<details class="bab" id="${x.h.id}"${innerWidth > 760 ? ' open' : ''}><summary><h2><i class="no">${x.no}</i>${x.h.t}</h2>${ik('buka')}</summary><div class="bkk">${k[1]}</div><div class="kol">${isi(x.h)}${x.hal.map(([b, j]) => `<section class="b dlm" id="hal-${j + 1}"><h3>${b.t}</h3><div class="bkg">${b.g}</div><p class="i2">${b.l}</p>${b.p}<p><b>Contoh di lapangan.</b> ${b.f}</p><p class="tjw"><b>${b.c[0]}</b> ${b.c[1]}</p></section>`).join('')}</div></details>`; }).join('')}
<div class="lgk"><a href="#modul/${id}">Kembali ke modul</a><a class="nx" href="#tes/${id}">Ikuti tes akhir modul${ik('lanjut')}</a></div></article></div>`;
    },
    tes(id) { const m = mod(id); if (!m || !m.hari[0].b) { V.home(); return; } if (T?.id !== id || T.j.length === T.q.length) mulaiTes(id); halTes(m); },
    latihan() {
      const G = [...new Set(SKENARIO.map((s) => s.g))], S = sim(), n = SIM.filter((s) => s.id in S).length;
      const KEL = [['Negosiasi Harga', 'Pelanggan menilai harga terlalu tinggi atau meminta diskon.', ['mahal', 'diskon', 'wa', 'keluarga']], ['Penanganan Keluhan', 'Pelanggan mengeluh, curiga, atau masih ragu.', ['sobek', 'oli-hitam', 'ev']], ['Kunjungan dan Presentasi', 'Penawaran kepada toko, pabrik, dan direksi.', ['toko', 'pabrik', 'direksi']]];
      M.innerHTML = `<div class="w pg"><h1>Praktik Penjualan</h1><p class="ld">Berlatih menjawab pelanggan sebelum kunjungan sesungguhnya. Anda telah mencoba ${n} dari ${SIM.length} simulasi.</p><p class="mtu"><a href="#tanya">Siapkan checklist kunjungan</a></p><div class="dfg empat">${KEL.map(([a, b, ids]) => daftar(a, b, ids.map((id) => SIM.find((s) => s.id === id)).map((s) => brs('simulasi/' + s.id, s.img, s.t, `${s.o}, ${kecil(s.j)}`, bintang(s))))).join('')}${daftar('Praktik Interaktif', 'Memeriksa ban, memilih oli, dan merangkai aki.', MODUL.filter((m) => m.hari[0].b).sort(abjad).flatMap(praktik).filter((x) => x.p[0] !== '#').map((x) => brs(x.h, x.i, x.t)))}</div>
<div class="sh"><h2>Contoh Percakapan dan Studi Kasus</h2><span>${SKENARIO.length} percakapan, ${KASUS.length} studi kasus CPH</span></div><div class="skg">${[...G.map((g) => [g, SKENARIO.filter((s) => s.g === g)]), ['Studi Kasus CPH', KASUS]].map(([g, a]) => `<details><summary>${img(a[0].img || a[0].f[0])}<h3>${g}<small>${a.length} ${a[0].f ? 'kasus' : 'percakapan'}</small></h3></summary><ul class="ls">${a.map((s) => brs('skenario/' + s.id, s.img || s.f[0], s.t)).join('')}</ul></details>`).join('')}</div></div>`;
    },
    simulasi(id) { const s = SIM.find((x) => x.id === id); if (!s) { V.latihan(); return; } if (P?.s !== s || P.j.length === s.l.length) mulaiSim(s); halSim(); },
    cari() {
      const A = [['mobil', 'a-c-mobil', 'Jenis Mobil', `Ukuran ban, oli, dan aki untuk ${MOBIL.length} mobil`], ['unit', 'a-c-unit', 'Truk dan Alat Berat', 'Oli, grease, dan ban untuk setiap komponen'], ['ban', 'a-c-ban', 'Ukuran Ban', 'Arti kode pada dinding ban dan produk yang sesuai'], ['kembang', 'a-ban2', 'Jenis Kembang Ban', 'Kembang truk, alat berat, LV, dan mobil beserta sebutannya'], ['aki', 'a-c-aki', 'Kode Aki', 'Arti kode pada label dan aki penggantinya'], ['produk', 'a-c-produk', 'Katalog Produk', `Manfaat dan cara menawarkan ${PRODUK.length} produk`]];
      const B = [['tanya', 'a-w-1', 'Checklist Kunjungan', 'Pilih pertanyaan untuk pelanggan, lalu cetak'], ['materi', 'p-cb972', 'Materi Produk', 'Pelajaran khusus untuk setiap merek dan kelompok produk'], ['hitung', 'a-c-hitung', 'Kalkulator Biaya', 'Hitung biaya per km, TCO, dan lama pengembalian biaya'], ['skenario', 'a-c-skenario', 'Menjawab Keberatan Pelanggan', `${SKENARIO.length} contoh percakapan`], ['istilah', 'a-c-istilah', 'Kamus Istilah Lapangan', 'Arti ban benang, marset, stempet, dan lainnya'], ['cara', 'a-c-cara', 'Panduan Kunjungan Pelanggan', `${CARA.length} cara memakai situs ini saat kunjungan`]];
      M.innerHTML = `<div class="w pg crj"><h1>Info Produk dan Alat Bantu</h1><p class="ld">Temukan produk yang sesuai saat melayani pelanggan.</p><form class="hc" id="hc"><label for="hq">Ketik jenis kendaraan, ukuran ban, kode aki, atau keluhan pelanggan</label><div><input id="hq" type="search" autocomplete="off" placeholder="Contoh: 10.00-20 atau excavator"><button>${ik('cari')}Cari</button></div></form><p class="eg">${['Avanza', '15W-40', 'NS40ZL', 'excavator', 'ban cepat aus', 'mahal'].map((x) => `<button type="button" data-q="${x}">${x}</button>`).join('')}</p><div class="dfg">${daftar('Temukan Produk Berdasarkan', 'Pilih informasi yang Anda ketahui dari pelanggan.', A.map((x) => brs(...x)))}${daftar('Alat Bantu Penjualan', 'Pendukung diskusi harga, keberatan, dan kunjungan.', B.map((x) => brs(...x)))}</div></div>`;
    },
    progres() {
      const isi = MODUL.filter((m) => m.hari[0].b).sort(abjad), n = isi.reduce((a, m) => a + hariOk(m), 0), tot = isi.reduce((a, m) => a + m.hari.length, 0), S = sim(), c = baca('cphSoal', {}), lemah = Object.entries(c?.s || {}).filter(([k, v]) => v?.[0] === 0 && soal(k)).map(([k]) => soal(k));
      const per = [...lemah.reduce((a, q) => a.set(q.h, (a.get(q.h) || 0) + 1), new Map())].sort((a, b) => b[1] - a[1]).slice(0, 6), j = jalur();
      M.innerHTML = `<div class="w pg prg">${j ? `<header class="bh1"><h1>Progres Belajar</h1>${program()}</header>` : '<h1>Progres Belajar</h1>'}<p class="ld">Data progres hanya tersimpan di perangkat ini. Jika Anda berganti perangkat atau menghapus data browser, progres akan dimulai dari awal.</p><dl class="agk"><div><dt>Pelajaran selesai</dt><dd>${n}<small>dari ${tot}</small></dd></div><div><dt>Tes lulus</dt><dd>${isi.filter(lulus).length}<small>dari ${isi.length}</small></dd></div><div><dt>Materi produk</dt><dd>${MT.jumlah()[0]}<small>dari ${MT.jumlah()[1]}</small></dd></div><div><dt>Simulasi dicoba</dt><dd>${SIM.filter((s) => s.id in S).length}<small>dari ${SIM.length}</small></dd></div><div><dt>Latihan harian</dt><dd>${S5.runtun()}<small>hari berturut-turut</small></dd></div></dl>
<div class="pr2"><section><h2>Progres per Modul</h2><div class="tw"><table><thead><tr><th scope="col">Modul</th><th scope="col">Pelajaran</th><th scope="col">Tes akhir</th></tr></thead><tbody>${isi.map((m) => `<tr style="${warna(m.d)}"><th scope="row"><a href="#modul/${m.id}"><b>${kode(m.id)}</b> ${m.t}</a></th><td>${titik(m)}</td><td>${tes()[m.id] ? `${tes()[m.id].n} dari ${SOALTES}${lulus(m) ? ', lulus' : ''}` : 'Belum'}</td></tr>`).join('')}</tbody></table></div></section>
<section><h2>Materi yang Perlu Dipelajari Kembali</h2>${per.length ? `<ul class="ulh">${per.map(([h, x]) => { return `<li><a href="#${h}"><b>${judul(lemah.find((q) => q.h === h))}</b><small>${x} soal belum dijawab dengan benar</small></a></li>`; }).join('')}</ul>` : '<p>Belum ada materi yang perlu dipelajari kembali. Kerjakan latihan soal harian untuk mengukur pemahaman Anda.</p>'}<a class="nx" href="#soal">Latihan soal harian</a></section></div></div>`;
    },
  };
  const fokus = (s) => { const e = $(s); e?.focus({ preventScroll: true }); };
  return {
    V,
    // Mengembalikan true bila klik sudah ditangani.
    klik(f) {
      let b;
      if ((b = f('[data-jl]'))) { simpan('cphJalur', b.dataset.jl); pakaiJalur(b.dataset.jl); const y = scrollY, k = b.dataset.jl; dispatchEvent(new Event('hashchange')); if (b.closest('.jlp')) { scrollTo(0, y); fokus(`.jlp [data-jl=${k}]`); } return true; }
      if ((b = f('[data-ts]'))) {
        const q = soal(T.q[T.j.length].id), a = +b.dataset.ts; T.j.push(a); S5.dariMateri(q.h, q.t, a === q.a);
        if (T.j.length === T.q.length) { const v = T.q.filter((x, i) => soal(x.id).a === T.j[i]).length, c = tes(); c[T.id] = { n: Math.max(v, c[T.id]?.n || 0), t: Date.now() }; simpan('cphTes', c); }
        M.className = 'diam'; halTes(mod(T.id)); scrollTo(0, 0); fokus('.tes h2'); return true;
      }
      if (f('[data-tu]')) { const id = T.id; mulaiTes(id); halTes(mod(id)); scrollTo(0, 0); fokus('.tes h2'); return true; }
      if ((b = f('[data-sm]'))) {
        const s = P.s; P.j.push(s.l[P.j.length][1][+b.dataset.sm]);
        if (P.j.length === s.l.length) { const c = sim(); c[s.id] = Math.max(c[s.id] || 0, Math.round(P.j.reduce((a, x) => a + x[1], 0) / (2 * s.l.length) * 100)); simpan('cphSim', c); }
        M.className = 'diam'; halSim(); const e = [...M.querySelectorAll('.dg .S')].pop(); e.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); fokus('.smo button, .smh h2'); return true;
      }
      if (f('[data-smu]')) { mulaiSim(P.s); halSim(); scrollTo(0, 0); fokus('.smo button'); return true; }
      return false;
    },
  };
}
