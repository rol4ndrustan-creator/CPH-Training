// Jalur belajar: urutan modul untuk setiap jenis sales. Tujuan modul memakai kata kerja yang bisa dilihat hasilnya.
// tahap: [nama, hasil yang diharapkan, modul]. Urutan modul (m) diturunkan dari tahap.
const DASAR = ['Pengenalan Produk', 'Membaca label ban dan oli, lalu menjelaskannya kepada pelanggan.', ['ban1', 'pel1']];
const PILIH = ['Pemilihan Produk', 'Memilih ban dan oli sesuai unit, muatan, dan kondisi jalan.', ['ban2', 'pel2']];
const JUAL = ['Teknik Penjualan dan Perhitungan Biaya', 'Menggali kebutuhan pelanggan, lalu menghitung penghematan dengan data pelanggan.', ['soft1', 'tco1']];
export const JALUR = {
  b2b: { t: 'Armada dan Alat Berat', s: 'Ekspedisi, tambang, kontraktor, dan pabrik.', img: 'v-pc200', tahap: [DASAR, PILIH, JUAL] },
  b2c: { t: 'Mobil Penumpang dan Toko', s: 'Toko ban, bengkel, rental, dan pemilik mobil.', img: 'm-rush', tahap: [DASAR, ['Aki dan Mobil Penumpang', 'Memilih aki, ban, dan oli yang sesuai untuk mobil pelanggan toko.', ['aki1', 'mobil1']], ['Mobil Listrik', 'Melayani pemilik mobil listrik sesuai batas keselamatan.', ['ev1']]] },
  semua: { t: 'Program Lengkap', s: 'Semua modul, mulai dari pengenalan produk sampai perhitungan biaya.', img: 's-makassar-tire-aisle', tahap: [DASAR, PILIH, ['Aki dan Mobil', 'Melayani kebutuhan aki, mobil penumpang, dan mobil listrik.', ['aki1', 'mobil1', 'ev1']], JUAL] },
};
for (const j of Object.values(JALUR)) j.m = j.tahap.flatMap((t) => t[2]);
// Modul memakai huruf (A), pelajaran memakai huruf dan angka (A1). Huruf mengikuti urutan jalur yang dipilih, modul di luar jalur menyusul setelahnya.
let urutan = JALUR.semua.m;
export const pakaiJalur = (j) => { const m = JALUR[j]?.m || []; urutan = [...m, ...JALUR.semua.m.filter((x) => !m.includes(x))]; };
export const kode = (id, n = '') => { const i = urutan.indexOf(id); return (i < 0 ? '' : 'ABCDEFGHJKLMNPQRSTUVWXYZ'[i]) + n; };
export const TUJUAN = {
  ban1: ['Membaca semua kode pada dinding ban', 'Menjelaskan perbedaan ban radial (ban kawat), ban bias (ban benang), dan ban tubeless', 'Menghitung kode beban (load index) yang dibutuhkan'],
  ban2: ['Memilih kembang kasar, kembang cacing, atau kembang campuran', 'Memeriksa tekanan angin ban dan menjelaskan pengaruhnya', 'Mengenali penyebab ban cepat aus atau rusak'],
  pel1: ['Menjelaskan fungsi oli dengan istilah bengkel', 'Membaca kode oli 10, 40, 90, 140, dan kode lain pada label', 'Menjelaskan manfaat oli bagi pelanggan'],
  pel2: ['Memilih oli untuk setiap komponen unit', 'Membedakan oli mesin, hidrolik, persneling, dan gardan', 'Memilih grease (gemuk) untuk kondisi panas, basah, dan beban berat'],
  aki1: ['Membaca kode aki lama dan kode aki baru', 'Mencocokkan aki dengan mobil, truk, dan sistem 24V', 'Membedakan aki tekor (kurang setrum) dan aki soak (rusak)'],
  mobil1: ['Menentukan ukuran ban, jenis oli, dan aki untuk setiap mobil', 'Membedakan oli matic biasa dan oli CVT', 'Melayani toko dan pemilik mobil sesuai kebutuhannya'],
  ev1: ['Membedakan mobil listrik penuh, plug-in, dan hybrid', 'Memilih ban pengganti dengan kode beban yang tidak lebih rendah', 'Mengenali bagian yang tidak boleh disentuh'],
  soft1: ['Membuka kunjungan pertama dengan pertanyaan yang tepat', 'Menerapkan teknik SPIN tanpa terkesan menginterogasi', 'Menangani komplain sampai selesai'],
  tco1: ['Menghitung biaya ban per km', 'Menghitung TCO oli bersama pelanggan', 'Merangkum hasil perhitungan dalam satu halaman'],
};
export const LULUS = 8, SOALTES = 10;
