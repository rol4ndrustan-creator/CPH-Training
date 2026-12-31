// Jenis kembang ban per kelas kendaraan. Pengelompokan produk dilihat dari foto tapaknya; kode pabrikan tetap mengikuti brosur.
// Acuan: empat pola dasar truk (rib, lug, rib-lug, block) menurut Aptrindo di Kompas dan TruckMagz, serta kode TRA untuk ban alat berat.
// [id, nama, sebutan lapangan, ciri, kelebihan, kekurangan, cocok untuk, produk[], gambar pengganti]
export const KEMBANG = [
{ id: 'truk', t: 'Truk dan Bus', s: 'Kembang <b>halus</b> untuk aspal, kembang <b>kasar</b> untuk tanah dan batu. Untuk ban tapak tiga dan satu alur, buka Truk Tambang.', a: [
  ['rib', 'Rib Lurus', 'Kembang halus', 'Alur lurus memanjang mengelilingi ban. Pinggirnya rata.', 'Kemudi stabil, tidak bising, dingin untuk jarak jauh', 'Mudah selip di tanah dan lumpur', 'Aspal antarkota dan tol. Ban depan dan trailer', ['as868', 'as858', 'cm958', 'ah51', 'sp343', 'sp320']],
  ['zigzag', 'Rib Zig-Zag', 'Kembang cacing', 'Alur memanjang yang berkelok seperti cacing.', 'Kemudi stabil dan lebih menggigit di jalan basah daripada rib lurus', 'Tidak untuk lumpur dan batu tajam', 'Aspal dalam kota dan antarkota. Ban depan atau semua posisi', ['r8037', 'r9037', 'mr881', 'cr952', 'az601', 'ah30', 'ah35', 'dunlop-dr2', 'dunlop-rm9', 'dunlop-le', 'mrf-muscle-miler', 'apollo-xpr-hd', 'apollo-awr-hd', 'apollo-endurace-ra']],
  ['semi', 'Rib Semi-Lug', 'Kembang semi kasar', 'Alur zig-zag yang lebar di tengah dan potongan pendek di pinggir tapak.', 'Tetap stabil di aspal, tetapi masih menggigit saat masuk proyek', 'Kurang kuat jika seluruh rutenya tanah atau batu', 'Lebih sering di aspal, rutin masuk proyek. Semua posisi', ['cr926-plus', 'cm988', 'sp571', 'apollo-endurace-ma326']],
  ['riblug', 'Rib-Lug', 'Kembang campuran', 'Bagian tengah beralur memanjang, bagian pinggir berupa balok melintang yang besar.', 'Kemudi terarah dari bagian tengah, tarikan kuat dari bagian pinggir', 'Balok pinggir dapat aus tidak merata dan lebih bising', 'Rute campuran aspal, kebun, dan tanah', ['m8087', 'm9097', 'mrf-m77']],
  ['blok', 'Blok', 'Kembang tahu, kembang kasar', 'Tapaknya terbagi menjadi kotak-kotak terpisah.', 'Traksi dan pengereman kuat, tanah mudah terlepas dari celahnya', 'Lebih cepat aus dan lebih bising di aspal', 'Proyek, hauling, dan jalan rusak. Terutama ban gardan', ['ez377', 'cb981', 'dm04', 'am09']],
  ['lug', 'Lug', 'Kembang cangkul, kembang kasar', 'Balok besar melintang dari pinggir ke arah tengah, celahnya lebar dan dalam.', 'Tarikan paling kuat di tanah, tanjakan, dan batu', 'Bising, boros solar, dan mudah aus bergerigi di aspal', 'Galian, tambang, dan jalan tanah. Ban belakang, kecepatan rendah', ['cl891', 'mx882', 'apollo-minelug']],
] },
{ id: 'tambang', t: 'Truk Tambang', s: '<b>Tapak tiga</b> dan <b>satu alur</b> sedang banyak dicari tambang untuk hauling jarak pendek. Bedakan dari <b>rute</b> dan <b>kecepatannya</b>.', a: [
  ['tapaktiga', 'Tapak Tiga', 'CB972', 'Ada tiga baris balok: kiri, tengah, dan kanan. Celah antarbaloknya berkelok.', 'Traksi dan rem kuat di tanah dan kerikil. Batas kecepatannya lebih tinggi', 'Tidak untuk jarak jauh di aspal', 'Rute campuran: tambang atau proyek, lalu lewat aspal pendek', ['cb972']],
  ['satualur', 'Satu Alur', 'CB332', 'Satu balok lebar melintang dari pinggir ke pinggir. Celahnya berbentuk gelombang.', 'Menggigit kuat dan tidak mudah amblas di medan berat', 'Cepat panas jika dipacu di aspal', 'Seluruh kerja di dalam tambang, kecepatan rendah, muatan penuh', ['cb332']],
] },
{ id: 'alat', t: 'Alat Berat', s: 'Lihat bentuk tapaknya, lalu cocokkan kodenya. Huruf menunjukkan jenis alat, angka menunjukkan ketebalan kembang.', a: [
  ['rocklug', 'Lug Batu', 'Kembang kasar', 'Balok besar melintang dengan celah yang dalam.', 'Tarikan kuat dan tahan sayatan batu', 'Getaran lebih terasa di jalan keras', 'Loader, dozer, dan dump truck di quarry dan tambang', ['cl728', 'ms301', 'ms305', 'ms306-plus', 'ms419']],
  ['rockblok', 'Blok Batu', 'Kembang tahu', 'Kotak-kotak tebal yang rapat di seluruh tapak.', 'Tapak lebih rata, stabil, dan getarannya lebih kecil', 'Tarikan di lumpur dalam tidak sekuat lug', 'Loader, grader, dan dump truck articulated', ['cb760', 'cb771', 'ms330', 'ms405']],
  ['traksi', 'Traksi R-4', 'Kembang cangkul', 'Balok miring yang membentuk huruf V dengan celah sangat lebar.', 'Lumpur mudah terbuang', 'Cepat aus di jalan keras', 'Grader dan telehandler di tanah lunak', ['ms905']],
  ['berlian', 'Compactor R-3', 'Kembang segi enam', 'Kotak dangkal yang rapat dan merata.', 'Permukaan tanah tidak rusak dan tekanannya merata', 'Bukan untuk lumpur dalam', 'Compactor (vibro) pada pekerjaan perataan tanah', ['ms938']],
  ['licin', 'Licin (kode S)', 'Ban polos', 'Tapak tanpa kembang, sangat tebal. Contoh kode: L-5S.', 'Karet yang menapak paling banyak sehingga tahan sayatan', 'Hampir tidak ada traksi di tanah basah', 'Loader di tambang bawah tanah dan area batu tajam', [], 'polos'],
] },
{ id: 'lv', t: 'LV dan Double Cabin', s: 'Ban LV, SUV, dan double cabin dibedakan menjadi HT, AT, dan MT. Jangan dibandingkan dengan kembang ban truk.', a: [
  ['ht', 'HT (Highway Terrain)', 'Kembang halus', 'Alur memanjang dengan potongan kecil yang rapat.', 'Nyaman, senyap, dan lebih hemat BBM', 'Tidak untuk tanah basah dan lumpur', 'Hampir seluruh pemakaian di aspal', ['dynapro-hpx', 'laufenn-ld01'], 'ht'],
  ['at', 'AT (All Terrain)', 'Kembang semi kasar', 'Kotak sedang dengan celah yang tidak terlalu lebar.', 'Dapat dipakai di aspal dan jalan tanah', 'Lebih bising daripada HT, kalah dari MT di lumpur dalam', 'Mobil operasional yang masuk site, tetapi tetap sering di aspal', ['dynapro-at2-xtreme-rf12', 'grandtrek-at5', 'laufenn-lc01']],
  ['mt', 'MT (Mud Terrain)', 'Kembang kasar, ban pacul', 'Kotak besar dengan celah lebar sampai ke dinding ban.', 'Kuat di lumpur, tanah lunak, dan batu', 'Bising, boros, dan lebih licin di aspal basah', 'LV tambang yang setiap hari masuk lumpur', ['dynapro-mt2-rt05', 'dynapro-mt-rt03', 'grandtrek-mt2']],
  ['van', 'Van dan Pickup', 'Kembang halus niaga', 'Alur memanjang dengan badan ban yang lebih kuat (kode C, LT, atau PR).', 'Kuat menahan muatan dan awet di aspal', 'Tidak untuk jalan berlumpur', 'Mobil antar barang, minibus, dan pickup toko', ['vantra-lt-ra18', 'sp-lt-5', 'laufenn-lv01']],
] },
{ id: 'mobil', t: 'Mobil Penumpang', s: 'Untuk mobil penumpang, yang perlu diperhatikan adalah arah dan sisi pemasangannya.', a: [
  ['simetris', 'Simetris', 'Kembang biasa', 'Bentuk sisi kiri dan kanan tapak sama.', 'Dapat dirotasi ke semua posisi', 'Kemampuannya di tikungan dan jalan basah umumnya standar', 'Mobil harian', [], 'simetris'],
  ['asimetris', 'Asimetris', 'Kembang beda sisi', 'Bentuk sisi luar dan sisi dalam berbeda. Ada tulisan OUTSIDE dan INSIDE di dinding ban.', 'Sisi luar untuk menikung, sisi dalam untuk membuang air', 'Salah pasang jika sisi OUTSIDE berada di dalam', 'Sedan, MPV, dan SUV perkotaan', [], 'asimetris'],
  ['searah', 'Searah', 'Kembang panah', 'Alur berbentuk V. Ada tanda panah atau tulisan ROTATION di dinding ban.', 'Air cepat terbuang ke samping', 'Rotasi hanya depan ke belakang pada sisi yang sama, kecuali ban dilepas dari velg', 'Mobil yang mengutamakan pengendalian di jalan basah', [], 'searah'],
] },
];
// Kode angka ban alat berat (TRA). Persentase adalah tebal kembang dibandingkan kembang standar.
export const KODETRA = [['2', 'Traksi', '100%'], ['3', 'Batu, standar', '100%'], ['4', 'Batu, dalam', '150%'], ['5', 'Batu, sangat dalam', '250%']];
export const POLA = Object.fromEntries(KEMBANG.flatMap((g) => g.a.flatMap((x) => x[7].map((p) => [p, g.id === 'tambang' ? x[1].toLowerCase() : `${x[1]} (${x[2].toLowerCase().split(',')[0]})`]))));
// Perbandingan dua ban tambang. Sumber: laman CB972 dan CB332 Westlake/ZC Rubber, dicek 31 Desember 2026 dari kutipan pencarian. Tebal CB972 diubah dari 1/32 inci ke mm.
export const BEDATAMBANG = [['Yang dibandingkan', 'CB972 (tapak tiga)', 'CB332 (satu alur)'], [
  ['Rute', 'Campuran: tanah, kerikil, lalu aspal pendek', 'Seluruhnya di dalam tambang'],
  ['Batas kecepatan', 'F, 80 km/jam. Khusus 12.00R24: C, 60 km/jam', 'D, 65 km/jam. Versi beban tinggi dan 12.00R24: C, 60 km/jam'],
  ['Medan', 'Tanah, kerikil, dan tanjakan', 'Medan berat, batu, dan tanah gembur'],
  ['Tebal kembang 10.00R20', 'Sekitar 24 mm', '23,5 mm'],
  ['Tebal kembang 12.00R20', 'Sekitar 25 mm', '25,5 mm'],
  ['Karet', 'Tahan gompal dan tercabik', 'Tahan gompal dan tercabik'],
]];
