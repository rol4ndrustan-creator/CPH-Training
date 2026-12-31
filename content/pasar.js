// Pasar Sulawesi. Angka dari BPS, GAIKINDO lewat media, dan rilis dealer. Diperiksa 30 Desember 2026.
export const CEK = '2026-12-30';
export const PROV = [['Sulawesi Selatan', 660750, 249085, 6123, 4719350], ['Sulawesi Tenggara', 205394, 57324, 496, 1073231], ['Sulawesi Utara', 174059, 81259, 1704, 1005472], ['Sulawesi Tengah', 127088, 67817, 1214, 1470064], ['Gorontalo', 44716, 33928, 390, 522293], ['Sulawesi Barat', 30776, 20050, 103, 446477]];
export const SBPS = ['BPS, kendaraan terdaftar 2025 (angka sementara)', 'https://www.bps.go.id/en/statistics-table/3/VjJ3NGRGa3dkRk5MTlU1bVNFOTVVbmQyVURSTVFUMDkjMw==/jumlah-kendaraan-bermotor-menurut-provinsi-dan-jenis-kendaraan--unit---2023.html'];
// [nama, id mobil, unit 2025, unit Agu 2026, prioritas, alasan]
export const TOP = [
  ['Toyota Rush', 'rush', 29805, 1880, 'A', 'Terjual 2.509 unit di Sulawesi sampai Juli 2026'],
  ['Toyota Innova', 'innova-reborn', 61164, 3504, 'A', 'Terlaris nomor 1 nasional pada 2025. Reborn banyak dicari di program tukar tambah'],
  ['Toyota Avanza', 'avanza', 40148, 3442, 'A', 'Paling banyak masuk program tukar tambah Kalla Toyota'],
  ['Toyota Calya', 'calya', 31378, 3001, 'A', 'Terjual 411 unit di Kalla Toyota pada Januari 2026'],
  ['Toyota Hilux', 'hilux', null, null, 'A', 'Tipe 4x4 terjual 850 unit pada semester 1, pangsa pasar 83,9%'],
  ['Toyota Agya', 'agya', null, 1412, 'A', 'Terjual lebih dari 1.500 unit di Sulawesi sampai Juli'],
  ['Toyota Veloz', 'veloz', null, 2267, 'A', 'Banyak dicari di program tukar tambah. Tipe hybrid menjadi andalan dealer'],
  ['Toyota Hilux Rangga', 'rangga', null, null, 'A', 'Terjual 475 unit di Sulawesi sampai Juli'],
  ['Daihatsu Gran Max', 'granmax', 40761, 6662, 'B', 'Mobil usaha terlaris. Angka 2025 hanya mencakup tipe pickup'],
  ['Suzuki Carry pickup', 'carry', 28461, 3372, 'B', 'Banyak dipakai pedagang dan usaha kecil'],
  ['Mitsubishi L300', 'l300', 12410, 1177, 'B', 'Mengangkut muatan setiap hari sehingga ban dan aki cepat habis'],
  ['Isuzu Traga', 'rangga', null, 1182, 'B', 'Pickup kelas menengah untuk mengantar barang'],
  ['Daihatsu Sigra', 'sigra', 34452, 2746, 'B', 'Ukuran ban sama dengan Calya'],
  ['Honda Brio', 'brio', 33233, 1670, 'B', 'Mobil pertama bagi banyak anak muda'],
  ['Mitsubishi Xpander', 'xpander', null, 1610, 'B', 'MPV untuk keluarga'],
  ['Daihatsu Terios', 'rush', null, 1650, 'B', 'Model kembar Toyota Rush'],
  ['Toyota Fortuner', 'fortuner', 13219, null, 'B', 'Banyak dipakai pemilik usaha'],
  ['Daihatsu Ayla', 'agya', 10750, 1013, 'B', 'Model kembar Toyota Agya'],
  ['Honda HR-V', 'hrv', 11852, null, 'B', 'Ukuran bannya tersedia di Ventus Prime4'],
  ['Suzuki Fronx', 'fronx', 12314, 939, 'B', 'Model baru, umumnya belum waktunya ganti ban'],
  ['Hyundai Stargazer', 'stargazer', null, 1136, 'B', 'Ukuran bannya tersedia di Ventus Prime4'],
  ['Mitsubishi Destinator', 'xforce', null, 801, 'B', 'Model baru dengan ukuran ban 225/55R18'],
  ['BYD Atto 1', 'atto1', 22582, 5560, 'C', 'Mobil listrik terlaris 2026'],
  ['Jaecoo J5 EV', 'j5', null, 3214, 'C', 'Mobil listrik terlaris nomor 2 pada 2026'],
  ['BYD M6', 'm6', 10682, 1840, 'C', 'MPV listrik, cocok untuk rental'],
  ['Chery Q', 'cheryq', null, null, 'C', 'Terjual 4.644 unit, terlaris nomor 1 pada November 2026'],
];
export const SUMBER = [SBPS, ['GAIKINDO, 20 terlaris Agustus 2026', 'https://www.gaikindo.or.id/mobil-terlaris-agustus-2026-penjualan-daihatsu-gran-max-teatas-byd-atto-1-melesat/'], ['detikOto, 20 terlaris 2025', 'https://oto.detik.com/mobil/d-8305463/20-mobil-terlaris-di-indonesia-2025-kijang-innova-nggak-ada-lawan'], ['Berita Pedoman, Kalla Toyota sampai Juli', 'https://beritapedoman.com/2026/08/12/kalla-toyota-kembali-rajai-pasar-otomotif-di-sulawesi-bukukan-pertumbuhan-114-persen/'], ['Klik Sulteng, Hilux', 'https://kliksulteng.id/2026/07/26/toyota-hadirkan-new-hilux-mesin-1gd-lebih-tangguh-kuasai-market-share-839-persen-di-wilayah-kalla-toyota/'], ['Lajur, tukar tambah', 'https://www.lajur.co/tukar-tambah-mobil-bekas-brand-toyota-di-sulawesi-melonjak-signifikan-ini-varian-mobil-paling-laris'], ['Mobil Toyota Makassar, Januari 2026', 'https://mobiltoyotamakassar.id/toyota-rush-dan-calya-terlaris-di-dealer-kalla-toyota-awal-2026/'], ['Deepend, pasar Makassar', 'https://deepend.id/2026/10/19/pasar-makassar-menjanjikan-penjualan-mobilnya-tembus-20-000-unit/'], ['GAC PSports, daftar per varian (L300)', 'https://gacpsports.com/posts/20-mobil-terlaris-di-indonesia-agustus-2026-siapa-nomor-satu-2961534/'], ['Moladin, Agustus 2026', 'https://moladin.com/news/mobil-terlaris-agustus-2026/']];
// Wawasan: s = segmen (umum, b2b, b2c). f fakta, a tindakan, h link
export const WAWASAN = [
  { s: 'umum', t: 'Sebaran Kendaraan di Enam Provinsi Sulawesi', f: 'Lebih dari separuh mobil di Sulawesi terdaftar di Sulsel, disusul Sultra dan Sulut. Untuk truk, Sulut menempati urutan kedua dengan 81 ribu unit.', a: 'Susun rencana kunjungan per provinsi. Utamakan mobil pribadi di Makassar serta truk di Makassar dan Manado.', h: ['kabar/toyota-sulawesi', 'Kabar Toyota Sulawesi'] },
  { s: 'umum', t: 'Peluang dari Mobil yang Sudah Lama Beroperasi', f: 'Sampai Juli 2026, terdapat sekitar 20 ribu mobil baru di Sulsel. Jumlah mobil yang sudah terdaftar mencapai 660 ribu unit.', a: 'Kebutuhan ganti ban, aki, dan oli umumnya datang dari mobil yang sudah lama dipakai. Karena itu, kunjungi juga bengkel dan toko, tidak hanya dealer.', h: ['mobil', 'Cari Berdasarkan Mobil'] },
  { s: 'b2b', t: 'Hilux sebagai Awal Kerja Sama dengan Tambang', f: 'Menurut Kalla Toyota, pangsa pasar Hilux 4x4 di kelasnya mencapai 83 sampai 87% di Sulteng dan Sultra.', a: 'Tawarkan ban untuk double cabin (LV) terlebih dahulu. Setelah itu, minta izin memeriksa dump truck dan excavator di lokasi yang sama.', h: ['skenario/double-cabin', 'Latihan Double Cabin'] },
  { s: 'b2b', t: 'Dampak Aturan ODOL dan B50 bagi Pemilik Truk', f: 'BPS mencatat sekitar 509 ribu truk di enam provinsi. Kedua aturan nasional ini berlaku untuk semua truk tersebut.', a: 'Dalam satu kunjungan, periksa tekanan angin, sisa kembang ban, separator solar, dan aki 24V.', h: ['kabar/odol-2027', 'Kabar ODOL'] },
  { s: 'b2b', t: 'Peluang dan Risiko di Tambang Nikel', f: 'Kuota bijih nikel direncanakan turun lagi pada 2027. Menurut laporan lama, jumlah truk buatan China di Morowali sangat banyak.', a: 'Tanyakan RKAB, jam kerja unit, dan cara pembayaran sebelum menawarkan titip stok.', h: ['kabar/nikel-rkab', 'Kabar Kuota Nikel'] },
  { s: 'b2b', t: 'Model Mobil yang Banyak Dipakai Kantor dan Rental', f: 'Armada kantor dan rental banyak memakai Innova, Avanza, dan Hilux.', a: 'Siapkan tabel per nomor polisi yang memuat ukuran ban, tanggal pemasangan aki, dan jenis oli. Tabel ini memudahkan pelanggan memberikan persetujuan.', h: ['mobil1-5', 'Modul Menjual ke Dua Pasar'] },
  { s: 'b2c', t: 'Tiga Ukuran Ban untuk Mobil Harga Terjangkau', f: 'Ukuran 175/65R14 dipakai Calya, Sigra, Ayla 1.2, dan Brio Satya. Banyak dari mobil tersebut juga memakai aki NS40ZL.', a: 'Hafalkan ukuran 175/65R14, 185/65R15, dan 195/60R16. Pastikan toko mitra memiliki stok aki NS40ZL.', h: ['mobil/calya', 'Lihat Data Calya'] },
  { s: 'b2c', t: 'Kebutuhan Pemeriksaan pada Mobil Bekas', f: 'Avanza, Calya, Veloz, dan Innova Reborn paling banyak dicari di program tukar tambah. Peminatnya bertambah di Sulbar, Sultra, dan Sulteng.', a: 'Tawarkan kerja sama kepada showroom mobil bekas berupa paket pemeriksaan ban, pemeriksaan aki, dan ganti oli untuk pemilik baru.', h: ['skenario/mobil-bekas', 'Latihan Mobil Bekas'] },
  { s: 'b2c', t: 'Persiapan Melayani Mobil Listrik di Makassar', f: 'Terdapat 3.441 kendaraan listrik di Sulsel, Sultra, dan Sulbar per Oktober 2026. BYD menyebut jumlah penggunanya di Sulawesi lebih dari 1.100 orang.', a: 'Siapkan satu atau dua toko mitra untuk melayani ukuran ban EV. Pesan barang sesuai permintaan dan hindari penumpukan stok.', h: ['ev', 'Buka Halaman EV'] },
  { s: 'b2c', t: 'Menghadapi Pembeli yang Membandingkan Harga Online', f: 'Hal ini merupakan pengamatan umum, bukan data survei. Tanyakan kepada toko mitra seberapa sering situasi ini terjadi.', a: 'Ajak pembeli membandingkan ukuran, kode beban (load index), tahun produksi, ongkos pasang, dan pihak yang mengurus klaim.', h: ['skenario/ban-online', 'Latihan Harga Online'] },
];
