// Jalur belajar: urutan modul untuk setiap jenis sales. Tujuan modul memakai kata kerja yang bisa dilihat hasilnya.
// tahap: [nama, hasil yang diharapkan, modul]. Urutan modul (m) diturunkan dari tahap.
const DASAR = ['Kenali Produk', 'Membaca label ban dan oli, lalu menjelaskannya ke pelanggan.', ['ban1', 'pel1']];
const PILIH = ['Pilih yang Tepat', 'Merekomendasikan ban dan oli untuk unit, beban, dan jalannya.', ['ban2', 'pel2']];
const JUAL = ['Menjual dan Menghitung', 'Memimpin kunjungan dan membuktikan nilainya dengan angka pelanggan.', ['soft1', 'tco1']];
export const JALUR = {
  b2b: { t: 'Armada dan Alat Berat', s: 'Ekspedisi, tambang, kontraktor, dan pabrik.', img: 'v-pc200', tahap: [DASAR, PILIH, JUAL] },
  b2c: { t: 'Mobil dan Toko', s: 'Toko ban, bengkel, rental, dan pemilik mobil.', img: 'm-rush', tahap: [DASAR, ['Aki dan Mobil Penumpang', 'Mencocokkan aki, ban, dan oli untuk mobil yang datang ke toko.', ['aki1', 'mobil1']], ['Mobil Listrik', 'Melayani pemilik mobil listrik dengan aman.', ['ev1']]] },
  semua: { t: 'Lengkap', s: 'Semua modul, dari dasar sampai menghitung nilai.', img: 's-makassar-tire-aisle', tahap: [DASAR, PILIH, ['Aki dan Mobil', 'Melayani aki, mobil penumpang, dan mobil listrik.', ['aki1', 'mobil1', 'ev1']], JUAL] },
};
for (const j of Object.values(JALUR)) j.m = j.tahap.flatMap((t) => t[2]);
export const TUJUAN = {
  ban1: ['Membaca semua kode di dinding ban', 'Menjelaskan radial, bias, dan tubeless dengan bahasa pelanggan', 'Menghitung load index yang dibutuhkan'],
  ban2: ['Memilih pola menurut jalan dan posisi', 'Mengukur dan menjelaskan tekanan angin', 'Membaca kerusakan ban tanpa memvonis'],
  pel1: ['Menjelaskan isi dan fungsi oli', 'Membaca SAE, ISO VG, API, dan JASO di label', 'Menerjemahkan data teknis menjadi manfaat'],
  pel2: ['Memilih oli untuk setiap titik di unit', 'Membedakan oli mesin, hidrolik, transmisi, dan gear', 'Memilih grease menurut panas, air, dan beban'],
  aki1: ['Membaca kode aki lama dan baru', 'Mencocokkan aki dengan mobil, truk, dan sistem 24V', 'Menguji aki sebelum menyarankan ganti'],
  mobil1: ['Mencari ukuran ban, oli, dan aki per mobil', 'Membedakan cairan matik biasa dan CVT', 'Menyesuaikan cara bicara untuk toko dan pemilik mobil'],
  ev1: ['Membedakan listrik penuh, plug-in, dan hybrid', 'Memilih ban pengganti yang tidak turun kemampuannya', 'Tahu kapan bengkel ban harus berhenti'],
  soft1: ['Memimpin kunjungan pertama dengan pertanyaan', 'Memakai SPIN tanpa terdengar menginterogasi', 'Menangani komplain sampai selesai'],
  tco1: ['Menghitung biaya ban per km dan titik impas', 'Mengisi lembar TCO pelumas bersama pelanggan', 'Menyajikan hasil dalam satu halaman'],
};
export const LULUS = 8, SOALTES = 10;
