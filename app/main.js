import halamanTanya, { kelompokProduk } from './kunjungan.js';
import { idBaru, pindahProgres } from '../content/susunan.js';
import './versi.js';
import tambahan from './halaman.js';
import { DIVISI, GRUP, GRUPBAN, GRUPAKI, MOBIL, KABAR, TABEL, bacaAki, cariUnit, UNIT, SKENARIO, KASUS, CARA, kredit, PRODUK, MODUL, produk, skenario, ukuran, cocokUkuran, cari, ISTILAH } from './data.js';
import { kode } from '../content/jalur.js';
import { ik, logo } from './ikon.js';
import halamanSoal from './soal.js';
import belajar, { HAFAL } from './belajar.js';
import materi from './materi.js';
import { pasangAlat, tekanAlat, ketikAlat } from './alat.js';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], M = $('#m');
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt()};`);
const img = (i, a = '', x = '') => i ? `<img src="assets/img/${i}.webp" alt="${esc(a)}" loading="lazy" ${x}>` : `<span class="nofoto" aria-hidden="true">${a ? esc(a.replace(/^Mobil /, '')) : ''}</span>`;
const simpan = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* penyimpanan dimatikan */ } };
const baca = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const rp = (x) => 'Rp' + Math.round(x).toLocaleString('id-ID');
const li = (a) => `<ul>${a.map((x) => `<li>${x}</li>`).join('')}</ul>`;
const warna = (d) => `--c:${d.c};--on:${d.on};--t:${d.t};--d:${d.d || d.c}`;
pindahProgres(baca, simpan);
let selesai = baca('cphDone', {}), daftar = baca('cphDaftar', []).filter((x) => produk(x[0]));

// ---------- 3D: dimuat saat pertama kali terlihat
let mod3, io, gagal3 = false; const vis = new Map(); let mau = null;
const webgl = (() => { try { return !!document.createElement('canvas').getContext('webgl2'); } catch { return false; } })();
const muat3 = () => (mod3 ||= import('./tiga-d.js'));
function pasang3() {
  io?.disconnect(); vis.clear(); mau = null; mod3?.then((m) => m.leave()).catch(() => {});
  const v = $$('.v3', M); if (!v.length) return;
  if (!webgl || gagal3) { v.forEach((e) => e.classList.add('no')); return; }
  io = new IntersectionObserver((es) => { for (const e of es) vis.set(e.target, e.intersectionRatio); const best = [...vis].filter((x) => x[0].isConnected && x[1] > .45).sort((a, b) => b[1] - a[1])[0]; if (!best || mau === best[0]) return; if (mau?.isConnected && (vis.get(mau) || 0) >= best[1] - .05) return; tampil3(best[0]); }, { threshold: [0, .3, .5, .75, 1] });
  v.forEach((e) => io.observe(e));
}
async function tampil3(e, sel) {
  mau = e; e.classList.add('load');
  try { const m = await muat3(); if (mau === e && e.isConnected) m.show(e, sel || e.dataset.sel || null); } catch (err) { console.warn('3D tidak tersedia', err); gagal3 = true; $$('.v3').forEach((x) => x.classList.add('no')); }
  e.classList.remove('load');
}

// ---------- Potongan tampilan
const lgk = (p) => `<span class="lgb">${logo(p.brand)}</span>`;
const kartuP = (p, gr, per, u) => `<article class="kp"><a class="kf" href="#produk/${p.id}">${img(p.img, p.nama)}</a><div><p class="kt">${per ? `<b class="per">${per}</b>` : ''}${gr ? `<code>${gr}</code>` : `<span>${p.kelas}</span>`}</p><h3><a href="#produk/${p.id}">${p.nama}</a></h3><p>${p.cat === 'ban' ? `${p.label}.${p.pola ? ` Kembang ${p.pola.toLowerCase()}.` : ''}${p.feat[0] ? ` ${p.feat[0]}.` : ''}` : p.g?.i || p.label}</p>${u ? `<ul class="ma">${p.g.m.slice(0, 3).map((x) => `<li><b>${x[0]}.</b> ${x[1]}</li>`).join('')}</ul><p class="q1">${p.g.k}</p><p class="ak"><a href="#produk/${p.id}">Detail dan cara jual</a><button type="button" data-add="${esc(JSON.stringify([p.id, gr || '', u]))}">${ada(p.id, u) ? 'Sudah di daftar' : 'Tambah ke daftar'}</button></p>` : ''}</div></article>`;
const ada = (id, u) => daftar.some((x) => x[0] === id && x[2] === u);
const mini = (p, sz) => `<a class="mini" href="#produk/${p.id}">${img(p.img, p.nama)}<span><b>${p.nama}</b><small>${p.cat === 'ban' ? (typeof sz === 'string' && sz) || p.sizes[0] || p.kelas : p.label}</small></span></a>`;
const isi = (root) => { $$('[data-pr]', root).forEach((a) => { const p = produk(a.dataset.pr); if (p) a.outerHTML = mini(p); }); $$('[data-sk]', root).forEach((a) => { const s = skenario(a.dataset.sk); if (s) { a.className = 'mini'; a.innerHTML = `${img(s.img || s.f[0])}<span><b>${s.t}</b><small>${s.d ? s.g : 'Studi kasus CPH'}</small></span>`; } }); };

const HT = {
  pelumas: ['TCO Pelumas', 'Susunan biayanya sama dengan lembar TCO CPH: oli, filter, tenaga kerja, downtime, jam kerja, dan oli bekas.', [['tcooli']], 'tco1-3'],
  ban: ['Umur Ban', 'Masukkan dua hasil pengukuran sisa tapak untuk memperkirakan umur ban dan biaya per kilometer.', [['proyeksi']], 'tco1-2'],
  nilai: ['Balik Modal dan Diskon', 'Hitung lama pengembalian biaya dan pengaruh diskon terhadap keuntungan.', [['balik', 'Balik Modal dan ROI'], ['diskon', 'Pengaruh Diskon']], 'tco1-4'],
};

// ---------- Halaman
const V = {
  cara() { M.innerHTML = `<div class="w pg"><h1>Panduan Kunjungan Pelanggan</h1><p class="ld">Sepuluh cara memakai situs ini saat berdiskusi langsung dengan pelanggan.</p><div class="cr">${CARA.map(([t, s, h, l], k) => `<article>${img('a-w-' + k)}<div><h2>${t}</h2><p>${s}</p><a href="${h}">${l}</a></div></article>`).join('')}</div></div>`; },
  ban(v) {
    M.innerHTML = `<div class="w pg">${X.tab2('ban')}<h1>Membaca Ukuran Ban</h1><p class="ld">Ketik kode yang tertera pada dinding ban pelanggan untuk melihat artinya dan ban yang sesuai.</p><div class="bn"><div class="bi"><label for="uk">Kode pada dinding ban</label><input id="uk" class="f" autocomplete="off" autocapitalize="characters" value="${esc(v ? v : baca('cphUk', '10.00-20 16PR'))}"><p class="eg">${['10.00-20 16PR', '11R22.5', '7.50-16', '23.5R25', '265/65R17 112S', '12.00R24'].map((x) => `<button type="button" data-uk="${x}">${x}</button>`).join('')}</p><figure>${img('d-ban-1000r20', 'Dinding ban 10.00 R 20 16 ply rating')}<figcaption>Ukuran ban tercetak paling besar pada dinding ban.</figcaption></figure></div><div id="uo" aria-live="polite"></div></div></div>`;
    hitungUk();
  },
  unit(id, i) {
    const u = UNIT.find((x) => x.id === id);
    if (!u) { M.innerHTML = `<div class="w pg">${X.unitTab('unit')}<h1>Pelumas dan Ban untuk Setiap Unit</h1><p class="ld">Pilih unit untuk melihat produk yang sesuai pada setiap komponen.</p>${['Alat berat', 'Truk dan bus', 'Industri'].map((g) => `<h2 class="gh">${g}</h2><div class="ug">${UNIT.filter((x) => x.g === g).map((x) => `<a href="#unit/${x.id}"><span class="${x.foto ? 'fo' : ''}">${img(x.img, x.n)}</span><b>${x.n}</b><small>${x.m.slice(0, 3).join(', ')}</small></a>`).join('')}</div>`).join('')}</div>`; return; }
    const pts = [...u.p, ...(u.ban ? [['tire', 'Ban', 'Ban yang cepat aus atau rusak menyebabkan unit berhenti beroperasi. Periksa ukuran, pola tapak, dan tekanan anginnya.', 'Ban di sini biasanya diganti karena aus merata atau karena rusak lebih dulu, Pak?', null, null]] : [])];
    const k = Math.min(Math.max(+i || 0, 0), pts.length - 1), q = pts[k];
    const isiP = q[4] ? [...q[4]].sort((a, b) => (b[2] === 'Pilihan utama') - (a[2] === 'Pilihan utama')).map(([p, gr, per]) => kartuP(produk(p), gr, per, `${u.n}, ${q[1]}`)).join('') : u.ban.map(([m, sz]) => { const pr = [...new Set(sz.flatMap((s) => cocokUkuran(s)))]; return `<h3 class="gh">${m}: <code>${sz.join(' atau ')}</code></h3>${pr.length ? `<div class="pl">${pr.map((x) => mini(x, x.sizes.find((s) => sz.some((y) => s.replace(/\s/g, '').startsWith(y))))).join('')}</div>` : '<p>Ukuran ini belum tersedia di katalog. Tanyakan ketersediaan stok kepada tim ban.</p>'}`; }).join('');
    M.innerHTML = `<div class="w pg un"><div class="ul"><h1><a href="#unit">Unit</a>${u.n}</h1><p>${u.ctx}</p>${u.scene ? `<div class="v3" data-scene="m:${u.scene}" data-sel="${q[0]}">${img(u.img, u.n)}</div>` : `<div class="hs${u.foto ? ' fo' : ''}">${img(u.img, u.n)}${pts.map((p, j) => p[5] ? `<a href="#unit/${u.id}/${j}" style="left:${p[5][0]}%;top:${p[5][1]}%" aria-label="${p[1]}"${j === k ? ' aria-current="true"' : ''}></a>` : '').join('')}</div>`}<p class="mo">Contoh unit: ${u.m.join(', ')}</p><div id="dl"></div></div><div class="ur"><nav class="pt" aria-label="Bagian unit">${pts.map((p, j) => `<a href="#unit/${u.id}/${j}"${j === k ? ' aria-current="true"' : ''}>${p[1]}</a>`).join('')}</nav><div class="pi"><p><b>Mengapa penting?</b> ${q[2]}</p><p><b>Pertanyaan untuk pelanggan.</b> “${q[3]}”</p></div>${isiP}<p class="fine">Rekomendasi umum dari materi CPH. Spesifikasi akhir mengikuti buku manual unit.</p></div></div>`;
    gambarDaftar();
  },
  produk(id) {
    const p = produk(id);
    if (!p) { katalog(); return; }
    const ban = p.cat === 'ban', g = p.g, di = UNIT.flatMap((u) => ban ? (u.ban || []).filter(([, s]) => s.some((x) => cocokUkuran(x).includes(p))).map(([m]) => [u, u.p.length, `${u.n}: ${m}`]) : u.p.map((q, i) => q[4].some((x) => x[0] === p.id) ? [u, i, `${u.n}: ${q[1]}`] : null).filter(Boolean)), sk = SKENARIO.filter((s) => s.p.includes(p.id)), ks = KASUS.filter((s) => s.p.includes(p.id));
    const mb = ban ? MOBIL.filter((c) => c.ban.some((b) => b[1].some((s) => cocokUkuran(s).includes(p)))) : [];
    const lain = ban ? PRODUK.filter((x) => x.cat === 'ban' && x.group === p.group && x !== p).slice(0, 4) : (g.p || []).map(produk);
    M.innerHTML = `<div class="w pg pd"><div class="pf"><div class="pb">${img(p.img, p.nama)}</div>${p.sizes.length && p.cat !== 'aki' ? `<h2>${ban ? 'Ukuran' : 'Kemasan dan Tipe'}</h2><p class="sz">${p.sizes.map((s) => `<code>${s}</code>`).join('')}</p>` : ''}${ban ? '' : `<h2>Data Produk</h2><dl class="sp">${Object.entries(p.spec).filter(([k, v]) => k !== 'type' && v).map(([k, v]) => `<dt>${{ viscosity: 'Kekentalan', standard: 'Standar', grade: 'Grade', thickener: 'Pengental', approvals: 'Approval pabrikan', greaseType: 'Bahan dasar', nlgi: 'NLGI', baseVisc: 'Kekentalan oli dasar', temp: 'Suhu kerja' }[k] || k}</dt><dd>${v}</dd>`).join('') || '<dd>Lihat lembar data produk dari pabrikan.</dd>'}</dl>`}${mb.length ? `<h2>Ukuran Standar untuk Mobil</h2><p class="di">${mb.map((c) => `<a href="#mobil/${c.id}">${c.n}</a>`).join(', ')}</p>` : ''}${di.length ? `<h2>Digunakan pada</h2><p class="di">${[...new Set(di.map((x) => x[0]))].map((u) => `<span><b>${u.n}:</b> ${di.filter((x) => x[0] === u).map(([, i, t]) => `<a href="#unit/${u.id}/${i}">${t.split(': ')[1]}</a>`).join(', ')}</span>`).join('')}</p>` : ''}</div>
