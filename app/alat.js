// Alat kecil di dalam materi. Pasang dengan alat('nama') dari content/_bantu.js.
import { ukuran, cocokUkuran, produk } from './data.js';
import { ik } from './ikon.js';
const pil = (k, o, v, l) => `<div class="pil" role="group" aria-label="${l}">${o.map(([a, t]) => `<button type="button" data-al="${k}:${a}" aria-pressed="${a === v}">${t}</button>`).join('')}</div>`;
const NF = (x) => Math.round(x).toLocaleString('id-ID');
// Tabel load index standar, kg per ban, index 80 sampai 170
const LI = [450, 462, 475, 487, 500, 515, 530, 545, 560, 580, 600, 615, 630, 650, 670, 690, 710, 730, 750, 775, 800, 825, 850, 875, 900, 925, 950, 975, 1000, 1030, 1060, 1090, 1120, 1150, 1180, 1215, 1250, 1285, 1320, 1360, 1400, 1450, 1500, 1550, 1600, 1650, 1700, 1750, 1800, 1850, 1900, 1950, 2000, 2060, 2120, 2180, 2240, 2300, 2360, 2430, 2500, 2575, 2650, 2725, 2800, 2900, 3000, 3075, 3150, 3250, 3350, 3450, 3550, 3650, 3750, 3875, 4000, 4125, 4250, 4375, 4500, 4625, 4750, 4875, 5000, 5150, 5300, 5450, 5600, 5800, 6000];

// ---- Tekanan angin
const banAngin = (v) => {
  const p = Math.max(-1, Math.min(1, (v - 100) / 40)), u = Math.max(0, -p), o = Math.max(0, p), sx = 62 - 26 * u + 8 * o, y = 150 + 6 * u, z = [-1, -.5, 0, .5, 1].map((x) => Math.max(.08, .62 - p * .5 * (Math.abs(x) * 1.8 - .8)));
  return `<svg viewBox="0 0 320 200" role="img" aria-label="Penampang ban pada ${v}% dari tekanan anjuran"><path d="M104 34C${sx} 40 ${sx - 6} 108 ${84 - 4 * o} ${y - 4 - 6 * o}Q160 ${y + 3 + 16 * o - 20 * u} ${236 + 4 * o} ${y - 4 - 6 * o}C${326 - sx} 108 ${320 - sx} 40 216 34L204 42C${306 - sx} 52 ${302 - sx} 102 ${222} ${y - 26}Q160 ${y - 20 + 10 * o - 12 * u} 98 ${y - 26}C${18 + sx} 102 ${14 + sx} 52 116 42Z" fill="#26324a"/><rect x="104" y="26" width="112" height="14" rx="7" fill="#9fb0c8"/><path d="M30 162H290" stroke="#b9c6d8" stroke-width="3" stroke-linecap="round"/>${z.map((h, i) => `<rect x="${84 + i * 31}" y="168" width="28" height="${(h * 28).toFixed(1)}" rx="6" fill="${h > .85 ? '#d90f2f' : h > .45 ? '#ffc01f' : '#c9d6e6'}"/>`).join('')}</svg>`;
};
const teksAngin = (v) => v < 94 ? ['Kurang angin', 'Bahu menekan jalan, tengahnya terangkat. Kedua bahu aus dulu, ban panas, solar lebih boros.', 'n'] : v > 106 ? ['Kelebihan angin', 'Tengah telapak memikul semuanya. Aus di tengah, keras, dan mudah pecah saat menghantam batu.', 'k'] : ['Tepat', 'Seluruh telapak menapak. Beban terbagi, aus rata, kasing tetap sehat untuk divulkanisir.', 'y'];

