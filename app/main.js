import tambahan, { utama, tgl } from './halaman.js';
import { DIVISI, GRUP, GRUPBAN, GRUPAKI, MOBIL, KABAR, TIPEAKI, bacaAki, UNIT, SKENARIO, KASUS, CARA, kredit, PRODUK, MODUL, produk, skenario, ukuran, cocokUkuran, cari } from './data.js';
import HAFAL from '../content/hafal.js';
import { ik } from './ikon.js';
import halamanSoal from './soal.js';
import { pasangAlat, tekanAlat, ketikAlat } from './alat.js';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], M = $('#m');
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt()};`);
const img = (i, a = '', x = '') => i ? `<img src="assets/img/${i}.webp" alt="${esc(a)}" loading="lazy" ${x}>` : `<span class="nofoto" aria-hidden="true">${a ? esc(a.replace(/^Mobil /, '')) : ''}</span>`;
const simpan = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* penyimpanan dimatikan */ } };
const baca = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const rp = (x) => 'Rp' + Math.round(x).toLocaleString('id-ID');
const li = (a) => `<ul>${a.map((x) => `<li>${x}</li>`).join('')}</ul>`;
const warna = (d) => `--c:${d.c};--on:${d.on};--t:${d.t};--d:${d.d || d.c}`;
let selesai = baca('cphDone', {}), daftar = baca('cphDaftar', []);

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
const kartuP = (p, gr, per, u) => `<article class="kp"><a class="kf" href="#produk/${p.id}">${img(p.img, p.nama)}</a><div><p class="kt">${per ? `<b class="per">${per}</b>` : ''}${gr ? `<code>${gr}</code>` : `<span>${p.kelas}</span>`}</p><h3><a href="#produk/${p.id}">${p.nama}</a></h3><p>${p.cat === 'ban' ? `${p.label}.${p.pola ? ` Pola ${p.pola.toLowerCase()}.` : ''}${p.feat[0] ? ` ${p.feat[0]}.` : ''}` : p.g?.i || p.label}</p>${u ? `<ul class="ma">${p.g.m.slice(0, 3).map((x) => `<li><b>${x[0]}.</b> ${x[1]}</li>`).join('')}</ul><p class="q1">${p.g.k}</p><p class="ak"><a href="#produk/${p.id}">Detail dan cara jual</a><button type="button" data-add="${esc(JSON.stringify([p.id, gr || '', u]))}">${ada(p.id, u) ? 'Sudah di daftar' : 'Tambah ke daftar'}</button></p>` : ''}</div></article>`;
const ada = (id, u) => daftar.some((x) => x[0] === id && x[2] === u);
const mini = (p, sz) => `<a class="mini" href="#produk/${p.id}">${img(p.img, p.nama)}<span><b>${p.nama}</b><small>${p.cat === 'ban' ? (typeof sz === 'string' && sz) || p.sizes[0] || p.kelas : p.label}</small></span></a>`;
const isi = (root) => { $$('[data-pr]', root).forEach((a) => { const p = produk(a.dataset.pr); if (p) a.outerHTML = mini(p); }); $$('[data-sk]', root).forEach((a) => { const s = skenario(a.dataset.sk); if (s) { a.className = 'mini'; a.innerHTML = `${img(s.img || s.f[0])}<span><b>${s.t}</b><small>${s.d ? s.g : 'Kasus lapangan CPH'}</small></span>`; } }); };

// ---------- Kemajuan dan model sorotan
const SEMUA = MODUL.flatMap((m) => m.hari.map((d, i) => d.b && `${m.id}-${i + 1}`).filter(Boolean));
const cariHari = (h) => { const [id, i] = h.split('-'), m = MODUL.find((x) => x.id === id); return { h, m, i: i - 1, d: m.hari[i - 1] }; };
const lanjut = () => { const a = baca('cphAkhir', ''), urut = SEMUA.includes(a) ? [...SEMUA.slice(SEMUA.indexOf(a)), ...SEMUA] : SEMUA; return cariHari(urut.find((k) => !selesai[k]) || SEMUA[0]); };
const SOROT = [['Ban', 'tire:radial', 'p-ah30', 'ban', 'Sabuk dan kasing baja di balik telapak', 'ban1-1', 'ban'], ['Oli', 'lube:engine', 'p-mobil-delvac-modern-15w-40-super-defense', 'pel', 'Jalur oli dari karter sampai katup', 'pel1-1', 'oli'], ['Aki', 'aki:sel', 'p-aki3d', 'aki', 'Enam sel di dalam kotak 12 volt', 'aki1-1', 'aki'], ['Mobil listrik', 'ev:rangka', 'v-ev3d', 'mobil', 'Baterai, motor, dan ban mobil listrik', 'ev1-1', 'listrik'], ['Alat berat', 'm:excavator', 'v-pc200', 'pel', 'Titik oli, grease, dan hidrolik', 'pel2-2', 'unit']];
function sorot(i) {
  const [, sc, g, dv, t, h] = SOROT[i], d = DIVISI.find((x) => x.id === dv), e = $('#sr'); e.style.cssText = warna(d);
  e.innerHTML = `<div class="pil" role="group" aria-label="Pilih model 3D">${SOROT.map((x, j) => `<button type="button" data-sr="${j}" aria-pressed="${j === i}">${ik(x[6])}${x[0]}</button>`).join('')}</div><div class="v3 hv" data-scene="${sc}">${img(g, t)}</div><p class="sc1"><b>${t}</b><a href="#${h}">Pelajari${ik('lanjut')}</a></p>`;
}

// ---------- Halaman
const V = {
  home() {
    const jawab = [['mobil', 'v-avanza', 'Pelanggan menyebut mobilnya', `${MOBIL.length} pilihan mobil: ukuran ban, oli, matik, dan aki.`, 'Cari per mobil'], ['ban', 'd-ban-1000r20', 'Pelanggan menyebut ukuran ban', 'Ketik kodenya. Lihat artinya, lalu ban kita yang cocok.', 'Baca kode ban'], ['aki', 'p-aki3d', 'Akinya tekor atau minta ganti', 'Baca kode di label, lalu pilih aki yang cocok.', 'Baca kode aki'], ['unit', 'v-pc200', 'Pelanggan menyebut truk atau alat berat', 'Pilih unit dan komponen. Lihat oli yang cocok, manfaatnya, dan alasannya.', 'Cari per unit'], ['skenario', 's-makassar-tire-aisle', 'Pelanggan keberatan atau mengeluh', `${SKENARIO.length} contoh percakapan dan ${KASUS.length} kasus lapangan CPH.`, 'Buka skenario'], ['hitung', 'f-tyre-tread-depth', 'Pelanggan bilang mahal', 'Hitung biaya per km, per jam, atau per tahun dengan angkanya sendiri.', 'Hitung bersama']];
    const L = lanjut(), n = Object.keys(selesai).filter((k) => SEMUA.includes(k)).length, [k1, ...kb] = utama(), seg = (k) => `${tgl(k.tgl)}, ${k.seg.map((x) => x.toUpperCase()).join(' dan ')}`;
    M.innerHTML = `<section class="w hero"><div class="ht"><h1>Pengetahuan Produk CPH</h1><p>Belajar 15 menit sehari, dan mencari jawaban saat berdiri di depan pelanggan.</p><form class="hc" id="hc"><label for="hq">Cari mobil, ukuran ban, aki, unit, atau keluhan</label><div><input id="hq" type="search" autocomplete="off" placeholder="Contoh: 10.00-20 atau excavator"><button>${ik('cari')}Cari</button></div></form><p class="eg">${['Avanza', '15W-40', 'NS40ZL', 'excavator', 'ban cepat aus', 'mahal'].map((x) => `<button type="button" data-q="${x}">${x}</button>`).join('')}</p>
