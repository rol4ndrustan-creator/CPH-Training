# Pusat Pelatihan Sales CPH

Situs belajar dan alat bantu jual untuk tim penjualan PT Catur Putraharmonis. Isinya ban, pelumas, aki, mobil penumpang dan listrik, kabar pasar, dan soft skill. Berkas statis tanpa proses build, jadi bisa langsung dipasang di GitHub Pages.

**Repositori dan situs ini publik.** Jangan memasukkan SOP, insentif, KPI, harga, atau nama pelanggan sebelum situs memakai login sungguhan.

Halaman masuk hanya menahan pengunjung biasa: berkas isi dan repositori ini tetap bisa dibuka langsung. Pengguna keluar otomatis setelah satu jam tanpa aktivitas (`BATAS` di `app/kunci.js`). Kata sandinya tidak disimpan di sini, hanya hash-nya. Menggantinya: `SANDI='...' node alat/sandi.mjs`, lalu commit `app/kunci-data.js`.

## Isi

| Folder | Isi |
|---|---|
| `content/divisi/` | Modul belajar. Satu berkas per divisi |
| `content/katalog.json` | Daftar produk: ukuran, spesifikasi, fitur |
| `content/pelumas-info.js`, `ban-info.js` | Manfaat, kenapa cocok, cara menawarkan, keberatan, batas pakai |
| `content/unit.js` | Unit pelanggan dan pelumas per titik |
| `content/jalur.js` | Tiga jalur belajar beserta tahapnya, tujuan tiap modul, dan batas lulus tes. Modul baru: tambahkan ID-nya ke tahap yang sesuai |
| `content/materi.js` | Materi Produk: 12 halaman per merek atau kelompok produk, lengkap dengan lima soal. Produk baru: tambahkan ID-nya ke kelompok yang sesuai |
| `content/susunan.js` | Jumlah pelajaran tiap modul: bagian yang digabung, praktik interaktif, alamat lama, dan pemindahan progres lama |
| `content/buku.js` | Halaman bergambar untuk Buku Materi. Buku satu modul tampil dalam satu halaman bersama isi pelajaran lengkapnya. Gambar garisnya di `content/_gambar.js` |
| `content/adegan.js` | Ilustrasi untuk percakapan, modul, dan menu. Setelah diubah, jalankan `alat/adegan.mjs` (petunjuk ada di berkasnya) |
| `content/skenario.js`, `skenario-lapangan.js` | Percakapan contoh, kasus lapangan, cara pakai. `C` adalah catatan pelatih. Tokohnya rekaan |
| `content/simulasi.js` | Latihan percakapan: tiga pilihan per langkah dengan nilai 0, 1, atau 2 |
| `content/kabar.json` | Kabar pasar. Aturan memperbaruinya di `content/KABAR.md` |
| `content/pasar.js` | Pasar Sulawesi: kendaraan per provinsi, daftar mobil, wawasan B2B dan B2C |
| `content/mobil.js` | Mobil per varian: ban, oli, transmisi, aki, dan sumbernya |
| `content/aki-info.js`, `ban-mobil.js` | Produk aki, pembaca kode aki, ban Hankook dan Laufenn untuk mobil |
| `content/aki-katalog.js` | Tabel tipe aki dan daftar kendaraan, disalin dari katalog pabrikan |
| `content/hafal.js` | Model 3D, tiga hal wajib hafal, dan bagian yang dilipat di HP untuk tiap pelajaran |
| `content/jalur.js` | Urutan modul per jalur. Huruf modul (A) dan kode pelajaran (A1) dihitung dari urutan ini |
| `assets/img/l-*.webp` | Logo merek. Daftarnya di `logo()` pada `app/ikon.js`; merek tanpa berkas tampil sebagai teks |
| `content/istilah.js` | Bahasa lapangan: sebutan, istilah resmi, dan artinya. Ikut masuk pencarian |
| `content/BAHASA.md` | Panduan bahasa untuk semua isi situs |
| `app/versi.js` | Memeriksa versi baru di server, supaya browser tidak menampilkan salinan lama |
| `app/belajar.js` | Alur belajar: beranda, halaman modul, buku, tes akhir, latihan, dan progres |
| `app/alat.js` | Alat interaktif di dalam materi: kalkulator TCO, umur ban, balik modal, diskon, tekanan, pola, bekas aus, posisi ban, beban, jenis mobil listrik |
| `app/soal.js` | Lima soal hari ini: diacak per perangkat dari semua blok `uji` di modul. Soal yang salah muncul lagi setelah 1, 3, 7, 14, lalu 30 hari. Modul baru ikut otomatis |
| `app/` | Tampilan, pencarian, dan model 3D |