// ---- Pola telapak
const POLA = {
  rib: ['Rib', [40, 72, 104, 136].map((x) => `<path d="M${x} 0l5 20-5 20 5 20-5 20 5 20-5 20" class="a"/>`).join('')],
  mix: ['Rib-lug', '<path d="M66 0l4 30-4 30 4 30-4 30M110 0l-4 30 4 30-4 30 4 30" class="a"/>' + [10, 50, 90].map((y) => `<path d="M12 ${y}l34 10M164 ${y}l-34 10" class="b"/>`).join('')],
  lug: ['Lug', [0, 40, 80].map((y) => `<path d="M10 ${y + 30}l60-22M166 ${y + 10}l-60-22" class="c"/>`).join('')],
  blok: ['Blok', [0, 60].map((y) => `<path d="M12 ${y + 6}h40l10 14h52l10-14h40M12 ${y + 36}h30l14-10h64l14 10h30M56 ${y + 26}v34M120 ${y + 26}v34M88 ${y - 10}v30" class="b"/>`).join('')],
};
const MEDAN = {
  aspal: ['Aspal', 'rib', 'Alur memanjang menjaga arah dan membuang air. Lebih senyap dan aus lebih rata.', 'Paling lemah di lumpur.', 'cr926-plus'],
  campuran: ['Aspal dan jalan rusak', 'mix', 'Tengahnya stabil di aspal, bahunya menggigit di jalan rusak.', 'Bukan yang terbaik di salah satunya.', 'cb972'],
  batu: ['Batu dan tanjakan', 'lug', 'Cakar melintang memberi traksi dan karet lebih tebal untuk medan kasar.', 'Bising dan aus bergerigi bila banyak dipakai di aspal.', 'mrf-m77'],
  lumpur: ['Lumpur, pickup 4x4', 'blok', 'Celah lebar membuang lumpur, balok memberi gigitan ke banyak arah.', 'Cepat habis di aspal.', 'dynapro-mt2-rt05'],
};
const telapak = (k) => `<svg class="gl" viewBox="0 0 176 170" role="img" aria-label="Pola ${POLA[k][0]}"><defs><clipPath id="kt"><rect x="8" width="160" height="170" rx="26"/></clipPath></defs><g clip-path="url(#kt)"><rect x="8" width="160" height="170" fill="#26324a"/><g class="rl">${[-120, 0, 120].map((y) => `<g transform="translate(0 ${y})">${POLA[k][1]}</g>`).join('')}</g><rect x="8" width="22" height="170" fill="#0b1426" opacity=".35"/><rect x="146" width="22" height="170" fill="#0b1426" opacity=".35"/></g></svg>`;

// ---- Bekas aus
const AUS = {
  bahu: ['Dua bahu', 'Kurang angin atau muatan lebih', 'Ukur tekanan saat dingin, cocokkan muatan dengan load index.', '“Dua sisinya habis, tengahnya masih tebal. Ban ini lama kurang angin, Pak.”', '<rect x="8" width="38" height="150"/><rect x="130" width="38" height="150"/>'],
  tengah: ['Tengah saja', 'Kelebihan angin', 'Turunkan ke tekanan anjuran saat ban dingin.', '“Tengahnya habis duluan. Biasanya karena anginnya ditambah supaya terasa ringan.”', '<rect x="62" width="52" height="150"/>'],
  sebelah: ['Satu sisi', 'Sudut roda berubah (toe atau camber)', 'Spooring, periksa kaki-kaki dan bearing.', '“Kalau hanya sisi dalam yang tipis, ban baru pun akan habis di sisi yang sama. Kita spooring dulu.”', '<rect x="8" width="56" height="150"/>'],
  bulu: ['Bergerigi ke satu arah', 'Toe tidak tepat, telapak terseret ke samping', 'Raba melintang: satu arah halus, arah lain tajam. Lanjutkan ke spooring.', '“Coba Bapak raba ke kiri, lalu ke kanan. Tajamnya hanya satu arah, itu tanda bannya terseret.”', '<path d="M34 0l14 150H34zM66 0l14 150H66zM98 0l14 150H98zM130 0l14 150h-14z"/>'],
  gelombang: ['Bergelombang', 'Roda tidak seimbang, peredam lemah, atau bearing longgar', 'Balancing, periksa peredam dan bearing.', '“Bergelombang begini biasanya dari putarannya, Pak. Setirnya bergetar di kecepatan tertentu?”', '<ellipse cx="36" cy="34" rx="22" ry="18"/><ellipse cx="38" cy="112" rx="22" ry="18"/><ellipse cx="140" cy="72" rx="22" ry="18"/><ellipse cx="88" cy="146" rx="22" ry="14"/><ellipse cx="88" cy="4" rx="22" ry="14"/>'],
  datar: ['Satu bercak datar', 'Rem mengunci atau pengereman keras', 'Periksa rem dan posisi unit saat parkir lama.', '“Habisnya hanya di satu tempat. Remnya pernah mengunci?”', '<rect x="8" y="46" width="160" height="54" rx="14"/>'],
};
const jejak = (k) => `<svg viewBox="0 0 176 150" role="img" aria-label="Bekas aus: ${AUS[k][0]}"><defs><clipPath id="ka2"><rect x="8" width="160" height="150" rx="24"/></clipPath></defs><g clip-path="url(#ka2)"><rect x="8" width="160" height="150" fill="#26324a"/><path d="M48 0V150M80 0V150M112 0V150M144 0V150" stroke="#f5f8fc" stroke-width="5" opacity=".75"/><g class="au">${AUS[k][4]}</g></g></svg>`;