<div class="pt2"><p class="kt"><a href="#produk">Produk</a><span>${p.kelas}${p.pola ? `, pola tapak ${p.pola}` : ''}</span></p>${lgk(p)}<h1>${p.nama}</h1><p class="ld">${ban ? `${p.untuk} ` : ''}${g.i}</p>${p.materi ? `<p class="mtu"><a href="#materi/${p.materi.id}">${ik('modul')}Pelajari materi ${p.materi.t}</a></p>` : ''}
<div class="g2"><section><h2>Manfaat bagi Pelanggan</h2><table class="mf2"><tbody>${g.m.map((x) => `<tr><th scope="row">${x[0]}</th><td>${x[1]}</td></tr>`).join('')}</tbody></table>${ban && p.feat.length ? `<h2>Keunggulan Pola Tapak</h2>${li(p.feat)}` : ''}</section><section><h2>Alasan Produk Ini Sesuai</h2><p>${g.c}</p>${p.apps.length ? li(p.apps.slice(0, 4)) : ''}</section>
<section class="say"><h2>Cara Menawarkan</h2><p>${p.kalimat || g.k}</p></section><section><h2>Pertanyaan Sebelum Menawarkan</h2>${li(g.t)}<p class="mtu"><a href="#tanya/${kelompokProduk(p)}">Pertanyaan lengkap dan versi cetak</a></p></section><section><h2>Menjawab Keberatan</h2><dl><dt>${g.o[0]}</dt><dd>${g.o[1]}</dd></dl></section>${g.h ? `<section class="awas"><h2>Batas Penggunaan</h2><p>${g.h}</p></section>` : ''}</div>
${p.cat === 'aki' ? `<h2>Tipe, Ah, dan CCA</h2><div class="tbl2">${TABEL[p.id].map(([n, a]) => `<details class="lp"${a.length < 9 ? ' open' : ''}><summary>${n ? n + ', ' : ''}${a.length} tipe</summary><table class="at"><thead><tr><th>Tipe</th><th>Ah</th><th>CCA</th></tr></thead><tbody>${a.map(([b, o, ah, cca]) => `<tr><th scope="row"><a href="#aki/${encodeURIComponent(b)}">${o || b}</a>${o ? `<small>${b}</small>` : ''}</th><td>${ah}</td><td>${cca ? String(cca).replace(/^(\d)(\d{3})$/, '$1.$2') : '-'}</td></tr>`).join('')}</tbody></table></details>`).join('')}</div><p class="fine">Data dari katalog pabrikan, bukan daftar stok. Pastikan ketersediaannya ke tim CPH.</p>` : ''}
${sk.length || ks.length ? `<h2>Contoh Percakapan Terkait</h2><div class="pl">${[...sk, ...ks].map((s) => `<a data-sk="${s.id}" href="#skenario/${s.id}"></a>`).join('')}</div>` : ''}${lain.length ? `<h2>${ban ? 'Ban Lain di Kelas yang Sama' : 'Produk Pendamping'}</h2><div class="pl">${lain.map((x) => mini(x)).join('')}</div>` : ''}<p class="fine">Ringkasan untuk pelatihan. Spesifikasi akhir mengikuti data pabrikan dan buku manual unit.</p></div></div>`;
  },
  skenario(id) {
    const s = skenario(id) || SKENARIO[0], ks = !s.d, G = [...new Set(SKENARIO.map((x) => x.g))];
    const item = (x) => `<a href="#skenario/${x.id}"${x === s ? ' aria-current="true"' : ''}>${x.t}</a>`;
    M.innerHTML = `<div class="w pg sk${id ? ' dt' : ''}"><nav class="sl" aria-label="Daftar skenario"><h1>Contoh Percakapan</h1><p><a href="#latihan">Buka simulasi interaktif</a></p>${G.map((g) => `<h2>${g}</h2>${SKENARIO.filter((x) => x.g === g).map(item).join('')}`).join('')}<h2>Studi Kasus CPH</h2>${KASUS.map(item).join('')}</nav><article class="sd"><a class="bk" href="#skenario">Semua percakapan</a>${ks ? `<h2 class="h1">${s.t}</h2><p class="ld">${s.w}. Nama pelanggan dirahasiakan.</p><div class="ft n${s.f.length}">${s.f.map((f) => `<figure>${img(f, s.t)}</figure>`).join('')}</div><div class="g2"><section><h3>Temuan</h3>${li(s.x)}</section><section><h3>Penyebab</h3><p>${s.h}</p><h3>Tindakan</h3><p>${s.s}</p></section></div><section class="say"><h3>Pemanfaatan dalam Penjualan</h3><p>${s.j}</p></section>` : `<div class="sc"><div><h2 class="h1">${s.t}</h2>${s.o ? `<p class="tko"><b>${s.o}</b></p>` : ''}<p class="ld">${s.s}</p>${s.o ? '<p class="fine">Tokoh dan angka ini rekaan untuk keperluan latihan.</p>' : ''}</div>${img(s.img)}</div><div class="tg"><button type="button" id="lt" aria-pressed="false">Mode latihan: sembunyikan jawaban sales</button></div><ol class="dg">${s.d.map(([w, t]) => `<li class="${w}">${w === 'P' ? img(s.tokoh) : w === 'S' ? img('o-man-technologist') : ''}<b>${w === 'P' ? (s.o || 'Pelanggan').split(',')[0] : w === 'S' ? 'Sales' : 'Catatan pelatih'}</b><p>${t}</p></li>`).join('')}</ol><div class="g2"><section class="say"><h3>Langkah Berikutnya</h3><p>${s.a}</p></section><section class="awas"><h3>Hal yang Perlu Diperhatikan</h3><p>${s.w}</p></section></div>`}${s.p.length ? `<h3>Produk Terkait</h3><div class="pl">${s.p.map((x) => mini(produk(x))).join('')}</div>` : ''}<p class="fine">${ks ? 'Temuan dari laporan lapangan CPH. Hasil di lokasi lain bisa berbeda.' : `Percakapan contoh untuk latihan.${s.m ? ` <a href="#${s.m}">Pelajari materinya di modul terkait</a>.` : ''}`}</p></article></div>`;
  },
  hitung(k) {
    const tb4 = `<nav class="sub" aria-label="Jenis hitungan">${[['', 'Ringkas'], ['pelumas', 'TCO Pelumas'], ['ban', 'Umur Ban'], ['nilai', 'Balik Modal dan Diskon']].map(([h, t]) => `<a href="#hitung${h && '/' + h}"${h === (HT[k] ? k : '') ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav>`;
    if (Object.hasOwn(HT, k || '')) { const [t, p, a, m] = HT[k]; M.innerHTML = `<div class="w pg hta">${tb4}<h1>${t}</h1><p class="ld">${p}</p><div class="hk">${a.map(([n, j]) => `<section>${j ? `<h2>${j}</h2>` : ''}<div class="al" data-alat="${n}"></div></section>`).join('')}</div><p><a href="#${m}">Pelajari cara perhitungannya</a></p></div>`; return; }
    const f = (id, l, v, s) => `<label for="${id}">${l}<input class="f" id="${id}" inputmode="numeric" value="${(baca('cphHit', {})[id] ?? v).toLocaleString('id-ID')}"><small>${s || ''}</small></label>`;
    M.innerHTML = `<div class="w pg">${tb4}<h1>Kalkulator Biaya</h1><p class="ld">Gunakan data dari pelanggan. Angka yang tampil hanya contoh dan perlu diganti.</p><div class="ht2"><section><h2>Ban: Biaya per Kilometer</h2><div class="hg"><fieldset><legend>Ban sekarang</legend>${f('a1', 'Harga per ban', 3000000, 'Rp')}${f('a2', 'Umur pakai', 50000, 'km atau jam')}</fieldset><fieldset><legend>Ban yang ditawarkan</legend>${f('b1', 'Harga per ban', 4200000, 'Rp')}${f('b2', 'Umur pakai', 84000, 'km atau jam')}</fieldset><fieldset><legend>Armada</legend>${f('n1', 'Jumlah ban', 10, 'buah')}${f('n2', 'Pemakaian setahun', 60000, 'km atau jam per ban')}</fieldset></div><output id="o1" aria-live="polite"></output></section><section><h2>Pelumas: Biaya per Tahun</h2><div class="hg"><fieldset><legend>Oli sekarang</legend>${f('c1', 'Biaya oli dan filter per penggantian', 2000000, 'Rp')}${f('c2', 'Interval penggantian', 250, 'jam')}</fieldset><fieldset><legend>Oli yang ditawarkan</legend>${f('d1', 'Biaya oli dan filter per penggantian', 3000000, 'Rp')}${f('d2', 'Interval penggantian', 400, 'jam, setelah terbukti lewat uji sampel')}</fieldset><fieldset><legend>Unit</legend>${f('e1', 'Jumlah unit', 1, 'unit')}${f('e2', 'Jam kerja setahun', 6000, 'jam per unit')}${f('e3', 'Lama unit berhenti per penggantian', 2, 'jam')}${f('e4', 'Kerugian per jam unit berhenti', 500000, 'Rp, data dari pelanggan')}</fieldset></div><output id="o2" aria-live="polite"></output></section></div></div>`;
    hitung();
  },
  istilah() { M.innerHTML = `<div class="w pg"><h1>Kamus Istilah Lapangan</h1><p class="ld">Istilah yang umum dipakai sopir, mekanik, dan toko ban. Gunakan istilah resmi dalam surat penawaran. Penyebutan dapat berbeda di setiap daerah.</p><div class="ist">${ISTILAH.map(([g, c, a]) => `<section style="--c:${c}"><h2>${g}</h2><dl>${a.map(([l, r, k]) => `<div><dt>${l}<small>${r}</small></dt><dd>${k}</dd></div>`).join('')}</dl></section>`).join('')}</div></div>`; },
  kredit() { M.innerHTML = `<div class="w pg"><h1>Kredit Gambar</h1><p class="ld">Ilustrasi tokoh dan benda memakai <a href="https://github.com/microsoft/fluentui-emoji" rel="noopener">Fluent Emoji</a> dari Microsoft (lisensi MIT) dan gambar buatan sendiri. Foto lapangan, gudang, dan produk berasal dari CPH, pabrikan, dan materi pelatihan prinsipal (antara lain Westlake, Maxam, Dunlop, dan Champoil). Hak cipta tetap pada pemiliknya. Logo merek adalah merek dagang pemiliknya masing-masing dan dipakai untuk mengenali produk. Foto kendaraan dan lokasi berikut dari Wikimedia Commons, diperkecil dan sebagian dipotong latarnya. Varian di foto bisa berbeda dengan varian yang dipilih.</p><ul class="kr">${kredit.map((c) => `<li><a href="${esc(c.u)}" rel="noopener">${esc(c.t)}</a><span>${esc(c.a)}, ${esc(c.l)}</span></li>`).join('')}</ul></div>`; },
};
const X = tambahan({ M, $, esc, img, mini, kartuP, baca, simpan, gambarDaftar: (...a) => gambarDaftar(...a) });
V.tanya = halamanTanya({ M, $, esc, img, baca, simpan });
V.kembang = (id = 'truk') => { M.innerHTML = `<div class="w pg"><h1>Jenis Kembang Ban</h1><p class="ld">Pilih jenis kendaraan terlebih dahulu, karena sebutan kembangnya berbeda.</p><div class="al kbl" data-alat="kembang" data-awal="${esc(id)}"></div></div>`; };
for (const k of ['kabar', 'pasar', 'ev', 'mobil', 'aki']) V[k] = X.V[k];
const S5 = halamanSoal({ M, $, esc, img, baca, simpan, warna, ik, gambar: (h) => MODUL.find((m) => m.id === h.split('-')[0]).img });
V.soal = S5.soal;
const MT = materi({ M, img, quiz: (q) => quiz(q), warna, selesai: () => selesai, sorot3: (e, s, x) => { e.dataset.scene = s; e.dataset.sel = x || ''; tampil3(e, x); } });
const BL = belajar({ MT, M, $, esc, img, baca, simpan, warna, S5, selesai: () => selesai });
Object.assign(V, BL.V, MT.V);
const KP = { cat: 'pel', g: '' };
function katalog(c, g) {
  if (c) { KP.cat = c; KP.g = g || ''; }
  const NG = { ban: GRUPBAN, pel: GRUP, aki: GRUPAKI }[KP.cat], all = PRODUK.filter((p) => p.cat === KP.cat), gs = Object.keys(NG).filter((x) => all.some((p) => p.group === x));
  M.className = c ? 'diam' : M.className; M.innerHTML = `<div class="w pg"><h1>Produk</h1><div class="sar"><div class="seg" role="group" aria-label="Divisi">${[['pel', 'Pelumas'], ['ban', 'Ban'], ['aki', 'Aki']].map(([k, t]) => `<button type="button" data-kc="${k}" aria-pressed="${KP.cat === k}">${t}</button>`).join('')}</div><select class="pls" id="kg" aria-label="Kelompok"><option value="">Semua (${all.length})</option>${gs.map((x) => `<option value="${x}"${KP.g === x ? ' selected' : ''}>${NG[x]}</option>`).join('')}</select></div><div class="gr">${all.filter((p) => !KP.g || p.group === KP.g).map((p) => `<a href="#produk/${p.id}"><span>${img(p.img, p.nama)}</span><b>${p.nama}</b><small>${p.label}</small>${lgk(p)}</a>`).join('')}</div></div>`;
}
const quiz = (qs) => `<div class="qs">${qs.map((q) => `<div class="q" data-a="${q[2]}"><b>${q[0]}</b><div>${q[1].map((o, j) => `<button type="button" data-o="${j}">${o}</button>`).join('')}</div><output data-w="${esc(q[3])}"></output></div>`).join('')}</div>`;
const JENIS = [[/^Kesalahan/, 'salah', 'j'], [/^Tanya D/, 'tanya', 'j'], [/^(Pertanyaan P|Pertanyaan B|Menjawab)/, 'tanya', 'j'], [/^Latihan/, 'latih', 'j'], [/^Kasus/, 'kasus', 'j'], [/^Produk untuk/, 'produkjual', 'j'], [/^(Catat|SPIN untuk)/, 'latih', 'j']];
const jenis = (b) => b[2] === 'say' ? ['say', 'j'] : JENIS.find((x) => x[0].test(b[0]))?.slice(1) || ['', 'm'];
const LK = [['m', 'Materi'], ['j', 'Penjualan'], ['u', 'Soal']];
function modul(m, i) {
  const h = m.hari[i], bk = h.b, id = h.id, H = HAFAL[id];
  const kepala = `<div class="mb" style="${warna(m.d)}"><div class="w"><h1><a href="#modul/${m.id}">Tentang modul ini</a>${kode(m.id) ? `<i class="no">${kode(m.id)}</i>` : ''}${m.t}</h1><nav aria-label="Pelajaran">${m.hari.map((d, j) => `<a href="#${d.id}"${j === i ? ' aria-current="page"' : ''}${selesai[d.id] ? ' class="ok"' : ''}><i>${kode(m.id, j + 1)}</i>${d.t}</a>`).join('')}</nav></div></div>`;
  if (!bk) M.innerHTML = `${kepala}<div class="w pg sop"><div>${img(m.img)}</div><div><h2>${h.t}</h2><p>${h.s}</p><p><b>Isi SOP belum tersedia.</b> Prosedur order, penagihan, dan stok bersifat internal, sehingga baru akan dimuat setelah situs ini memakai akun login untuk setiap karyawan.</p><a class="nx" href="#soft1-4">Pelajari materi komunikasi dan penanganan keluhan</a></div></div>`;
  else {
    simpan('cphAkhir', id);
    const ki = bk.findIndex((b) => b[2] === 'key'), ri = bk.findIndex((b) => b[2] === 'rec'), qi = bk.findIndex((b) => b[1] === 'QUIZ'), [, i1, i2] = bk[ki][1].match(/^<p>(.*?[.?])(?:\s+(.*))?<\/p>$/s) || [0, bk[ki][1], ''];
    // Model yang sama dengan sorotan tidak diulang di dalam materi.
    const pola3 = new RegExp(`<div class="v3" data-scene="${H.s}">.*?</div>(<p class="cap">.*?</p>)?`, 's');
    const semua = bk.map((b, j) => {
      if (j === ki || j === ri || j === qi) return '';
      const [ikon, g] = jenis(b), t = b[1].replace(pola3, ''); if (!t.trim()) return '';
      if (/^Kasus/.test(b[0])) { const k = /^<p><b>Jawaban/.test(t) ? 0 : t.indexOf('</p>') + 4; return `<section class="b g-k" id="b${j}"><h2>${b[0].replace(/^Kasus \d+: /, '')}</h2>${t.slice(0, k)}${t.slice(k).trim() ? `<details class="bhs"><summary>Coba jawab dulu, lalu lihat pembahasan</summary>${t.slice(k)}</details>` : ''}</section>`; }
      const kls = `b g-${g}${/data-alat=/.test(b[1]) ? ' alt' : ''} ${b[2] || ''}${ikon === 'salah' ? ' salah' : ''}`;
      return H.x.includes(b[0]) ? `<details class="${kls} lipat" id="b${j}"><summary><h2>${b[0]}</h2>${ik('buka')}</summary>${t}</details>` : `<section class="${kls}" id="b${j}"><h2>${ikon ? ik(ikon) : ''}${b[0]}</h2>${t}</section>`;
    }).filter(Boolean), kartu = (g) => semua.filter((x) => x.startsWith(`<section class="b g-${g}`)).join('');
    const m1 = semua.filter((x) => /class="b g-m/.test(x)), alat = m1.filter((x) => / alt /.test(x)), lipat = semua.filter((x) => /^<details/.test(x)), inti = m1.filter((x) => !alat.includes(x) && !lipat.includes(x)).map((x, n) => (n > 1 && innerWidth <= 760 && !/<h2>Pertolongan/.test(x) ? x.replace(/^<section class="([^"]*)"([^>]*)>(<h2>.*?<\/h2>)([^]*)<\/section>$/, (_, c, i, j, r) => `<details class="${c} lipat"${i}><summary>${j}${ik('buka')}</summary>${r}</details>`) : x)), ks = semua.filter((x) => /class="b g-k/.test(x)), banyak = ks.length > 2;
    // Pelajaran berisi banyak kasus dibuka dengan kasusnya; pelajaran dengan alat hitung dibuka dengan alatnya.
    const kasus = ks.length ? `<section class="kss n${Math.min(ks.length, 3)}"><h2 class="bgn">Kasus Pelanggan</h2><div>${ks.join('')}</div></section>` : '';
    const akhir = i === m.hari.length - 1, lanjut = akhir ? ['tes/' + m.id, 'Ikuti tes akhir modul'] : [m.hari[i + 1].id, `${kode(m.id, i + 2)}. ${m.hari[i + 1].t}`];
    M.innerHTML = `${kepala}<div class="ph"><div class="w" role="group" aria-label="Pilih bagian pelajaran">${LK.map(([k, t]) => `<button type="button" data-t="${k}">${t}</button>`).join('')}</div></div>
<div class="w day" data-h="${id}" style="${warna(m.d)}"><section class="inti" id="b${ki}" data-b="m"><div class="it1"><h2>Pelajaran ${kode(m.id, i + 1)}. ${h.t}</h2><p class="i1">${i1}</p>${i2 ? `<p class="i2">${i2}</p>` : ''}<ul class="hafal" aria-label="Poin penting">${H.w.map(([a, b]) => `<li><b>${a}</b> ${b}</li>`).join('')}</ul></div><div class="v3" data-scene="${H.s}"${H.sel ? ` data-sel="${H.sel}"` : ''}>${img(H.i, h.t)}</div></section>
${banyak ? kasus : ''}${alat.length ? `<div class="alt2 n${alat.length}">${alat.join('')}</div>` : ''}${inti.length ? `<div class="kol" style="--n:${Math.min(3, inti.length)}">${inti.join('')}</div>` : ''}${banyak ? '' : kasus}${lipat.length ? `<section class="tmb"><h2>Materi Tambahan</h2><div>${lipat.join('')}</div></section>` : ''}
<section class="jls" data-b="j"><h2 class="bgn">Penerapan dalam Penjualan</h2><div class="kol">${kartu('j')}</div></section>
<section class="uji" data-b="u" id="b${qi}"><h2>${ik('uji')}${bk[qi][0]}</h2>${quiz(bk[qi][3])}<div class="slsi" role="status"></div></section><div class="lgk">${i ? `<a href="#${m.hari[i - 1].id}">Kembali ke ${kode(m.id, i)}</a>` : `<a href="#modul/${m.id}">Kembali ke modul</a>`}<a class="nx" href="#${lanjut[0]}">${lanjut[1]}${ik('lanjut')}</a></div></div>`;
  }
  const c = $('.mb [aria-current]'); c.parentNode.scrollLeft += c.getBoundingClientRect().left - c.parentNode.getBoundingClientRect().left - 40;
}
// ---------- Alat
function hitungUk() {
  const v = $('#uk').value, r = ukuran(v), o = $('#uo'); simpan('cphUk', v);
  if (!r) { o.innerHTML = '<p class="kosong">Kode tidak dikenali. Contoh penulisan: 10.00-20 16PR, 11R22.5, atau 265/65R17 112S.</p>'; return; }
  const semua = cocokUkuran(r.kunci), prs = (p) => Math.max(0, ...p.sizes.filter((s) => s.replace(/\s/g, '').toUpperCase().startsWith(r.kunci)).map((s) => +(s.match(/(\d{1,2})PR/) || [])[1] || 0));
  const kurang = r.pr ? semua.filter((p) => prs(p) && prs(p) < r.pr) : [], ok = semua.filter((p) => !kurang.includes(p)), balik = r.balik ? cocokUkuran(r.balik) : [], mb = MOBIL.filter((c) => c.ban.some((b) => b[1].includes(r.kunci)));
  o.innerHTML = `<div class="uz">${r.bagian.map(([a, b, c]) => `<div><b>${a}</b><span>${b}</span><small>${c}</small></div>`).join('')}</div><h2>Ban CPH yang Sesuai${ok.length ? ` (${ok.length})` : ''}</h2>${ok.length ? `<div class="kl">${ok.map((p) => kartuP(p, p.sizes.find((s) => s.replace(/\s/g, '').toUpperCase().startsWith(r.kunci)))).join('')}</div>` : '<p>Ukuran ini belum tersedia di katalog. Tanyakan ketersediaan stok kepada tim ban.</p>'}${mb.length ? `<p><b>Ukuran standar untuk:</b> ${mb.map((c) => `<a href="#mobil/${c.id}">${c.n}</a>`).join(', ')}. Data ini belum diperiksa langsung pada unit.</p>` : ''}${kurang.length ? `<p class="awas">Tidak disarankan: ${kurang.map((p) => p.nama).join(', ')} karena PR-nya lebih rendah dari ${r.pr}PR.</p>` : ''}${balik.length ? `<h2>${r.bias ? 'Alternatif Ban Radial' : 'Alternatif Ban Bias'}: ${r.balik}</h2><p>${r.bias ? 'Sesuai untuk rute aspal dan jarak jauh. Ganti semua ban pada satu sumbu sekaligus, lalu periksa velg dan ban dalamnya.' : 'Sesuai untuk medan berbatu dan jarak pendek. Jangan mencampur ban bias dan radial pada satu sumbu.'}</p><div class="pl">${balik.map((p) => mini(p, p.sizes.find((s) => s.replace(/\s/g, '').toUpperCase().startsWith(r.balik)))).join('')}</div>` : ''}<section class="say"><h3>Contoh Kalimat untuk Pelanggan</h3><p>${r.bias ? '“Tanda hubung pada kode ini berarti ban bias, Pak. Rutenya lebih banyak jalan aspal atau jalan berbatu? Untuk jalan aspal, tersedia pilihan ban radial.”' : r.setengah ? '“Ukuran velg dengan akhiran .5 berarti ban tubeless, Pak, jadi tidak memakai ban dalam. Apakah kondisi velgnya masih baik semua?”' : '“Huruf R pada kode ini berarti ban radial, Pak. Tekanan anginnya perlu diperiksa secara rutin. Kapan terakhir kali diukur?”'}</p></section>`;
}
function cariBuku(v) {
  const q = v.trim().toLowerCase(); let n = 0;
  $$('.bab', M).forEach((x) => { let ada = 0; $$('.kol>.b', x).forEach((b) => { const ok = !q || b.textContent.toLowerCase().includes(q); b.hidden = !ok; ada += ok; }); x.hidden = !ada; if (q) x.open = true; n += ada; });
  $('.bkr').hidden = !!q; $('#bkn').textContent = q ? (n ? `${n} bagian memuat “${v.trim()}”` : 'Tidak ditemukan. Coba kata yang lebih singkat.') : '';
}
const angka = (id) => +($('#' + id).value.replace(/[^\d]/g, '') || 0);
function hitung() {
  const v = {}; for (const e of $$('.ht2 input')) v[e.id] = angka(e.id); simpan('cphHit', v);
  const bar = (a, b, la, lb, f) => { const mx = Math.max(a, b) || 1; return [[la, a], [lb, b]].map(([l, x], i) => `<div class="br${i ? ' k' : ''}"><span>${l}</span><i style="--w:${(x / mx * 100).toFixed(1)}%"></i><b>${f(x)}</b></div>`).join(''); };
  const beda = (a, b) => a === b ? 'Biaya keduanya sama.' : b < a ? `Produk yang ditawarkan lebih hemat <b>${rp(a - b)}</b> per tahun.` : `Berdasarkan data ini, produk yang ditawarkan lebih mahal <b>${rp(b - a)}</b> per tahun. Jangan memaksakan penawaran.`;
  const s = (a, f) => { const sorted = a.every((x) => x > 0); return sorted ? f() : '<p>Isi semua kolom dengan angka lebih dari nol.</p>'; };
  $('#o1').innerHTML = s([v.a1, v.a2, v.b1, v.b2, v.n1, v.n2], () => { const a = v.a1 / v.a2, b = v.b1 / v.b2, y = v.n1 * v.n2, f = (x) => 'Rp' + x.toLocaleString('id-ID', { maximumFractionDigits: x < 1000 ? 1 : 0 }); return bar(a, b, 'Saat ini', 'Yang ditawarkan', (x) => f(x) + ' per km/jam') + `<p>${beda(a * y, b * y)} Agar biayanya setara, umur ban yang ditawarkan minimal <b>${Math.ceil(v.b1 / a).toLocaleString('id-ID')}</b> km atau jam.</p>`; });
  $('#o2').innerHTML = s([v.c1, v.c2, v.d1, v.d2, v.e1, v.e2], () => { const t = (h, i) => v.e1 * (v.e2 / i) * (h + v.e3 * v.e4), a = t(v.c1, v.c2), b = t(v.d1, v.d2), k = (i) => (v.e1 * v.e2 / i).toLocaleString('id-ID', { maximumFractionDigits: 1 }); return bar(a, b, 'Saat ini', 'Yang ditawarkan', rp) + `<p>${beda(a, b)} Frekuensi penggantian oli berubah dari ${k(v.c2)} menjadi ${k(v.d2)} kali per tahun. Interval baru hanya berlaku setelah terbukti melalui uji sampel oli.</p>`; });
}
const teksDaftar = () => `Rekomendasi CPH\n${[...new Set(daftar.map((x) => x[2]))].map((u) => `\n*${u}*\n${daftar.filter((x) => x[2] === u).map((x) => `- ${produk(x[0]).nama}${x[1] ? ` (${x[1]})` : ''}`).join('\n')}`).join('\n')}\n\nRekomendasi umum. Mohon dicocokkan dengan buku manual unit.`;
function gambarDaftar(m = '') {
  const e = $('#dl'); if (!e) return; daftar = daftar.filter((x) => produk(x[0]));
  e.innerHTML = daftar.length ? `<h2>Daftar untuk Pelanggan (${daftar.length})</h2><ul>${daftar.map((x, i) => `<li><span><b>${produk(x[0]).nama}</b> ${x[1]}<small>${x[2]}</small></span><button type="button" data-del="${i}" aria-label="Hapus ${esc(produk(x[0]).nama)}">Hapus</button></li>`).join('')}</ul><p class="ak"><button type="button" class="pr" id="cp">Salin untuk WhatsApp</button><a href="https://wa.me/?text=${encodeURIComponent(teksDaftar())}" target="_blank" rel="noopener">Buka WhatsApp</a><button type="button" id="ks">Kosongkan</button></p><p role="status">${m}</p>` : '<p class="fine">Tekan “Tambah ke daftar” pada produk yang dipilih. Daftar tersebut dapat langsung dikirim melalui WhatsApp.</p>';
}

// ---------- Gerak: batang tumbuh saat terlihat
let ig;
function pasangGerak() {
  ig?.disconnect(); ig = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); ig.unobserve(e.target); } }), { threshold: .2 });
  $$('.btg,.pgs,.bt3', M).forEach((e) => ig.observe(e));
}

