import { EV1 } from './_ev1.js';
import { tb, ul, qa, foto, d3, lat, prod, uji, K, S, R } from '../_bantu.js';
const ke = (h, t) => `<p><a href="#${h}">${t}</a></p>`;
export default { id: 'mobil', n: 'Mobil dan EV', c: '#0a7a4c', on: '#fff', t: '#d6f4e3', modul: [
{ id: 'mobil1', t: 'Mobil Penumpang dan EV', s: 'Ban, oli, dan aki untuk mobil yang dipakai di Sulawesi.', img: 'v-ev3d', hari: [
{ t: 'Kenali Mobil dan Pembeli', s: 'Mobil di Sulawesi, B2C dan B2B', b: [
['Inti Hari Ini', '<p>Nama mobil saja tidak cukup. Tanyakan model, tahun atau generasi, varian, lalu ukuran di dinding ban.</p>', K],
['Mobil yang Dihafal Dulu', foto(['v-avanza', 'Avanza'], ['v-innova', 'Innova'], ['v-hilux', 'Hilux'], ['v-granmax', 'Gran Max']) + tb(['Kelompok', 'Mobil', 'Kenapa'], [['Keluarga', 'Rush, Avanza, Calya, Innova', 'Banyak di Sulawesi, baru dan bekas'], ['Tambang dan proyek', 'Hilux, Triton', 'Pintu masuk ke alat berat'], ['Usaha kecil', 'Gran Max, Carry, L300', 'Ban dan aki cepat habis'], ['Listrik', 'BYD Atto 1, Jaecoo J5', 'Tumbuh cepat, masih sedikit']]) + ke('pasar', 'Buka data pasar Sulawesi')],
['Empat Pertanyaan Pembuka', '<ol><li>Mobil apa dan tahun berapa?</li><li>Varian apa, atau berapa inci velgnya?</li><li>Ukuran yang tertulis di dinding ban?</li><li>Dipakai di kota, antarkota, atau masuk lokasi?</li></ol>'],
['Contoh Jebakan', tb(['Mobil', 'Ukuran bisa berbeda'], [['Avanza', '185/70R14 atau 195/60R16'], ['Veloz', '185/65R15 atau 205/50R17'], ['Brio', '175/65R14 atau 185/55R15'], ['Xpander', '195/65R16 atau 205/55R17'], ['HR-V', '215/55R17, 215/60R17, atau 225/50R18']])],
['Dua Jenis Pembeli', tb(['', 'B2C', 'B2B'], [['Siapa', 'Pemilik mobil, toko, bengkel', 'Kantor, rental, tambang'], ['Membeli', 'Satu mobil, hari ini', 'Banyak unit, terjadwal'], ['Takut', 'Salah beli, ditipu', 'Unit berhenti, dokumen kurang']])],
['Kata ke Pelanggan', '<p>“Avanza tahun berapa, Bu? Ukuran bannya berubah di model baru. Kalau boleh, foto tulisan di samping bannya, saya cocokkan sekarang.”</p>', S],
['Kesalahan Umum', ul(['Menjawab ukuran dari nama mobil saja.', 'Menganggap ban yang terpasang pasti ukuran bawaan. Bisa saja sudah diganti pemilik lama.'])],
uji(['Pertanyaan setelah model mobil?', ['Warna', 'Tahun atau generasi'], 1, 'Ukuran bisa berubah antar generasi.'], ['Ukuran paling pasti dibaca dari?', ['Internet', 'Dinding ban dan stiker pintu'], 1, 'Itu data mobilnya sendiri.'], ['Hilux penting karena?', ['Pintu masuk ke armada tambang', 'Paling murah'], 0, 'Satu lokasi juga punya truk dan alat berat.'])] },
{ t: 'Ban Mobil', s: 'Ukuran, load index, ganti velg', b: [
['Ingat Lagi', '<p>Model, tahun, varian, ukuran di dinding ban.</p>', R],
['Inti Hari Ini', '<p>Tiga syarat: ukuran cocok, load index tidak turun, speed symbol tidak turun. Setelah itu baru bicara kenyamanan dan harga.</p>', K],
['Membaca 205/55R17 91V', d3('tire:radial', 'p-ah30', 'Ban radial yang bisa dibuka lapisannya. Ban mobil memakai susunan yang sama, dengan lapisan lebih tipis.') + tb(0, [['205', 'Lebar 205 mm'], ['55', 'Tinggi dinding 55% dari lebar'], ['R17', 'Radial, velg 17 inci'], ['91', 'Beban maksimal 615 kg per ban'], ['V', 'Sampai 240 km/jam']])],
['Pilihan Hankook dan Laufenn', tb(['Kebutuhan', 'Hankook', 'Laufenn'], [['Nyaman, aman saat hujan', 'Ventus Prime4', 'LK01, LH01'], ['Hemat harian', 'Kinergy Eco2', 'LK41'], ['SUV di aspal', 'Dynapro HPX', 'LA41, LD01'], ['Pickup, luar aspal', 'Dynapro AT2 Xtreme', 'LC01'], ['Mobil listrik', 'iON evo', '']]) + '<p>Pembagian mengikuti materi training Hankook. Pastikan stok di cabang Anda.</p>' + prod('ventus-prime4', 'dynapro-hpx', 'kinergy-eco2')],
['Ganti Velg Lebih Besar', tb(['Dari', 'Ke', 'Selisih tinggi'], [['175/65R14', '185/55R15', '+0,2%'], ['185/65R15', '205/55R16', '+1,7%'], ['195/65R16', '205/55R17', '−0,4%'], ['265/60R18', '265/65R18', '+3,4%, tolak']]) + '<p>Batas dari Hankook Indonesia: tidak lebih dari 3%. Lebar velg, jarak ke spatbor, dan load index tetap harus diperiksa.</p>'],
['Kata ke Pelanggan', '<p>“Boleh ganti velg, Mas. Saya jaga tinggi bannya tetap sama dan kode bebannya tidak turun, supaya speedometer dan muatannya aman.”</p>', S],
['Pertanyaan Pelanggan', qa([['“Laufenn itu merek apa?”', 'Merek dari Hankook untuk pembeli yang mencari nilai. Bukan merek palsu dan bukan sisa produksi.'], ['“Ada garansi kalau bocor?”', 'Program 90 hari Hankook yang tercatat berakhir 31 Desember 2026, dan hanya untuk kerusakan yang tidak bisa diperbaiki. Pastikan program 2027 sebelum berjanji.']])],
['Latihan Dialog', lat('ganti-velg', 'ban-online')],
uji(['Load index pengganti harus?', ['Sama atau lebih tinggi', 'Boleh lebih rendah'], 0, 'Beban mobil tidak berubah.'], ['Selisih tinggi ban pengganti maksimal menurut Hankook?', ['3%', '10%'], 0, 'Lebih dari itu ditolak.'], ['Load index 91 menahan?', ['615 kg', '910 kg'], 0, 'Per ban, pada tekanan yang benar.'])] },
{ t: 'Oli, Matik, dan Aki', s: '0W-20, DPF, CVT, ATF', b: [
['Ingat Lagi', '<p>Ban: ukuran, load index, speed symbol. Sekarang bagian yang tidak terlihat.</p>', R],
['Inti Hari Ini', '<p>Mobil bensin baru banyak meminta 0W-20. Diesel baru jangan langsung diberi 15W-40. Matik biasa dan CVT memakai cairan yang berbeda.</p>', K],
['Oli Mesin', tb(['Mobil', 'Yang disebut sumber'], [['Avanza, Veloz, HR-V, Xpander', '0W-20'], ['Sigra, Brio, Gran Max', '0W-20 atau 5W-30'], ['Ertiga, Carry', '5W-30'], ['Innova, Fortuner, Hilux diesel', '5W-30'], ['L300 Euro 4', '10W-40']]) + prod('car-super-aiop', 'car-m1-ultimate')],
['Diesel dengan DPF', '<p>DPF menyaring jelaga di knalpot. Abu dari oli menumpuk di sana dan tidak ikut terbakar. Unit ber-DPF butuh oli rendah abu sesuai manual. Tanyakan: ada lampu DPF di dasbor?</p>'],
['Transmisi', tb(['Jenis', 'Cairan', 'Produk'], [['Matik konvensional', 'ATF', 'Dexron-VI, bila manual memintanya'], ['CVT', 'CVT fluid', 'CVTF Multi-Vehicle, cek kode di kemasan'], ['Manual', 'Gear oil', 'Ikuti GL-4 atau GL-5']]) + prod('car-dexron-vi', 'car-cvtf')],
['Aki Mobil', '<p>Satu huruf menentukan. Calya, Agya, Sigra, dan Brio memakai NS40ZL (terminal L). Avanza, Rush, dan Gran Max memakai NS40Z (terminal R). Mobil dengan start-stop perlu aki khusus, misalnya GS ISS, sesuai bawaannya.</p>' + ke('aki', 'Cari aki per kendaraan')],
['Kata ke Pelanggan', '<p>“Oli encer bukan berarti jelek, Pak. Mesin ini memang dirancang untuk 0W-20. Coba kita lihat halaman oli di buku manualnya.”</p>', S],
['Kesalahan Umum', ul(['Memberi 15W-40 ke semua diesel.', 'Mengisi ATF ke CVT.', 'Menebak isi oli. Baca manual dan periksa tongkat ukur.'])],
uji(['CVT diisi?', ['Dexron-VI', 'CVT fluid'], 1, 'Dexron-VI tidak untuk CVT.'], ['Diesel baru dengan DPF butuh?', ['Oli rendah abu sesuai manual', '15W-40 apa saja'], 0, 'Abu menyumbat DPF.'], ['Avanza baru umumnya meminta?', ['0W-20', '20W-50'], 0, 'Cek manualnya.'])] },
{ t: 'Mobil Listrik', s: 'Yang hilang, yang tetap, yang berubah', b: [
['Ingat Lagi', '<p>Mobil bensin: oli, matik, ban, aki. Hari ini oli mesinnya hilang.</p>', R],
['Inti Hari Ini', '<p>Mobil listrik penuh tidak membeli oli mesin. Yang tetap dibeli: ban, aki 12V, coolant, dan cairan rem. Ban jadi penjualan utama.</p>', K],
['Buka Mobil Listrik', d3('ev:rangka', 'v-ev3d', 'Tekan tiap bagian. Bentuk umum untuk belajar, bukan model merek tertentu.')],
['Hilang, Tetap, Berubah', tb(0, [['Hilang', 'Oli mesin, filter oli, busi'], ['Tetap', 'Ban, aki 12V, minyak rem, coolant (spesifikasi khusus)'], ['Berubah', 'Oli gigi reduksi: sedikit dan jarang, ikuti pabrikan']]) + '<p>Plug-in hybrid seperti M6 DM tetap punya mesin dan tetap butuh oli.</p>'],
['Kenapa Bannya Berbeda', ul(['Hankook menyebut mobil listrik bisa sampai 30% lebih berat dari mobil bensin sekelasnya.', 'Tenaga langsung keluar, telapak lebih cepat aus bila sering menghentak.', 'Tanpa suara mesin, suara ban lebih terdengar.', 'Cari tanda XL atau HL dan samakan load index dengan stiker pintu.'])],
['Ukuran yang Sudah Ada Datanya', tb(['Mobil', 'Ukuran'], [['BYD Atto 1', '185/55R16'], ['BYD M6', '225/55R17'], ['BYD Dolphin', '195/60R16, 205/55R16, 205/50R17'], ['Hyundai Ioniq 5', '235/55R19, 255/45R20']]) + prod('ion-evo', 'ventus-prime4')],
['Kata ke Pelanggan', '<p>“Tidak perlu oli mesin, betul, Pak. Tetapi bannya bekerja lebih berat. Boleh saya cek ausnya? Kalau sebelah saja yang habis, kita bereskan spooring dulu.”</p>', S],
['Latihan Dialog', lat('ev-ban-aus', 'ev-armada')],
uji(['Mobil listrik penuh membeli oli mesin?', ['Ya', 'Tidak'], 1, 'Plug-in hybrid masih.'], ['Harus selalu ban khusus EV?', ['Harus', 'Tidak selalu, load index yang wajib'], 1, 'Ikuti ukuran dan kode beban bawaan.'], ['Aki 12V di mobil listrik?', ['Ada', 'Tidak ada'], 0, 'Untuk komputer, kunci pintu, dan lampu.'])] },
{ t: 'Jual ke Dua Pasar', s: 'Toko, pemilik mobil, kantor, rental', b: [
['Ingat Lagi', '<p>Mobil listrik: ban jadi penjualan utama. Mobil bensin: ban, oli, dan aki dalam satu kunjungan.</p>', R],
['Inti Hari Ini', '<p>Pemilik mobil membeli rasa yakin. Perusahaan membeli keteraturan. Produknya sama, kalimatnya berbeda.</p>', K],
['Paket yang Mudah Diucapkan', tb(['Momen', 'Tawarkan bersama'], [['Ganti ban', 'Cek aki dan umur minyak rem'], ['Ganti oli', 'Ukur telapak dan voltase aki'], ['Mobil bekas baru dibeli', 'Cek ban, aki, oli mesin, dan matik'], ['Sebelum mudik', 'Tekanan ban, ban serep, aki']])],
['Untuk Toko dan Bengkel Mitra', ul(['Beri kartu ukuran: lima mobil terlaris di daerahnya.', 'Sarankan stok sedikit tetapi tepat: 175/65R14, 185/65R15, 195/60R16.', 'Bantu cek kode produksi dan putar stok lama lebih dulu.', 'Ajari satu kalimat jual per produk.'])],
['Untuk Kantor, Rental, dan Tambang', ul(['Minta daftar kendaraan: nomor polisi, model, tahun.', 'Isi ukuran ban, tanggal aki, dan oli per unit.', 'Tawarkan jadwal bergilir, bukan sekaligus.', 'Setelah rapi, tanyakan truk dan alat beratnya.'])],
['Kata ke Toko', '<p>“Pelanggan Ibu paling banyak pakai mobil apa? Saya bantu susun lima ukuran yang paling sering keluar, supaya uang Ibu tidak mengendap di stok.”</p>', S],
['Kata ke Perusahaan', '<p>“Saya buatkan satu tabel untuk 12 mobil operasional. Bapak tinggal lihat mana yang jatuh tempo bulan ini.”</p>', S],
['Latihan Dialog', lat('mobil-bekas', 'ban-online', 'double-cabin')],
['Tugas Lapangan', ul(['Foto lima dinding ban mobil di parkiran pelanggan.', 'Cocokkan dengan halaman Mobil.', 'Laporkan ukuran yang belum ada datanya, terutama Chery Q, Rangga, dan Jaecoo J5.'])],
uji(['Perusahaan paling menghargai?', ['Tabel jatuh tempo per unit', 'Brosur tebal'], 0, 'Keteraturan memudahkan persetujuan.'], ['Toko kecil sebaiknya menyetok?', ['Semua ukuran', 'Beberapa ukuran yang sering keluar'], 1, 'Uang tidak mengendap.'], ['Saat ganti ban, cek juga?', ['Aki', 'Cat'], 0, 'Satu kunjungan, dua kebutuhan.'])] },
] },
{ id: 'ev1', t: 'Kenali Mobil Listrik', s: 'Jenis, baterai, ban, servis, dan cara menjualnya.', img: 'm-ioniq5', hari: EV1 }] };
