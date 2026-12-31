// Simulasi percakapan: sales memilih jawaban, pelanggan bereaksi. Tokoh dan angka rekaan.
// l (langkah): [ucapan pelanggan, [[jawaban sales, nilai 0 sampai 2, reaksi pelanggan, alasan], ...]]
export default [
{ id: 'mahal', t: 'Harga Oli Dinilai Terlalu Mahal', o: 'Pak Anwar', j: 'Kepala workshop, kontraktor alat berat', img: 'p-mobil-delvac-modern-15w-40-super-defense', m: 'tco1-3', s: 'Pak Anwar baru saja ditegur atasannya karena biaya perawatan naik. Tujuan Anda: mendapat izin uji coba oli di dua unit.', l: [
['“Oli kalian lebih mahal dua juta per drum. Langsung saja ya, saya lagi banyak kerjaan.”', [
['Harganya memang segitu, Pak. Ada harga, ada kualitas, yang lain juga begitu.', 0, 'Pak Anwar melihat jam tangannya. “Semua sales juga bilang begitu.”', 'Mengatakan produk berkualitas tanpa bukti tidak membantu pelanggan yang sedang ditekan soal biaya.'],
['Baik, Pak, saya langsung saja. Unit mana yang paling banyak pakai oli?', 2, '“Excavator 20 ton. Di sini ada delapan.”', 'Sales menghargai waktu pelanggan dan langsung memperoleh data untuk menghitung biaya.'],
['Baik, Pak. Saya coba ajukan diskon ke atasan saya dulu, ya.', 1, '“Nah, begitu dong. Bisa berapa persen?”', 'Pak Anwar masih mau berbicara, tetapi pembahasan selanjutnya hanya berkisar pada harga.']]],
['“Delapan unit itu jalan 500 jam sebulan. Olinya kami ganti tiap 250 jam.”', [
['Kalau pakai oli kami bisa sampai 500 jam, Pak. Biayanya langsung hemat separuh.', 0, '“Di buku manual ada, nggak? Kalau mesinnya rusak, kamu yang ganti?”', 'Jangan menjanjikan jadwal ganti oli yang lebih panjang sebelum memeriksa buku manual dan hasil cek sampel oli.'],
['Kalau satu unit berhenti satu jam, Pak, kira-kira kerugiannya berapa?', 2, 'Pak Anwar berpikir sebentar. “Sekitar enam ratus ribu.”', 'Angka kerugian disebutkan oleh pelanggan sendiri, sehingga hasil perhitungan nanti lebih mudah diterima.'],
['Berarti dalam setahun satu unit ganti oli 24 kali ya, Pak?', 1, '“Iya. Terus?”', 'Perhitungannya benar, tetapi belum menyentuh biaya. Lanjutkan dengan menanyakan kerugian saat unit berhenti.']]],
['“Oke. Jadi menurut hitunganmu, oli kalian lebih hemat?”', [
['Pasti lebih hemat, Pak. Hitungan saya hampir sembilan juta per unit setahun.', 1, '“Pasti? Kalau jam gantinya nggak bisa lebih panjang bagaimana?”', 'Angkanya mungkin benar, tetapi syaratnya tidak disampaikan. Akibatnya, pelanggan yang menemukan kelemahannya.'],
['Hemat kalau gantinya bisa di atas 278 jam, Pak. Kalau tetap 250 jam, Bapak malah rugi.', 2, 'Pak Anwar mengangguk. “Baru kali ini ada sales yang bilang begitu.”', 'Sales menyampaikan syarat dan risikonya lebih dahulu, sehingga pelanggan lebih percaya.'],
['Supaya lebih jelas, hitungan lengkapnya nanti saya kirim lewat email saja ya, Pak.', 0, '“Ya sudah, kirim saja.” Pak Anwar kembali ke mejanya.', 'Kesempatan untuk menjelaskan langsung terlewat. File yang dikirim tanpa penjelasan jarang dibaca.']]],
['“Terus, maunya kamu bagaimana?”', [
['Kalau bisa, langsung delapan unit diganti semua, Pak, supaya hasilnya cepat terlihat.', 0, '“Wah, berani sekali kamu. Jangan dulu.”', 'Meminta semua unit sejak awal terlalu berisiko bagi pelanggan yang belum melihat hasilnya.'],
['Silakan Bapak pertimbangkan dulu. Nanti saya hubungi Bapak lagi.', 1, '“Boleh.” Tidak ada tanggal yang disepakati.', 'Jawabannya sopan, tetapi tidak ada jadwal tindak lanjut. Peluang seperti ini sering hilang begitu saja.'],
['Kita coba dua unit dulu, Pak, sampelnya diambil di 250 jam. Boleh saya mulai Senin?', 2, '“Kalau dua unit boleh. Senin kamu temui Dedi, ya.”', 'Permintaannya ringan, hasilnya dapat diukur, dan tanggal mulainya jelas.']]]] },
{ id: 'sobek', t: 'Keluhan Ban Sobek Samping', o: 'Pak Haji Rusdi', j: 'Pemilik armada galian', img: 'f-dual-sidewall-cut', m: 'ban2-4', s: 'Pak Haji menelepon dalam keadaan marah. Tujuan Anda: menenangkan pelanggan, memeriksa ban, dan mencegah kerusakan yang sama terulang.', l: [
['“Baru dua bulan dipakai sudah sobek! Ban kalian ini jelek!”', [
['Mungkin sopirnya yang kurang hati-hati di jalan, Pak Haji.', 0, '“Oh, jadi sopir saya yang salah? Bagus!”', 'Menyalahkan sopir membuat pelanggan semakin marah, apalagi penyebabnya belum diperiksa.'],
['Wajar kalau Pak Haji kesal. Sopir dan truknya aman? Sore ini saya ke pool.', 2, 'Suaranya mulai tenang. “Aman. Kamu datang jam berapa?”', 'Sales memahami kekesalan pelanggan, menanyakan keselamatan, lalu berjanji datang ke lokasi.'],
['Baik, Pak Haji, bannya kami ganti baru. Besok saya antar ke pool.', 0, '“Oke, besok saya tunggu.”', 'Penggantian belum tentu disetujui. Jika janji ini tidak terpenuhi, masalahnya bertambah.']]],
['Di pool. “Ini bannya. Kembangnya saja masih tebal!”', [
['Kalau dilihat dari sobekannya, ini jelas karena kurang angin, Pak Haji.', 0, '“Kamu baru lihat lima detik sudah tahu?”', 'Dugaan tersebut mungkin benar, tetapi pelanggan sulit percaya sebelum ada hasil pengukuran.'],
['Boleh saya ukur dulu angin semua ban di as ini, Pak Haji?', 2, '“Silakan. Saya juga mau tahu.”', 'Pengukuran dilakukan bersama pelanggan, sehingga pembahasan berdasar pada data dan tidak menjadi perdebatan.'],
['Saya foto dulu bannya ya, Pak Haji, untuk laporan ke kantor.', 1, '“Foto saja. Setelah itu apa?”', 'Foto memang diperlukan, tetapi petunjuk utamanya ada pada tekanan angin ban di sebelahnya.']]],
['Hasil ukur: 105, 118, 92, dan 120 psi. Tekanan yang dianjurkan 120. “Itu artinya apa?”', [
['Artinya perawatan ban di pool ini memang masih kurang, Pak Haji. Anginnya jarang diperiksa.', 0, 'Kepala mekanik yang ikut mendengar langsung membuang muka.', 'Ucapan ini mempermalukan kepala mekanik, padahal ia yang nanti menjalankan perbaikannya.'],
['Dua ban ini kurang angin, Pak Haji, jadi dindingnya mengembung dan batu mudah terjepit. Kemungkinan itu sebabnya.', 2, '“Oh, jadi batunya terjepit di sini.” Pak Haji menunjuk bagian yang sobek.', 'Sales menjelaskan urutan kejadiannya dengan sederhana dan tetap memakai kata “kemungkinan”.'],
['Kalau anginnya seperti ini, Pak Haji, terus terang klaimnya kemungkinan besar akan ditolak.', 1, '“Jadi saya yang rugi sendiri?”', 'Jawabannya jujur, tetapi terlalu cepat. Pelanggan perlu memahami penyebabnya terlebih dahulu.']]],
['“Terus, supaya nggak sobek lagi bagaimana?”', [
['Sebaiknya Pak Haji pakai ban yang kelasnya lebih tinggi. Harganya memang lebih mahal, tapi lebih kuat.', 0, '“Ujung-ujungnya jualan juga.”', 'Ban yang lebih mahal tetap dapat sobek jika tekanan anginnya kurang.'],
['Tiap pagi anginnya diukur dan batu di sela ban dibuang, Pak Haji. Nanti saya tempelkan stiker angka anginnya.', 2, '“Bagus. Sekalian ajari anak-anak di sini, ya.”', 'Langkahnya mudah dilakukan setiap hari, angkanya selalu terlihat, dan sales ikut membantu.'],
['Nanti saya kirimkan artikel tentang tekanan angin ban ke WhatsApp Pak Haji, supaya bisa dibaca tim.', 1, '“Hmm, iya.”', 'Isi artikelnya benar, tetapi belum tentu mengubah kebiasaan di lapangan.']]]] },
{ id: 'toko', t: 'Toko Ban Masih Punya Banyak Stok', o: 'Koh Acong', j: 'Pemilik toko ban', img: 's-kendari-tire-racks', m: 'soft1-5', s: 'Toko sedang ramai pembeli. Tujuan Anda: membantu toko menjual stoknya, tidak hanya menambah pesanan.', l: [
['“Stok saya masih banyak. Bulan depan saja, ya.”', [
['Bulan ini kami sedang ada program bagus, Koh. Sayang sekali kalau dilewatkan.', 0, '“Program terus. Rak saya sudah penuh.”', 'Program lebih menguntungkan target sales. Masalah stok Koh Acong belum ditanggapi.'],
['Baik, Koh. Boleh saya cek raknya sebentar? Koh Acong layani pembeli saja dulu.', 2, '“Cek saja, tapi jangan ganggu pembeli, ya.”', 'Pekerjaan pemilik toko tidak terganggu dan sales memperoleh data langsung dari rak.'],
['Baik, Koh, tidak apa-apa. Kalau begitu, bulan depan saya ke sini lagi untuk cek stoknya.', 1, '“Oke.”', 'Jawabannya sopan, tetapi sales pulang tanpa memperoleh informasi apa pun.']]],
['Di rak, 185/70R14 tinggal dua, sedangkan 205/65R15 ada 14. “Bagaimana? Penuh, kan?”', [
['Memang sudah lumayan penuh, Koh, tapi kalau ditata lagi masih muat sepuluh ban.', 0, 'Koh Acong tertawa kecut. “Kamu yang bayar?”', 'Sales hanya melihat tempat kosong, sedangkan bagi toko, ban di rak adalah modal yang belum kembali.'],
['Yang 205 masih banyak, Koh. Tapi 185 tinggal dua, padahal banyak dicari.', 2, '“Oh ya? Tadi memang ada yang cari 185.”', 'Data dari rak toko sendiri lebih meyakinkan daripada penjelasan tentang program.'],
['Penuh, Koh. Kalau berkenan, saya bantu rapikan dulu susunan bannya.', 1, '“Nanti saja kalau sudah sepi.”', 'Tawarannya baik, tetapi belum menjawab masalah utama toko.']]],
['“Yang 205 itu susah lakunya. Bagaimana, ya?”', [
['Wah, kalau soal itu saya kurang bisa bantu, Koh. Itu tergantung pembeli di sini.', 0, 'Senyum Koh Acong langsung hilang.', 'Jika stok lama tidak terjual, toko tidak akan memesan lagi.'],
['Yang kodenya paling lama ditaruh di depan, Koh. Saya bantu carikan bengkel yang biasa pakai 205.', 2, '“Nah, itu baru membantu.”', 'Sales membantu stok lama terjual sehingga modal toko berputar dan pesanan berikutnya terbuka.'],
['Coba dikasih diskon saja, Koh, supaya bannya cepat habis dan raknya bisa diisi lagi.', 1, '“Untungnya saja sudah tipis.”', 'Diskon dapat menjadi pilihan terakhir karena mengurangi keuntungan toko.']]],
['“Kalau begitu, yang 185 saya ambil berapa?”', [
['Ambil dua puluh sekalian saja, Koh, mumpung ukurannya lagi banyak dicari orang.', 0, '“Nanti nasibnya sama seperti yang 205.”', 'Saran ini mengulang masalah stok menumpuk yang baru saja dibahas.'],
['Terserah Koh Acong saja. Berapa pun yang dipesan, kami siap kirim.', 1, '“Ya sudah, empat saja.”', 'Pelanggan meminta saran jumlah, tetapi sales tidak memberikannya.'],
['Delapan dulu, Koh, cukup untuk sekitar dua minggu. Kamis depan saya cek lagi.', 2, '“Oke, kirim delapan.”', 'Jumlah yang disarankan memiliki dasar dan jadwal kunjungan berikutnya jelas.']]]] },
{ id: 'diskon', t: 'Minta Diskon 5 Persen untuk PO Hari Ini', o: 'Bu Lina', j: 'Pengadaan, perusahaan logistik', img: 'p-ah30', m: 'tco1-4', s: 'Bagian teknis sudah menyetujui produknya. Tujuan Anda: mendapat PO tanpa mengorbankan margin.', l: [
['“Kalau bisa potong 5 persen, PO-nya saya buatkan hari ini.”', [
['Baik, Bu, saya setuju 5 persen. Kapan PO-nya bisa saya terima?', 0, '“Cepat sekali. Berarti sebenarnya bisa 8, ya?”', 'Persetujuan yang terlalu cepat memberi kesan bahwa harga awal sengaja dinaikkan.'],
['Lima persen itu untuk menyesuaikan anggaran, Bu, atau ada pembanding?', 2, '“Untuk anggaran. Kami lewat sekitar 3 persen.”', 'Sales mengetahui alasan permintaan diskon, dan kebutuhannya ternyata lebih kecil.'],
['Mohon maaf, Bu, tidak bisa. Harga di penawaran itu sudah harga terbaik dari kami.', 1, '“Kalau begitu PO-nya saya tahan dulu.”', 'Jawabannya tegas, tetapi pembicaraan terhenti sebelum alasan pelanggan diketahui.']]],
['“Jadi bagaimana? Totalnya harus masuk pagu anggaran.”', [
['Bagaimana kalau jumlah bannya saya kurangi, Bu, supaya totalnya masuk pagu?', 1, '“Nanti dua truk nggak kebagian ban, dong.”', 'Totalnya masuk anggaran, tetapi kebutuhan ban pelanggan tidak terpenuhi.'],
['Bagaimana kalau pengirimannya dibagi ke dua periode anggaran, Bu?', 2, '“Itu bisa. Saya cek dulu tanggal tutup bukunya.”', 'Kendala anggaran dapat diatasi tanpa menurunkan harga.'],
['Bagaimana kalau saya ganti dengan merek lain yang harganya lebih murah, Bu?', 0, '“Kalau begitu, bagian teknis harus mengulang dari awal.”', 'Penggantian merek membatalkan persetujuan teknis yang sudah diperoleh.']]],
['“Kalau saya pesan untuk enam bulan, harganya bisa lebih baik?”', [
['Bisa sekali, Bu! Kalau enam bulan, langsung saya beri potongan 5 persen sekarang.', 0, '“Oke, 5 persen, ya. Saya catat.”', 'Sales menjanjikan harga yang belum disetujui oleh kantor.'],
['Saya ajukan ke atasan dengan jadwal enam bulan itu, Bu. Besok jam sepuluh saya kabari.', 2, '“Baik. Saya tunggu sebelum rapat, ya.”', 'Potongan harga dikaitkan dengan jumlah pesanan, diajukan sesuai prosedur, dan waktu jawabannya jelas.'],
['Kalau enam bulan rasanya terlalu lama, Bu. Bagaimana kalau pesanan yang sekarang dulu?', 1, '“Oh, ya sudah.”', 'Sales melewatkan peluang pesanan enam bulan yang ditawarkan pelanggan.']]]] },
{ id: 'oli-hitam', t: 'Oli Cepat Hitam dan Diduga Palsu', o: 'Pak Iwan', j: 'Sopir sekaligus pemilik truk', img: 'f-hydro-oil-sample', m: 'pel1-1', s: 'Pak Iwan curiga oli yang dibelinya palsu. Tujuan Anda: memberi penjelasan yang benar tanpa menyudutkan pelanggan.', l: [
['“Baru tiga hari dipakai sudah hitam. Ini pasti oli palsu!”', [
['Kalau mesin diesel memang cepat hitam, Pak. Itu jelaga yang diangkat oleh olinya.', 2, '“Loh, berarti olinya kerja, ya?”', 'Penjelasannya singkat, benar, dan membuat pelanggan lebih tenang.'],
['Bapak salah paham. Oli yang cepat hitam seperti itu normal untuk mesin diesel.', 1, '“Ya saya kan nggak tahu.”', 'Penjelasannya benar, tetapi kalimat pembukanya menyalahkan pelanggan.'],
['Wah, bisa jadi itu palsu, Pak. Waktu itu Bapak belinya di toko mana?', 0, '“Tuh, kan! Saya kasih tahu teman-teman yang lain!”', 'Sales membenarkan tuduhan pelanggan padahal belum ada bukti.']]],
['“Terus, bagaimana saya tahu kalau oli ini asli?”', [
['Coba dirasakan di jari, Pak. Kalau masih licin, biasanya olinya asli dan masih bagus.', 0, 'Pak Iwan menggosokkan oli di jarinya. “Licin, sih.”', 'Rasa licin di jari tidak membuktikan bahwa oli tersebut asli atau berkualitas baik.'],
['Cek segel, tutup, dan kode produksinya, Pak. Kalau masih ragu, sampelnya bisa diperiksa di lab.', 2, '“Segelnya masih ada di bengkel. Saya foto, ya.”', 'Langkah pemeriksaannya jelas dan dapat langsung dilakukan oleh pelanggan.'],
['Supaya aman, lain kali Bapak beli olinya langsung ke kami saja. Barangnya pasti asli.', 1, '“Iya, lain kali.”', 'Saran ini berguna untuk pembelian berikutnya, tetapi keraguan pelanggan saat ini belum terjawab.']]],
['“Ini fotonya. Tapi kok warnanya jadi cokelat susu, ya?”', [
['Itu juga masih normal, Pak. Aman, Bapak bisa lanjut jalan.', 0, '“Oke, saya lanjut jalan.”', 'Jawaban ini berbahaya. Oli yang berwarna seperti susu menandakan kemungkinan ada air di dalamnya.'],
['Mesinnya jangan dihidupkan dulu, Pak. Itu tanda oli tercampur air.', 2, '“Waduh. Untung saya tanya.”', 'Prioritas pertama adalah mencegah kerusakan mesin yang lebih parah.'],
['Nanti kalau sudah sampai tujuan, olinya langsung diganti ya, Pak.', 0, '“Masih 200 kilo lagi.”', 'Mesin yang terus berjalan dengan oli bercampur air berisiko mengalami kerusakan bearing (metal).']]],
['“Jadi, sekarang saya harus bagaimana?”', [
['Sebaiknya Bapak cari bengkel terdekat dulu. Mudah-mudahan cepat selesai dan bisa jalan lagi, Pak.', 1, '“Bengkel mana? Saya bukan orang sini.”', 'Sarannya tepat, tetapi pelanggan masih membutuhkan bantuan untuk menemukan bengkel.'],
['Air radiatornya sering berkurang, Pak? Saya kirim nomor bengkel terdekat. Sampaikan olinya campur air.', 2, '“Iya, dua hari ini saya tambah terus. Tolong kirim nomornya, Mas.”', 'Sales membantu mencari penyebabnya sekaligus memberi jalan keluar.'],
['Coba tambahkan sedikit oli baru dulu, Pak, supaya warnanya jernih lagi dan truknya bisa jalan.', 0, '“Oh, bisa begitu?”', 'Air tetap berada di dalam mesin. Menambah oli hanya menyamarkan kerusakannya.']]]] },
{ id: 'wa', t: 'Tanya Harga Ban 1000-20 di WhatsApp', o: 'Nomor tidak dikenal', j: 'Pesan WhatsApp, 20.15', img: 'p-m9097', m: 'soft1-4', s: 'Calon pelanggan baru mengirim pesan singkat. Tujuan Anda: memperoleh data yang diperlukan dan menjanjikan waktu pengiriman penawaran.', l: [
['“Ban 1000-20 brp”', [
['Selamat malam. Mohon diisi: nama, perusahaan, alamat, jenis unit, jumlah, rute, muatan, dan merek sebelumnya.', 0, 'Pesan sudah dibaca, tetapi tidak dibalas.', 'Terlalu banyak pertanyaan di pesan pertama membuat calon pelanggan enggan membalas.'],
['Selamat malam, Pak. Saya Dika dari CPH. Bannya ada. Untuk truk apa dan butuh berapa, Pak?', 2, '“Hino. 6 bj”', 'Sales memperkenalkan diri, menjawab pertanyaan, dan hanya menanyakan dua hal.'],
['Selamat malam, Pak. Mohon maaf, kantor kami sudah tutup. Besok pagi saya balas lagi, ya.', 1, '“Ok”', 'Jawabannya jujur, tetapi calon pelanggan mungkin sudah bertanya ke toko lain.']]],
['“Hino. 6 bj”', [
['Baik, Pak. Truknya lebih sering lewat aspal atau masuk proyek?', 2, '“Proyek. Muat batu”', 'Satu pertanyaan ini membantu menentukan jenis kembang dan PR yang sesuai.'],
['Baik, Pak. Saya kirim foto semua pilihan ban kami dulu ya, silakan dilihat.', 0, 'Dari dua belas foto yang dikirim, hanya satu yang dibuka.', 'Terlalu banyak pilihan membuat calon pelanggan sulit memutuskan.'],
['Baik, Pak. Hino-nya tipe apa dan keluaran tahun berapa?', 1, '“Lupa. Hijau”', 'Data ini berguna untuk memilih oli. Untuk ban, informasinya lebih cepat diperoleh dari dinding ban.']]],
['“Proyek. Muat batu”', [
['Kalau Bapak mau yang lebih murah, kami ada yang 14PR. Barangnya siap kirim.', 0, '“Boleh”', 'PR yang lebih rendah berbahaya untuk muatan batu. Periksa dahulu PR ban yang terpasang.'],
['Boleh minta foto samping ban yang sekarang, Pak? Supaya ukuran dan PR-nya pas.', 2, 'Foto diterima: 10.00-20 16PR.', 'Dari satu foto, sales mengetahui ukuran, PR, dan jenis bannya, yaitu ban kawat (radial) atau ban benang (bias).'],
['Kalau untuk muat batu di proyek, berarti cocoknya pakai ban lug ya, Pak.', 1, '“Lug itu apa”', 'Sarannya tepat, tetapi pelanggan tidak mengenal istilahnya. Gunakan sebutan kembang kasar (lug).']]],
['“Jadi berapa”', [
['Besok jam 8 saya kirim penawaran 6 ban 16PR, lengkap dengan ban dalam dan selendang. Atas nama siapa, Pak?', 2, '“Haji Mansur Maros”', 'Waktu dan isi penawaran jelas, termasuk selendang (flap), dan sales memperoleh nama pelanggan.'],
['Harganya masih bisa nego, Pak. Kalau boleh tahu, Bapak maunya di harga berapa per ban? Nanti saya usahakan.', 0, '“2jt”', 'Tawar-menawar dimulai sebelum pelanggan mengetahui produk yang ditawarkan.'],
['Saya cek dulu harga dan stoknya di gudang ya, Pak. Nanti kalau sudah ada, saya kabari lagi lewat WhatsApp.', 1, '“Ok”', 'Tidak ada waktu yang dijanjikan dan nama pelanggan belum ditanyakan, sehingga pesan ini mudah terlupakan.']]]] },
{ id: 'ev', t: 'Bengkel Ragu Menangani Mobil Listrik', o: 'Mas Rian', j: 'Pemilik bengkel ban', img: 'm-atto1', m: 'ev1-4', s: 'Mas Rian menolak mobil listrik karena takut tersengat listrik. Tujuan Anda: membantunya menerima pekerjaan ban dengan cara yang aman.', l: [
['“Kalau mobil listrik saya tolak saja. Takut kesetrum.”', [
['Nggak bahaya kok, Mas. Kerjanya sama saja seperti mobil biasa, jadi terima saja.', 0, '“Kalau begitu kamu yang pegang, ya?”', 'Pernyataan ini keliru. Mobil listrik memiliki komponen tegangan tinggi yang tidak boleh disentuh.'],
['Memang harus hati-hati, Mas. Untuk pekerjaan roda ada aturan amannya. Mau saya jelaskan?', 2, '“Boleh. Apa saja?”', 'Sales menghargai kekhawatiran Mas Rian, lalu menawarkan penjelasan tentang batas kerja yang aman.'],
['Ya sudah, Mas. Kalau memang belum yakin, sebaiknya jangan dipaksakan. Tolak saja dulu.', 1, '“Tapi tadi pagi saja sudah dua yang datang.”', 'Jawabannya aman, tetapi bengkel kehilangan pekerjaan yang sebenarnya dapat diterima.']]],
['“Terus, dongkraknya di mana?”', [
['Di mana saja boleh, Mas, yang penting bagian bawahnya datar dan kuat.', 0, 'Mas Rian menunjuk bagian tengah lantai mobil. “Di sini?”', 'Baterai berada di bagian tersebut dan dapat rusak jika didongkrak.'],
['Ikuti titik dongkrak di buku manual, Mas. Jangan sampai kena lantai baterai.', 2, '“Oke. Saya cari dulu di manualnya.”', 'Titik dongkrak di buku manual harus diikuti lebih dahulu, baru menentukan jenis dongkraknya.'],
['Yang penting dongkraknya kuat, Mas, karena mobil listrik lebih berat.', 1, '“Punya saya tiga ton.”', 'Kapasitas dongkrak memang penting, tetapi posisi dongkrak harus dipastikan lebih dahulu.']]],
['“Bannya 185/55R16. Saya punya yang lebih murah, ukurannya sama.”', [
['Bisa, Mas. Kalau ukurannya sudah sama, langsung dipasang saja. Lebih hemat juga.', 0, 'Mas Rian mulai melepas velg.', 'Ban dengan ukuran yang sama belum tentu memiliki kemampuan beban yang sama.'],
['Cocokkan dulu kode beban dan tanda XL-nya dengan ban lama, Mas. Jangan lebih rendah.', 2, '“Oh, ini ada angkanya. Saya bandingkan dulu.”', 'Mobil listrik umumnya lebih berat, sehingga kode beban (load index) harus diperhatikan.'],
['Sebaiknya jangan, Mas. Mobil listrik harus pakai ban khusus EV, tidak boleh ban biasa.', 1, '“Jadi harus yang ada tulisan EV-nya?”', 'Ban khusus EV tidak wajib. Yang wajib sesuai standar bawaan adalah ukuran, load index, dan speed symbol.']]],
['Saat mobil diangkat, terlihat lantai baterainya penyok cukup dalam. “Ini dilanjutkan?”', [
['Lanjut saja, Mas. Kita kan cuma ganti ban dan tidak menyentuh baterainya sama sekali.', 0, 'Mas Rian ragu, tetapi tetap mengambil kunci roda.', 'Baterai yang rusak dapat berbahaya, sehingga pekerjaan harus dihentikan.'],
['Berhenti dulu, Mas. Turunkan mobilnya, semua menjauh, dan minta pemiliknya hubungi bengkel resmi.', 2, '“Untung ketahuan. Saya telepon pemiliknya.”', 'Langkah ini menjaga keselamatan mekanik dan pelanggan.'],
['Difoto dulu, Mas, untuk bukti ke pemiliknya kalau penyoknya sudah ada sebelum masuk bengkel ini.', 1, '“Sudah. Terus bagaimana?”', 'Foto berguna sebagai bukti, tetapi keselamatan orang di sekitar harus didahulukan.']]]] },
{ id: 'pabrik', t: 'Pabrik Sudah Memiliki Supplier Tetap', o: 'Bu Maya', j: 'Supervisor, pabrik pengolahan', img: 's-smelter', m: 'soft1-2', s: 'Ini kunjungan pertama Anda ke pabrik. Tujuan Anda: menemukan satu masalah yang dapat Anda bantu selesaikan.', l: [
['“Kami sudah punya supplier, kontraknya juga masih jalan.”', [
['Kalau boleh tahu, supplier-nya siapa, Bu? Produk kami pasti lebih bagus dan harganya bisa bersaing.', 0, '“Titip brosur di depan saja, ya.”', 'Meremehkan supplier yang dipakai sama dengan meremehkan keputusan pelanggan.'],
['Tidak apa-apa, Bu, saya tidak minta Ibu ganti supplier. Di sini kendala yang masih sering muncul apa?', 2, 'Bu Maya diam sebentar. “Motor kipas. Tahun ini sudah empat yang terbakar.”', 'Pelanggan tidak merasa didesak, sehingga bersedia menceritakan masalahnya.'],
['Baik, Bu. Kalau boleh tahu, kontraknya berlaku sampai kapan? Nanti saya datang lagi.', 1, '“Juni.”', 'Informasi ini perlu dicatat, tetapi pelanggan belum memiliki alasan untuk bertemu lagi.']]],
['“Tahun ini sudah empat motor yang terbakar.”', [
['Kalau untuk motor listrik, Ibu bisa pakai Polyrex EM. Gemuk itu memang khusus untuk motor listrik.', 1, '“Apa itu? Kirim brosurnya saja, ya.”', 'Produknya mungkin sesuai, tetapi ditawarkan terlalu cepat karena penyebab kerusakan belum diketahui.'],
['Waktu motornya dibuka, kondisi laharnya bagaimana, Bu? Yang kasih gemuk siapa?', 2, '“Dua macet. Yang kasih gemuk tim conveyor.”', 'Pertanyaan tentang bearing (lahar) dan pelumasannya menghasilkan dua petunjuk penyebab.'],
['Wah, kalau sampai empat motor, itu pasti karena gemuk yang dipakai jelek, Bu.', 0, '“Kamu belum lihat motornya, kan?”', 'Sales langsung menyalahkan produk yang dipakai tanpa memeriksa motornya.']]],
['“Memangnya kenapa kalau gemuknya sama dengan yang di conveyor?”', [
['Sebelum saya jelaskan, Bu, kalau satu kipas mati, dampaknya ke produksi bagaimana?', 2, '“Satu lini berhenti setengah hari.”', 'Pelanggan menyebutkan sendiri kerugiannya, sehingga penjelasan berikutnya terasa lebih penting.'],
['Bahan pengentalnya bisa berbeda, Bu. Kalau tercampur, gemuknya bisa lembek dan keluar.', 1, '“Oh, begitu.”', 'Penjelasannya benar, tetapi akan lebih meyakinkan setelah pelanggan menyadari dampak kerugiannya.'],
['Pokoknya jangan disamakan, Bu. Gemuk untuk motor dan conveyor tidak boleh sama.', 0, '“Kenapa?”', 'Larangan tanpa alasan sulit diterima, sehingga kebiasaan lama akan terulang.']]],
['“Setengah hari satu lini berhenti. Mahal juga, ya.”', [
['Betul, Bu. Kalau begitu, bagaimana kalau 20 pail gemuknya kami kirim minggu ini supaya tidak terulang?', 0, '“Pelan-pelan dulu, Mas.”', 'Pelanggan baru menyadari masalahnya dan belum siap membeli.'],
['Saya siapkan daftar cek pelat nama, jenis gemuk, dan takarannya, Bu. Kamis kita periksa dua motor, bisa?', 2, '“Kamis jam sembilan, ya. Saya ajak tim mekanik.”', 'Pelanggan mendapat bantuan nyata soal grease (gemuk) sebelum diminta membeli, dan jadwalnya jelas.'],
['Betul, Bu, kerugiannya memang besar. Kalau begitu, nanti saya telepon Ibu lagi untuk membahas solusinya, ya.', 1, '“Baik.”', 'Pelanggan sudah tertarik, tetapi tanpa tanggal yang pasti pembahasan ini mudah terlupakan.']]]] },
{ id: 'direksi', t: 'Presentasi Sepuluh Menit ke Direksi', o: 'Pak Surya', j: 'Direktur keuangan', img: 'v-pc200', m: 'tco1-5', s: 'Anda membawa perhitungan TCO (total biaya pakai) untuk delapan excavator. Tujuan Anda: mendapat izin uji coba di dua unit.', l: [
['“Silakan, waktunya sepuluh menit.”', [
['Terima kasih, Pak. Perusahaan kami sudah lama berdiri dan memegang banyak merek ternama.', 0, 'Pak Surya mulai membuka HP.', 'Waktu sepuluh menit terlalu berharga untuk dipakai membahas profil perusahaan.'],
['Terima kasih, Pak. Perkiraan hematnya Rp71 juta setahun untuk delapan unit, dengan satu syarat.', 2, '“Syaratnya apa?”', 'Hasil utama dan syaratnya disampaikan di awal, sehingga direktur langsung mengikuti pembahasan.'],
['Terima kasih, Pak. Sebelum masuk ke angkanya, saya jelaskan dulu pengertian TCO, ya.', 1, '“Saya sudah tahu TCO. Lanjut saja.”', 'Direktur keuangan sudah memahami TCO, sehingga penjelasan ini tidak diperlukan.']]],
['“Angka Rp71 juta itu dari mana?”', [
['Dari pengalaman kami menangani beberapa pelanggan lain, Pak. Kondisi unitnya kurang lebih sama dengan di sini.', 0, '“Pelanggan lain itu bukan kami.”', 'Data dari perusahaan lain mudah ditolak karena kondisinya berbeda.'],
['Jam kerja dan kerugiannya dari Pak Anwar tanggal 12, Pak. Yang belum terbukti hanya ganti oli di 350 jam.', 2, 'Pak Surya menoleh ke Pak Anwar, yang kemudian mengangguk.', 'Sumber datanya hadir di ruangan dan sales terbuka tentang angka yang belum terbukti.'],
['Dari kalkulator TCO kami, Pak. Angkanya tinggal dimasukkan, lalu hasilnya dihitung otomatis.', 1, '“Yang memasukkan angkanya siapa?”', 'Yang ditanyakan adalah sumber data, sedangkan sales menjelaskan alat hitungnya.']]],
['“Kalau ganti olinya tetap 250 jam?”', [
['Tidak mungkin, Pak. Oli kami pasti kuat lebih lama dari itu, tidak perlu khawatir.', 0, '“Di bisnis nggak ada yang pasti.”', 'Jaminan tanpa bukti menghilangkan kepercayaan yang mulai terbentuk.'],
['Bapak rugi Rp4,8 juta per unit. Hitungannya ada di baris ketiga.', 2, '“Jarang ada yang berani menulis itu.”', 'Kerugian dicantumkan secara terbuka, sehingga angka lainnya ikut dipercaya.'],
['Kalau soal itu, nanti kita lihat dari hasil uji cobanya, Pak.', 1, '“Jadi belum dihitung?”', 'Jawaban ini terkesan menghindar, padahal angkanya sudah tersedia.']]],
['“Biaya laboratoriumnya siapa yang tanggung?”', [
['Kami yang tanggung, Pak. Semua pemeriksaan sampelnya gratis untuk perusahaan Bapak.', 0, '“Bagus. Tolong dibuat tertulis.”', 'Janji kepada direksi sulit ditarik kembali. Pastikan dahulu persetujuan dari kantor.'],
['Itu belum bisa saya pastikan, Pak. Besok sebelum jam dua belas saya kabari.', 2, '“Baik. Dua unit dulu. Pak Anwar, tolong dikawal.”', 'Mengakui hal yang belum pasti dan memberi batas waktu lebih baik daripada menjanjikan tanpa dasar.'],
['Biasanya biaya pemeriksaan sampel ditanggung oleh pelanggan, Pak.', 1, '“Biasanya?”', 'Kata “biasanya” menunjukkan jawabannya belum pasti dan mengundang tawar-menawar.']]]] },
{ id: 'keluarga', t: 'Pelanggan Mencari Ban Termurah', o: 'Pak Andi', j: 'Ayah dua anak, pemilik Rush', img: 'm-rush', m: 'mobil1-2', s: 'Pak Andi mencari ban termurah sebelum mudik. Tujuan Anda: membantunya memilih ban yang aman tanpa menakut-nakuti.', l: [
['“Ban yang paling murah berapa, Mas? Yang penting bisa dipakai.”', [
['Jangan yang murah, Pak. Bahaya untuk keluarga Bapak nanti.', 0, 'Pak Andi mundur sedikit. “Saya lihat-lihat dulu, ya.”', 'Menakut-nakuti pelanggan justru membuatnya enggan melanjutkan pembicaraan.'],
['Ada, Pak. Mobilnya lebih sering dipakai di dalam kota atau ke luar kota?', 2, '“Minggu depan mau mudik ke Mamuju.”', 'Sales menanggapi pertanyaan pelanggan terlebih dahulu, lalu menggali kebutuhannya.'],
['Yang paling murah yang ini, Pak. Barangnya ada, bisa langsung dipasang sekarang.', 1, '“Oke, pasang dua, ya.”', 'Permintaan pelanggan dilayani, tetapi sales tidak mengetahui rencana perjalanan jauhnya.']]],
['“Mau mudik ke Mamuju, sama istri dan dua anak.”', [
['Boleh saya cek dulu kondisi bannya, Pak? Sekalian ban serepnya.', 2, '“Boleh. Ban serepnya malah nggak pernah saya cek.”', 'Pemeriksaan singkat membantu menunjukkan ban mana yang memang perlu diganti.'],
['Kalau untuk mudik, sebaiknya ambil yang paling mahal saja, Pak.', 0, '“Wah, jangan dulu, Mas.”', 'Sales menyarankan ban termahal tanpa memeriksa kondisi dan tanpa menjelaskan alasannya.'],
['Wah, senang ya, Pak, bisa kumpul keluarga. Hati-hati di jalan.', 1, '“Iya, Mas.”', 'Tanggapannya ramah, tetapi belum membantu kebutuhan pelanggan.']]],
['Dua ban depan sudah tipis dan tekanan ban serep hanya 15 psi. “Parah ya, Mas?”', [
['Parah sekali, Pak. Kalau tetap dipakai mudik dengan kondisi begini, bisa celaka di jalan.', 0, 'Istri Pak Andi menjadi cemas.', 'Jelaskan kondisi ban apa adanya. Kata “celaka” hanya membuat pelanggan takut.'],
['Alurnya tinggal sedikit, Pak, jadi kurang kuat membuang air saat hujan. Ban serepnya cukup diisi angin.', 2, '“Oh, jadi itu gunanya alur ban.”', 'Pelanggan memahami fungsi alur dan akibatnya jika menipis tanpa merasa ditakut-takuti.'],
['Ya, lumayan, Pak. Namanya juga ban sudah lama dipakai, jadi wajar kalau kondisinya begini.', 1, '“Lumayan bagus atau lumayan jelek, Mas?”', 'Pelanggan membutuhkan penjelasan yang jelas tentang kondisi bannya.']]],
['“Jadi sebaiknya yang mana? Saya bingung.”', [
['Itu kembali ke selera Bapak saja. Semua ban yang ada di sini bagus dan banyak yang pakai, kok.', 0, '“Ya sudah, saya pikir-pikir dulu.”', 'Pelanggan meminta saran, tetapi sales menyerahkan kembali pilihannya.'],
['Ada dua, Pak. Yang ini cukup untuk di kota, yang ini saya sarankan untuk mudik. Silakan bandingkan alurnya.', 2, 'Pak Andi meraba keduanya. “Yang ini saja, Mas. Sepasang.”', 'Pilihannya hanya dua, sarannya jelas, dan pelanggan dapat membandingkan sendiri perbedaannya.'],
['Saya ambilkan enam pilihan dulu ya, Pak. Nanti Bapak bandingkan satu per satu mana yang paling cocok.', 1, '“Ini bedanya apa saja, Mas?”', 'Terlalu banyak pilihan membuat pelanggan lebih lama mengambil keputusan.']]]] },
];
