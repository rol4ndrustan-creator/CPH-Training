// Pasar Sulawesi. Angka dari BPS, GAIKINDO lewat media, dan rilis dealer. Diperiksa 30 Desember 2026.
export const CEK = '2026-12-30';
export const PROV = [['Sulawesi Selatan', 660750, 249085, 6123, 4719350], ['Sulawesi Tenggara', 205394, 57324, 496, 1073231], ['Sulawesi Utara', 174059, 81259, 1704, 1005472], ['Sulawesi Tengah', 127088, 67817, 1214, 1470064], ['Gorontalo', 44716, 33928, 390, 522293], ['Sulawesi Barat', 30776, 20050, 103, 446477]];
export const SBPS = ['BPS, kendaraan terdaftar 2025 (angka sementara)', 'https://www.bps.go.id/en/statistics-table/3/VjJ3NGRGa3dkRk5MTlU1bVNFOTVVbmQyVURSTVFUMDkjMw==/jumlah-kendaraan-bermotor-menurut-provinsi-dan-jenis-kendaraan--unit---2023.html'];
// [nama, id mobil, unit 2025, unit Agu 2026, prioritas, alasan]
export const TOP = [
  ['Toyota Rush', 'rush', 29805, 1880, 'A', '2.509 unit di Sulawesi sampai Juli 2026'],
  ['Toyota Innova', 'innova-reborn', 61164, 3504, 'A', 'Nomor 1 nasional 2025. Reborn laris di tukar tambah'],
  ['Toyota Avanza', 'avanza', 40148, 3442, 'A', 'Paling banyak masuk tukar tambah Kalla Toyota'],
  ['Toyota Calya', 'calya', 31378, 3001, 'A', '411 unit di Kalla Toyota pada Januari 2026'],
  ['Toyota Hilux', 'hilux', null, null, 'A', '4x4: 850 unit di semester 1, pangsa 83,9%'],
  ['Toyota Agya', 'agya', null, 1412, 'A', 'Lebih dari 1.500 unit di Sulawesi sampai Juli'],
  ['Toyota Veloz', 'veloz', null, 2267, 'A', 'Laris di tukar tambah, hybrid jadi andalan dealer'],
  ['Toyota Hilux Rangga', 'rangga', null, null, 'A', '475 unit di Sulawesi sampai Juli'],
  ['Daihatsu Gran Max', 'granmax', 40761, 6662, 'B', 'Niaga terlaris. Angka 2025 hanya pickup'],
  ['Suzuki Carry pickup', 'carry', 28461, 3372, 'B', 'Pedagang dan usaha kecil'],
  ['Mitsubishi L300', 'l300', 12410, 1177, 'B', 'Muatan harian, ban dan aki cepat habis'],
  ['Isuzu Traga', 'rangga', null, 1182, 'B', 'Pickup medium untuk distribusi'],
  ['Daihatsu Sigra', 'sigra', 34452, 2746, 'B', 'Ukuran sama dengan Calya'],
  ['Honda Brio', 'brio', 33233, 1670, 'B', 'Mobil pertama anak muda'],
  ['Mitsubishi Xpander', 'xpander', null, 1610, 'B', 'MPV keluarga'],
  ['Daihatsu Terios', 'rush', null, 1650, 'B', 'Kembaran Rush'],
  ['Toyota Fortuner', 'fortuner', 13219, null, 'B', 'Mobil pemilik usaha'],
  ['Daihatsu Ayla', 'agya', 10750, 1013, 'B', 'Kembaran Agya'],
  ['Honda HR-V', 'hrv', 11852, null, 'B', 'Ukuran ada di Ventus Prime4'],
  ['Suzuki Fronx', 'fronx', 12314, 939, 'B', 'Masih baru, ban pengganti menyusul'],
  ['Hyundai Stargazer', 'stargazer', null, 1136, 'B', 'Ukuran ada di Ventus Prime4'],
  ['Mitsubishi Destinator', 'xforce', null, 801, 'B', 'Model baru, 225/55R18'],
  ['BYD Atto 1', 'atto1', 22582, 5560, 'C', 'EV terlaris 2026'],
  ['Jaecoo J5 EV', 'j5', null, 3214, 'C', 'EV nomor 2 di 2026'],
  ['BYD M6', 'm6', 10682, 1840, 'C', 'MPV listrik, cocok untuk rental'],
  ['Chery Q', 'cheryq', null, null, 'C', '4.644 unit, nomor 1 pada November 2026'],
];
export const SUMBER = [SBPS, ['GAIKINDO, 20 terlaris Agustus 2026', 'https://www.gaikindo.or.id/mobil-terlaris-agustus-2026-penjualan-daihatsu-gran-max-teatas-byd-atto-1-melesat/'], ['detikOto, 20 terlaris 2025', 'https://oto.detik.com/mobil/d-8305463/20-mobil-terlaris-di-indonesia-2025-kijang-innova-nggak-ada-lawan'], ['Berita Pedoman, Kalla Toyota sampai Juli', 'https://beritapedoman.com/2026/08/12/kalla-toyota-kembali-rajai-pasar-otomotif-di-sulawesi-bukukan-pertumbuhan-114-persen/'], ['Klik Sulteng, Hilux', 'https://kliksulteng.id/2026/07/26/toyota-hadirkan-new-hilux-mesin-1gd-lebih-tangguh-kuasai-market-share-839-persen-di-wilayah-kalla-toyota/'], ['Lajur, tukar tambah', 'https://www.lajur.co/tukar-tambah-mobil-bekas-brand-toyota-di-sulawesi-melonjak-signifikan-ini-varian-mobil-paling-laris'], ['Mobil Toyota Makassar, Januari 2026', 'https://mobiltoyotamakassar.id/toyota-rush-dan-calya-terlaris-di-dealer-kalla-toyota-awal-2026/'], ['Deepend, pasar Makassar', 'https://deepend.id/2026/10/19/pasar-makassar-menjanjikan-penjualan-mobilnya-tembus-20-000-unit/'], ['GAC PSports, daftar per varian (L300)', 'https://gacpsports.com/posts/20-mobil-terlaris-di-indonesia-agustus-2026-siapa-nomor-satu-2961534/'], ['Moladin, Agustus 2026', 'https://moladin.com/news/mobil-terlaris-agustus-2026/']];
// Wawasan: s = segmen (umum, b2b, b2c). f fakta, a tindakan, h link
export const WAWASAN = [
  { s: 'umum', t: 'Sulsel Pusatnya, Lalu Sultra dan Sulut', f: 'Lebih dari separuh mobil Sulawesi terdaftar di Sulsel. Untuk truk, Sulut nomor dua dengan 81 ribu unit.', a: 'Susun rencana kunjungan per provinsi: mobil pribadi di Makassar, truk di Makassar dan Manado.', h: ['kabar/toyota-sulawesi', 'Kabar Toyota Sulawesi'] },
  { s: 'umum', t: 'Pasar Baru Tumbuh, Pasar Pengganti Lebih Besar', f: 'Sulsel mencatat sekitar 20 ribu mobil baru sampai Juli 2026, dibanding 660 ribu mobil yang sudah terdaftar.', a: 'Ban, aki, dan oli pengganti datang dari mobil yang sudah berjalan. Dekati bengkel dan toko, bukan hanya dealer.', h: ['mobil', 'Cari per mobil'] },
  { s: 'b2b', t: 'Hilux Adalah Kartu Nama Tambang', f: 'Hilux 4x4 menguasai 83 sampai 87% kelasnya di Sulteng dan Sultra, menurut Kalla Toyota.', a: 'Mulai dari ban double cabin, lalu minta izin melihat dump truck dan excavator di lokasi yang sama.', h: ['skenario/double-cabin', 'Latihan double cabin'] },
  { s: 'b2b', t: 'Setengah Juta Truk Kena Zero ODOL dan B50', f: 'BPS mencatat sekitar 509 ribu truk di enam provinsi. Dua aturan nasional ini mengenai semuanya.', a: 'Siapkan satu paket kunjungan: cek angin, cek telapak, cek separator solar, cek aki 24V.', h: ['kabar/odol-2027', 'Kabar ODOL'] },
  { s: 'b2b', t: 'Tambang Nikel: Besar, tetapi Risikonya Naik', f: 'Kuota bijih direncanakan turun lagi pada 2027. Truk buatan China sangat banyak di Morowali menurut laporan lama.', a: 'Tanyakan RKAB, jam kerja unit, dan cara bayar sebelum menawarkan stok titip.', h: ['kabar/nikel-rkab', 'Kabar kuota nikel'] },
  { s: 'b2b', t: 'Rental dan Kantor Membeli per Unit yang Sama', f: 'Innova, Avanza, dan Hilux berulang di armada kantor dan rental.', a: 'Tawarkan tabel per nomor polisi: ukuran ban, tanggal aki, dan oli. Pelanggan tinggal menyetujui.', h: ['mobil1-5', 'Modul: menjual ke dua pasar'] },
  { s: 'b2c', t: 'Tiga Ukuran Menutup Banyak Mobil Murah', f: '175/65R14 dipakai Calya, Sigra, Ayla 1.2, dan Brio Satya. Aki NS40ZL juga berulang di mobil-mobil itu.', a: 'Hafalkan 175/65R14, 185/65R15, dan 195/60R16. Pastikan toko mitra punya aki NS40ZL.', h: ['mobil/calya', 'Lihat Calya'] },
  { s: 'b2c', t: 'Mobil Bekas Butuh Perawatan Pertama', f: 'Avanza, Calya, Veloz, dan Innova Reborn paling dicari di tukar tambah. Permintaan tumbuh di Sulbar, Sultra, dan Sulteng.', a: 'Kerja sama dengan showroom bekas: paket cek ban, aki, dan ganti oli untuk pemilik baru.', h: ['skenario/mobil-bekas', 'Latihan mobil bekas'] },
  { s: 'b2c', t: 'EV Masih Kecil dan Terkumpul di Makassar', f: '3.441 kendaraan listrik di Sulsel, Sultra, dan Sulbar per Oktober 2026. BYD menyebut lebih dari 1.100 pengguna di Sulawesi.', a: 'Cukup satu atau dua toko mitra yang siap ukuran EV. Pesan sesuai permintaan, jangan menumpuk.', h: ['ev', 'Buka halaman EV'] },
  { s: 'b2c', t: 'Pembeli Datang Membawa Harga dari Internet', f: 'Pengamatan umum, bukan data survei. Tanyakan ke toko mitra seberapa sering terjadi.', a: 'Bandingkan ukuran, load index, tahun produksi, ongkos pasang, dan pengurusan klaim.', h: ['skenario/ban-online', 'Latihan harga online'] },
];
