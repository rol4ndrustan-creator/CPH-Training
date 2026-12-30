// Simulasi percakapan: sales memilih jawaban, pelanggan bereaksi. Tokoh dan angka rekaan.
// l (langkah): [ucapan pelanggan, [[jawaban sales, nilai 0 sampai 2, reaksi pelanggan, alasan], ...]]
export default [
{ id: 'mahal', t: 'Olinya Mahal Sekali', o: 'Pak Anwar', j: 'Kepala workshop, kontraktor alat berat', img: 'v-pc200', m: 'tco1-3', s: 'Pak Anwar baru ditegur soal biaya. Tujuan Anda: mendapat izin uji di dua unit.', l: [
['“Oli kalian dua juta lebih mahal per drum. Saya tidak punya waktu lama.”', [
['Harga kami memang segitu, Pak. Kualitas tidak bisa bohong.', 0, 'Ia melirik jam tangannya. “Semua sales bilang begitu.”', 'Klaim mutu tanpa data tidak menjawab tekanan biaya yang ia rasakan.'],
['Baik, Pak. Unit mana yang paling banyak menghabiskan oli?', 2, '“Excavator 20 ton. Ada delapan.”', 'Satu pertanyaan singkat menghormati waktunya dan membuka data.'],
['Saya coba mintakan diskon ke atasan ya, Pak.', 1, '“Nah, begitu. Berapa persen?”', 'Pembicaraan tetap berjalan, tetapi sekarang hanya soal harga.']]],
['“Delapan unit, 500 jam sebulan, ganti tiap 250 jam.”', [
['Pakai oli kami bisa 500 jam, Pak. Langsung hemat separuh.', 0, '“Tertulis di manual? Kalau mesin rusak, kamu yang ganti?”', 'Jangan menjanjikan interval tanpa manual dan analisa oli.'],
['Satu jam unit berhenti, nilainya berapa untuk Bapak?', 2, 'Ia berpikir sebentar. “Kira-kira enam ratus ribu.”', 'Nilai berhenti dari mulutnya sendiri membuat hitungan sulit dibantah.'],
['Berarti 24 kali ganti setahun ya, Pak.', 1, '“Iya. Terus?”', 'Benar, tetapi belum membawa pembicaraan ke biaya. Lanjutkan dengan nilai berhenti.']]],
['“Oke. Jadi menurut hitunganmu, oli kalian lebih hemat?”', [
['Pasti hemat, Pak. Hampir sembilan juta per unit.', 1, '“Pasti? Kalau intervalnya tidak naik?”', 'Angkanya mungkin benar, tetapi syaratnya disembunyikan. Ia menemukannya sendiri.'],
['Hanya kalau intervalnya lewat 278 jam. Di 250, Bapak malah rugi.', 2, 'Ia mengangkat alis. “Baru kali ini ada yang bilang begitu.”', 'Menyebut syarat dan ruginya lebih dulu membangun kepercayaan.'],
['Nanti saya kirim hitungannya lewat email saja, Pak.', 0, '“Ya sudah, kirim saja.” Ia kembali ke mejanya.', 'Kesempatan menjelaskan hilang. File tanpa penjelasan jarang dibuka.']]],
['“Terus maumu apa?”', [
['Kita ganti delapan unit sekaligus supaya hasilnya cepat terasa.', 0, '“Berani sekali. Tidak dulu.”', 'Risikonya terlalu besar untuk langkah pertama.'],
['Bapak pikir-pikir dulu, nanti saya hubungi lagi.', 1, '“Boleh.” Tidak ada tanggal yang disebut.', 'Sopan, tetapi tanpa langkah berikutnya percakapan ini mudah hilang.'],
['Dua unit dulu, ambil sampel di 250 jam. Boleh saya mulai Senin?', 2, '“Dua unit boleh. Temui Dedi hari Senin.”', 'Langkahnya kecil, ada datanya, dan ada tanggalnya.']]]] },
{ id: 'sobek', t: 'Ban Kalian Jelek!', o: 'Pak Haji Rusdi', j: 'Pemilik armada galian', img: 'f-dual-sidewall-cut', m: 'ban2-4', s: 'Pak Haji menelepon dengan marah. Tujuan Anda: menenangkan, memeriksa, dan mencegah kejadian berulang.', l: [
['“Baru dua bulan sudah sobek! Ban kalian jelek!”', [
['Mungkin sopirnya kurang hati-hati, Pak Haji.', 0, '“Jadi sopir saya yang salah? Bagus!”', 'Menyalahkan orangnya membuat ia makin marah, dan Anda belum punya bukti.'],
['Mengesalkan memang, Pak Haji. Sopir dan truknya aman? Sore ini saya ke pool.', 2, 'Nadanya turun. “Aman. Jam berapa datang?”', 'Akui perasaannya, tanyakan keselamatan, lalu beri tindakan.'],
['Baik, kami ganti baru, Pak Haji.', 0, '“Oke, saya tunggu besok.”', 'Janji yang belum tentu bisa ditepati. Besok masalahnya menjadi dua.']]],
['Di pool. “Ini bannya. Telapaknya masih tebal!”', [
['Ini jelas kurang angin.', 0, '“Kamu baru lihat lima detik.”', 'Mungkin benar, tetapi vonis tanpa mengukur tidak dipercaya.'],
['Boleh saya ukur tekanan semua ban di sumbu ini dulu?', 2, '“Silakan. Saya juga mau tahu.”', 'Mengukur di depannya mengubah perdebatan menjadi pemeriksaan bersama.'],
['Saya foto dulu ya untuk laporan.', 1, '“Foto saja. Terus?”', 'Foto memang perlu, tetapi tekanan ban yang tersisa adalah petunjuk utamanya.']]],
['Hasil ukur: 105, 118, 92, dan 120 psi. Anjurannya 120. “Itu artinya apa?”', [
['Artinya perawatan di sini kurang bagus, Pak Haji.', 0, 'Kepala mekaniknya membuang muka.', 'Anda baru saja mempermalukan orang yang harus menjalankan solusinya.'],
['Dua ban kurang angin. Dindingnya menggembung, jaraknya menyempit, batu mudah terjepit. Kemungkinan itu sebabnya.', 2, '“Oh, jadi batunya terjepit di sini.” Ia menunjuk sobekannya.', 'Jelaskan urutan kejadiannya dan tetap pakai kata “kemungkinan”.'],
['Artinya klaimnya kemungkinan ditolak.', 1, '“Jadi saya rugi sendiri?”', 'Jujur, tetapi terlalu cepat. Ia butuh memahami sebabnya dulu.']]],
['“Terus supaya tidak sobek lagi bagaimana?”', [
['Beli ban yang lebih mahal, Pak Haji.', 0, '“Ujung-ujungnya jualan.”', 'Ban mahal dengan angin kurang akan sobek juga.'],
['Tiap pagi ukur angin dan buang batu di sela ban. Saya pasangkan stiker tekanan di setiap roda.', 2, '“Bagus. Ajari anak-anak sekalian.”', 'Kebiasaan sederhana, ada alatnya, dan Anda ikut membantu.'],
['Nanti saya kirim artikel tentang tekanan angin.', 1, '“Hmm, iya.”', 'Informasinya benar, tetapi tidak ada yang berubah di lapangan.']]]] },
{ id: 'toko', t: 'Stok Saya Masih Banyak', o: 'Koh Acong', j: 'Pemilik toko ban', img: 's-kendari-tire-racks', m: 'soft1-5', s: 'Toko sedang ramai. Tujuan Anda: membantu toko menjual, bukan sekadar menambah stok.', l: [
['“Stok masih banyak. Bulan depan saja.”', [
['Bulan ini ada program, Koh. Sayang kalau dilewatkan.', 0, '“Program terus. Rak saya sudah penuh.”', 'Anda menjawab masalah Anda sendiri, bukan masalahnya.'],
['Siap, Koh. Boleh saya cek raknya sambil Koh melayani pembeli?', 2, '“Cek saja. Jangan ganggu pembeli.”', 'Anda tidak membuang waktunya dan mendapat data langsung.'],
['Baik, Koh. Bulan depan saya ke sini lagi.', 1, '“Oke.”', 'Sopan, tetapi Anda pulang tanpa informasi apa pun.']]],
['Anda menemukan 185/70R14 tinggal dua dan 205/65R15 ada 14. “Bagaimana, penuh kan?”', [
['Penuh sih, tapi masih muat sepuluh lagi, Koh.', 0, 'Ia tertawa masam. “Kamu yang bayar?”', 'Anda melihat rak sebagai ruang kosong, bukan sebagai uang yang tertahan.'],
['Yang 205 banyak. Yang dicari orang justru 185, dan tinggal dua.', 2, '“Oh ya? Tadi memang ada yang cari 185.”', 'Fakta dari raknya sendiri jauh lebih kuat daripada program.'],
['Penataannya bisa dirapikan, Koh.', 1, '“Nanti saja kalau sepi.”', 'Benar, tetapi bukan masalah terbesarnya.']]],
['“Yang 205 itu susah keluarnya. Bagaimana?”', [
['Bukan urusan saya kalau yang itu, Koh.', 0, 'Senyumnya hilang.', 'Barang yang diam adalah alasan ia tidak memesan lagi.'],
['Taruh yang kodenya paling lama di depan. Saya bantu carikan bengkel yang sering pakai 205.', 2, '“Nah, itu baru membantu.”', 'Anda membantu uangnya berputar. Pesanan berikutnya mengikuti.'],
['Diskon saja, Koh.', 1, '“Untungnya sudah tipis.”', 'Bisa menjadi jalan terakhir, tetapi margin toko ikut hilang.']]],
['“Kalau begitu 185 kirim berapa?”', [
['Dua puluh sekalian, Koh. Mumpung laku.', 0, '“Nanti nasibnya seperti yang 205.”', 'Anda mengulang masalah yang baru saja dibahas.'],
['Berapa saja, terserah Koh.', 1, '“Ya sudah, empat.”', 'Ia mengharapkan saran, dan Anda melewatkan peran itu.'],
['Delapan dulu, cukup untuk sekitar dua minggu. Kamis depan saya cek lagi.', 2, '“Kirim delapan.”', 'Jumlahnya ada alasannya dan kunjungan berikutnya sudah terjadwal.']]]] },
{ id: 'diskon', t: 'Potong 5 Persen, Saya PO Hari Ini', o: 'Bu Lina', j: 'Pengadaan, perusahaan logistik', img: 's-makassar-tire-aisle', m: 'tco1-4', s: 'Teknis sudah setuju. Tujuan Anda: menutup pesanan tanpa membuang margin.', l: [
['“Potong 5 persen, saya buatkan PO hari ini.”', [
['Baik, Bu. Deal 5 persen.', 0, '“Cepat sekali. Berarti sebenarnya bisa 8 ya?”', 'Setuju terlalu cepat membuat harga awal terlihat dilebihkan.'],
['Lima persen ini untuk mengejar anggaran, atau ada pembanding, Bu?', 2, '“Anggaran. Lewat sekitar 3 persen.”', 'Anda menemukan kebutuhan sebenarnya, dan angkanya lebih kecil.'],
['Tidak bisa, Bu. Harga sudah pas.', 1, '“Kalau begitu saya tahan dulu PO-nya.”', 'Tegas, tetapi menutup pintu sebelum memahami alasannya.']]],
['“Jadi bagaimana? Saya harus masuk pagu.”', [
['Saya kurangi jumlah bannya saja, Bu.', 1, '“Nanti kurang dua truk dong.”', 'Angkanya masuk, tetapi kebutuhannya tidak terpenuhi.'],
['Bisa dibagi dua pengiriman supaya jatuh di dua periode anggaran?', 2, '“Itu bisa. Saya cek dulu tanggal tutup bukunya.”', 'Masalah anggaran diselesaikan tanpa menyentuh harga.'],
['Saya turunkan ke merek lain yang lebih murah, Bu.', 0, '“Teknis harus mengulang dari awal kalau begitu.”', 'Anda membatalkan persetujuan teknis yang sudah didapat.']]],
['“Kalau saya ambil untuk enam bulan, bisa lebih baik?”', [
['Bisa! Langsung saya kasih 5 persen.', 0, '“Oke, 5 persen ya. Saya catat.”', 'Anda menjanjikan harga yang belum disetujui kantor.'],
['Saya ajukan ke atasan dengan jadwal enam bulan. Jawabannya besok jam sepuluh.', 2, '“Baik. Saya tunggu sebelum rapat.”', 'Ada imbalan volume, ada proses, dan ada waktu yang pasti.'],
['Enam bulan terlalu lama, Bu. Fokus yang sekarang dulu.', 1, '“Oh, ya sudah.”', 'Pesanan enam bulan baru saja Anda lewatkan.']]]] },
{ id: 'oli-hitam', t: 'Oli Hitam, Pasti Palsu', o: 'Pak Iwan', j: 'Sopir sekaligus pemilik truk', img: 'v-fighter', m: 'pel1-1', s: 'Pak Iwan curiga oli yang ia beli palsu. Tujuan Anda: menjawab benar tanpa membuatnya merasa bodoh.', l: [
['“Baru tiga hari sudah hitam. Ini pasti palsu!”', [
['Kalau diesel memang cepat hitam, Pak. Itu jelaga yang diangkat oli.', 2, '“Loh, berarti olinya bekerja?”', 'Penjelasannya pendek, benar, dan menenangkan.'],
['Bapak salah. Hitam itu normal.', 1, '“Ya saya kan tidak tahu.”', 'Isinya benar, tetapi kalimat pertamanya menyerang.'],
['Wah, bisa jadi. Beli di mana, Pak?', 0, '“Tuh kan! Saya ceritakan ke yang lain!”', 'Anda memperkuat tuduhan tanpa bukti apa pun.']]],
['“Terus bagaimana saya tahu ini asli?”', [
['Dirasakan licin atau tidaknya di jari, Pak.', 0, 'Ia menggosok-gosok jarinya. “Licin sih.”', 'Rasa di jari tidak membuktikan mutu atau keaslian oli.'],
['Cek segel, tutup, dan kode produksinya. Simpan notanya. Kalau masih ragu, sampelnya bisa diperiksa laboratorium.', 2, '“Segelnya masih ada di bengkel. Saya foto.”', 'Langkahnya bisa ia lakukan sekarang juga.'],
['Beli langsung ke kami saja, Pak.', 1, '“Iya, lain kali.”', 'Bagus untuk nanti, tetapi keraguannya hari ini belum terjawab.']]],
['“Ini fotonya. Tapi kok warnanya cokelat susu, ya?”', [
['Itu normal juga, Pak.', 0, '“Oke, saya lanjut jalan.”', 'Berbahaya. Warna susu berarti kemungkinan air masuk ke oli.'],
['Jangan dihidupkan dulu, Pak. Itu tanda air masuk ke oli.', 2, '“Waduh. Untung saya tanya.”', 'Tindakan pertama melindungi mesin.'],
['Nanti ganti oli saja kalau sudah sampai, Pak.', 0, '“Masih 200 kilo lagi.”', 'Menjalankan mesin dengan oli bercampur air bisa merusak bearing.']]],
['“Jadi saya harus apa sekarang?”', [
['Cari bengkel terdekat, Pak. Semoga cepat beres.', 1, '“Bengkel mana? Saya bukan orang sini.”', 'Arahnya benar, tetapi ia butuh bantuan yang lebih nyata.'],
['Air radiatornya berkurang? Saya kirim kontak bengkel terdekat, sebutkan olinya bercampur air.', 2, '“Iya, saya tambah terus dua hari ini. Kirim, Mas.”', 'Anda membantu diagnosis dan memberi jalan keluar.'],
['Tambah oli baru sedikit supaya jernih.', 0, '“Oh, bisa begitu?”', 'Airnya tetap ada di dalam mesin dan kerusakannya tertutupi.']]]] },
{ id: 'wa', t: 'Ban 1000-20 Brp', o: 'Nomor tidak dikenal', j: 'Pesan WhatsApp, 20.15', img: 's-kendari-tire-yard', m: 'soft1-4', s: 'Pesan pendek dari calon pembeli baru. Tujuan Anda: mendapat data secukupnya dan janji penawaran.', l: [
['“Ban 1000-20 brp”', [
['Selamat malam. Mohon isi: nama, perusahaan, alamat, jenis unit, jumlah, rute, muatan, dan merek sebelumnya.', 0, 'Centang biru. Tidak ada balasan.', 'Terlalu banyak pertanyaan untuk pesan pertama.'],
['Selamat malam, saya Dika dari CPH. Ada, Pak. Untuk truk apa dan berapa ban?', 2, '“Hino. 6 bj”', 'Ada nama, ada jawaban, dan hanya dua pertanyaan.'],
['Besok ya Pak, sudah tutup.', 1, '“Ok”', 'Jujur, tetapi ia mungkin sudah bertanya ke tiga toko lain.']]],
['“Hino. 6 bj”', [
['Rutenya lebih banyak aspal atau proyek, Pak?', 2, '“Proyek. Muat batu”', 'Satu pertanyaan yang menentukan pola dan PR.'],
['Saya kirim semua pilihan kami ya, Pak.', 0, 'Ia membuka satu dari dua belas foto.', 'Terlalu banyak pilihan membuat orang berhenti memilih.'],
['Hino tipe apa dan tahun berapa, Pak?', 1, '“Lupa. Hijau”', 'Berguna untuk oli. Untuk ban, dinding bannya lebih cepat menjawab.']]],
['“Proyek. Muat batu”', [
['Yang murah ada 14PR, Pak.', 0, '“Boleh”', 'PR lebih rendah untuk muat batu berisiko. Cek PR yang terpasang dulu.'],
['Boleh kirim foto dinding ban yang sekarang? Supaya velg dan PR-nya pas.', 2, 'Foto masuk: 10.00-20 16PR.', 'Satu foto menjawab ukuran, PR, dan jenis konstruksinya.'],
['Berarti ban lug ya, Pak.', 1, '“Lug itu apa”', 'Arahnya benar, istilahnya belum tentu dimengerti.']]],
['“Jadi berapa”', [
['Besok jam 8 saya kirim penawaran 6 ban 16PR, lengkap ban dalam dan flap. Atas nama siapa, Pak?', 2, '“Haji Mansur Maros”', 'Jamnya pasti, isinya jelas, dan Anda mendapat nama.'],
['Harga bisa nego, Pak. Bapak maunya berapa?', 0, '“2jt”', 'Anda membuka tawar-menawar sebelum ia tahu apa yang dibeli.'],
['Nanti saya kabari ya, Pak.', 1, '“Ok”', 'Tanpa jam dan nama, pesan ini mudah terlupa.']]]] },
{ id: 'ev', t: 'Mobil Listrik Masuk Bengkel', o: 'Mas Rian', j: 'Pemilik bengkel ban', img: 'm-atto1', m: 'ev1-4', s: 'Mas Rian menolak mobil listrik karena takut. Tujuan Anda: membantunya menerima pekerjaan ban dengan aman.', l: [
['“Mobil listrik saya tolak saja. Takut kesetrum.”', [
['Tidak bahaya kok, Mas. Sama saja dengan mobil biasa.', 0, '“Kamu yang pegang ya?”', 'Tidak sama. Ada bagian tegangan tinggi yang harus dijauhi.'],
['Hati-hatinya benar, Mas. Untuk pekerjaan roda ada aturannya. Mau saya tunjukkan?', 2, '“Boleh. Apa saja?”', 'Rasa takutnya dihargai, lalu diarahkan ke batas yang jelas.'],
['Ya sudah, tidak usah dipaksakan.', 1, '“Tapi tadi pagi sudah dua yang datang.”', 'Aman, tetapi ia kehilangan pekerjaan yang sebenarnya bisa diterima.']]],
['“Mengangkat mobilnya bagaimana?”', [
['Dongkrak di mana saja yang datar.', 0, 'Ia menunjuk tengah lantai mobil. “Di sini?”', 'Di situ ada paket baterai. Salah angkat bisa merusaknya.'],
['Lihat titik angkat di manual, dan jangan menekan lantai baterai.', 2, '“Oke. Saya cari dulu di manualnya.”', 'Tepat. Manual lebih penting daripada jenis dongkraknya.'],
['Pakai dongkrak yang kuat, Mas.', 1, '“Punya saya tiga ton.”', 'Kekuatan perlu, tetapi letaknya yang menentukan.']]],
['“Bannya 185/55R16. Saya ada yang lebih murah, ukurannya sama.”', [
['Cocok, Mas. Ukurannya sama.', 0, 'Ia mulai melepas velg.', 'Ukuran sama belum tentu kuat memikul beban yang sama.'],
['Cek load index dan tanda XL di ban lamanya dulu. Tidak boleh turun.', 2, '“Oh, ini ada angkanya. Saya bandingkan.”', 'Mobil listrik umumnya lebih berat, jadi load index sangat menentukan.'],
['Harus pakai ban khusus EV, Mas.', 1, '“Yang ada tulisan EV saja?”', 'Tidak wajib. Yang wajib adalah ukuran, load index, dan speed symbol sesuai bawaan.']]],
['Saat diangkat, terlihat penyok dalam di lantai baterai. “Ini lanjut?”', [
['Lanjut saja, cuma ganti ban.', 0, 'Ia ragu, tetapi mengambil kunci roda.', 'Baterai yang rusak bisa berbahaya. Pekerjaan harus berhenti.'],
['Berhenti dulu. Turunkan, jauhkan orang, dan minta pemiliknya menghubungi bengkel resmi.', 2, '“Untung kelihatan. Saya telepon pemiliknya.”', 'Keputusan ini melindungi mekanik dan pelanggan.'],
['Foto dulu untuk bukti.', 1, '“Sudah. Terus bagaimana?”', 'Foto berguna, tetapi amankan orangnya lebih dulu.']]]] },
{ id: 'pabrik', t: 'Kami Sudah Punya Pemasok', o: 'Bu Maya', j: 'Supervisor, pabrik pengolahan', img: 's-smelter', m: 'soft1-2', s: 'Kunjungan pertama. Tujuan Anda: menemukan satu masalah yang layak ditindaklanjuti.', l: [
['“Kami sudah ada pemasok, dan kontraknya masih jalan.”', [
['Pemasoknya siapa, Bu? Kami pasti lebih bagus.', 0, '“Silakan titip brosur di depan.”', 'Menyerang pemasok berarti menyerang keputusannya.'],
['Baik, Bu. Saya tidak meminta Ibu mengganti. Titik mana yang masih sering merepotkan?', 2, 'Ia diam sebentar. “Motor kipas. Empat terbakar tahun ini.”', 'Tekanannya hilang, lalu Anda bertanya tentang masalahnya.'],
['Kontraknya sampai kapan, Bu?', 1, '“Juni.”', 'Data berguna, tetapi belum ada alasan baginya untuk bertemu Anda lagi.']]],
['“Empat motor terbakar tahun ini.”', [
['Pakai Polyrex EM, Bu. Khusus motor listrik.', 1, '“Apa itu? Kirim saja brosurnya.”', 'Produknya mungkin tepat, tetapi terlalu cepat. Penyebabnya belum diketahui.'],
['Waktu dibuka, bearing-nya bagaimana? Siapa yang mengisi greasenya?', 2, '“Dua macet. Yang mengisi tim conveyor.”', 'Pertanyaan masalah yang tepat. Dua petunjuk langsung muncul.'],
['Wah, itu pasti karena greasenya jelek.', 0, '“Kamu belum melihat motornya.”', 'Vonis tanpa pemeriksaan.']]],
['“Memangnya kenapa kalau greasenya sama dengan conveyor?”', [
['Akibatnya apa kalau satu kipas mati, Bu?', 2, '“Satu lini turun setengah hari.”', 'Pertanyaan akibat membuat nilainya jelas sebelum Anda menjelaskan.'],
['Pengentalnya bisa berbeda. Kalau tercampur, grease bisa melunak dan keluar.', 1, '“Oh, begitu.”', 'Penjelasannya benar. Akan lebih kuat setelah akibatnya disebut.'],
['Pokoknya tidak boleh, Bu.', 0, '“Kenapa?”', 'Larangan tanpa alasan tidak mengubah kebiasaan.']]],
['“Setengah hari satu lini. Mahal juga, ya.”', [
['Kalau begitu langsung kami kirim 20 pail, Bu.', 0, '“Pelan-pelan, Mas.”', 'Ia baru menyadari masalahnya, belum siap membeli.'],
['Saya siapkan daftar cek: pelat nama, jenis grease, dan takaran. Kamis kita cek dua motor?', 2, '“Kamis jam sembilan. Saya ajak tim mekanik.”', 'Langkahnya berguna walau ia belum membeli apa pun.'],
['Betul, Bu. Nanti saya telepon lagi.', 1, '“Baik.”', 'Momentumnya hilang karena tidak ada tanggal.']]]] },
{ id: 'direksi', t: 'Sepuluh Menit dengan Direksi', o: 'Pak Surya', j: 'Direktur keuangan', img: 's-jakarta-racking-aisle', m: 'tco1-5', s: 'Anda membawa hitungan TCO untuk delapan excavator. Tujuan Anda: izin uji dua unit.', l: [
['“Silakan, waktunya sepuluh menit.”', [
['Kami berdiri sejak lama dan memegang banyak merek ternama.', 0, 'Ia membuka ponselnya.', 'Profil perusahaan bukan alasan ia memberi Anda sepuluh menit.'],
['Perkiraan hemat Rp71 juta setahun untuk delapan unit, dengan satu syarat.', 2, '“Syaratnya apa?”', 'Angka dulu, lalu syaratnya. Ia langsung ikut berpikir.'],
['Saya jelaskan dulu apa itu TCO ya, Pak.', 1, '“Saya tahu TCO. Lanjut.”', 'Direktur keuangan tidak perlu definisi.']]],
['“Angka Rp71 juta itu dari mana?”', [
['Dari pengalaman kami di pelanggan lain, Pak.', 0, '“Pelanggan lain bukan kami.”', 'Angka orang lain mudah ditolak.'],
['Jam kerja dan nilai berhenti dari Pak Anwar, tanggal 12. Yang belum pasti hanya interval 350 jam.', 2, 'Ia menoleh ke Pak Anwar, yang mengangguk.', 'Sumbernya ada di ruangan yang sama, dan asumsinya disebut terang-terangan.'],
['Dari kalkulator kami, Pak. Sudah otomatis.', 1, '“Isinya siapa yang memasukkan?”', 'Alatnya bukan sumber. Yang ditanya adalah datanya.']]],
['“Kalau intervalnya tetap 250 jam?”', [
['Tidak mungkin, Pak. Oli kami pasti kuat.', 0, '“Di bisnis tidak ada yang pasti.”', 'Jawaban ini menghapus kepercayaan yang baru terbentuk.'],
['Bapak rugi Rp4,8 juta per unit. Ada di baris ketiga.', 2, '“Jarang ada yang menulis itu.”', 'Skenario rugi yang disiapkan sendiri membuat angka lain dipercaya.'],
['Itu yang nanti kita lihat, Pak.', 1, '“Jadi belum dihitung?”', 'Terdengar menghindar, padahal angkanya sudah Anda punya.']]],
['“Biaya laboratorium siapa yang menanggung?”', [
['Kami, Pak. Gratis semua.', 0, '“Bagus. Tolong ditulis.”', 'Janji di depan direksi sulit ditarik. Pastikan dulu ke kantor.'],
['Itu belum saya pastikan. Besok sebelum jam dua belas saya kabari.', 2, '“Baik. Dua unit dulu. Anwar, tolong kawal.”', 'Mengaku belum tahu, lalu memberi batas waktu, lebih baik daripada berjanji.'],
['Biasanya pelanggan, Pak.', 1, '“Biasanya?”', 'Kata “biasanya” membuka tawar-menawar baru.']]]] },
{ id: 'keluarga', t: 'Yang Penting Bulat', o: 'Pak Andi', j: 'Ayah dua anak, pemilik Rush', img: 'm-rush', m: 'mobil1-2', s: 'Pak Andi mencari ban termurah sebelum mudik. Tujuan Anda: membantunya memilih yang aman tanpa menakut-nakuti.', l: [
['“Yang paling murah berapa? Yang penting bulat.”', [
['Yang murah jangan, Pak. Bahaya untuk keluarga.', 0, 'Ia mundur selangkah. “Saya lihat-lihat dulu.”', 'Menakut-nakuti membuat orang pergi.'],
['Ada, Pak. Mobilnya untuk di kota atau mau jalan jauh?', 2, '“Minggu depan mudik ke Mamuju.”', 'Pertanyaannya dijawab, lalu kebutuhannya digali.'],
['Yang ini paling murah, Pak.', 1, '“Oke, pasang dua.”', 'Ia terlayani, tetapi Anda tidak tahu ia akan menempuh perjalanan jauh.']]],
['“Mudik ke Mamuju, istri dan dua anak.”', [
['Bannya boleh saya lihat, Pak? Sekalian ban serepnya.', 2, '“Boleh. Serepnya tidak pernah saya cek.”', 'Pemeriksaan singkat memberi alasan yang nyata.'],
['Kalau begitu ambil yang paling mahal, Pak.', 0, '“Wah, tidak dulu.”', 'Lompatan terbesar tanpa alasan.'],
['Hati-hati di jalan ya, Pak.', 1, '“Iya, Mas.”', 'Ramah, tetapi belum membantu apa pun.']]],
['Dua ban depan tipis, serepnya hanya 15 psi. “Parah ya?”', [
['Parah, Pak. Bisa celaka.', 0, 'Istrinya terlihat cemas.', 'Faktanya cukup. Kata “celaka” tidak menambah informasi.'],
['Alurnya tinggal sedikit, jadi kurang kuat membuang air saat hujan. Serepnya tinggal diisi.', 2, '“Oh, itu gunanya alur.”', 'Satu fungsi, satu akibat, tanpa menakut-nakuti.'],
['Lumayan, Pak.', 1, '“Lumayan bagus atau lumayan jelek?”', 'Pelanggan butuh jawaban yang jelas.']]],
['“Jadi yang mana? Saya bingung.”', [
['Terserah Bapak saja, semuanya bagus.', 0, '“Ya sudah, saya pikir dulu.”', 'Ia meminta bantuan memilih, dan Anda mengembalikan bebannya.'],
['Saya siapkan dua. Yang ini cukup untuk di kota, yang ini saya sarankan untuk mudik. Coba bandingkan alurnya.', 2, 'Ia meraba keduanya. “Yang ini saja. Sepasang.”', 'Dua pilihan, satu rekomendasi, dan alasannya bisa diraba.'],
['Saya tunjukkan enam pilihan, Pak.', 1, '“Bedanya apa saja ini?”', 'Pilihan yang terlalu banyak memperlambat keputusan.']]]] },
];