<a class="lj" href="#${L.h}" style="${warna(L.m.d)}"><span class="lj1">${n ? 'Lanjutkan belajar' : 'Mulai dari sini'}</span><b>${L.d.t}</b><small>${L.m.t}, hari ${L.i + 1}. Sekitar 15 menit.</small><i class="bul">${ik('lanjut')}</i><span class="pgs" role="img" aria-label="${n} dari ${SEMUA.length} hari selesai"><i style="--w:${(n / SEMUA.length * 100).toFixed(1)}%"></i></span><small class="lj2">${n} dari ${SEMUA.length} hari selesai</small></a>${S5.kartu()}</div>
<div class="sorot" id="sr"></div></section>
<section class="w sec"><div class="sh"><h2>Di Depan Pelanggan</h2><a href="#cara">${CARA.length} cara memakainya</a></div><div class="jw">${jawab.map(([h, i, t, s, l]) => `<a href="#${h}"><span class="jf">${img(i)}</span><span class="jt"><h3>${t}</h3><p>${s}</p><b>${l}${ik('lanjut')}</b></span></a>`).join('')}</div></section>
<section class="w sec"><div class="sh"><h2>Modul Belajar</h2><span>Satu modul, lima hari</span></div><div class="md">${MODUL.map((m) => { const c = m.hari.filter((_, i) => selesai[`${m.id}-${i + 1}`]).length, siap = !!m.hari[0].b; return `<article class="${siap ? '' : 'kunci'}" style="${warna(m.d)}"><a class="mf" href="#${m.id}-1" tabindex="-1" aria-hidden="true">${img(m.img)}</a><div><span class="dv">${m.d.n}</span><h3><a href="#${m.id}-1">${m.t}</a></h3><p>${m.s}</p>${siap ? `<nav class="hr" aria-label="Hari di modul ${m.t}">${m.hari.map((x, i) => { const ok = selesai[`${m.id}-${i + 1}`]; return `<a href="#${m.id}-${i + 1}" title="${x.t}" aria-label="Hari ${i + 1}: ${x.t}${ok ? ', selesai' : ''}"${ok ? ' class="ok"' : ''}>${ok ? ik('cek') : i + 1}</a>`; }).join('')}</nav>` : ''}<p class="st">${siap ? (c ? `${c} dari 5 hari selesai` : 'Belum dimulai') : 'Menunggu situs dengan login per orang'}</p></div></article>`; }).join('')}</div></section>
<section class="w sec"><div class="sh"><h2>Kabar Terbaru</h2><span>Diperiksa ${tgl(KABAR.diperiksa)}. <a href="#kabar">Semua kabar</a> <a href="#pasar">Pasar Sulawesi</a> <a href="#ev">Mobil listrik</a></span></div><div class="kbs satu">${k1 ? `<a class="kb1" href="#kabar/${k1.id}"><b>${k1.t}</b><span>${k1.a}</span><small>${seg(k1)}</small></a>` : ''}${kb.map((k) => `<a href="#kabar/${k.id}"><b>${k.t}</b><small>${seg(k)}</small></a>`).join('')}</div></section>`;
    sorot(0);
  },
  cara() { M.innerHTML = `<div class="w pg"><h1>Cara Memakai di Depan Pelanggan</h1><p class="ld">Buka di HP, putar layarnya ke arah pelanggan, dan biarkan mereka ikut menekan.</p><div class="cr">${CARA.map(([t, s, h, l, i], k) => `<article>${img(i)}<div><h2>${k + 1}. ${t}</h2><p>${s}</p><a href="${h}">${l}</a></div></article>`).join('')}</div></div>`; },
  ban(v) {
    M.innerHTML = `<div class="w pg">${X.tab2('ban')}<h1>Baca Ukuran Ban</h1><p class="ld">Ketik kode dari dinding ban pelanggan. Tunjukkan artinya, lalu pilih ban yang cocok.</p><div class="bn"><div class="bi"><label for="uk">Kode di dinding ban</label><input id="uk" class="f" autocomplete="off" autocapitalize="characters" value="${esc(v ? v : baca('cphUk', '10.00-20 16PR'))}"><p class="eg">${['10.00-20 16PR', '11R22.5', '7.50-16', '23.5R25', '265/65R17 112S', '12.00R24'].map((x) => `<button type="button" data-uk="${x}">${x}</button>`).join('')}</p><figure>${img('d-ban-1000r20', 'Dinding ban 10.00 R 20 16 ply rating')}<figcaption>Cari angka terbesar di dinding ban.</figcaption></figure></div><div id="uo" aria-live="polite"></div></div></div>`;
    hitungUk();
  },
  unit(id, i) {
    const u = UNIT.find((x) => x.id === id);
    if (!u) { M.innerHTML = `<div class="w pg">${X.unitTab('unit')}<h1>Cari Pelumas dan Ban per Unit</h1><p class="ld">Pilih unit pelanggan. Setiap titik menampilkan produk, manfaat, alasan cocok, dan kalimat jualnya.</p>${['Alat berat', 'Truk dan bus', 'Industri'].map((g) => `<h2 class="gh">${g}</h2><div class="ug">${UNIT.filter((x) => x.g === g).map((x) => `<a href="#unit/${x.id}"><span class="${x.foto ? 'fo' : ''}">${img(x.img, x.n)}</span><b>${x.n}</b><small>${x.m.slice(0, 3).join(', ')}</small></a>`).join('')}</div>`).join('')}</div>`; return; }
    const pts = [...u.p, ...(u.ban ? [['tire', 'Ban', 'Ukuran, pola, dan tekanan menentukan biaya terbesar kedua di armada.', 'Ban lebih sering habis atau rusak duluan?', null, null]] : [])];
    const k = Math.min(Math.max(+i || 0, 0), pts.length - 1), q = pts[k];
    const isiP = q[4] ? [...q[4]].sort((a, b) => (b[2] === 'Pilihan utama') - (a[2] === 'Pilihan utama')).map(([p, gr, per]) => kartuP(produk(p), gr, per, `${u.n}, ${q[1]}`)).join('') : u.ban.map(([m, sz]) => { const pr = [...new Set(sz.flatMap((s) => cocokUkuran(s)))]; return `<h3 class="gh">${m}: <code>${sz.join(' atau ')}</code></h3>${pr.length ? `<div class="pl">${pr.map((x) => mini(x, x.sizes.find((s) => sz.some((y) => s.replace(/\s/g, '').startsWith(y))))).join('')}</div>` : '<p>Belum ada di katalog situs ini. Tanyakan stok ke tim ban.</p>'}`; }).join('');
    M.innerHTML = `<div class="w pg un"><div class="ul"><h1><a href="#unit">Unit</a>${u.n}</h1><p>${u.ctx}</p>${u.scene ? `<div class="v3" data-scene="m:${u.scene}" data-sel="${q[0]}">${img(u.img, u.n)}</div>` : `<div class="hs${u.foto ? ' fo' : ''}">${img(u.img, u.n)}${pts.map((p, j) => p[5] ? `<a href="#unit/${u.id}/${j}" style="left:${p[5][0]}%;top:${p[5][1]}%" aria-label="${p[1]}"${j === k ? ' aria-current="true"' : ''}></a>` : '').join('')}</div>`}<p class="mo">Contoh unit: ${u.m.join(', ')}</p><div id="dl"></div></div><div class="ur"><nav class="pt" aria-label="Titik pada unit">${pts.map((p, j) => `<a href="#unit/${u.id}/${j}"${j === k ? ' aria-current="true"' : ''}>${p[1]}</a>`).join('')}</nav><div class="pi"><p><b>Kenapa penting.</b> ${q[2]}</p><p><b>Tanya pelanggan.</b> “${q[3]}”</p></div>${isiP}<p class="fine">Rekomendasi umum dari materi CPH. Buku manual unit yang menentukan.</p></div></div>`;
    gambarDaftar();
  },
  produk(id) {
    const p = produk(id);
    if (!p) { katalog(); return; }
    const ban = p.cat === 'ban', g = p.g, di = UNIT.flatMap((u) => ban ? (u.ban || []).filter(([, s]) => s.some((x) => cocokUkuran(x).includes(p))).map(([m]) => [u, u.p.length, `${u.n}: ${m}`]) : u.p.map((q, i) => q[4].some((x) => x[0] === p.id) ? [u, i, `${u.n}: ${q[1]}`] : null).filter(Boolean)), sk = SKENARIO.filter((s) => s.p.includes(p.id)), ks = KASUS.filter((s) => s.p.includes(p.id));
    const mb = ban ? MOBIL.filter((c) => c.ban.some((b) => b[1].some((s) => cocokUkuran(s).includes(p)))) : [];
    const lain = ban ? PRODUK.filter((x) => x.cat === 'ban' && x.group === p.group && x !== p).slice(0, 4) : (g.p || []).map(produk);
    M.innerHTML = `<div class="w pg pd"><div class="pf"><div class="pb">${img(p.img, p.nama)}</div>${p.sizes.length ? `<h2>${ban ? 'Ukuran' : 'Kemasan dan Tipe'}</h2><p class="sz">${p.sizes.map((s) => `<code>${s}</code>`).join('')}</p>` : ''}${ban ? '' : `<h2>Data Produk</h2><dl class="sp">${Object.entries(p.spec).filter(([k, v]) => k !== 'type' && v).map(([k, v]) => `<dt>${{ viscosity: 'Kekentalan', standard: 'Standar', grade: 'Grade', thickener: 'Pengental', approvals: 'Persetujuan', greaseType: 'Bahan dasar', nlgi: 'NLGI', baseVisc: 'Kekentalan oli dasar', temp: 'Suhu kerja' }[k] || k}</dt><dd>${v}</dd>`).join('') || '<dd>Lihat lembar data pabrikan.</dd>'}</dl>`}${p.cat === 'aki' ? `<p class="fine">Gambar ilustrasi 3D, bukan foto produk.</p><h2>Unit yang Disebut Sumber</h2><p class="di">${TIPEAKI.filter((t) => t.p.includes(p.id)).map((t) => `<span><a href="#aki/${t.k}">${t.k}</a>: ${t.u}</span>`).join('')}</p>` : ''}${mb.length ? `<h2>Ukuran Bawaan Mobil</h2><p class="di">${mb.map((c) => `<a href="#mobil/${c.id}">${c.n}</a>`).join(', ')}</p>` : ''}${di.length ? `<h2>Dipakai Di</h2><p class="di">${[...new Set(di.map((x) => x[0]))].map((u) => `<span><b>${u.n}:</b> ${di.filter((x) => x[0] === u).map(([, i, t]) => `<a href="#unit/${u.id}/${i}">${t.split(': ')[1]}</a>`).join(', ')}</span>`).join('')}</p>` : ''}</div>