// ---- Posisi ban di truk
const POS = {
  setir: ['Depan, setir', 'Mengarahkan truk dan ikut mengerem.', 'Rib. Ban terbaik dan paling rata dipasang di sini.', 'Aus sebelah atau bergerigi: periksa spooring.', [26, 38]],
  gerak: ['Penggerak', 'Meneruskan tenaga mesin, biasanya ban ganda.', 'Rib-lug untuk rute campuran, lug untuk tanjakan dan jalan rusak.', 'Beda tinggi atau beda angin antarban ganda.', [118, 38, 118, 52, 118, 110, 118, 124]],
  gandeng: ['Trailer', 'Hanya memikul beban dan ikut terseret saat berbelok.', 'Rib. Cari yang tahan gesekan samping saat manuver.', 'Bercak datar karena rem mengunci saat kosong.', [236, 38, 236, 52, 236, 110, 236, 124, 272, 38, 272, 52, 272, 110, 272, 124]],
};
const truk = (k) => `<svg viewBox="0 0 320 172" role="img" aria-label="Posisi ban ${POS[k][0]}"><rect x="10" y="56" width="52" height="60" rx="14" fill="#d90f2f"/><rect x="18" y="64" width="14" height="44" rx="6" fill="#ffe5e2"/><rect x="66" y="80" width="90" height="12" rx="6" fill="#9fb0c8"/><rect x="150" y="54" width="160" height="64" rx="12" fill="#dbe6f3"/>${Object.entries(POS).map(([n, p]) => { let q = p[4]; if (n === 'setir') q = [24, 42, 24, 120]; else q = q.map((v, i) => i % 2 ? v + (v > 80 ? 10 : -4) : v); let s = ''; for (let i = 0; i < q.length; i += 2) s += `<rect x="${q[i]}" y="${q[i + 1]}" width="28" height="11" rx="5"/>`; return `<g class="ps1${n === k ? ' on' : ''}">${s}</g>`; }).join('')}</svg>`;

// ---- Jenis mobil listrik
const JENIS = {
  bensin: ['Bensin atau diesel', 'Tenaganya hanya dari mesin.', '111111110'],
  hev: ['Hybrid (HEV)', 'Mesin dan motor bekerja bergantian. Baterainya diisi mesin dan pengereman, jadi tidak pernah dicolok.', '111111111'],
  phev: ['Plug-in (PHEV)', 'Bisa dicolok dan jalan dengan listrik dulu. Setelah itu mesin bensinnya ikut bekerja.', '111111111'],
  bev: ['Listrik penuh (BEV)', 'Tidak ada mesin sama sekali. Semua tenaga dari baterai yang dicolok.', '000111111'],
};
const ITEM = ['Oli mesin', 'Filter oli', 'Busi', 'Ban', 'Aki 12V', 'Minyak rem', 'Coolant', 'Grease kaki-kaki', 'Baterai traksi'];

