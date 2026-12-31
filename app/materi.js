// Materi Produk: daftar per kategori dan satu halaman untuk setiap merek atau kelompok produk.
import { PRODUK, produk, DIVISI, UNITMATERI, KATMATERI } from './data.js';
import { ik, logo } from './ikon.js';
import PANGGUNG, { banSvg } from './panggung.js';

export default ({ M, img, quiz, warna, selesai, sorot3 }) => {
  const div = (c) => DIVISI.find((d) => d.id === c), sudah = (u) => selesai()['materi/' + u.id];
  const tanda = (u) => sudah(u) ? `<span class="nil">${ik('cek')}Selesai</span>` : '';
  const orang = (i) => `<img src="assets/img/${i}.webp" alt="" loading="lazy">`;
  // Ban memakai teks per pola; oli, gemuk, dan aki memakai penjelasan produk yang sudah ada.
  const kartu = ([id, u, k]) => {
    const p = produk(id), g = p.g, poin = p.cat === 'ban' ? p.feat : g.m.map(([a, b]) => `<b>${a}.</b> ${b}`);
    return `<details class="mtp" id="p-${id}"><summary><span class="mtg">${p.img ? img(p.img, '') : p.cat === 'ban' ? banSvg(p.nama.split(' ').pop().replace(/[()]/g, ''), 'b-' + id, p.brand) : ik(p.cat === 'aki' ? 'aki' : 'oli')}</span><span class="mtj"><b>${p.nama}</b><small>${u}</small></span>${ik('buka')}</summary><div class="mti">${p.cat === 'ban' && (p.pola || p.sizes.length) ? `<p class="mtk">${p.pola ? `Pola tapak ${p.pola}. ` : ''}${p.sizes.length ? `Ukuran: ${p.sizes.slice(0, 8).join(', ')}${p.sizes.length > 8 ? `, dan ${p.sizes.length - 8} ukuran lain` : ''}.` : ''}</p>` : ''}${poin.length ? `<ul>${poin.map((x) => `<li>${x}</li>`).join('')}</ul>` : ''}<p class="mts">${k || g.k}</p>${p.cat !== 'ban' && g.h ? `<p class="mth"><b>Batas penggunaan.</b> ${g.h}</p>` : ''}<a href="#produk/${id}">Lihat detail produk</a></div></details>`;
  };
  const merek = (u) => [...new Set(u.produk.flatMap((g) => g[1].map(([id]) => produk(id).brand)))];
  const ubin = (u) => `<a href="#materi/${u.id}"${sudah(u) ? ' class="ok"' : ''}><span class="lgb">${merek(u).map(logo).join('')}</span><b>${u.t}</b>${sudah(u) ? ik('cek') : ''}</a>`;
  const lis = (c) => UNITMATERI.filter((u) => u.c === c);
  return {
    // Versi ringkas untuk beranda.
    ringkas: () => `<div class="mtq">${UNITMATERI.map(ubin).join('')}</div>`,
    pasang: (G) => G.hidup(M.querySelector('.pgg'), { produk, sorot3 }),
    jumlah: () => [UNITMATERI.filter(sudah).length, UNITMATERI.length],
    V: {
      materi(id) {
        const i = UNITMATERI.findIndex((u) => u.id === id), u = UNITMATERI[i];
        if (!u) { M.innerHTML = `<div class="w pg"><p class="kt"><a href="#home">Daftar modul</a></p><h1>Materi Produk</h1><p class="ld">Pelajari ${PRODUK.length} produk CPH menurut merek dan kelompoknya. Setiap materi dapat dipelajari terpisah dan ditutup dengan lima soal.</p>${Object.entries(KATMATERI).map(([c, [t, s]]) => `<section class="mtk2" style="${warna(div(c))}"><h2>${t}</h2><p>${s}</p><ul>${lis(c).map((u) => `<li><a href="#materi/${u.id}"><span class="lgb">${merek(u).map(logo).join('')}</span><span><b>${u.t}</b><small>${u.s}</small></span>${tanda(u)}<img src="assets/img/${u.img}.webp" alt="" loading="lazy"></a></li>`).join('')}</ul></section>`).join('')}</div>`; return; }
        const n = u.produk.reduce((a, g) => a + g[1].length, 0), L = UNITMATERI[i + 1], S = UNITMATERI[i - 1], G = PANGGUNG[u.id];
        const bagian = {
          produk: `<section class="rak"><div class="rkh"><h2 class="bgn">${n} Produk</h2><p class="fine">Pilih kebutuhan pelanggan, atau tekan foto untuk melihat keunggulan dan contoh kalimat.</p></div><div class="pgp kbt" role="group" aria-label="Kebutuhan pelanggan">${u.pilih.map(([k], j) => `<button type="button" data-kb="${j}" aria-pressed="false">${k}</button>`).join('')}</div><p class="kbn" role="status"></p><div class="mtl rks">${u.produk.flatMap(([, a]) => a.map(kartu)).join('')}</div>${n > 6 ? `<button type="button" class="smua">Tampilkan ${n} produk</button>` : ''}</section>`,
          jual: `<section class="jul"><div class="jlo"><h2>Pelanggan Bicara, Anda Menjawab</h2><p class="bb s">${orang('o-man-technologist')}<span>${u.kata}</span></p>${u.o.map(([a, b], j) => `<details class="bbd"><summary class="bb">${orang(j % 2 ? 'o-man-shrugging' : 'o-man-pouting')}<span>${a}<small>Coba jawab dulu, lalu tekan</small></span></summary><p class="bb s">${orang('o-man-technologist')}<span>${b}</span></p></details>`).join('')}</div><div class="awas"><h2>${ik('salah')}Jangan Sampai Keliru</h2><ul>${u.h.map((x) => `<li>${x}</li>`).join('')}</ul></div></section>`,
          teknis: `<section class="tkn"><h2 class="bgn">Catatan Teknis</h2><div class="mtt">${u.b.map(([t, h]) => `<details class="b lipat"><summary><h2>${t}</h2>${ik('buka')}</summary>${h.replace(/<table/g, '<div class="tw"><table').replace(/<\/table>/g, '</table></div>')}</details>`).join('')}</div></section>`,
        };
        M.innerHTML = `<div class="w pg day mtr ${G.cls}" data-h="materi/${id}" style="${warna(div(u.c))}"><p class="kt"><a href="#materi">Materi Produk</a><span>${KATMATERI[u.c][0]}, ${n} produk</span></p>
<header class="mta"><div class="lgb">${merek(u).map(logo).join('')}</div><h1>${u.t}</h1><p class="i1">${u.inti}</p></header>
<div class="pgg">${G.html()}</div>
${G.urut.split(' ').map((k) => bagian[k]).join('')}
<section class="uji"><h2>${ik('uji')}Uji Pemahaman</h2>${quiz(u.q)}<div class="slsi" role="status"></div></section>
<div class="lgk">${S ? `<a href="#materi/${S.id}">${S.t}</a>` : '<a href="#materi">Semua materi produk</a>'}${L ? `<a class="nx" href="#materi/${L.id}">${L.t}${ik('lanjut')}</a>` : `<a class="nx" href="#materi">Semua materi produk${ik('lanjut')}</a>`}</div></div>`;
        G.hidup(M.querySelector('.pgg'), { produk, sorot3 });
        const buka = () => { M.querySelector('.mtl').classList.remove('rks'); M.querySelector('.smua')?.remove(); }; M.querySelector('.smua')?.addEventListener('click', buka);
        const kb = M.querySelector('.kbt'); kb.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; const on = b.getAttribute('aria-pressed') !== 'true', [k, p, a] = u.pilih[+b.dataset.kb]; kb.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', on && x === b)); M.querySelectorAll('.mtp').forEach((x) => { x.hidden = on && !p.includes(x.id.slice(2)); }); buka(); M.querySelector('.kbn').innerHTML = on ? `<b>${k}.</b> ${a}` : ''; });
      },
    },
  };
};