<div class="pt2"><p class="kt"><a href="#produk">Produk</a><span>${p.kelas}${p.pola ? `, pola ${p.pola}` : ''}</span></p><h1>${p.nama}</h1><p class="ld">${ban ? p.label + '. ' : ''}${g.i}</p>
<div class="g2"><section><h2>Manfaat untuk Pelanggan</h2><table class="mf2"><tbody>${g.m.map((x) => `<tr><th scope="row">${x[0]}</th><td>${x[1]}</td></tr>`).join('')}</tbody></table>${ban && p.feat.length ? `<h2>Khusus Pola Ini</h2>${li(p.feat)}` : ''}</section><section><h2>Kenapa Cocok</h2><p>${g.c}</p>${p.apps.length ? li(p.apps.slice(0, 4)) : ''}</section>
<section class="say"><h2>Cara Menawarkan</h2><p>${g.k}</p></section><section><h2>Tanya Dulu</h2>${li(g.t)}</section><section><h2>Kalau Pelanggan Keberatan</h2><dl><dt>${g.o[0]}</dt><dd>${g.o[1]}</dd></dl></section>${g.h ? `<section class="awas"><h2>Batas Pakai</h2><p>${g.h}</p></section>` : ''}</div>
${sk.length || ks.length ? `<h2>Latihan dengan Produk Ini</h2><div class="pl">${[...sk, ...ks].map((s) => `<a data-sk="${s.id}" href="#skenario/${s.id}"></a>`).join('')}</div>` : ''}${lain.length ? `<h2>${ban ? 'Pilihan Sekelas' : 'Tawarkan Bersama'}</h2><div class="pl">${lain.map((x) => mini(x)).join('')}</div>` : ''}<p class="fine">Ringkasan untuk latihan. Klaim teknis akhir mengikuti lembar data pabrikan dan buku manual unit.</p></div></div>`;
  },
  skenario(id) {
    const s = skenario(id) || SKENARIO[0], ks = !s.d, G = [...new Set(SKENARIO.map((x) => x.g))];
    const item = (x) => `<a href="#skenario/${x.id}"${x === s ? ' aria-current="true"' : ''}>${x.t}</a>`;
    M.innerHTML = `<div class="w pg sk${id ? ' dt' : ''}"><nav class="sl" aria-label="Daftar skenario"><h1>Skenario Jual</h1>${G.map((g) => `<h2>${g}</h2>${SKENARIO.filter((x) => x.g === g).map(item).join('')}`).join('')}<h2>Kasus Lapangan CPH</h2>${KASUS.map(item).join('')}</nav><article class="sd"><a class="bk" href="#skenario">Semua skenario</a>${ks ? `<h2 class="h1">${s.t}</h2><p class="ld">${s.w}. Nama pelanggan dirahasiakan.</p><div class="ft n${s.f.length}">${s.f.map((f) => `<figure>${img(f, s.t)}</figure>`).join('')}</div><div class="g2"><section><h3>Yang Ditemukan</h3>${li(s.x)}</section><section><h3>Penyebab</h3><p>${s.h}</p><h3>Tindakan</h3><p>${s.s}</p></section></div><section class="say"><h3>Cara Memakai Kasus Ini untuk Menjual</h3><p>${s.j}</p></section>` : `<div class="sc"><div><h2 class="h1">${s.t}</h2><p class="ld">${s.s}</p></div>${img(s.img)}</div><div class="tg"><button type="button" id="lt" aria-pressed="false">Mode latihan: tutup jawaban sales</button></div><ol class="dg">${s.d.map(([w, t]) => `<li class="${w}"><b>${w === 'P' ? 'Pelanggan' : 'Sales'}</b><p>${t}</p></li>`).join('')}</ol><div class="g2"><section class="say"><h3>Langkah Berikutnya</h3><p>${s.a}</p></section><section class="awas"><h3>Hati-Hati</h3><p>${s.w}</p></section></div>`}${s.p.length ? `<h3>Produk Terkait</h3><div class="pl">${s.p.map((x) => mini(produk(x))).join('')}</div>` : ''}<p class="fine">${ks ? 'Temuan dari laporan lapangan CPH. Hasil di lokasi lain bisa berbeda.' : `Percakapan contoh untuk latihan.${s.m ? ` <a href="#${s.m}">Pelajari dasarnya di modul</a>.` : ''}`}</p></article></div>`;
  },
  hitung() {
    const f = (id, l, v, s) => `<label for="${id}">${l}<input class="f" id="${id}" inputmode="numeric" value="${(baca('cphHit', {})[id] ?? v).toLocaleString('id-ID')}"><small>${s || ''}</small></label>`;
    M.innerHTML = `<div class="w pg"><h1>Hitung Bersama Pelanggan</h1><p class="ld">Minta pelanggan menyebut angkanya. Semua angka awal di sini contoh dan bisa diganti.</p><div class="ht2"><section><h2>Ban: Biaya per Kilometer</h2><div class="hg"><fieldset><legend>Ban sekarang</legend>${f('a1', 'Harga per ban', 3000000, 'Rp')}${f('a2', 'Tercapai', 50000, 'km atau jam')}</fieldset><fieldset><legend>Ban pilihan kita</legend>${f('b1', 'Harga per ban', 4200000, 'Rp')}${f('b2', 'Tercapai', 84000, 'km atau jam')}</fieldset><fieldset><legend>Armada</legend>${f('n1', 'Jumlah ban', 10, 'buah')}${f('n2', 'Pemakaian setahun', 60000, 'km atau jam per ban')}</fieldset></div><output id="o1" aria-live="polite"></output></section><section><h2>Pelumas: Biaya per Tahun</h2><div class="hg"><fieldset><legend>Oli sekarang</legend>${f('c1', 'Oli dan filter sekali ganti', 2000000, 'Rp')}${f('c2', 'Interval ganti', 250, 'jam')}</fieldset><fieldset><legend>Oli pilihan kita</legend>${f('d1', 'Oli dan filter sekali ganti', 3000000, 'Rp')}${f('d2', 'Interval ganti', 400, 'jam, setelah terbukti lab')}</fieldset><fieldset><legend>Unit</legend>${f('e1', 'Jumlah unit', 1, 'unit')}${f('e2', 'Jam kerja setahun', 6000, 'jam per unit')}${f('e3', 'Berhenti sekali ganti', 2, 'jam')}${f('e4', 'Nilai satu jam berhenti', 500000, 'Rp, dari pelanggan')}</fieldset></div><output id="o2" aria-live="polite"></output></section></div></div>`;
    hitung();
  },
  kredit() { M.innerHTML = `<div class="w pg"><h1>Kredit Foto</h1><p class="ld">Foto lapangan, gudang, dan produk berasal dari CPH, pabrikan, dan materi training. Foto kendaraan dan lokasi berikut dari Wikimedia Commons, diperkecil dan sebagian dipotong latarnya. Varian di foto bisa berbeda dengan varian yang dipilih.</p><ul class="kr">${kredit.map((c) => `<li><a href="${esc(c.u)}" rel="noopener">${esc(c.t)}</a><span>${esc(c.a)}, ${esc(c.l)}</span></li>`).join('')}</ul></div>`; },
};
const X = tambahan({ M, $, esc, img, mini, kartuP, baca, simpan, gambarDaftar: (...a) => gambarDaftar(...a) });
for (const k of ['kabar', 'pasar', 'ev', 'mobil', 'aki']) V[k] = X.V[k];
const S5 = halamanSoal({ M, $, esc, img, baca, simpan, warna, ik, gambar: (h) => HAFAL[h].i });
V.soal = S5.soal;
const KP = { cat: 'pel', g: '' };
function katalog(c, g) {
  if (c) { KP.cat = c; KP.g = g || ''; }
  const NG = { ban: GRUPBAN, pel: GRUP, aki: GRUPAKI }[KP.cat], all = PRODUK.filter((p) => p.cat === KP.cat), gs = Object.keys(NG).filter((x) => all.some((p) => p.group === x));
  M.className = c ? 'diam' : M.className; M.innerHTML = `<div class="w pg"><h1>Produk</h1><div class="fl"><div role="group" aria-label="Divisi">${[['pel', 'Pelumas'], ['ban', 'Ban'], ['aki', 'Aki']].map(([k, t]) => `<button type="button" data-kc="${k}" aria-pressed="${KP.cat === k}">${t}</button>`).join('')}</div><div role="group" aria-label="Kelompok"><button type="button" data-kg="" aria-pressed="${!KP.g}">Semua (${all.length})</button>${gs.map((x) => `<button type="button" data-kg="${x}" aria-pressed="${KP.g === x}">${NG[x]}</button>`).join('')}</div></div><div class="gr">${all.filter((p) => !KP.g || p.group === KP.g).map((p) => `<a href="#produk/${p.id}"><span>${img(p.img, p.nama)}</span><b>${p.nama}</b><small>${p.label}</small></a>`).join('')}</div></div>`;
}
const quiz = (qs) => `<div class="qs">${qs.map((q) => `<div class="q" data-a="${q[2]}"><b>${q[0]}</b><div>${q[1].map((o, j) => `<button type="button" data-o="${j}">${o}</button>`).join('')}</div><output data-w="${esc(q[3])}"></output></div>`).join('')}</div>`;
const JENIS = [[/^Kesalahan/, 'salah', 'j'], [/^Tanya D/, 'tanya', 'j'], [/^(Pertanyaan P|Pertanyaan B|Menjawab)/, 'tanya', 'j'], [/^Latihan/, 'latih', 'j'], [/^Kasus/, 'kasus', 'j'], [/^Produk untuk/, 'produkjual', 'j'], [/^(Catat|SPIN untuk)/, 'latih', 'j']];
const jenis = (b) => b[2] === 'say' ? ['say', 'j'] : JENIS.find((x) => x[0].test(b[0]))?.slice(1) || ['', 'm'];
function modul(m, i) {
  const h = m.hari[i], bk = h.b, id = `${m.id}-${i + 1}`, H = HAFAL[id];
  const kepala = `<div class="mb" style="${warna(m.d)}"><div class="w"><h1><a href="#home">${m.d.n}</a>${m.t}</h1><nav aria-label="Hari">${m.hari.map((d, j) => `<a href="#${m.id}-${j + 1}"${j === i ? ' aria-current="page"' : ''}${selesai[`${m.id}-${j + 1}`] ? ' class="ok"' : ''}><i>${j + 1}</i>${d.t}</a>`).join('')}</nav></div></div>`;
  if (!bk) M.innerHTML = `${kepala}<div class="w pg sop"><div>${img(m.img)}</div><div><h2>${h.t}</h2><p>${h.s}</p><p><b>Isi SOP belum dimuat.</b> Situs ini masih bisa dibuka siapa saja, termasuk pesaing. Prosedur order, penagihan, dan stok akan dimasukkan setelah situs memakai login per orang.</p><a class="nx" href="#soft1-4">Sambil menunggu, pelajari Komunikasi dan Komplain</a></div></div>`;
  else {
    simpan('cphAkhir', id);
    const ki = bk.findIndex((b) => b[2] === 'key'), ri = bk.findIndex((b) => b[2] === 'rec'), qi = bk.findIndex((b) => b[1] === 'QUIZ'), [, i1, i2] = bk[ki][1].match(/^<p>(.*?[.?])(?:\s+(.*))?<\/p>$/s) || [0, bk[ki][1], ''];
    // Model yang sama dengan sorotan tidak diulang di dalam materi.
    const pola3 = new RegExp(`<div class="v3" data-scene="${H.s}">.*?</div>(<p class="cap">.*?</p>)?`, 's');
    const kartu = bk.map((b, j) => {
      if (j === ki || j === ri || j === qi) return '';
      const [ikon, g] = jenis(b), t = b[1].replace(pola3, ''); if (!t.trim()) return '';
      const kls = `b g-${g} ${b[2] || ''}${ikon === 'salah' ? ' salah' : ''}`;
      return H.x.includes(b[0]) ? `<details class="${kls} lipat" id="b${j}"><summary><h2>${b[0]}</h2>${ik('buka')}</summary>${t}</details>` : `<section class="${kls}" id="b${j}"><h2>${ikon ? ik(ikon) : ''}${b[0]}</h2>${t}</section>`;
    }).join('');
    M.innerHTML = `${kepala}<div class="ph" role="group" aria-label="Bagian">${[['m', 'Materi'], ['j', 'Jual'], ['u', 'Uji']].map(([k, t]) => `<button type="button" data-t="${k}" aria-pressed="${k === 'm'}">${t}</button>`).join('')}</div>
