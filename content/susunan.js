// Susunan setiap modul. Jumlah pelajaran mengikuti isinya, jadi tidak harus sama antar modul.
// Angka = nomor pelajaran asli di content/divisi. dari = pelajaran yang digabung menjadi satu.
// ID pelajaran (misalnya ban1-5) tidak berubah agar progres dan tautan lama tetap berlaku.
const g = (dari, t, s) => ({ dari, t, s });
export const SUSUN = {
  ban1: [1, 2, g([3, 4], 'Cara Membaca Kode pada Dinding Ban', 'Ukuran, PR, kode beban, kecepatan, dan kode produksi'), 5],
  pel1: [g([1, 2], 'Fungsi dan Kekentalan Oli', 'Enam fungsi oli, bahan oli, SAE, dan ISO VG'), g([3, 4], 'Standar Mutu dan Lembar Data Oli', 'API, JASO, TBN, titik nyala, mineral, dan sintetik'), 5],
  aki1: [1, 2, 3, g([4, 5], 'Perawatan, Garansi, dan Penjualan Aki', 'Pemeriksaan voltase, stok, garansi, dan aki bekas')],
  mobil1: [g([1, 5], 'Mengenal Mobil dan Pembelinya', 'Mobil di Sulawesi, toko, kantor, dan rental'), 2, g([3, 4], 'Oli, Aki, dan Kebutuhan Mobil Listrik', '0W-20, CVT, aki, dan produk untuk mobil listrik')],
  ev1: [g([1, 2], 'Cara Kerja dan Pengisian Mobil Listrik', 'BEV, PHEV, HEV, kWh, AC, DC, dan SPKLU'), 3, 4, 5],
};
// Praktik interaktif di dalam modul: [panggung materi produk atau tautan, judul, keterangan, gambar]
export const PRAKTIK = {
  ban1: [['dunlop', 'Kunjungan ke Pabrik Ban', 'Ikuti proses pembuatan ban, lalu baca kode produksinya', 'd-ban-dot']],
  ban2: [['hankook-truk', 'Memilih Ban untuk Setiap As Truk', 'Ganti rute, lalu lihat ban yang sesuai di setiap posisi', 'v-giga'], ['westlake', 'Memeriksa Delapan Ban Rusak', 'Amati foto asli, lalu tentukan penyebabnya', 'd-ban-pecah']],
  pel1: [['mobil-mesin', 'Uji Kekentalan Oli', 'Jatuhkan bola ke tiga oli pada suhu yang berbeda', 'p-mobil-delvac-modern-15w-40-super-defense']],
  pel2: [['mobil-penggerak', 'Memilih Oli untuk Setiap Komponen', 'Tekan bagian alat berat 3D dan pilih olinya', 'v-pc200'], ['gemuk', 'Uji Panas Gemuk', 'Naikkan suhu sampai gemuk meleleh', 'p-champoil-heavy-loader']],
  aki1: [['gs-astra', 'Memilih Jenis Aki', 'Sesuaikan aki dengan cara perawatan pelanggan', 'p-gs-hybrid'], ['incoe', 'Memasang Aki 12 dan 24 Volt', 'Periksa jangkauan kabel dan rangkai dua aki', 'p-aki3d']],
  mobil1: [['hankook-mobil', 'Memilih Ban di Garasi', 'Pilih mobil, lalu bandingkan dua merek ban', 'm-rush']],
  ev1: [['#ev', 'Menentukan Produk untuk Mobil Listrik', 'Pilih jenis mobil dan lihat produk yang masih dibutuhkan', 'v-ev3d']],
  soft1: [['#cara', 'Panduan Kunjungan Pelanggan', 'Sepuluh cara memakai situs ini di depan pelanggan', 'a-c-cara']],
  tco1: [['#hitung/pelumas', 'Menghitung TCO Pelumas', 'Masukkan data pelanggan dan baca hasilnya', 'a-c-hitung'], ['#hitung/ban', 'Menghitung Umur Ban', 'Perkirakan umur ban dari sisa kembangnya', 'f-tyre-tread-depth']],
};
// Halaman pendalaman di content/buku.js ditempatkan pada bab (nomor pelajaran asli) yang sesuai.
export const BABBUKU = { ban1: [1, 1, 3, 4, 2], ban2: [1, 4, 3, 4, 5], pel1: [1, 1, 2, 3, 4], pel2: [2, 2, 3, 4, 5], aki1: [1, 4, 3, 2, 3], mobil1: [1, 2, 3, 3, 1], ev1: [1, 2, 3, 4, 5], soft1: [1, 2, 1, 3, 4], tco1: [1, 2, 3, 3, 5] };

export const ALIAS = {};
for (const [m, a] of Object.entries(SUSUN)) for (const x of a) if (x.dari) for (const n of x.dari.slice(1)) ALIAS[`${m}-${n}`] = `${m}-${x.dari[0]}`;
export const idBaru = (h) => ALIAS[h] || h;
const kunci = (b) => b[1].replace(/^<p>|<\/p>$/g, '');
export function susun(m) {
  const asli = m.hari;
  return (SUSUN[m.id] || asli.map((_, i) => i + 1)).map((x) => {
    if (!x.dari) return { ...asli[x - 1], id: `${m.id}-${x}`, dari: [x] };
    const h = x.dari.map((n) => asli[n - 1]), b = [], k = h.map((d) => d.b.find((y) => y[2] === 'key')), q = h.flatMap((d) => d.b.find((y) => y[1] === 'QUIZ')[3]);
    b.push([k[0][0], `<p>${k.map(kunci).join(' ')}</p>`, 'key'], ...h.flatMap((d) => d.b.filter((y) => y[1] !== 'QUIZ' && y[2] !== 'key' && y[2] !== 'rec')), ['Uji Pemahaman', 'QUIZ', h[0].b.find((y) => y[1] === 'QUIZ')[2], q]);
    return { t: x.t, s: x.s, b, id: `${m.id}-${x.dari[0]}`, dari: x.dari };
  });
}
export const susunHafal = (H, d) => { const a = d.dari.map((n) => H[`${d.id.split('-')[0]}-${n}`]); return { ...a[0], w: a.flatMap((x) => (a.length > 1 ? x.w.slice(0, 2) : x.w)), x: a.flatMap((x) => x.x || []) }; };

// Progres lama dipindahkan satu kali. Pelajaran gabungan dianggap selesai bila semua bagiannya sudah selesai.
export function pindahProgres(baca, simpan) {
  if (baca('cphSusun', 0) === 2) return;
  const d = baca('cphDone', {});
  for (const [m, a] of Object.entries(SUSUN)) for (const x of a) if (x.dari) { const id = x.dari.map((n) => `${m}-${n}`), ok = id.every((k) => d[k]); id.forEach((k) => delete d[k]); if (ok) d[id[0]] = 1; }
  simpan('cphDone', d);
  const c = baca('cphSoal', null), k = (s) => { const [h, r] = s.split(':'); return `${idBaru(h)}:${r}`; }, peta = (o) => Object.fromEntries(Object.entries(o || {}).map(([a, b]) => [k(a), b]));
  if (c && c.s) { c.s = peta(c.s); for (const t of Object.values(c.d || {})) { t.q = (t.q || []).map(k); t.j = peta(t.j); } simpan('cphSoal', c); }
  simpan('cphSusun', 2);
}