// ---------- Navigasi dan pencarian
let lompat = null, dulu = null;
function go() {
  const h = decodeURIComponent(location.hash.slice(1)) || 'home', [a, ...r] = h.split('/'), hm = a.match(/^([a-z]+\d+)-(\d+)$/), m = hm && MODUL.find((x) => x.id === hm[1]), samaUnit = dulu && /^(unit|mobil)$/.test(a) && r[1] !== undefined && dulu.startsWith(`${a}/${r[0]}`), gs = $('.sl')?.scrollTop;
  const HU = (x) => x?.match(/^([a-z]+\d+)-(\d+)$/), lama = HU(dulu); M.className = samaUnit ? 'diam' : m && lama?.[1] === hm[1] ? (+hm[2] < +lama[2] ? 'mundur' : 'maju') : '';
  const y = scrollY; $('#res').innerHTML = ''; $('#q').value = '';
  if (m) modul(m, Math.max(m.hari.findIndex((x) => x.id === idBaru(a)), 0)); else (Object.hasOwn(V, a) ? V[a] : V.home)(...(/^(ban|aki)$/.test(a) ? [r.join('/')] : r)); if (gs && $('.sl')) $('.sl').scrollTop = gs;
  isi(M); pasangAlat(M); pasangGerak(); $('.sub [aria-current]')?.scrollIntoView({ block: 'nearest', inline: 'center' }); const bagian = m || /^(home|modul|praktik|materi|buku|tes|soal)$/.test(a) || !Object.hasOwn(V, a) ? 'home' : /^(latihan|skenario|simulasi)$/.test(a) ? 'latihan' : /^(kabar|pasar|ev)$/.test(a) ? 'kabar' : a === 'progres' ? a : 'cari'; $$('.nv a').forEach((x) => { if (x.getAttribute('href') === '#' + bagian) x.setAttribute('aria-current', 'page'); else x.removeAttribute('aria-current'); });
  document.title = `${($('h1', M)?.lastChild?.textContent || 'Beranda').trim()} | Pusat Pelatihan Sales CPH`;
  scrollTo(0, samaUnit ? y : 0); if (a === 'buku' && r[1]) { const e = document.getElementById(/^\d+$/.test(r[1]) ? `hal-${r[1]}` : r[1]); if (e) { const d = e.closest('.bab'); if (d) d.open = true; e.scrollIntoView({ block: 'start' }); if (/^(hal|.*-b)/.test(e.id)) { $$('.buk .hit').forEach((x) => x.classList.remove('hit')); e.classList.add('hit'); } } } pasang3(); dulu = h;
  if (lompat != null) { const e = $('#b' + lompat); if (e) { if (e.tagName === 'DETAILS') e.open = true; e.classList.add('hit'); e.scrollIntoView({ block: 'center' }); } lompat = null; }
}
let RS = [];
function tampilCari(q) {
  const box = $('#res'); q = q.trim(); if (!q) { box.innerHTML = ''; return; }
  RS = cari(q); const ka = bacaAki(q), u = !ka && ukuran(q); if (ka) RS.unshift({ h: 'aki/' + encodeURIComponent(q), t: `Arti kode aki ${q.toUpperCase()}`, k: 'Alat', s: ka.t?.u || 'Arti kode pada label', i: 'p-gs-hybrid' }); const cu = !ka && /\b(aki|accu)\b/i.test(q) && cariUnit(q) || !RS.length && cariUnit(q); if (cu) RS.unshift({ h: 'aki/' + encodeURIComponent(q.replace(/\b(aki|accu)\b/gi, '').trim()), t: `Cari aki untuk ${q.replace(/\b(aki|accu)\b/gi, '').trim()}`, k: 'Aki', s: [...new Set(cu.a.flatMap((x) => x[4]))].slice(0, 5).join(', '), i: 'p-gs-hybrid' }); if (u) RS.unshift({ h: 'ban/' + encodeURIComponent(q), t: `Arti ukuran ${q.toUpperCase()}`, k: 'Alat', s: `${cocokUkuran(u.kunci).length} ban yang sesuai di katalog`, i: 'd-ban-1000r20' });
  box.innerHTML = RS.length ? RS.map((r, i) => `<a href="#${r.h}" data-r="${i}">${img(r.i || 'logo-mini')}<span><b>${esc(r.t)}</b><small>${esc(r.s || '')}</small></span><i>${esc(r.k)}</i></a>`).join('') : '<p>Tidak ada hasil. Coba gunakan kata yang lebih singkat, misalnya “gardan” atau “tekanan”.</p>';
}
const mulaiCari = (q) => { $('#q').value = q; $('#q').focus(); tampilCari(q); };
$('#q').addEventListener('input', (e) => tampilCari(e.target.value));
$('#q').addEventListener('keydown', (e) => { if (e.key === 'Enter') $('#res a')?.click(); if (e.key === 'Escape') { $('#res').innerHTML = ''; e.target.blur(); } if (e.key === 'ArrowDown') { e.preventDefault(); $('#res a')?.focus(); } });
$('#res').addEventListener('keydown', (e) => { const a = document.activeElement; if (e.key === 'ArrowDown') { e.preventDefault(); a.nextElementSibling?.focus(); } if (e.key === 'ArrowUp') { e.preventDefault(); (a.previousElementSibling || $('#q')).focus(); } if (e.key === 'Escape') { $('#res').innerHTML = ''; $('#q').focus(); } });
document.addEventListener('submit', (e) => { e.preventDefault(); if (e.target.id === 'hc') mulaiCari($('#hq').value); });
M.addEventListener('input', (e) => { if (e.target.dataset.ali) ketikAlat(e.target); if (e.target.id === 'uk') hitungUk(); if (e.target.id === 'bkq') cariBuku(e.target.value); if (e.target.id === 'ka') X.V.bacaAki(); if (e.target.closest('.ht2')) hitung(); });
M.addEventListener('focusout', (e) => { if (e.target.closest('.ht2') && e.target.id) e.target.value = angka(e.target.id).toLocaleString('id-ID'); });
document.addEventListener('click', async (e) => {
  const t = e.target, f = (s) => t.closest(s); let b;
  if ((b = f('#res a'))) { const r = RS[b.dataset.r]; lompat = r.j ?? null; if (location.hash === '#' + r.h) { e.preventDefault(); go(); } return; }
  if (!f('.fd') && !f('[data-q]') && !f('#hc')) $('#res').innerHTML = '';
  if (BL.klik(f)) return;
  if ((b = f('[data-q]'))) mulaiCari(b.dataset.q);
  else if ((b = f('[data-uk]'))) { $('#uk').value = b.dataset.uk; hitungUk(); }
  else if ((b = f('[data-ka]'))) { $('#ka').value = b.dataset.ka; X.V.bacaAki(); }
  else if ((b = f('[data-f]'))) saring(b.dataset.f);
  else if ((b = f('[data-al]'))) tekanAlat(b);
  else if ((b = f('[data-t]'))) $(`[data-b=${b.dataset.t}]`).scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
  else if ((b = f('[data-kc]'))) katalog(b.dataset.kc);
  else if ((b = f('#lt'))) { const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); $('.dg').classList.toggle('lth', on); b.textContent = on ? 'Tampilkan semua jawaban' : 'Mode latihan: sembunyikan jawaban sales'; $$('.dg .S p').forEach((p) => { if (on) { p.dataset.x = p.textContent; p.innerHTML = '<button type="button" class="bk2">Coba jawab, lalu lihat contohnya</button>'; } else if (p.dataset.x) p.textContent = p.dataset.x; }); }
  else if ((b = f('.bk2'))) { const p = b.parentNode; p.textContent = p.dataset.x; }
  else if ((b = f('[data-add]'))) { const x = JSON.parse(b.dataset.add); if (!ada(x[0], x[2])) daftar.push(x); simpan('cphDaftar', daftar); b.textContent = 'Sudah di daftar'; gambarDaftar(`${produk(x[0]).nama} ditambahkan ke daftar.`); }
  else if ((b = f('[data-del]'))) { daftar.splice(+b.dataset.del, 1); simpan('cphDaftar', daftar); go(); }
  else if (f('#ks')) { daftar = []; simpan('cphDaftar', daftar); go(); }
  else if (f('#cp')) { try { await navigator.clipboard.writeText(teksDaftar()); gambarDaftar('Daftar sudah disalin. Tempelkan di WhatsApp.'); } catch { gambarDaftar('Daftar tidak dapat disalin. Gunakan tombol Buka WhatsApp.'); } }
  else if ((b = f('.v3')) && !b.classList.contains('on') && !b.classList.contains('no')) tampil3(b);
  else if ((b = f('[data-sq]'))) S5.jawab(b);
  else if (f('[data-sn]')) S5.lanjut();
  else if (f('[data-sl]')) S5.latihan();
  else if ((b = f('[data-o]'))) { const q = b.closest('.q'), a = q.dataset.a, o = $('output', q), ok = b.dataset.o === a; $$('button', q).forEach((x) => { x.disabled = true; if (x.dataset.o === a) x.className = 'y'; }); if (!ok) b.className = 'n'; o.textContent = (ok ? 'Benar. ' : 'Kurang tepat. ') + o.dataset.w; S5.dariMateri($('.day').dataset.h, $('b', q).textContent, ok); if ($$('.q output').every((x) => x.textContent)) { selesai[$('.day').dataset.h] = 1; simpan('cphDone', selesai); $('.mb [aria-current]')?.classList.add('ok'); const benar = $$('.q').filter((x) => !$('.n', x)).length; $('.slsi').innerHTML = `${ik('uji')}<span><b>Pelajaran selesai.</b> Anda menjawab ${benar} dari ${$$('.q').length} soal dengan benar. ${benar === $$('.q').length ? 'Silakan lanjut ke pelajaran berikutnya.' : 'Soal yang salah akan muncul kembali mulai besok di <a href="#soal">Latihan Soal Harian</a>.'}</span>`; $('.slsi').classList.add('on'); } }
});
$$('.nv a').forEach((a) => a.insertAdjacentHTML('afterbegin', ik({ home: 'modul', latihan: 'skenario', cari: 'cari', kabar: 'kabar', progres: 'cek' }[a.getAttribute('href').slice(1)])));
addEventListener('hashchange', go); go();
// Situs yang dibiarkan terbuka semalam memuat soal hari baru saat dibuka lagi.
addEventListener('visibilitychange', () => { if (!document.hidden && S5.basi() && /^#?(home|soal)?$/.test(location.hash)) go(); }); document.documentElement.classList.add('siap');

function saring(d) { const y = scrollY; X.V.filter(d); M.className = 'diam'; V[dulu.split('/')[0]](); pasangGerak(); scrollTo(0, y); (document.querySelector(`[data-f="${d}"]`) || document.querySelector(`[data-fs="${d.split(':')[0]}"]`))?.focus({ preventScroll: true }); }
M.addEventListener('change', (e) => { const t = e.target; if (t.dataset.fs) saring(`${t.dataset.fs}:${t.value}`); else if (t.id === 'kg') { katalog(KP.cat, t.value); $('#kg').focus({ preventScroll: true }); } });