<div class="w day" data-h="${id}" data-tab="m" style="${warna(m.d)}"><section class="inti g-m" id="b${ki}"><div class="it1"><h2>${h.t}</h2><p class="i1">${i1}</p>${i2 ? `<p class="i2">${i2}</p>` : ''}${ri >= 0 ? `<div class="ulg">${ik('ulang')}<div><b>Kemarin</b>${bk[ri][1]}</div></div>` : ''}</div><div class="v3" data-scene="${H.s}"${H.sel ? ` data-sel="${H.sel}"` : ''}>${img(H.i, h.t)}</div></section>
<section class="hafal g-m" aria-label="Wajib hafal"><h2>${ik('inti')}Wajib Hafal</h2>${H.w.map(([a, b]) => `<p><b>${a}</b><span>${b}</span></p>`).join('')}</section>
<div class="kol">${kartu}</div>
<section class="uji g-u" id="b${qi}"><h2>${ik('uji')}${bk[qi][0]}</h2>${quiz(bk[qi][3])}<div class="slsi" role="status"></div>${i < m.hari.length - 1 ? `<a class="nx" href="#${m.id}-${i + 2}">Lanjut ke hari ${i + 2}: ${m.hari[i + 1].t}${ik('lanjut')}</a>` : '<a class="nx" href="#home">Kembali ke semua modul</a>'}</section></div>`;
  }
  const c = $('.mb [aria-current]'); c.parentNode.scrollLeft = c.offsetLeft - 40;
}
const tab = (t) => { const d = $('.day'); if (!d) return; d.dataset.tab = t; $$('.ph button').forEach((x) => x.setAttribute('aria-pressed', x.dataset.t === t)); };

// ---------- Alat
function hitungUk() {
  const v = $('#uk').value, r = ukuran(v), o = $('#uo'); simpan('cphUk', v);
  if (!r) { o.innerHTML = '<p class="kosong">Kode belum dikenali. Contoh: 10.00-20 16PR, 11R22.5, atau 265/65R17 112S.</p>'; return; }
  const semua = cocokUkuran(r.kunci), prs = (p) => Math.max(0, ...p.sizes.filter((s) => s.replace(/\s/g, '').toUpperCase().startsWith(r.kunci)).map((s) => +(s.match(/(\d{1,2})PR/) || [])[1] || 0));
  const kurang = r.pr ? semua.filter((p) => prs(p) && prs(p) < r.pr) : [], ok = semua.filter((p) => !kurang.includes(p)), balik = r.balik ? cocokUkuran(r.balik) : [], mb = MOBIL.filter((c) => c.ban.some((b) => b[1].includes(r.kunci)));
  o.innerHTML = `<div class="uz">${r.bagian.map(([a, b, c]) => `<div><b>${a}</b><span>${b}</span><small>${c}</small></div>`).join('')}</div><h2>Ban Kita yang Cocok${ok.length ? ` (${ok.length})` : ''}</h2>${ok.length ? `<div class="kl">${ok.map((p) => kartuP(p, p.sizes.find((s) => s.replace(/\s/g, '').toUpperCase().startsWith(r.kunci)))).join('')}</div>` : '<p>Ukuran ini belum ada di katalog situs. Tanyakan stok ke tim ban.</p>'}${mb.length ? `<p><b>Ukuran bawaan:</b> ${mb.map((c) => `<a href="#mobil/${c.id}">${c.n}</a>`).join(', ')}. Belum dicek ke unit.</p>` : ''}${kurang.length ? `<p class="awas">Jangan ditawarkan: ${kurang.map((p) => p.nama).join(', ')} punya PR lebih rendah dari ${r.pr}PR.</p>` : ''}${balik.length ? `<h2>${r.bias ? 'Naik ke Radial' : 'Pilihan Bias'}: ${r.balik}</h2><p>${r.bias ? 'Untuk rute aspal dan jarak jauh. Ganti satu sumbu sekaligus, periksa velg dan ban dalam.' : 'Untuk medan berbatu dan jarak pendek. Jangan dicampur dengan radial pada satu sumbu.'}</p><div class="pl">${balik.map((p) => mini(p, p.sizes.find((s) => s.replace(/\s/g, '').toUpperCase().startsWith(r.balik)))).join('')}</div>` : ''}<section class="say"><h3>Kata ke Pelanggan</h3><p>${r.bias ? '“Tanda hubung ini artinya bias, Pak. Rutenya lebih banyak aspal atau batu? Kalau aspal, ada versi radialnya.”' : r.setengah ? '“Velg berakhiran .5 ini tubeless, Pak. Tidak pakai ban dalam. Velgnya masih mulus semua?”' : '“Huruf R ini artinya radial. Yang paling penting dijaga adalah anginnya. Terakhir diukur kapan, Pak?”'}</p></section>`;
}
const angka = (id) => +($('#' + id).value.replace(/[^\d]/g, '') || 0);
function hitung() {
  const v = {}; for (const e of $$('.ht2 input')) v[e.id] = angka(e.id); simpan('cphHit', v);
  const bar = (a, b, la, lb, f) => { const mx = Math.max(a, b) || 1; return [[la, a], [lb, b]].map(([l, x], i) => `<div class="br${i ? ' k' : ''}"><span>${l}</span><i style="--w:${(x / mx * 100).toFixed(1)}%"></i><b>${f(x)}</b></div>`).join(''); };
  const beda = (a, b) => a === b ? 'Biayanya sama.' : b < a ? `Pilihan kita lebih hemat <b>${rp(a - b)}</b> per tahun.` : `Dengan angka ini pilihan kita lebih mahal <b>${rp(b - a)}</b> per tahun. Jangan dipaksakan.`;
  const s = (a, f) => { const sorted = a.every((x) => x > 0); return sorted ? f() : '<p>Isi semua angka lebih dari nol.</p>'; };
  $('#o1').innerHTML = s([v.a1, v.a2, v.b1, v.b2, v.n1, v.n2], () => { const a = v.a1 / v.a2, b = v.b1 / v.b2, y = v.n1 * v.n2, f = (x) => 'Rp' + x.toLocaleString('id-ID', { maximumFractionDigits: x < 1000 ? 1 : 0 }); return bar(a, b, 'Sekarang', 'Pilihan kita', (x) => f(x) + ' per km/jam') + `<p>${beda(a * y, b * y)} Titik impas: ban kita harus mencapai <b>${Math.ceil(v.b1 / a).toLocaleString('id-ID')}</b> km atau jam.</p>`; });
  $('#o2').innerHTML = s([v.c1, v.c2, v.d1, v.d2, v.e1, v.e2], () => { const t = (h, i) => v.e1 * (v.e2 / i) * (h + v.e3 * v.e4), a = t(v.c1, v.c2), b = t(v.d1, v.d2), k = (i) => (v.e1 * v.e2 / i).toLocaleString('id-ID', { maximumFractionDigits: 1 }); return bar(a, b, 'Sekarang', 'Pilihan kita', rp) + `<p>${beda(a, b)} Jumlah ganti oli dari ${k(v.c2)} menjadi ${k(v.d2)} kali setahun. Interval baru hanya berlaku setelah terbukti lewat analisa oli.</p>`; });
}
const teksDaftar = () => `Rekomendasi CPH\n${[...new Set(daftar.map((x) => x[2]))].map((u) => `\n*${u}*\n${daftar.filter((x) => x[2] === u).map((x) => `- ${produk(x[0]).nama}${x[1] ? ` (${x[1]})` : ''}`).join('\n')}`).join('\n')}\n\nRekomendasi umum. Mohon dicocokkan dengan buku manual unit.`;
function gambarDaftar(m = '') {
  const e = $('#dl'); if (!e) return; daftar = daftar.filter((x) => produk(x[0]));
  e.innerHTML = daftar.length ? `<h2>Daftar untuk Pelanggan (${daftar.length})</h2><ul>${daftar.map((x, i) => `<li><span><b>${produk(x[0]).nama}</b> ${x[1]}<small>${x[2]}</small></span><button type="button" data-del="${i}" aria-label="Hapus ${esc(produk(x[0]).nama)}">Hapus</button></li>`).join('')}</ul><p class="ak"><button type="button" class="pr" id="cp">Salin untuk WhatsApp</button><a href="https://wa.me/?text=${encodeURIComponent(teksDaftar())}" target="_blank" rel="noopener">Buka WhatsApp</a><button type="button" id="ks">Kosongkan</button></p><p role="status">${m}</p>` : '<p class="fine">Tekan “Tambah ke daftar” pada produk. Daftarnya bisa langsung dikirim lewat WhatsApp.</p>';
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
  if (m) modul(m, Math.min(Math.max(+hm[2] - 1, 0), m.hari.length - 1)); else (Object.hasOwn(V, a) ? V[a] : V.home)(...(/^(ban|aki)$/.test(a) ? [r.join('/')] : r)); if (gs && $('.sl')) $('.sl').scrollTop = gs;
  isi(M); pasangAlat(M); pasangGerak(); $$('.nv a').forEach((x) => { const k = x.getAttribute('href').slice(1); x.toggleAttribute('aria-current', k === ({ pasar: 'kabar', ev: 'kabar', mobil: 'unit', aki: 'ban', soal: 'home' }[a] || a) || (k === 'home' && !!m)); });
  document.title = `${($('h1', M)?.lastChild?.textContent || 'Beranda').trim()} | Pengetahuan Produk CPH`;
  scrollTo(0, samaUnit ? y : 0); pasang3(); dulu = h;
  if (lompat != null) { const e = $('#b' + lompat); if (e) { tab(e.className.match(/g-(.)/)[1]); if (e.tagName === 'DETAILS') e.open = true; e.classList.add('hit'); e.scrollIntoView({ block: 'center' }); } lompat = null; }
}
let RS = [];
function tampilCari(q) {
  const box = $('#res'); q = q.trim(); if (!q) { box.innerHTML = ''; return; }
  RS = cari(q); const ka = bacaAki(q), u = !ka && ukuran(q); if (ka) RS.unshift({ h: 'aki/' + encodeURIComponent(q), t: `Baca kode aki ${q.toUpperCase()}`, k: 'Alat', s: ka.t ? ka.t.u : 'Arti kode di label', i: 'p-aki3d' }); if (u) RS.unshift({ h: 'ban/' + encodeURIComponent(q), t: `Baca ukuran ${q.toUpperCase()}`, k: 'Alat', s: `${cocokUkuran(u.kunci).length} ban cocok di katalog`, i: 'd-ban-1000r20' });
  box.innerHTML = RS.length ? RS.map((r, i) => `<a href="#${r.h}" data-r="${i}">${img(r.i || 'logo-mini')}<span><b>${esc(r.t)}</b><small>${esc(r.s || '')}</small></span><i>${esc(r.k)}</i></a>`).join('') : '<p>Belum ada hasil. Coba kata yang lebih pendek, misalnya “gardan” atau “tekanan”.</p>';
}
const mulaiCari = (q) => { $('#q').value = q; $('#q').focus(); tampilCari(q); };
$('#q').addEventListener('input', (e) => tampilCari(e.target.value));
$('#q').addEventListener('keydown', (e) => { if (e.key === 'Enter') $('#res a')?.click(); if (e.key === 'Escape') { $('#res').innerHTML = ''; e.target.blur(); } if (e.key === 'ArrowDown') { e.preventDefault(); $('#res a')?.focus(); } });
$('#res').addEventListener('keydown', (e) => { const a = document.activeElement; if (e.key === 'ArrowDown') { e.preventDefault(); a.nextElementSibling?.focus(); } if (e.key === 'ArrowUp') { e.preventDefault(); (a.previousElementSibling || $('#q')).focus(); } if (e.key === 'Escape') { $('#res').innerHTML = ''; $('#q').focus(); } });
document.addEventListener('submit', (e) => { e.preventDefault(); if (e.target.id === 'hc') mulaiCari($('#hq').value); });
M.addEventListener('input', (e) => { if (e.target.dataset.ali) ketikAlat(e.target); if (e.target.id === 'uk') hitungUk(); if (e.target.id === 'ka') X.V.bacaAki(); if (e.target.closest('.ht2')) hitung(); });
M.addEventListener('focusout', (e) => { if (e.target.closest('.ht2') && e.target.id) e.target.value = angka(e.target.id).toLocaleString('id-ID'); });
document.addEventListener('click', async (e) => {
  const t = e.target, f = (s) => t.closest(s); let b;
  if ((b = f('#res a'))) { const r = RS[b.dataset.r]; lompat = r.j ?? null; if (location.hash === '#' + r.h) { e.preventDefault(); go(); } return; }
  if (!f('.fd') && !f('[data-q]') && !f('#hc')) $('#res').innerHTML = '';
  if ((b = f('[data-q]'))) mulaiCari(b.dataset.q);
  else if ((b = f('[data-uk]'))) { $('#uk').value = b.dataset.uk; hitungUk(); }
  else if ((b = f('[data-ka]'))) { $('#ka').value = b.dataset.ka; X.V.bacaAki(); }
  else if ((b = f('[data-f]'))) { const d = b.dataset.f, y = scrollY; X.V.filter(d); const r = dulu.split('/'); M.className = 'diam'; V[r[0]](); pasangGerak(); scrollTo(0, y); $(`[data-f="${d}"]`)?.focus({ preventScroll: true }); }
  else if ((b = f('[data-al]'))) tekanAlat(b);
  else if ((b = f('[data-sr]'))) { sorot(+b.dataset.sr); $(`[data-sr="${b.dataset.sr}"]`).focus({ preventScroll: true }); pasang3(); }
  else if ((b = f('[data-t]'))) { tab(b.dataset.t); scrollTo(0, 0); pasang3(); }
  else if ((b = f('[data-kc]'))) katalog(b.dataset.kc);
  else if ((b = f('[data-kg]'))) katalog(KP.cat, b.dataset.kg);
  else if ((b = f('#lt'))) { const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); b.textContent = on ? 'Tampilkan semua jawaban' : 'Mode latihan: tutup jawaban sales'; $$('.dg .S p').forEach((p) => { if (on) { p.dataset.x = p.textContent; p.innerHTML = '<button type="button" class="bk2">Jawab dulu, lalu buka</button>'; } else if (p.dataset.x) p.textContent = p.dataset.x; }); }
  else if ((b = f('.bk2'))) { const p = b.parentNode; p.textContent = p.dataset.x; }
  else if ((b = f('[data-add]'))) { const x = JSON.parse(b.dataset.add); if (!ada(x[0], x[2])) daftar.push(x); simpan('cphDaftar', daftar); b.textContent = 'Sudah di daftar'; gambarDaftar(`${produk(x[0]).nama} ditambahkan.`); }
  else if ((b = f('[data-del]'))) { daftar.splice(+b.dataset.del, 1); simpan('cphDaftar', daftar); go(); }
  else if (f('#ks')) { daftar = []; simpan('cphDaftar', daftar); go(); }
  else if (f('#cp')) { try { await navigator.clipboard.writeText(teksDaftar()); gambarDaftar('Tersalin. Tempel di WhatsApp.'); } catch { gambarDaftar('Browser menolak menyalin. Pakai tombol Buka WhatsApp.'); } }
  else if ((b = f('.v3')) && !b.classList.contains('on') && !b.classList.contains('no')) tampil3(b);
  else if ((b = f('[data-sq]'))) S5.jawab(b);
  else if (f('[data-sn]')) S5.lanjut();
  else if (f('[data-sl]')) S5.latihan();
  else if ((b = f('[data-o]'))) { const q = b.closest('.q'), a = q.dataset.a, o = $('output', q), ok = b.dataset.o === a; $$('button', q).forEach((x) => { x.disabled = true; if (x.dataset.o === a) x.className = 'y'; }); if (!ok) b.className = 'n'; o.textContent = (ok ? 'Benar. ' : 'Belum tepat. ') + o.dataset.w; S5.dariMateri($('.day').dataset.h, $('b', q).textContent, ok); if ($$('.q output').every((x) => x.textContent)) { selesai[location.hash.slice(1)] = 1; simpan('cphDone', selesai); $('.mb [aria-current]')?.classList.add('ok'); const benar = $$('.q').filter((x) => !$('.n', x)).length; $('.slsi').innerHTML = `${ik('uji')}<span><b>Hari ini selesai.</b> ${benar} dari ${$$('.q').length} benar. ${benar === $$('.q').length ? 'Besok lanjut ke hari berikutnya.' : 'Soal yang salah muncul lagi mulai besok di <a href="#soal">Lima Soal Hari Ini</a>.'}</span>`; $('.slsi').classList.add('on'); } }
});
$$('.nv a').forEach((a) => a.insertAdjacentHTML('afterbegin', ik({ home: 'modul', kabar: 'kabar', unit: 'unit', ban: 'kode', produk: 'produk', skenario: 'skenario', hitung: 'hitung' }[a.getAttribute('href').slice(1)])));
addEventListener('hashchange', go); go();
// Situs yang dibiarkan terbuka semalam memuat soal hari baru saat dibuka lagi.
addEventListener('visibilitychange', () => { if (!document.hidden && S5.basi() && /^#?(home|soal)?$/.test(location.hash)) go(); }); document.documentElement.classList.add('siap');