## Menambah Divisi

1. Salin `content/divisi/softskill.js` menjadi berkas baru, misalnya `filter.js`. Ganti `id`, `n` (nama), `c` (warna), `on` (warna tulisan di atas `c`), `t` (warna muda), `d` (bila `c` terlalu terang untuk tulisan), dan isi `modul`.
2. Daftarkan di `content/divisi/index.js`.
3. Isi `content/hafal.js` untuk tiap hari.
4. Taruh foto `.webp` di `assets/img/`.
5. Tambahkan tujuan dan urutannya di `content/jalur.js`. Lima halaman di `content/buku.js` boleh menyusul.
| `content/adegan.js` | Ilustrasi untuk percakapan, modul, dan menu. Setelah diubah, jalankan `alat/adegan.mjs` (petunjuk ada di berkasnya) |

Beranda, navigasi hari, kuis, dan pencarian ikut terisi. Satu hari berisi blok `[judul, html, jenis]`. Jenis: `K` inti, `S` kata ke pelanggan, `R` pengulangan. Fungsi `tb`, `ul`, `qa`, `foto`, `d3`, `lat`, `prod`, `uji`, `alat`, `btg` (diagram batang), dan `langkah` ada di `content/_bantu.js`. `id` modul berbentuk huruf lalu angka, misalnya `filter1`.

## Menjalankan dan Menguji

```bash
npm install
npm start
npm test
```

`npm test` butuh Playwright dan dijalankan di terminal lain. Hanya setelah mengubah `app/three/`, jalankan `npm run build:3d`.

## Perlu Diperiksa Tim Teknis

- Ukuran ban, oli, dan transmisi di `content/mobil.js`. Datanya dari cuplikan pencarian, belum dari buku manual.
- Kendaraan keluaran 2021 ke atas dan aki GS MF ukuran N100 ke atas. Katalog aki yang dipakai adalah GS Astra 2020 dan Incoe 2019.
- Syarat garansi GS Astra dan Incoe, serta pengambilan aki bekas.
- Contoh perhitungan, kalimat jual, dan percakapan ditulis untuk latihan, bukan data pelanggan.
- Rekomendasi pelumas per titik berasal dari materi CPH yang menyebutnya rekomendasi umum.
- Perbaikan terhadap materi lama: speed symbol V adalah 240 km/jam (tertulis 189), dan tabel API diperbarui sampai CL-4 dan FB-4 (lisensi pertama 1 Januari 2027).

## Keputusan CPH

- Batas sisa telapak ban truk dan bus: 3,0 mm.
- Liqui Moly belum masuk ke situs ini.
- Incoe Gold adalah lini hybrid Incoe, sesuai katalognya.

## Sumber dan Lisensi

Gambar berawalan `k-` (kerusakan ban, pabrik ban, ban tambang, titik gemuk, dan mesin industri) berasal dari materi pelatihan Westlake, Maxam, Dunlop, Champoil, dan pelumas yang diterima CPH; hak ciptanya tetap pada pemilik masing-masing. Peragaan setiap Materi Produk ada di `app/panggung.js`. Foto aki berasal dari katalog produk CPH, katalog GS Astra 2020, dan katalog Incoe 2019. Foto kendaraan dan lokasi: lihat `content/kredit-foto.json`, ditampilkan di halaman Kredit foto. Font Plus Jakarta Sans dan IBM Plex Mono: SIL Open Font License. Ikon Lucide: ISC. Model 3D memakai three.js (MIT).
