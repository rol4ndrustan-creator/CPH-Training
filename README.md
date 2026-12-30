# Pengetahuan Produk CPH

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
| `content/jalur.js` | Tiga jalur belajar, tujuan tiap modul, dan batas lulus tes |
| `content/buku.js` | Buku Materi: lima halaman bergambar per modul. Gambar garisnya di `content/_gambar.js` |
| `content/skenario.js`, `skenario-lapangan.js` | Percakapan contoh, kasus lapangan, cara pakai. `C` adalah catatan pelatih. Tokohnya rekaan |
| `content/simulasi.js` | Latihan percakapan: tiga pilihan per langkah dengan nilai 0, 1, atau 2 |
| `content/kabar.json` | Kabar pasar. Aturan memperbaruinya di `content/KABAR.md` |
| `content/pasar.js` | Pasar Sulawesi: kendaraan per provinsi, daftar mobil, wawasan B2B dan B2C |
| `content/mobil.js` | Mobil per varian: ban, oli, transmisi, aki, dan sumbernya |
| `content/aki-info.js`, `ban-mobil.js` | Produk aki, kode aki, ban Hankook dan Laufenn untuk mobil |
| `content/hafal.js` | Model 3D, tiga hal wajib hafal, dan bagian yang dilipat untuk tiap pelajaran |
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

Beranda, navigasi hari, kuis, dan pencarian ikut terisi. Satu hari berisi blok `[judul, html, jenis]`. Jenis: `K` inti, `S` kata ke pelanggan, `R` pengulangan. Fungsi `tb`, `ul`, `qa`, `foto`, `d3`, `lat`, `prod`, `uji`, `alat`, `btg` (diagram batang), dan `langkah` ada di `content/_bantu.js`. `id` modul berbentuk huruf lalu angka, misalnya `filter1`.

## Menjalankan dan Menguji

```bash
npm install
npm start
npm test
```

`npm test` butuh Playwright dan dijalankan di terminal lain. Hanya setelah mengubah `app/three/`, jalankan `npm run build:3d`.

## Perlu Diperiksa Tim Teknis

- Semua baris di `content/mobil.js` dan `content/aki-info.js`. Datanya dari cuplikan pencarian, belum dari buku manual.
- Nama Incoe Hybrid di katalog dan Gold di situs Incoe: pastikan produk yang sama.
- Syarat garansi GS Astra dan Incoe, serta pengambilan aki bekas.
- Batas sisa telapak: materi memuat 3,0 dan 3,2 mm untuk truk dan bus.
- Contoh perhitungan, kalimat jual, dan percakapan ditulis untuk latihan, bukan data pelanggan.
- Rekomendasi pelumas per titik berasal dari materi CPH yang menyebutnya rekomendasi umum.
- Perbaikan terhadap materi lama: speed symbol V adalah 240 km/jam (tertulis 189), dan tabel API diperbarui sampai CL-4 dan FB-4 (lisensi pertama 1 Januari 2027).

## Sumber dan Lisensi

Foto kendaraan dan lokasi: lihat `content/kredit-foto.json`, ditampilkan di halaman Kredit foto. Font Plus Jakarta Sans dan IBM Plex Mono: SIL Open Font License. Ikon Lucide: ISC. Model 3D memakai three.js (MIT).
