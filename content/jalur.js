// Jalur belajar: urutan modul untuk setiap jenis sales. Tujuan modul memakai kata kerja yang bisa dilihat hasilnya.
// tahap: [nama, hasil yang diharapkan, modul]. Urutan modul (m) diturunkan dari tahap.
const DASAR = ['Kenali Produk', 'Membaca label ban dan oli, lalu menjelaskannya ke pelanggan.', ['ban1', 'pel1']];
const PILIH = ['Pilih yang Tepat', 'Memilih ban dan oli yang pas untuk unit, muatan, dan jalannya.', ['ban2', 'pel2']];
const JUAL = ['Menjual dan Menghitung', 'Mengobrol dengan pelanggan, lalu membuktikan hematnya pakai angka mereka.', ['soft1', 'tco1']];
export const JALUR = {
  b2b: { t: 'Armada dan Alat Berat', s: 'Ekspedisi, tambang, kontraktor, dan pabrik.', img: 'v-pc200', tahap: [DASAR, PILIH, JUAL] },
  b2c: { t: 'Mobil dan Toko', s: 'Toko ban, bengkel, rental, dan pemilik mobil.', img: 'm-rush', tahap: [DASAR, ['Aki dan Mobil Penumpang', 'Memilih aki, ban, dan oli untuk mobil yang datang ke toko.', ['aki1', 'mobil1']], ['Mobil Listrik', 'Melayani pemilik mobil listrik dengan aman.', ['ev1']]] },
  semua: { t: 'Lengkap', s: 'Semua modul, dari dasar sampai hitung biaya.', img: 's-makassar-tire-aisle', tahap: [DASAR, PILIH, ['Aki dan Mobil', 'Melayani aki, mobil penumpang, dan mobil listrik.', ['aki1', 'mobil1', 'ev1']], JUAL] },
};
for (const j of Object.values(JALUR)) j.m = j.tahap.flatMap((t) => t[2]);
// Modul memakai huruf (A), pelajaran memakai huruf dan angka (A1). Huruf mengikuti urutan jalur yang dipilih, modul di luar jalur menyusul setelahnya.
let urutan = JALUR.semua.m;
export const pakaiJalur = (j) => { const m = JALUR[j]?.m || []; urutan = [...m, ...JALUR.semua.m.filter((x) => !m.includes(x))]; };
export const kode = (id, n = '') => { const i = urutan.indexOf(id); return (i < 0 ? '' : 'ABCDEFGHJKLMNPQRSTUVWXYZ'[i]) + n; };
export const TUJUAN = {
  ban1: ['Membaca semua kode di dinding ban', 'Menjelaskan ban kawat, ban benang, dan tubeless', 'Menghitung kode beban (load index) yang dibutuhkan'],
  ban2: ['Memilih kembang kasar, cacing, atau campuran', 'Mengecek angin ban dan menjelaskan akibatnya', 'Tahu penyebab ban cepat habis atau rusak'],
  pel1: ['Menjelaskan fungsi oli dengan bahasa bengkel', 'Membaca oli 10, 40, 90, 140, dan kode di labelnya', 'Menjelaskan untungnya buat pelanggan'],
  pel2: ['Memilih oli untuk setiap titik di unit', 'Membedakan oli mesin, hidrolik, persneling, dan gardan', 'Memilih gemuk untuk panas, air, dan beban berat'],
  aki1: ['Membaca kode aki lama dan baru', 'Mencocokkan aki dengan mobil, truk, dan sistem 24V', 'Membedakan aki tekor dan aki soak'],
  mobil1: ['Mencari ukuran ban, oli, dan aki per mobil', 'Membedakan oli matic biasa dan CVT', 'Melayani toko dan pemilik mobil'],
  ev1: ['Membedakan listrik penuh, plug-in, dan hybrid', 'Memilih ban pengganti yang kode bebannya tidak turun', 'Tahu bagian mana yang tidak boleh disentuh'],
  soft1: ['Membuka kunjungan pertama dengan pertanyaan yang pas', 'Memakai SPIN tanpa terasa menginterogasi', 'Menangani komplain sampai selesai'],
  tco1: ['Menghitung biaya ban per km', 'Menghitung TCO oli bareng pelanggan', 'Merangkum hasilnya dalam satu halaman'],
};
export const LULUS = 8, SOALTES = 10;