// ---- Kalkulator: kolom isian dengan nama, hasil langsung dihitung
const RP = (x) => 'Rp' + NF(x), des = (x, d = 1) => x.toLocaleString('id-ID', { maximumFractionDigits: d });
const baris = (a) => { const m = Math.max(...a.map((x) => x[1])) || 1; return a.map(([t, v, s], i) => `<div class="br${i ? ' k' : ''}"><span>${t}</span><i style="--w:${(v / m * 100).toFixed(1)}%"></i><b>${s}</b></div>`).join(''); };
const isian = (k, grup) => `<div class="hg">${grup.map(([j, f]) => `<fieldset><legend>${j}</legend>${f.map(([n, l, v, s]) => `<label>${l}<input class="f" name="${n}" inputmode="decimal" autocomplete="off" data-ali="${k}" value="${v}"><small>${s}</small></label>`).join('')}</fieldset>`).join('')}</div><div class="ko" aria-live="polite"></div><p class="fine">Angka awal hanya contoh. Ganti dengan angka pelanggan.</p>`;
const nilaiIsian = (e) => Object.fromEntries([...e.querySelectorAll('input')].map((i) => [i.name, parseFloat(i.value.replace(/[^\d,]/g, '').replace(',', '.')) || 0]));
const kalkulator = (k, grup, nol, f) => ({ awal: '', html: () => isian(k, grup), nilai: () => '', isi(e) { const v = nilaiIsian(e), o = e.querySelector('.ko'), kosong = Object.keys(v).some((n) => !v[n] && !nol.includes(n)); o.innerHTML = kosong ? '<p>Isi semua angka lebih dari nol.</p>' : f(v); } });
const hasil = (baik, judul, teks) => `<p class="hs2 ${baik ? 'y' : 'n'}"><b>${judul}</b>${teks}</p>`;
const KALK = {
  proyeksi: kalkulator('proyeksi', [
    ['Ban sekarang', [['ha', 'Harga per ban', '3.000.000', 'Rp'], ['ba', 'Telapak baru', '16', 'mm'], ['sa', 'Sisa telapak', '10', 'mm'], ['ka', 'Sudah jalan', '24.000', 'km atau jam']]],
    ['Ban pilihan kita', [['hb', 'Harga per ban', '4.200.000', 'Rp'], ['bb', 'Telapak baru', '18', 'mm'], ['sb', 'Sisa telapak', '14', 'mm'], ['kb', 'Sudah jalan', '24.000', 'km atau jam']]],
    ['Aturan', [['bt', 'Batas lepas', '3', 'mm, batas truk dan bus kita']]]], [], (v) => {
    const h = (p, b, s, k) => { const u = k / (b - s) * (b - v.bt); return { mm: k / (b - s), u, c: p / u }; };
    if (v.sa >= v.ba || v.sb >= v.bb) return '<p>Sisa telapak harus lebih kecil dari telapak baru.</p>'; if (v.bt >= Math.min(v.sa, v.sb)) return '<p>Batas lepas harus lebih kecil dari sisa telapak. Ban ini sudah waktunya diganti.</p>';
    const a = h(v.ha, v.ba, v.sa, v.ka), b = h(v.hb, v.bb, v.sb, v.kb), im = Math.ceil(v.hb / a.c), ok = b.c < a.c;
    return baris([['Sekarang', a.c, `Rp${des(a.c)} per km/jam`], ['Pilihan kita', b.c, `Rp${des(b.c)} per km/jam`]]) + `<p>Perkiraan umur: <b>${NF(a.u)}</b> dan <b>${NF(b.u)}</b> km atau jam. Laju aus: ${NF(a.mm)} dan ${NF(b.mm)} per mm.</p>` + hasil(ok, ok ? `Pilihan kita lebih hemat ${des((1 - b.c / a.c) * 100)}% per km` : 'Pilihan kita belum lebih hemat', `Titik impasnya ${NF(im)} km atau jam. Ini proyeksi. Ukur lagi bulan depan.`);
  }),
  tcooli: kalkulator('tcooli', [
    ['Oli sekarang', [['ha', 'Harga per drum', '8.000.000', 'Rp'], ['la', 'Isi drum', '200', 'liter'], ['ia', 'Interval ganti', '250', 'jam']]],
    ['Oli pilihan kita', [['hb', 'Harga per drum', '10.400.000', 'Rp'], ['lb', 'Isi drum', '208', 'liter'], ['ib', 'Interval ganti', '350', 'jam, setelah terbukti']]],
    ['Unit', [['n', 'Jumlah unit', '1', 'unit'], ['c', 'Kapasitas oli', '20', 'liter'], ['j', 'Jam kerja setahun', '6.000', 'jam per unit']]],
    ['Sekali ganti', [['f', 'Filter', '300.000', 'Rp'], ['u', 'Upah', '100.000', 'Rp, 0 bila gaji tetap'], ['o', 'Orang', '2', 'mekanik'], ['b', 'Lama berhenti', '1', 'jam'], ['r', 'Nilai satu jam', '600.000', 'Rp, dari pelanggan']]]], ['f', 'u', 'b', 'r', 'o'], (v) => {
    const t = (h, l, i) => { const g = v.j / i, sekali = h / l * v.c + v.f + v.u + v.b * v.r; return { g, sekali, oli: h / l * v.c * g * v.n, f: v.f * g * v.n, u: v.u * g * v.n, b: v.b * v.r * g * v.n, t: sekali * g * v.n }; };
    const a = t(v.ha, v.la, v.ia), b = t(v.hb, v.lb, v.ib), d = a.t - b.t, dg = (a.g - b.g) * v.n, ok = d > 0, B = (l, k) => `<tr><th scope="row">${l}</th><td>${RP(a[k])}</td><td>${RP(b[k])}</td></tr>`;
    return baris([['Sekarang', a.t, RP(a.t)], ['Pilihan kita', b.t, RP(b.t)]]) + `<div class="tw"><table><thead><tr><th scope="col">Setahun</th><th scope="col">Sekarang</th><th scope="col">Pilihan kita</th></tr></thead><tbody><tr><th scope="row">Ganti per unit</th><td>${des(a.g)} kali</td><td>${des(b.g)} kali</td></tr>${B('Oli', 'oli')}${B('Filter', 'f')}${B('Upah', 'u')}${B('Berhenti', 'b')}</tbody></table></div>` + hasil(ok, ok ? `Hemat ${RP(d)} setahun` : d ? `Lebih mahal ${RP(-d)} setahun` : 'Biayanya sama', `Titik impas interval: ${Math.ceil(b.sekali / (a.sekali / v.ia) - 1e-9).toLocaleString('id-ID')} jam. ${ok ? 'Berlaku setelah interval terbukti lewat analisa oli.' : 'Jangan dipaksakan. Tawarkan bila interval bisa dibuktikan lebih panjang.'}`) + (dg > 0 ? `<p>Jam kerja mekanik berkurang <b>${des(dg * v.o * v.b)}</b> jam. Oli bekas berkurang <b>${NF(dg * v.c)}</b> liter.</p>` : '');
  }),
  balik: kalkulator('balik', [['Biaya', [['m', 'Biaya tambahan', '40.000.000', 'Rp']]], ['Hasil', [['h', 'Hemat per bulan', '5.000.000', 'Rp']]], ['Jangka', [['t', 'Lama dihitung', '12', 'bulan']]]], [], (v) => {
    const bl = v.m / v.h, bersih = v.h * v.t - v.m;
    return `<p class="besar"><b>${des(bl)}</b><span>bulan sampai balik modal</span></p>` + hasil(bersih > 0, bersih > 0 ? `Untung bersih ${RP(bersih)} dalam ${des(v.t)} bulan` : bersih ? `Masih kurang ${RP(-bersih)} dalam ${des(v.t)} bulan` : 'Tepat balik modal', `ROI ${des(bersih / v.m * 100)}% untuk jangka itu.`);
  }),
  diskon: kalkulator('diskon', [['Harga', [['m', 'Margin', '20', '% dari harga']]], ['Permintaan', [['d', 'Diskon diminta', '5', '%']]]], ['d'], (v) => {
    if (v.m >= 100) return '<p>Margin harus di bawah 100%.</p>'; if (v.d >= v.m) return hasil(false, 'Tidak ada laba tersisa', 'Diskon sebesar ini menghabiskan seluruh margin.');
    return baris([['Laba sebelum', v.m, `${des(v.m)}% dari harga awal`], ['Laba sesudah', v.m - v.d, `${des(v.m - v.d)}% dari harga awal`]]) + hasil(!v.d, v.d ? `Laba per barang turun ${des(v.d / v.m * 100)}%` : 'Tanpa diskon, laba utuh', v.d ? `Volume harus naik ${des((v.m / (v.m - v.d) - 1) * 100)}% supaya laba kembali sama.` : 'Coba isi angka diskonnya.');
  }),
};

