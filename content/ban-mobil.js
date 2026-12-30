// Ban mobil penumpang dan mobil listrik. Ukuran dari "Materi Product Hankook & Laufenn" di folder training. Stok CPH belum dicek.
const b = (brand, id, n, group, label, sizes, feat, x = {}) => ({ cat: 'ban', brand, id, n, group, label, sizes, feat, apps: [], spec: {}, img: null, ...x });
export const BANMOBIL = [
  b('hankook', 'ventus-prime4', 'Ventus Prime4 K135', 'pcr', 'Comfort premium untuk MPV, sedan, dan crossover', ['235/50R19', '225/55R19V', '235/45R18W', '225/50R18W XL', '235/50R18W XL', '225/55R18V', '235/55R18V', '205/45R17V XL', '215/45R17W XL', '205/50R17W XL', '215/50R17W XL', '225/50R17W XL', '205/55R17W XL', '215/55R17W', '225/55R17W XL', '225/60R17V', '205/50R16V', '205/55R16W', '215/55R16W XL', '225/55R16W XL', '195/65R16V', '195/55R16V', '185/55R16H'], ['Penerus Ventus Prime3', 'Blok telapak dirancang meredam suara', 'Pengereman di jalan basah jadi fokus pabrikan']),
  b('hankook', 'dynapro-hpx', 'Dynapro HPX RA43', 'pcr', 'SUV perkotaan, nyaman di aspal', ['255/50R20', '245/50R20V', '235/55R19V', '245/60R18H', '235/60R18V XL', '215/55R18V', '215/60R17H'], ['Kompon all season', 'Alur kembang dirancang mengurangi suara', 'Klaim pabrikan: pengereman basah 15% lebih baik dari pendahulunya']),
  b('hankook', 'kinergy-eco2', 'Kinergy Eco2 K435', 'pcr', 'Ban harian untuk mobil kecil dan MPV', ['215/60R17H', '195/60R16H'], ['Posisi efisiensi: hemat dan tahan lama', 'Daftar ukuran lengkap tanyakan ke tim ban']),
  b('hankook', 'ion-evo', 'iON evo IK01', 'ev', 'Khusus mobil listrik', ['235/55ZR19Y XL', '255/45ZR20Y XL', '245/40ZR20Y XL', '245/35ZR21Y', '265/35ZR21Y', '285/35ZR22W'], ['Hambatan gulir rendah untuk menjaga jarak tempuh', 'Dirancang lebih senyap', 'Ukuran Ioniq 5 tersedia: 235/55ZR19 dan 255/45ZR20']),
  b('laufenn', 'laufenn-lk41', 'LK41', 'pcr', 'Mobil penumpang, serbaguna dan efisien', [], ['Fokus pabrikan: jalan basah dan efisiensi']),
  b('laufenn', 'laufenn-lh01', 'LH01', 'pcr', 'Mobil penumpang, nyaman dan tahan lama', [], ['Fokus pabrikan: kenyamanan, kestabilan, umur panjang']),
  b('laufenn', 'laufenn-lk01', 'LK01', 'pcr', 'Mobil penumpang, sport seimbang', [], ['Fokus pabrikan: jalan basah dan kendali']),
  b('laufenn', 'laufenn-ld01', 'X FIT HT LD01', 'lv', 'SUV dan pickup di jalan raya', [], ['Highway terrain', 'Fokus pabrikan: kilometer panjang dan ketahanan']),
  b('laufenn', 'laufenn-lc01', 'LC01', 'lv', 'Pickup, aspal dan luar aspal', [], ['All terrain', 'Traksi di dalam dan luar aspal']),
  b('laufenn', 'laufenn-lv01', 'X FIT Van LV01', 'lv', 'Van dan kendaraan niaga', [], ['Fokus pabrikan: aman, awet, kilometer panjang', 'Tidak termasuk program 90 hari tahun 2025']),
];
export const GRUPMOBIL = { pcr: 'Mobil penumpang', ev: 'Mobil listrik' };
export const INFOMOBIL = {
  pcr: { i: 'Ban radial untuk mobil keluarga, sedan, dan crossover.', m: [['Pengereman di jalan basah', 'Alasan terkuat untuk mobil keluarga saat musim hujan'], ['Lebih senyap', 'Terasa di perjalanan antarkota'], ['Umur telapak', 'Hitung per kilometer, jangan hanya harga per ban']],
    c: 'Pemilik mobil keluarga, mobil dinas kantor, taksi daring, dan rental.', t: ['Mobil apa, tahun berapa, varian apa?', 'Ukuran yang tertulis di dinding ban sekarang?', 'Lebih banyak di kota atau antarkota?'],
    k: '“Yang Ibu cari lebih senyap, lebih awet, atau lebih aman saat hujan? Saya mulai dari yang paling penting buat Ibu.”', o: ['“Di online lebih murah.”', 'Cek ukuran, load index, dan kode produksi yang sama. Tambahkan ongkos pasang, balancing, dan siapa yang mengurus klaim.'], h: 'Load index dan speed symbol jangan di bawah ban bawaan. Ukuran pickup perlu ban dengan kode C, LT, atau PR yang sesuai.' },
  ev: { i: 'Ban untuk mobil listrik yang berat dan bertenaga langsung.', m: [['Kapasitas beban', 'Menahan berat baterai'], ['Hambatan gulir rendah', 'Membantu jarak tempuh sekali isi'], ['Lebih senyap', 'Tanpa suara mesin, suara ban lebih terdengar']],
    c: 'Pemilik mobil listrik yang bannya aus lebih cepat dari dugaan.', t: ['Mobil dan varian baterainya apa?', 'Ukuran, load index, dan tanda XL atau HL di ban lama?', 'Aus rata atau sebelah?'],
    k: '“Mobil Bapak lebih berat dari mobil bensin seukurannya. Jadi yang saya cek pertama kode bebannya, baru merek dan harganya.”', o: ['“Harus ban khusus EV?”', 'Tidak selalu. Yang wajib: ukuran, load index, dan tanda XL atau HL sesuai bawaan. Ban khusus EV memberi tambahan senyap dan irit.'], h: 'Jangan memakai load index di bawah stiker pintu, walaupun ukurannya sama.' },
};
