// Produk aki, kode aki, dan kecocokan unit. Sumber: halaman GS Astra dan Incoe (cuplikan pencarian, Des 2026). Belum dicek tim teknis.
const S = (cat, brand) => (x) => ({ cat, brand, sizes: [], apps: [], feat: [], spec: {}, img: 'p-aki3d', ...x });
const gs = S('aki', 'gs-astra'), inc = S('aki', 'incoe');
export const GRUPAKI = { basah: 'Premium (basah)', hybrid: 'Hybrid', mf: 'Bebas perawatan (MF)' };
export const AKI = [
  gs({ id: 'gs-premium', n: 'Premium', group: 'basah', label: 'Aki basah untuk semua jenis mobil', spec: { Plat: 'Timbal antimon', Dikirim: 'Dry charged, diisi air zuur sebelum dipakai' }, sizes: ['95E41R/L', '115F51R', '145G51', '190H52R'] }),
  gs({ id: 'gs-hybrid', n: 'Hybrid', group: 'hybrid', label: 'Gabungan dua teknologi plat', spec: { Plat: 'Kombinasi, rincian tanyakan prinsipal' }, sizes: ['NS40ZL', 'NS60', 'N50', 'N70'] }),
  gs({ id: 'gs-mf', n: 'Maintenance Free', group: 'mf', label: 'Bebas perawatan, dari mobil kecil sampai alat berat', spec: { Plat: 'Timbal kalsium', N120: '120 Ah, CCA 820 A', N150: '150 Ah, CCA 1.000 A', N200: '200 Ah, CCA 1.100 A' }, sizes: ['NS40ZL', 'NS60', 'N50', 'N70', 'N120', 'N150', 'N200'] }),
  inc({ id: 'incoe-premium', n: 'Premium', group: 'basah', label: 'Aki basah, tersedia ukuran heavy duty', spec: { NS40ZL: '35 Ah', N70: '70 Ah', N100: '100 Ah' }, sizes: ['NS40ZL', 'N50Z', 'N70', 'N100', 'N200'] }),
  inc({ id: 'incoe-gold', n: 'Hybrid (Gold)', group: 'hybrid', label: 'Lini tengah Incoe', spec: { NS70: '65 Ah', 'NX110-5L': '68 Ah' }, sizes: ['NS60L(S)', 'NS70', 'NX110-5L', 'NX120-7L'] }),
  inc({ id: 'incoe-mf', n: 'Maintenance Free', group: 'mf', label: 'Bebas perawatan untuk mobil penumpang', spec: { 'NS40ZL(S)': '35 Ah', 'NS60(S)': '45 Ah', '55D23L': '60 Ah' }, sizes: ['NS40ZL(S)', 'NS60(S)', '55D23L'] }),
];
const cocok = 'Cocokkan ukuran dudukan, posisi terminal, dan Ah dengan aki lama.';
export const INFOAKI = {
  'gs-premium': { i: 'Aki basah yang airnya bisa diperiksa dan ditambah.', m: [['Air bisa ditambah', 'Cocok untuk bengkel yang rajin merawat'], ['Pilihan ukuran luas', 'Sampai kelas truk besar'], ['Harga awal lebih ringan', 'Bandingkan dengan daftar harga CPH']], c: 'Armada yang punya mekanik dan jadwal cek mingguan. Merawatnya mudah, asalkan memang dikerjakan.', t: ['Siapa yang mengecek air aki, tiap berapa minggu?', 'Unitnya 12V atau 24V?', 'Aki lama bertahan berapa bulan?'], k: '“Kalau mekanik Bapak rutin cek air tiap minggu, aki basah ini pilihan yang masuk akal. Kalau tidak sempat, lebih baik yang MF.”', o: ['“Katanya dry charged itu aki kering?”', 'Bukan. Dry charged artinya dikirim tanpa cairan dan diisi sebelum dipakai. Yang biasa disebut aki kering adalah tipe MF.'], h: cocok + ' Tambah hanya dengan air suling, jangan air zuur.', p: ['gs-mf', 'gs-hybrid'] },
  'gs-hybrid': { i: 'Pilihan tengah antara aki basah dan bebas perawatan.', m: [['Perawatan lebih ringan', 'Air tetap bisa diperiksa'], ['Ukuran umum', 'NS40ZL sampai N70']], c: 'Pemilik mobil atau armada kecil yang ingin lebih praktis tetapi masih ingin bisa melihat air akinya.', t: ['Mobil dipakai harian atau sering parkir?', 'Pernah pakai MF?'], k: '“Ini jalan tengahnya, Bu. Tidak serepot aki basah, dan airnya masih bisa dilihat.”', o: ['“Ini untuk mobil hybrid ya?”', 'Bukan. Hybrid di sini nama teknologi platnya. Mobil hybrid punya aki 12V dengan syarat sendiri, ikuti manualnya.'], h: cocok, p: ['gs-mf', 'gs-premium'] },
  'gs-mf': { i: 'Aki tertutup. Tidak perlu tambah air dalam pemakaian normal.', m: [['Tidak perlu tambah air', 'Cocok untuk unit yang jarang dicek'], ['Ada ukuran besar', 'N120, N150, dan N200 untuk truk dan alat berat'], ['CCA tertulis', 'Mudah dibandingkan untuk start mesin besar']], c: 'Alat berat di site, truk jarak jauh, bus, dan pemilik mobil yang tidak mau repot.', t: ['Unit apa dan 12V atau 24V?', 'Terminal pernah berkerak atau air sering kering?', 'Banyak aksesori yang menyala saat mesin mati?'], k: '“Di site jarang ada yang sempat cek air aki, Pak. Dengan MF, satu pekerjaan hilang dari daftar mekanik Bapak.”', o: ['“MF lebih mahal.”', 'Tanyakan berapa kali unit gagal start dan berapa lama menunggu jumper. Bandingkan dengan selisih harganya.'], h: cocok + ' MF tetap bisa tekor bila pengisian atau kelistrikan bermasalah.', p: ['mobil-delvac-modern-15w-40-super-defense', 'gs-premium'] },
  'incoe-premium': { i: 'Aki basah Incoe untuk mobil sampai heavy duty.', m: [['Lini heavy duty', 'Ada ukuran N200'], ['Air bisa diperiksa', 'Cocok untuk bengkel sendiri'], ['Merek dari Astra Otoparts', 'Dibuat PT Century Batteries Indonesia']], c: 'L300, truk ringan, excavator kelas 20 ton, dan armada dengan mekanik tetap.', t: ['Unit apa dan tahun berapa?', 'Ada mekanik tetap?', 'Boleh foto label aki lama?'], k: '“Boleh saya foto label aki lamanya, Pak? Saya cocokkan tipenya dulu supaya tidak bolak-balik.”', o: ['“Sama saja dengan merek lain.”', 'Bandingkan tipe dan Ah yang sama, lalu hitung berapa bulan aki lama bertahan.'], h: cocok + ' Aki deep cycle dengan nama N200T bukan untuk start mesin.', p: ['incoe-mf', 'incoe-gold'] },
  'incoe-gold': { i: 'Lini tengah Incoe. Di label tertulis Gold.', m: [['Ukuran untuk diesel', 'NX110-5L dan NX120-7L tercantum untuk Innova diesel dan Triton lama'], ['Perawatan lebih ringan', 'Tetap periksa batas air']], c: 'Pemilik Innova, Fortuner, dan Triton diesel, serta truk ringan.', t: ['Diesel atau bensin?', 'Tahun berapa?'], k: '“Diesel butuh tarikan starter lebih besar, Pak. Jadi ukurannya jangan diturunkan hanya karena muat.”', o: ['“Di brosur tertulis Hybrid, di aki tertulis Gold.”', 'Nama Hybrid dipakai di katalog kita, Gold di situs Incoe. Saya pastikan ke prinsipal sebelum barang dikirim.'], h: cocok + ' Kesamaan Gold dan Hybrid masih perlu dipastikan ke prinsipal.', p: ['incoe-mf', 'incoe-premium'] },
  'incoe-mf': { i: 'Bebas perawatan untuk mobil penumpang.', m: [['Tidak perlu tambah air', 'Praktis untuk pemilik mobil'], ['Ukuran mobil terlaris', 'NS40ZL, NS60, 55D23L']], c: 'LCGC, MPV, dan mobil kantor yang jarang dibuka kap mesinnya.', t: ['Mobil apa dan tahun berapa?', 'Sering parkir lebih dari seminggu?', 'Pakai dashcam atau alarm tambahan?'], k: '“Kalau mobilnya sering parkir lama, saya cek dulu pengisiannya, Bu. Aki baru juga akan tekor kalau ada arus yang bocor.”', o: ['“Aki kering tidak bisa disetrum kan?”', 'Bisa diisi ulang dengan alat pengisi yang sesuai. Kalau sudah rusak, ganti.'], h: cocok + ' Mobil start-stop butuh aki EFB atau AGM sesuai bawaannya.', p: ['car-super-aiop', 'incoe-gold'] },
};
// tipe, kode JIS baru, Ah, ukuran mm (p x l x t kotak), unit yang disebut sumber, asal data
export const TIPEAKI = [
  { k: 'NS40ZL', j: '36B20L', ah: 35, mm: '197 x 129 x 203', u: 'Avanza, Calya, Agya, Sigra, Ayla, Brio', s: 'toko', p: ['gs-hybrid', 'gs-mf', 'incoe-premium', 'incoe-mf'] },
  { k: 'NS60', ah: 45, mm: '236 x 127 x 201', u: 'Ertiga dan Xpander di sebagian daftar', s: 'toko', p: ['gs-hybrid', 'gs-mf', 'incoe-gold', 'incoe-mf'] },
  { k: '55D23L', ah: 60, mm: '232 x 173 x 204', u: 'Innova bensin, Fortuner bensin (daftar lama)', s: 'pabrikan', p: ['incoe-mf'] },
  { k: 'NS70', j: '65D26', ah: 65, u: 'Fuso FM517, FN527', s: 'pabrikan', p: ['incoe-gold'] },
  { k: 'N50Z', u: 'Hino Dutro, Colt Diesel FE, Fuso FM517', s: 'pabrikan', p: ['incoe-premium'] },
  { k: 'NX110-5L', ah: 68, u: 'Innova diesel, Fortuner diesel, Triton (daftar lama)', s: 'pabrikan', p: ['incoe-gold'] },
  { k: 'N70', ah: 70, mm: '306 x 173 x 204', u: 'Mitsubishi L300 diesel', s: 'pabrikan', p: ['gs-hybrid', 'gs-mf', 'incoe-premium'] },
  { k: 'N100', j: '95E41', ah: 100, mm: '410 x 176 x 213', u: 'Excavator PC200 (sumber lain menyebut N70)', s: 'pabrikan', p: ['gs-premium', 'incoe-premium'] },
  { k: 'N120', j: '115F51', ah: 120, u: 'Truk Fuso, bus Hino', s: 'pabrikan', p: ['gs-mf', 'gs-premium'] },
  { k: 'N150', j: '145G51', ah: 150, u: 'Truk tambang, PC300, PC400, bus Volvo', s: 'pabrikan', p: ['gs-mf', 'gs-premium'] },
  { k: 'N200', j: '190H52', ah: 200, u: 'HD465, HD785, genset 6 sampai 10 kW', s: 'pabrikan', p: ['gs-mf', 'gs-premium', 'incoe-premium'] },
];
const LEBAR = { B: '127 sampai 129', D: 173, E: 176, F: 182, G: 222 };
const rapi = (s) => s.toUpperCase().replace(/[\s()]/g, '');
export function bacaAki(v) {
  const s = rapi(v || ''); let m; const out = [];
  if ((m = s.match(/^(\d{2,3})([A-H])(\d{2})([LR])?/))) {
    out.push([m[1], 'Indeks kinerja', 'Bukan Ah. Lebih besar, lebih kuat untuk ukuran yang sama'], [m[2], 'Kelas lebar', LEBAR[m[2]] ? `Lebar kotak sekitar ${LEBAR[m[2]]} mm` : 'Ukur langsung'], [m[3], 'Panjang', `Sekitar ${m[3]} cm`]);
    if (m[4]) out.push([m[4], 'Sisi terminal', 'L dan R tidak bisa ditukar']);
    return { out, t: TIPEAKI.find((x) => rapi(x.k).startsWith(m[0]) || (x.j && rapi(x.j).replace(/[LR]$/, '') === m[0].replace(/[LR]$/, ''))) };
  }
  if ((m = s.match(/^(N[SX]?\d{2,3}(?:-\d)?)(Z)?([LR])?S?(?:MF)?$/))) {
    const t = TIPEAKI.find((x) => rapi(x.k) === s.replace(/(MF|S)$/, '')) || TIPEAKI.find((x) => rapi(x.k).replace(/[LR]$/, '') === m[1] + (m[2] || '')) || TIPEAKI.find((x) => rapi(x.k).replace(/Z?[LR]?$/, '') === m[1] && !m[2]);
    out.push([m[1] + (m[2] || ''), 'Kode lama Jepang', 'Nama ukuran. Angkanya tidak selalu sama dengan Ah']); if (m[3]) out.push([m[3], 'Sisi terminal', 'L dan R tidak bisa ditukar']);
    return { out, t };
  }
  if ((m = s.match(/^5(\d{2})-?(\d{2,3})$/))) return { out: [['5' + m[1], 'Kode DIN', `Sekitar ${m[1]} Ah`], [m[2], 'Nomor varian', 'Bukan CCA. Lihat label']], t: null };
  return null;
}