const A = {
  ...KALK,
  kode: { awal: '265/75R16LT', html: (v) => `<label for="s2">Ketik kode di dinding ban</label><input class="f" id="s2" data-ali="kode" autocomplete="off" autocapitalize="characters" value="${v}"><div class="chip">${['195/55R16 87V', '10.00-20 16PR', '11R22.5 148/145K', '265/65R17 112S'].map((x) => `<button type="button" data-al="kode:${x}">${x}</button>`).join('')}</div><div class="ko" aria-live="polite"></div>`, isi(e, v) { const r = ukuran(v); e.querySelector('.ko').innerHTML = r ? `<div class="uz">${r.bagian.map(([a, b, c]) => `<div><b>${a}</b><span>${b}</span><small>${c}</small></div>`).join('')}</div><p><a href="#ban/${encodeURIComponent(v)}">${cocokUkuran(r.kunci).length} ban kita di ukuran ini</a></p>` : '<p>Kode belum dikenali. Contoh: 195/55R16 atau 10.00-20 16PR.</p>'; } },
  angin: { awal: '70', html: (v) => `<div class="ko" aria-live="polite"></div><label for="sa">Geser tekanan anginnya</label><input id="sa" type="range" min="60" max="140" step="2" value="${v}" data-ali="angin"><div class="rg"><span>Kurang</span><span>Anjuran</span><span>Lebih</span></div>`, isi(e, v) { const [t, s, c] = teksAngin(+v); e.querySelector('.ko').innerHTML = `${banAngin(+v)}<p class="hs2 ${c}"><b>${t}, ${v}% dari anjuran</b>${s}</p>`; } },
  pola: { awal: 'aspal', html: (v) => pil('pola', Object.entries(MEDAN).map(([k, x]) => [k, x[0]]), v, 'Medan') + '<div class="ko du" aria-live="polite"></div>', isi(e, v) { const [, p, y, n, id] = MEDAN[v], q = produk(id); e.querySelector('.ko').innerHTML = `${telapak(p)}<div><h3>${POLA[p][0]}</h3><p>${y}</p><p><b>Batasnya.</b> ${n}</p><p><a href="#produk/${id}">Contoh kita: ${q.nama}</a></p></div>`; } },
  aus: { awal: 'bahu', html: (v) => pil('aus', Object.entries(AUS).map(([k, x]) => [k, x[0]]), v, 'Bentuk aus') + '<div class="ko du" aria-live="polite"></div>', isi(e, v) { const [, s, c, k] = AUS[v]; e.querySelector('.ko').innerHTML = `${jejak(v)}<div><h3>${s}</h3><p><b>Langkah.</b> ${c}</p><p>${k}</p></div>`; } },
  posisi: { awal: 'setir', html: (v) => pil('posisi', Object.entries(POS).map(([k, x]) => [k, x[0]]), v, 'Posisi ban') + '<div class="ko" aria-live="polite"></div>', isi(e, v) { const [, a, b, c] = POS[v]; e.querySelector('.ko').innerHTML = `${truk(v)}<p>${a}</p><p><b>Pilih.</b> ${b}</p><p><b>Awasi.</b> ${c}</p>`; } },
  beban: { awal: '10000:4', html(v) { const [a, b] = v.split(':'); return `<div class="hg"><label for="sb">Muatan satu sumbu, kg<input class="f" id="sb" inputmode="numeric" data-ali="beban" value="${NF(+a)}"></label><label for="sc">Jumlah ban di sumbu itu<select class="f" id="sc" data-ali="beban"><option value="2">2 ban, tunggal</option><option value="4"${b === '4' ? ' selected' : ''}>4 ban, ganda</option></select></label></div><div class="ko" aria-live="polite"></div>`; }, nilai: (e) => `${e.querySelector('#sb').value.replace(/\D/g, '')}:${e.querySelector('#sc').value}`, isi(e, v) { const [a, b] = v.split(':').map(Number), p = a / b, i = LI.findIndex((x) => x >= p), o = e.querySelector('.ko'); o.innerHTML = !a ? '<p>Isi muatannya dulu.</p>' : i < 0 ? '<p>Beban ini di atas tabel. Tanyakan tim ban.</p>' : p < 300 ? '<p>Periksa lagi angkanya. Beban per ban terlalu kecil untuk truk.</p>' : `<p class="besar"><b>${80 + i}</b><span>load index ${b === 4 ? 'ganda, angka kedua,' : 'tunggal, angka pertama,'} paling rendah</span></p><p>${NF(a)} kg dibagi ${b} ban = <b>${NF(p)} kg per ban</b>. Index ${80 + i} memikul ${NF(LI[i])} kg pada tekanan yang ditentukan. Pakai muatan timbangan, bukan muatan di surat jalan.</p>`; } },
  jenisev: { awal: 'bev', html: (v) => pil('jenisev', Object.entries(JENIS).map(([k, x]) => [k, x[0]]), v, 'Jenis mobil') + '<div class="ko" aria-live="polite"></div>', isi(e, v) { const [, s, b] = JENIS[v]; e.querySelector('.ko').innerHTML = `<p>${s}</p><ul class="it">${ITEM.map((t, i) => `<li class="${b[i] === '1' ? 'y' : 'n'}">${ik(b[i] === '1' ? 'cek' : 'silang')}<span>${t}</span><small>${b[i] === '1' ? (i === 8 ? 'ditangani pabrikan' : 'ada') : 'tidak ada'}</small></li>`).join('')}</ul>`; } },
};
export const pasangAlat = (root) => root.querySelectorAll('[data-alat]').forEach((e) => { const a = A[e.dataset.alat]; e.innerHTML = a.html(a.awal); a.isi(e, a.awal); });
export function tekanAlat(b) { const [k, ...r] = b.dataset.al.split(':'), v = r.join(':'), e = b.closest('[data-alat]'); if (k === 'kode') e.querySelector('#s2').value = v; else b.parentNode.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', x === b)); A[k].isi(e, v); }
export function ketikAlat(i) { const e = i.closest('[data-alat]'), a = A[i.dataset.ali]; a.isi(e, a.nilai ? a.nilai(e) : i.value); }
