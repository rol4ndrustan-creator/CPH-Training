// Materi Produk: daftar per kategori dan satu halaman untuk setiap merek atau kelompok produk.
import { PRODUK, produk, DIVISI, UNITMATERI, KATMATERI } from './data.js';
import { ik, baris, daftar } from './ikon.js';

export default ({ M, img, quiz, warna, selesai }) => {
  const div = (c) => DIVISI.find((d) => d.id === c), sudah = (u) => selesai()['materi/' + u.id];
  const tanda = (u) => sudah(u) ? `<span class="nil">${ik('cek')}Selesai</span>` : '';
  // Nama merek tidak diulang bila seluruh halaman hanya membahas satu merek.
  const tautan = (id, satu) => { const p = produk(id); return `<a href="#produk/${id}">${satu ? p.nama.replace(p.brand + ' ', '') : p.nama}</a>`; };
  // Ban memakai teks per pola; oli, gemuk, dan aki memakai penjelasan produk yang sudah ada.
  const kartu = ([id, u, k]) => {
    const p = produk(id), g = p.g, poin = p.cat === 'ban' ? p.feat : g.m.map(([a, b]) => `<b>${a}.</b> ${b}`);
    return `<details class="mtp" id="p-${id}"><summary><span class="mtg">${p.img ? img(p.img, '') : `<b>${p.brand}</b>`}</span><span class="mtj"><b>${p.nama}</b><small>${u}</small></span>${ik('buka')}</summary><div class="mti">${p.cat === 'ban' && (p.pola || p.sizes.length) ? `<p class="mtk">${p.pola ? `Pola tapak ${p.pola}. ` : ''}${p.sizes.length ? `Ukuran: ${p.sizes.slice(0, 8).join(', ')}${p.sizes.length > 8 ? `, dan ${p.sizes.length - 8} ukuran lain` : ''}.` : ''}</p>` : ''}${poin.length ? `<ul>${poin.map((x) => `<li>${x}</li>`).join('')}</ul>` : ''}<p class="mts">${k || g.k}</p>${p.cat !== 'ban' && g.h ? `<p class="mth"><b>Batas penggunaan.</b> ${g.h}</p>` : ''}<a href="#produk/${id}">Lihat detail produk</a></div></details>`;
  };
  const lis = (c) => UNITMATERI.filter((u) => u.c === c);
  const daftarMateri = () => Object.entries(KATMATERI).map(([c, [t, s]]) => daftar(t, s, lis(c).map((u) => baris('materi/' + u.id, u.img, u.t, u.s, tanda(u))))).join('');
  return {
    // Versi ringkas untuk beranda.
    ringkas: () => Object.entries(KATMATERI).map(([c, [t]]) => `<div style="${warna(div(c))}"><h4>${t}</h4><p>${lis(c).map((u) => `<a href="#materi/${u.id}"${sudah(u) ? ' class="ok"' : ''}>${u.r || u.t.replace(/^(Ban|Aki) /, '')}${sudah(u) ? ik('cek') : ''}</a>`).join('')}</p></div>`).join(''),
    jumlah: () => [UNITMATERI.filter(sudah).length, UNITMATERI.length],
    V: {
      materi(id) {
        const i = UNITMATERI.findIndex((u) => u.id === id), u = UNITMATERI[i];
        if (!u) { M.innerHTML = `<div class="w pg"><p class="kt"><a href="#home">Daftar modul</a></p><h1>Materi Produk</h1><p class="ld">Pelajari ${PRODUK.length} produk CPH menurut merek dan kelompoknya. Setiap materi dapat dipelajari terpisah dan ditutup dengan lima soal.</p><div class="dfg tiga">${daftarMateri()}</div></div>`; return; }
        const satu = u.c === 'ban' && new Set(u.produk.flatMap((g) => g[1].map((x) => produk(x[0]).brand))).size === 1, n = u.produk.reduce((a, g) => a + g[1].length, 0), L = UNITMATERI[i + 1], S = UNITMATERI[i - 1];
        M.innerHTML = `<div class="w pg day mtr" data-h="materi/${id}" style="${warna(div(u.c))}"><p class="kt"><a href="#materi">Materi Produk</a><span>${KATMATERI[u.c][0]}, ${n} produk</span></p>
<section class="mta"><div><h1>${u.t}</h1><p class="i1">${u.inti}</p></div>${img(u.img, u.t)}</section>
<section class="b mtc"><h2>${ik('cari')}Panduan Memilih Cepat</h2><ul>${u.pilih.map(([k, p, a]) => `<li><b>${k}</b><span>${p.map((x) => tautan(x, satu)).join(', ')}</span><small>${a}</small></li>`).join('')}</ul></section>
<h2 class="bgn">Daftar Produk</h2><p class="fine">Buka nama produk untuk melihat keunggulan, ukuran, dan contoh kalimat penawaran.</p>
<div class="mtl">${u.produk.map(([g, a]) => `<section><h3>${g}</h3>${a.map(kartu).join('')}</section>`).join('')}</div>
<h2 class="bgn">Pengetahuan Teknis</h2><div class="mtt">${u.b.map(([t, h]) => `<details class="b lipat"${innerWidth > 760 ? ' open' : ''}><summary><h2>${t}</h2>${ik('buka')}</summary>${h.replace(/<table/g, '<div class="tw"><table').replace(/<\/table>/g, '</table></div>')}</details>`).join('')}</div>
<h2 class="bgn">Penerapan dalam Penjualan</h2><div class="kol" style="--n:3"><section class="b say"><h2>${ik('say')}Contoh Pembuka</h2><p>${u.kata}</p></section><section class="b"><h2>${ik('tanya')}Menjawab Keberatan</h2><dl>${u.o.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl></section><section class="b salah"><h2>${ik('salah')}Hal yang Perlu Diperhatikan</h2><ul>${u.h.map((x) => `<li>${x}</li>`).join('')}</ul></section></div>
<section class="uji"><h2>${ik('uji')}Uji Pemahaman</h2>${quiz(u.q)}<div class="slsi" role="status"></div></section>
<div class="lgk">${S ? `<a href="#materi/${S.id}">${S.t}</a>` : '<a href="#materi">Semua materi produk</a>'}${L ? `<a class="nx" href="#materi/${L.id}">${L.t}${ik('lanjut')}</a>` : `<a class="nx" href="#materi">Semua materi produk${ik('lanjut')}</a>`}</div></div>`;
      },
    },
  };
};
