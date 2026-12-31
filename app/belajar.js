// Alur belajar: jalur, halaman modul, buku materi, tes akhir, latihan percakapan, dan progres.
import { MODUL, SKENARIO, KASUS, MOBIL, PRODUK, CARA, adegan } from './data.js';
import { JALUR, TUJUAN, LULUS, SOALTES, kode, pakaiJalur } from '../content/jalur.js';
import BUKU from '../content/buku.js';
import SIMULASI from '../content/simulasi.js';
import HAFAL from '../content/hafal.js';
import { BANK, soal, acak, judul } from './soal.js';
import { ik, baris as brs, daftar } from './ikon.js';

const SIM = SIMULASI.map(adegan);

export default function belajar({ M, $, esc, img, baca, simpan, warna, S5, selesai, MT }) {
  const abjad = (a, b) => (kode(a.id) || 'Z').localeCompare(kode(b.id) || 'Z');
  const kecil = (t) => t[0].toLowerCase() + t.slice(1);
  const mod = (id) => MODUL.find((m) => m.id === id), adaBuku = (id) => BUKU[id]?.length;
  const tes = () => baca('cphTes', {}), sim = () => baca('cphSim', {}), jalur = () => { const j = baca('cphJalur', null); return Object.hasOwn(JALUR, j) ? j : null; };
  pakaiJalur(jalur());
  const hariOk = (m) => m.hari.filter((_, i) => selesai()[`${m.id}-${i + 1}`]).length;
  const lulus = (m) => (tes()[m.id]?.n || 0) >= LULUS, tuntas = (m) => hariOk(m) === m.hari.length && lulus(m);
  const pelajaran = (m) => { const i = m.hari.findIndex((_, j) => !selesai()[`${m.id}-${j + 1}`]); return i < 0 ? null : { h: `${m.id}-${i + 1}`, m, i, d: m.hari[i] }; };
  // Tugas berikutnya: lanjutkan modul yang terakhir dibuka bila ada di jalur, kalau tidak ikuti urutan jalur.
  const tugas = (j) => {
    const a = baca('cphAkhir', '').split('-')[0], urut = JALUR[j].m, ids = urut.includes(a) && !tuntas(mod(a)) && hariOk(mod(a)) ? [a, ...urut] : urut, m = ids.map(mod).find((x) => !tuntas(x));
    return m && (pelajaran(m) || { m, tes: 1, h: 'tes/' + m.id });
  };
  const simModul = (id) => { const p = SIM.filter((s) => s.m.split('-')[0] === id); return p.length ? p : SIM.filter((s) => s.m.split('-')[0].slice(0, -1) === id.slice(0, -1)); }, bintang = (s) => { const n = sim()[s.id]; return n === undefined ? '' : `<span class="nil">${n}%</span>`; };
  const kartuSim = (s) => `<a class="ksm" href="#simulasi/${s.id}">${img(s.img)}<span><b>${s.t}</b><small>${s.o}, ${kecil(s.j)}</small></span>${bintang(s)}</a>`;
  const titik = (m) => `<span class="ttk6" role="img" aria-label="${hariOk(m)} dari ${m.hari.length} pelajaran selesai, tes ${lulus(m) ? 'lulus' : 'belum lulus'}">${m.hari.map((_, i) => `<i class="${selesai()[`${m.id}-${i + 1}`] ? 'ok' : ''}"></i>`).join('')}<i class="ts${lulus(m) ? ' ok' : ''}"></i></span>`;
  const status = (m) => tuntas(m) ? 'Lulus' : hariOk(m) === m.hari.length ? 'Tersisa tes akhir' : hariOk(m) || tes()[m.id] ? `${hariOk(m)} dari ${m.hari.length} pelajaran` : 'Belum dimulai';
  const pilihJalur = (judul) => `<div class="pjl"><h1>${judul}</h1><p class="ld">Program menentukan urutan modul yang disarankan. Semua modul tetap dapat dibuka dan program dapat diganti kapan saja.</p><div class="pj3">${Object.entries(JALUR).map(([k, j]) => `<button type="button" data-jl="${k}"${jalur() === k ? ' aria-current="true"' : ''}>${img('a-j-' + k)}<b>${j.t}</b><span>${j.s}</span><small>${j.tahap.length} tahap, ${j.m.length} modul, ${j.m.length * 5} pelajaran</small></button>`).join('')}</div></div>`;

  const langkah = `<ul class="lgh" aria-label="Alur pembelajaran">${[['Pelajari Materi', 'Setiap modul terdiri dari lima pelajaran, masing-masing sekitar 15 menit.'], ['Kerjakan Latihan', 'Kerjakan lima soal harian dan simulasi percakapan dengan pelanggan.'], ['Ikuti Tes Akhir', `Setiap modul ditutup dengan ${SOALTES} soal. Nilai kelulusan minimal ${LULUS} jawaban benar.`], ['Lanjut ke Modul Berikutnya', 'Ikuti urutan modul sesuai program yang Anda pilih.']].map(([a, b]) => `<li><b>${a}</b><span>${b}</span></li>`).join('')}</ul>`;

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
    M.innerHTML = `<div class="w pg soal tes" style="${warna(m.d)}"><div class="sqh"><h1>Tes Akhir ${m.t}</h1></div><div class="hsl"><section class="skr"><div class="cin" style="--v:${v / n * 100}" role="img" aria-label="${v} dari ${n} benar"><b>${v}<small>dari ${n}</small></b></div><h2 tabindex="-1">${lls ? 'Lulus' : 'Belum Lulus'}</h2><p>${lls ? (kurang ? `Anda lulus tes ini. Masih ada ${kurang} pelajaran yang belum diselesaikan pada modul ini.` : 'Selamat, Anda telah menyelesaikan modul ini. Soal yang dijawab salah akan muncul kembali di latihan harian.') : `Nilai kelulusan minimal ${LULUS} dari ${n}. Pelajari kembali materi yang disarankan, lalu ulangi tes. Soal akan diacak kembali.`}</p><p class="sqa">${lls ? (lain ? `<a class="nx" href="#${lain.h}">Lanjut: ${lain.m.t}</a>` : '<a class="nx" href="#home">Kembali ke daftar modul</a>') : `<a class="nx" href="#${ul[0]}">Pelajari kembali</a>`}<button type="button" data-tu>Ulangi tes</button></p></section><section class="slh">${salah.length ? `<h2>Materi yang Perlu Dipelajari Kembali</h2><p>${ul.map((h) => { const [, i] = h.split('-'); return `<a href="#${h}">${kode(m.id, i)}. ${m.hari[i - 1].t}</a>`; }).join(', ')}</p><ul>${salah.map((x) => `<li><b>${x.t}</b><span>${x.o[x.a]}</span><p>${x.w}</p></li>`).join('')}</ul>` : '<h2>Semua Jawaban Benar</h2><p>Tidak ada materi yang perlu dipelajari kembali.</p>'}</section></div></div>`;
  }

  // ---------- Simulasi percakapan
  let P = null;
  function halSim() {
    const { s, j, u } = P, k = j.length, n = s.l.length, hati = 40 + j.reduce((a, x) => a + [-15, 3, 15][x[1]], 0), nilai = j.reduce((a, x) => a + x[1], 0);
    const riwayat = s.l.slice(0, k).map((l, i) => `<li class="P">${img(s.tokoh)}<b>${s.o}</b><p>${l[0]}</p></li><li class="S">${img('o-man-technologist')}<b>Anda</b><p>${j[i][0]}</p></li><li class="P rx">${img(s.tokoh)}<b>${s.o}</b><p>${j[i][2]}</p></li><li class="C v${j[i][1]}"><b>${['Kurang tepat', 'Cukup baik, masih dapat ditingkatkan', 'Tepat'][j[i][1]]}</b><p>${j[i][3]}</p></li>`);
    const pct = Math.round(nilai / (2 * n) * 100), habis = k === n, lemah = s.l.map((l, i) => [l, j[i]]).filter((x) => x[1] && x[1][1] < 2);
    M.innerHTML = `<div class="w pg smp"><div class="smk">${img(s.img)}<h1><a href="#latihan">Latihan Penjualan</a>${s.t}</h1><p><b>${s.o}</b>, ${kecil(s.j)}</p><p>${s.s}</p><div class="hti"><span>Tingkat kepercayaan pelanggan</span><i class="${hati < 35 ? 'k' : hati > 60 ? 'y' : ''}" style="--w:${Math.max(6, Math.min(100, hati))}%"></i></div><p class="fine">Tokoh dan situasi ini rekaan untuk keperluan latihan.</p></div><div class="smd"><ol class="dg" aria-live="polite">${riwayat.join('')}${habis ? '' : `<li class="P" id="kini">${img(s.tokoh)}<b>${s.o}</b><p>${s.l[k][0]}</p></li>`}</ol>${habis ? `<section class="smh" id="kini"><h2 tabindex="-1">${pct > 84 ? 'Sangat Baik' : pct > 54 ? 'Cukup Baik' : 'Perlu Latihan Lagi'}</h2><p>Nilai <b>${pct}%</b>${lemah.length ? '' : '. Semua jawaban Anda tepat.'}</p>${lemah.length ? `<h3>Jawaban yang Disarankan</h3><ul>${lemah.map(([l]) => `<li><span>${l[0]}</span><b>${l[1].find((x) => x[1] === 2)[0]}</b></li>`).join('')}</ul>` : ''}<p class="sqa"><button type="button" class="nx" data-smu>Ulangi simulasi</button><a href="#latihan">Pilih simulasi lain</a><a href="#${s.m}">Pelajari materi terkait</a></p></section>` : `<div class="smo" role="group" aria-label="Pilih jawaban Anda"><h2>Bagaimana Anda Menjawab?</h2>${u[k].map((i) => `<button type="button" data-sm="${i}">${s.l[k][1][i][0]}</button>`).join('')}</div>`}</div></div>`;
  }
  const mulaiSim = (s) => { P = { s, j: [], u: s.l.map((l) => acak(l[1].map((_, i) => i))) }; };

  const V = {
    home() {
      const j = jalur(); if (!j) { M.innerHTML = `<div class="w pg"><p class="slm">Selamat datang di Pusat Pelatihan Sales CPH</p>${pilihJalur('Pilih Program Pelatihan Anda')}<h2 class="slg">Alur Pembelajaran</h2>${langkah}</div>`; return; }
      const J = JALUR[j], L = tugas(j), ms = J.m.map(mod), H = HAFAL[L && !L.tes ? L.h : `${(L?.m || ms[0]).id}-1`], lain = MODUL.filter((m) => !J.m.includes(m.id)).sort(abjad), sm = (L && simModul(L.m.id)[0]) || SIM.find((s) => !(sim()[s.id] > 84)) || SIM[0], d = (L?.m || ms[0]).d;
      const tot = ms.reduce((a, m) => a + m.hari.length, 0), sudah = ms.reduce((a, m) => a + hariOk(m), 0), n = ms.filter(tuntas).length;
      const baris = (m) => {
        const kini = L?.m === m, ok = tuntas(m);
        return `<li class="mdr${ok ? ' ok' : kini ? ' kini' : ''}" style="${warna(m.d)}"><details name="modul"${kini && innerWidth > 760 ? ' open' : ''}><summary><i class="no">${kode(m.id)}</i><span class="mf">${img(m.img)}</span><span class="mj"><b>${m.t}</b><small>${TUJUAN[m.id][0]}</small></span><span class="ms${hariOk(m) || tes()[m.id] ? ' jln' : ''}"><em>${ok ? ik('cek') : ''}${status(m)}</em>${titik(m)}</span>${ik('buka')}</summary><ol class="pll">${m.hari.map((h, i) => { const id = `${m.id}-${i + 1}`, sls = selesai()[id], di = L?.h === id; return `<li><a href="#${id}" class="${sls ? 'ok' : di ? 'di' : ''}"><i>${kode(m.id, i + 1)}</i><span><b>${h.t}</b><small>${di ? (sudah ? 'Lanjutkan dari pelajaran ini' : 'Mulai dari pelajaran ini') : h.s}</small></span>${sls ? ik('cek') : ''}</a></li>`; }).join('')}<li><a class="${lulus(m) ? 'ok' : hariOk(m) === m.hari.length ? 'tsa' : ''}" href="#tes/${m.id}"><i>${ik('uji')}</i><span><b>Tes Akhir</b><small>${SOALTES} soal, minimal ${LULUS} benar</small></span></a></li></ol><p class="mdl2"><a href="#modul/${m.id}">Tentang modul ini</a>${adaBuku(m.id) ? `<a href="#buku/${m.id}/1">Buku Materi</a>` : ''}</p></details></li>`;
      };
      M.innerHTML = `<div class="w pg blj"><section class="blh" style="${warna(d)}"><div class="blt"><h1>Pusat Pelatihan Sales CPH</h1><p class="jlr">Program <b>${J.t}</b> <button type="button" data-gj>Ganti program</button></p><div class="bpr"><span class="pgs in" aria-hidden="true"><i style="--w:${sudah / tot * 100}%"></i></span><b>${sudah} dari ${tot} pelajaran selesai</b></div>
${L ? `<a class="lj" href="#${L.h}"><span class="lj1">${sudah || L.tes ? 'Lanjutkan pelajaran' : 'Mulai pelajaran pertama'}</span><b>${L.tes ? `Tes Akhir ${L.m.t}` : `${kode(L.m.id, L.i + 1)}. ${L.d.t}`}</b><small>${L.tes ? `${SOALTES} soal, nilai kelulusan minimal ${LULUS} benar.` : `Modul ${kode(L.m.id)}, ${L.m.t}. Sekitar 15 menit.`}</small><i class="bul">${ik('lanjut')}</i></a>` : '<div class="lj" style="--c:var(--ok);--on:#fff"><span class="lj1">Program selesai</span><b>Anda Telah Menyelesaikan Semua Modul</b><small>Lanjutkan latihan soal harian untuk menjaga pemahaman, atau pilih program lain.</small></div>'}</div><div class="v3" data-scene="${H.s}">${img(H.i)}</div></section>
<div class="blg"><section class="krk"><div class="sh"><h2>Daftar Modul</h2><span>${n} dari ${ms.length} lulus</span></div>${J.tahap.map(([t, hasil, ids], k) => { const a = ids.map(mod), x = a.filter(tuntas).length; return `<section class="thp${x === a.length ? ' ok' : a.includes(L?.m) ? ' kini' : ''}"><header><h3><span>Tahap ${k + 1}</span> ${t}</h3><p>${hasil}</p></header><ol class="jlu">${a.map(baris).join('')}</ol></section>`; }).join('')}${lain.length ? `<section class="thp lnm"><header><h3>Modul Lain</h3><p>Modul di luar program Anda yang juga dapat dipelajari.</p></header><p>${lain.map((m) => m.hari[0].b ? `<a href="#modul/${m.id}"><i class="no" style="${warna(m.d)}">${kode(m.id)}</i>${m.t}</a>` : `<a href="#${m.id}-1">${m.t}</a>`).join('')}</p></section>` : ''}<section class="thp mtb"><header><h3><a href="#materi">Materi Produk</a></h3><p>Pengetahuan khusus setiap merek. Pelajari sesuai produk yang Anda jual, tidak memengaruhi progres program.</p></header><div class="mtq">${MT.ringkas()}</div></section></section>
<aside class="rtn"><h2>Latihan</h2><p class="fine">Kerjakan setelah pelajaran untuk memperkuat pemahaman.</p>${S5.kartu()}<a class="lj lj3" href="#simulasi/${sm.id}"><span class="lj1">Simulasi percakapan, sekitar 3 menit</span><b>${sm.t}</b><small>Pilih jawaban terbaik untuk ${sm.o}.</small><i class="bul">${ik('skenario')}</i></a><a class="rtp" href="#istilah"><b>Kamus Istilah Lapangan</b><span>Arti ban kawat, selendang, oli 90, dan lainnya</span></a><a class="rtp" href="#cari"><b>Pencarian Produk</b><span>Cari ukuran ban, oli, atau aki untuk pelanggan</span></a></aside></div></div>`;
    },
    modul(id) {
      const m = mod(id); if (!m || !m.hari[0].b) { V.home(); return; }
      const L = pelajaran(m), t = tes()[m.id], sm = simModul(m.id), sk = SKENARIO.filter((s) => s.m?.split('-')[0] === m.id);
      M.innerHTML = `<div class="w pg mdl" style="${warna(m.d)}"><header class="mdh"><div><p class="kt"><a href="#home">Daftar modul</a></p><h1><i class="no">${kode(m.id)}</i>${m.t}</h1><p class="ld">${m.s}</p><h2>Tujuan Pembelajaran</h2><ul class="tj">${TUJUAN[m.id].map((x) => `<li>${ik('cek')}${x}</li>`).join('')}</ul><a class="nx" href="#${L ? L.h : 'tes/' + m.id}">${L ? `${hariOk(m) ? 'Lanjutkan' : 'Mulai'} pelajaran ${kode(m.id, L.i + 1)}` : lulus(m) ? 'Ulangi tes akhir' : 'Ikuti tes akhir'}${ik('lanjut')}</a></div><div class="v3" data-scene="${HAFAL[m.id + '-1'].s}">${img(HAFAL[m.id + '-1'].i)}</div></header>
<div class="md2"><section><h2>Pelajaran</h2><ol class="pll">${m.hari.map((h, i) => { const ok = selesai()[`${m.id}-${i + 1}`]; return `<li><a href="#${m.id}-${i + 1}"${ok ? ' class="ok"' : ''}><i>${kode(m.id, i + 1)}</i><span><b>${h.t}</b><small>${h.s}</small></span>${ok ? ik('cek') : ''}</a></li>`; }).join('')}<li><a class="tsa${lulus(m) ? ' ok' : ''}" href="#tes/${m.id}"><i>${ik('uji')}</i><span><b>Tes Akhir</b><small>${t ? `Nilai terbaik ${t.n} dari ${SOALTES}. ` : ''}Nilai kelulusan minimal ${LULUS} benar.</small></span></a></li></ol></section>
<section>${adaBuku(m.id) ? `<h2>Buku Materi</h2><p class="fine">Materi bacaan lengkap dengan gambar dan contoh.</p><ol class="bkl">${BUKU[m.id].map((b, i) => `<li><a href="#buku/${m.id}/${i + 1}"><i>hal. ${i + 1}</i>${b.t}</a></li>`).join('')}</ol>` : ''}</section>
<section><h2>Simulasi dan Contoh Percakapan</h2>${sm.length ? `<div class="sml">${sm.map(kartuSim).join('')}</div>` : ''}<ul class="skl">${sk.map((s) => `<li><a href="#skenario/${s.id}">${s.t}</a></li>`).join('')}</ul></section></div></div>`;
    },
    buku(id, i) {
      const m = mod(id), B = BUKU[id]; if (!m || !B) { V.home(); return; }
      const k = Math.min(Math.max((+i || 1) - 1, 0), B.length - 1), b = B[k];
      M.innerHTML = `<div class="w pg buk" style="${warna(m.d)}"><div class="bkh"><p class="kt"><a href="#modul/${id}">${m.t}</a><span>Buku Materi, halaman ${k + 1} dari ${B.length}</span></p><nav aria-label="Halaman buku">${B.map((x, j) => `<a href="#buku/${id}/${j + 1}"${j === k ? ' aria-current="page"' : ''} aria-label="Halaman ${j + 1}: ${x.t}">${j + 1}</a>`).join('')}</nav></div>
<article class="bka"><div class="bkg">${b.g}</div><div class="bkp"><h1>${b.t}</h1><p class="i2">${b.l}</p>${b.p}</div><section class="say"><h2>${ik('say')}Contoh di Lapangan</h2><p>${b.f}</p></section><section class="cdr"><h2>${ik('tanya')}Pertanyaan Latihan</h2><p><b>${b.c[0]}</b></p><details><summary>Lihat pembahasan</summary><p>${b.c[1]}</p></details></section></article>
<div class="lgk">${k ? `<a href="#buku/${id}/${k}">Sebelumnya</a>` : `<a href="#modul/${id}">Kembali ke modul</a>`}${k < B.length - 1 ? `<a class="nx" href="#buku/${id}/${k + 2}">${B[k + 1].t}${ik('lanjut')}</a>` : `<a class="nx" href="#modul/${id}">Selesai, kembali ke modul${ik('lanjut')}</a>`}</div></div>`;
    },
    tes(id) { const m = mod(id); if (!m || !m.hari[0].b) { V.home(); return; } if (T?.id !== id || T.j.length === T.q.length) mulaiTes(id); halTes(m); },
    latihan() {
      const G = [...new Set(SKENARIO.map((s) => s.g))], S = sim(), n = SIM.filter((s) => s.id in S).length;
      const KEL = [['Negosiasi Harga', 'Pelanggan menilai harga terlalu tinggi atau meminta diskon.', ['mahal', 'diskon', 'wa', 'keluarga']], ['Penanganan Keluhan', 'Pelanggan mengeluh, curiga, atau masih ragu.', ['sobek', 'oli-hitam', 'ev']], ['Kunjungan dan Presentasi', 'Penawaran kepada toko, pabrik, dan direksi.', ['toko', 'pabrik', 'direksi']]];
      M.innerHTML = `<div class="w pg"><h1>Latihan Penjualan</h1><p class="ld">Pada setiap simulasi, pilih jawaban yang paling tepat untuk pelanggan, lalu pelajari pembahasannya. Anda telah mencoba ${n} dari ${SIM.length} simulasi.</p><div class="dfg tiga">${KEL.map(([a, b, ids]) => daftar(a, b, ids.map((id) => SIM.find((s) => s.id === id)).map((s) => brs('simulasi/' + s.id, s.img, s.t, `${s.o}, ${kecil(s.j)}`, bintang(s))))).join('')}</div>
<div class="sh"><h2>Contoh Percakapan dan Studi Kasus</h2><span>${SKENARIO.length} percakapan, ${KASUS.length} studi kasus CPH</span></div><div class="skg">${[...G.map((g) => [g, SKENARIO.filter((s) => s.g === g)]), ['Studi Kasus CPH', KASUS]].map(([g, a]) => `<details${innerWidth > 760 ? ' open' : ''}><summary>${img(a[0].img || a[0].f[0])}<h3>${g}<small>${a.length} ${a[0].f ? 'kasus' : 'percakapan'}</small></h3></summary><ul class="ls">${a.map((s) => brs('skenario/' + s.id, s.img || s.f[0], s.t)).join('')}</ul></details>`).join('')}</div></div>`;
    },
    simulasi(id) { const s = SIM.find((x) => x.id === id); if (!s) { V.latihan(); return; } if (P?.s !== s || P.j.length === s.l.length) mulaiSim(s); halSim(); },
    cari() {
      const A = [['mobil', 'a-c-mobil', 'Jenis Mobil', `Ukuran ban, oli, dan aki untuk ${MOBIL.length} mobil`], ['unit', 'a-c-unit', 'Truk dan Alat Berat', 'Oli, grease, dan ban untuk setiap komponen'], ['ban', 'a-c-ban', 'Ukuran Ban', 'Arti kode pada dinding ban dan produk yang sesuai'], ['aki', 'a-c-aki', 'Kode Aki', 'Arti kode pada label dan aki penggantinya'], ['produk', 'a-c-produk', 'Katalog Produk', `Manfaat dan cara menawarkan ${PRODUK.length} produk`]];
      const B = [['materi', 'p-cb972', 'Materi Produk', 'Pelajaran khusus untuk setiap merek dan kelompok produk'], ['hitung', 'a-c-hitung', 'Kalkulator Biaya', 'Hitung biaya per km, TCO, dan lama pengembalian biaya'], ['skenario', 'a-c-skenario', 'Menjawab Keberatan Pelanggan', `${SKENARIO.length} contoh percakapan`], ['istilah', 'a-c-istilah', 'Kamus Istilah Lapangan', 'Arti ban benang, marset, stempet, dan lainnya'], ['cara', 'a-c-cara', 'Panduan Kunjungan Pelanggan', `${CARA.length} cara memakai situs ini saat kunjungan`]];
      M.innerHTML = `<div class="w pg crj"><h1>Pencarian Informasi</h1><p class="ld">Temukan produk dan informasi yang Anda butuhkan saat melayani pelanggan.</p><form class="hc" id="hc"><label for="hq">Ketik jenis kendaraan, ukuran ban, kode aki, atau keluhan pelanggan</label><div><input id="hq" type="search" autocomplete="off" placeholder="Contoh: 10.00-20 atau excavator"><button>${ik('cari')}Cari</button></div></form><p class="eg">${['Avanza', '15W-40', 'NS40ZL', 'excavator', 'ban cepat aus', 'mahal'].map((x) => `<button type="button" data-q="${x}">${x}</button>`).join('')}</p><div class="dfg">${daftar('Cari Produk Berdasarkan', 'Pilih informasi yang Anda ketahui dari pelanggan.', A.map((x) => brs(...x)))}${daftar('Alat Bantu Penjualan', 'Pendukung diskusi harga, keberatan, dan kunjungan.', B.map((x) => brs(...x)))}</div></div>`;
    },
    progres() {
      const isi = MODUL.filter((m) => m.hari[0].b).sort(abjad), n = isi.reduce((a, m) => a + hariOk(m), 0), tot = isi.reduce((a, m) => a + m.hari.length, 0), S = sim(), c = baca('cphSoal', {}), lemah = Object.entries(c?.s || {}).filter(([k, v]) => v?.[0] === 0 && soal(k)).map(([k]) => soal(k));
      const per = [...lemah.reduce((a, q) => a.set(q.h, (a.get(q.h) || 0) + 1), new Map())].sort((a, b) => b[1] - a[1]).slice(0, 6), j = jalur();
      M.innerHTML = `<div class="w pg prg"><h1>Progres Belajar</h1><p class="ld">Data progres hanya tersimpan di perangkat ini. Jika Anda berganti perangkat atau menghapus data browser, progres akan dimulai dari awal.</p><dl class="agk"><div><dt>Pelajaran selesai</dt><dd>${n}<small>dari ${tot}</small></dd></div><div><dt>Tes lulus</dt><dd>${isi.filter(lulus).length}<small>dari ${isi.length}</small></dd></div><div><dt>Materi produk</dt><dd>${MT.jumlah()[0]}<small>dari ${MT.jumlah()[1]}</small></dd></div><div><dt>Simulasi dicoba</dt><dd>${SIM.filter((s) => s.id in S).length}<small>dari ${SIM.length}</small></dd></div><div><dt>Latihan harian</dt><dd>${S5.runtun()}<small>hari berturut-turut</small></dd></div></dl>
<div class="pr2"><section><h2>Progres per Modul</h2><div class="tw"><table><thead><tr><th scope="col">Modul</th><th scope="col">Pelajaran</th><th scope="col">Tes akhir</th></tr></thead><tbody>${isi.map((m) => `<tr style="${warna(m.d)}"><th scope="row"><a href="#modul/${m.id}"><b>${kode(m.id)}</b> ${m.t}</a></th><td>${titik(m)}</td><td>${tes()[m.id] ? `${tes()[m.id].n} dari ${SOALTES}${lulus(m) ? ', lulus' : ''}` : 'Belum'}</td></tr>`).join('')}</tbody></table></div></section>
<section><h2>Materi yang Perlu Dipelajari Kembali</h2>${per.length ? `<ul class="ulh">${per.map(([h, x]) => { return `<li><a href="#${h}"><b>${judul(lemah.find((q) => q.h === h))}</b><small>${x} soal belum dijawab dengan benar</small></a></li>`; }).join('')}</ul>` : '<p>Belum ada materi yang perlu dipelajari kembali. Kerjakan latihan soal harian untuk mengukur pemahaman Anda.</p>'}<a class="nx" href="#soal">Latihan soal harian</a></section></div>${j ? `<p class="jlr">Program ${JALUR[j].t}. <button type="button" data-gj>Ganti program</button></p>` : ''}</div>`;
    },
  };
  const fokus = (s) => { const e = $(s); e?.focus({ preventScroll: true }); };
  return {
    V,
    // Mengembalikan true bila klik sudah ditangani.
    klik(f) {
      let b;
      if ((b = f('[data-jl]'))) { simpan('cphJalur', b.dataset.jl); pakaiJalur(b.dataset.jl); if (location.hash && location.hash !== '#home') location.hash = 'home'; else dispatchEvent(new Event('hashchange')); return true; }
      if (f('[data-gj]')) { M.innerHTML = `<div class="w pg">${pilihJalur('Pilih Program Pelatihan')}</div>`; scrollTo(0, 0); return true; }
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
