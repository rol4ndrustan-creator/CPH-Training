// Simulasi percakapan: sales memilih jawaban, pelanggan bereaksi. Tokoh dan angka rekaan.
// l (langkah): [ucapan pelanggan, [[jawaban sales, nilai 0 sampai 2, reaksi pelanggan, alasan], ...]]
export default [
{ id: 'mahal', t: 'Oli Kalian Mahal Sekali', o: 'Pak Anwar', j: 'Kepala workshop, kontraktor alat berat', img: 'p-mobil-delvac-modern-15w-40-super-defense', m: 'tco1-3', s: 'Pak Anwar baru kena tegur soal biaya. Target kita: boleh coba oli di dua unit.', l: [
['“Oli kalian lebih mahal dua juta satu drum. Cepat ya, saya nggak punya waktu.”', [
['Harga kami memang segitu, Pak. Ada harga ada rupa.', 0, 'Dia lihat jam tangan. “Semua sales bilang begitu.”', 'Bilang bagus tanpa bukti tidak menolong orang yang lagi pusing soal biaya.'],
['Siap, Pak. Unit mana yang paling banyak makan oli?', 2, '“Excavator 20 ton. Ada delapan.”', 'Cuma satu pertanyaan, waktunya tidak terbuang, dan kita langsung dapat data.'],
['Saya coba mintakan diskon ke atasan ya, Pak.', 1, '“Nah, begitu. Berapa persen?”', 'Pak Anwar masih mau bicara, tapi sekarang yang dibahas cuma harga.']]],
['“Delapan unit, 500 jam sebulan, ganti tiap 250 jam.”', [
['Pakai oli kami bisa 500 jam, Pak. Langsung hemat separuh.', 0, '“Ada di manual? Kalau mesin rusak, kamu yang ganti?”', 'Jangan janji jam ganti oli kalau belum lihat manual dan cek sampel oli.'],
['Kalau unit berhenti satu jam, Bapak rugi berapa?', 2, 'Dia mikir sebentar. “Kira-kira enam ratus ribu.”', 'Angka ruginya dia sendiri yang sebut, jadi nanti hitungannya susah dibantah.'],
['Berarti 24 kali ganti setahun ya, Pak.', 1, '“Iya. Terus?”', 'Benar, tapi belum sampai ke biaya. Lanjutkan, tanya ruginya kalau unit berhenti.']]],
['“Oke. Jadi menurut hitunganmu, oli kalian lebih hemat?”', [
['Pasti hemat, Pak. Hampir sembilan juta per unit.', 1, '“Pasti? Kalau jam gantinya nggak naik?”', 'Angkanya mungkin benar, tapi syaratnya tidak disebut. Dia yang menemukan sendiri.'],
['Hemat kalau gantinya bisa lewat 278 jam, Pak. Kalau tetap 250, Bapak malah rugi.', 2, 'Alisnya naik. “Baru kali ini ada yang bilang begitu.”', 'Syarat dan ruginya kita sebut duluan. Orang jadi percaya.'],
['Nanti hitungannya saya kirim lewat email saja, Pak.', 0, '“Ya sudah, kirim saja.” Dia balik ke mejanya.', 'Kesempatan menjelaskan sudah lewat. File tanpa penjelasan jarang dibuka.']]],
['“Terus maumu apa?”', [
['Ganti delapan unit sekaligus, Pak, biar cepat kelihatan hasilnya.', 0, '“Berani sekali kamu. Nggak dulu.”', 'Baru mulai sudah minta semua unit. Risikonya terlalu besar buat dia.'],
['Bapak pikir-pikir dulu, nanti saya hubungi lagi.', 1, '“Boleh.” Tidak ada tanggal yang disebut.', 'Sopan, tapi tidak ada janji berikutnya. Yang begini biasanya hilang.'],
['Dua unit dulu, Pak. Kita ambil sampel di 250 jam. Senin saya mulai, boleh?', 2, '“Dua unit boleh. Senin cari Dedi.”', 'Mintanya kecil, ada datanya, ada tanggalnya.']]]] },
{ id: 'sobek', t: 'Ban Kalian Jelek!', o: 'Pak Haji Rusdi', j: 'Pemilik armada galian', img: 'f-dual-sidewall-cut', m: 'ban2-4', s: 'Pak Haji menelepon sambil marah. Target kita: bikin tenang, periksa bannya, dan cegah supaya tidak sobek lagi.', l: [
['“Baru dua bulan sudah sobek! Ban kalian jelek!”', [
['Mungkin sopirnya kurang hati-hati, Pak Haji.', 0, '“Jadi sopir saya yang salah? Bagus!”', 'Sopirnya disalahkan, dia tambah marah. Padahal kita belum punya bukti.'],
['Waduh, Pak Haji, pantas kesal. Sopir sama truknya aman? Sore ini saya ke pool.', 2, 'Suaranya turun. “Aman. Jam berapa datang?”', 'Akui dulu dia kesal, tanya keselamatan, lalu janji datang.'],
['Siap, kami ganti baru, Pak Haji.', 0, '“Oke, saya tunggu besok.”', 'Belum tentu bisa ditepati. Besok masalahnya jadi dua.']]],
['Di pool. “Ini bannya. Kembangnya masih tebal!”', [
['Ini jelas kurang angin.', 0, '“Kamu baru lihat lima detik.”', 'Mungkin benar, tapi kalau belum diukur, orang tidak percaya.'],
['Saya ukur dulu angin semua ban di as ini, boleh, Pak Haji?', 2, '“Silakan. Saya juga mau tahu.”', 'Kita ukur di depan dia. Tidak jadi debat, malah periksa sama-sama.'],
['Saya foto dulu ya, untuk laporan.', 1, '“Foto saja. Terus?”', 'Foto memang perlu, tapi petunjuk utamanya ada di angin ban yang lain.']]],
['Hasil ukur: 105, 118, 92, dan 120 psi. Anjurannya 120. “Itu artinya apa?”', [
['Artinya perawatan di sini kurang bagus, Pak Haji.', 0, 'Kepala mekaniknya buang muka.', 'Kita baru bikin malu orang yang nanti harus mengerjakan solusinya.'],
['Dua ban kurang angin, Pak Haji. Sampingnya gembung, jarak dua ban jadi sempit, batu gampang terjepit. Kemungkinan itu sebabnya.', 2, '“Oh, jadi batunya terjepit di sini.” Dia tunjuk sobekannya.', 'Jelaskan urutan kejadiannya. Tetap pakai kata “kemungkinan”.'],
['Artinya klaimnya kemungkinan ditolak.', 1, '“Jadi saya rugi sendiri?”', 'Jujur, tapi kecepatan. Dia harus paham dulu sebabnya.']]],
['“Terus supaya nggak sobek lagi bagaimana?”', [
['Beli ban yang lebih mahal, Pak Haji.', 0, '“Ujung-ujungnya jualan.”', 'Ban mahal kalau kurang angin ya sobek juga.'],
['Tiap pagi ukur angin, buang batu di sela ban. Saya tempelkan stiker angka angin di tiap roda.', 2, '“Bagus. Ajari anak-anak sekalian.”', 'Gampang dikerjakan tiap hari, ada stikernya, dan kita ikut bantu.'],
['Nanti saya kirim artikel soal angin ban.', 1, '“Hmm, iya.”', 'Isinya benar, tapi di lapangan tidak ada yang berubah.']]]] },
{ id: 'toko', t: 'Stok Saya Masih Banyak', o: 'Koh Acong', j: 'Pemilik toko ban', img: 's-kendari-tire-racks', m: 'soft1-5', s: 'Toko lagi ramai. Target kita: bantu toko supaya barangnya laku, tidak cuma tambah stok.', l: [
['“Stok masih banyak. Bulan depan saja.”', [
['Bulan ini ada program, Koh. Sayang kalau dilewatkan.', 0, '“Program terus. Rak saya sudah penuh.”', 'Itu urusan target kita. Masalah Koh Acong belum dijawab.'],
['Siap, Koh. Saya cek raknya, boleh? Koh lanjut layani pembeli saja.', 2, '“Cek saja. Jangan ganggu pembeli.”', 'Waktunya tidak terganggu, dan kita dapat data langsung dari rak.'],
['Oke, Koh. Bulan depan saya ke sini lagi.', 1, '“Oke.”', 'Sopan, tapi kita pulang tanpa bawa informasi apa-apa.']]],
['Di rak, 185/70R14 tinggal dua, 205/65R15 ada 14. “Bagaimana, penuh kan?”', [
['Penuh sih, tapi masih muat sepuluh lagi, Koh.', 0, 'Dia tertawa kecut. “Kamu yang bayar?”', 'Kita cuma lihat rak kosong. Buat dia, ban di rak itu uang yang belum balik.'],
['Yang 205 banyak, Koh. Yang dicari orang malah 185, tinggal dua.', 2, '“Oh ya? Tadi memang ada yang cari 185.”', 'Angka dari raknya sendiri lebih kena daripada cerita program.'],
['Susunannya bisa dirapikan, Koh.', 1, '“Nanti saja kalau sepi.”', 'Benar, tapi bukan itu masalah besarnya.']]],
['“Yang 205 itu susah keluarnya. Bagaimana?”', [
['Kalau yang itu bukan urusan saya, Koh.', 0, 'Senyumnya hilang.', 'Kalau ban lama tidak laku, dia tidak akan pesan lagi.'],
['Yang kodenya paling lama taruh di depan, Koh. Saya bantu cari bengkel yang sering pakai 205.', 2, '“Nah, itu baru membantu.”', 'Kita bantu uangnya berputar. Nanti dia pesan lagi.'],
['Diskon saja, Koh.', 1, '“Untungnya sudah tipis.”', 'Boleh jadi jalan terakhir, tapi untung tokonya ikut hilang.']]],
['“Kalau begitu 185 kirim berapa?”', [
['Dua puluh sekalian, Koh. Mumpung laku.', 0, '“Nanti nasibnya kayak yang 205.”', 'Ini mengulang masalah yang baru saja dibahas.'],
['Berapa saja, terserah Koh.', 1, '“Ya sudah, empat.”', 'Dia menunggu saran, tapi kita tidak kasih.'],
['Delapan dulu, Koh, cukup sekitar dua minggu. Kamis depan saya cek lagi.', 2, '“Kirim delapan.”', 'Jumlahnya ada alasannya, dan jadwal datang lagi sudah jelas.']]]] },
{ id: 'diskon', t: 'Potong 5 Persen, Saya PO Hari Ini', o: 'Bu Lina', j: 'Pengadaan, perusahaan logistik', img: 'p-ah30', m: 'tco1-4', s: 'Orang teknis sudah setuju. Target kita: dapat PO tanpa buang untung.', l: [
['“Potong 5 persen, saya buatkan PO hari ini.”', [
['Baik, Bu. Deal 5 persen.', 0, '“Cepat sekali. Berarti sebenarnya bisa 8, ya?”', 'Terlalu cepat setuju. Harga awal kita jadi kelihatan dinaikkan.'],
['Lima persen ini supaya masuk anggaran, atau ada pembanding, Bu?', 2, '“Anggaran. Lewat sekitar 3 persen.”', 'Ketahuan butuhnya berapa, dan ternyata lebih kecil.'],
['Tidak bisa, Bu. Harga sudah pas.', 1, '“Kalau begitu PO-nya saya tahan dulu.”', 'Tegas, tapi pintunya ditutup sebelum kita tahu alasannya.']]],
['“Jadi bagaimana? Saya harus masuk pagu.”', [
['Jumlah bannya saya kurangi saja, Bu.', 1, '“Nanti kurang dua truk dong.”', 'Anggarannya masuk, tapi bannya jadi kurang.'],
['Kirimnya dibagi dua, Bu, supaya masuk di dua periode anggaran. Bisa?', 2, '“Itu bisa. Saya cek dulu tanggal tutup bukunya.”', 'Masalah anggaran beres, harga tidak turun.'],
['Saya turunkan ke merek lain yang lebih murah, Bu.', 0, '“Kalau begitu teknis harus ulang dari awal.”', 'Persetujuan teknis yang sudah didapat malah kita batalkan.']]],
['“Kalau saya ambil untuk enam bulan, bisa lebih baik?”', [
['Bisa! Langsung saya kasih 5 persen.', 0, '“Oke, 5 persen ya. Saya catat.”', 'Harga itu belum disetujui kantor, tapi sudah kita janjikan.'],
['Saya ajukan ke atasan dengan jadwal enam bulan, Bu. Besok jam sepuluh saya kabari.', 2, '“Baik. Saya tunggu sebelum rapat.”', 'Potongan ditukar dengan jumlah pesanan, lewat atasan dulu, dan jam jawabnya jelas.'],
['Enam bulan kelamaan, Bu. Yang sekarang dulu saja.', 1, '“Oh, ya sudah.”', 'Pesanan enam bulan di depan mata malah kita lewatkan.']]]] },
{ id: 'oli-hitam', t: 'Oli Hitam, Pasti Palsu', o: 'Pak Iwan', j: 'Sopir sekaligus pemilik truk', img: 'f-hydro-oil-sample', m: 'pel1-1', s: 'Pak Iwan curiga olinya palsu. Target kita: jawab yang benar tanpa bikin dia merasa bodoh.', l: [
['“Baru tiga hari sudah hitam. Ini pasti palsu!”', [
['Kalau diesel memang cepat hitam, Pak. Itu jelaga yang diangkat sama olinya.', 2, '“Loh, berarti olinya kerja?”', 'Jawabannya pendek, benar, dan bikin tenang.'],
['Bapak salah. Hitam itu normal.', 1, '“Ya saya kan nggak tahu.”', 'Isinya benar, tapi baru buka mulut sudah menyalahkan.'],
['Wah, bisa jadi. Beli di mana, Pak?', 0, '“Tuh kan! Saya cerita ke yang lain!”', 'Belum ada bukti, kita malah ikut membenarkan tuduhannya.']]],
['“Terus bagaimana saya tahu ini asli?”', [
['Dirasakan saja di jari, Pak, licin atau tidak.', 0, 'Dia gosok-gosok jarinya. “Licin sih.”', 'Licin di jari tidak membuktikan oli itu asli atau bagus.'],
['Cek segel, tutup, sama kode produksinya, Pak. Notanya disimpan. Kalau masih ragu, sampelnya bisa dicek di lab.', 2, '“Segelnya masih ada di bengkel. Saya foto.”', 'Bisa langsung dia kerjakan sekarang.'],
['Beli langsung ke kami saja, Pak.', 1, '“Iya, lain kali.”', 'Bagus untuk nanti, tapi hari ini dia masih ragu.']]],
['“Ini fotonya. Tapi kok warnanya cokelat susu, ya?”', [
['Itu normal juga, Pak.', 0, '“Oke, saya lanjut jalan.”', 'Bahaya. Kalau olinya seperti susu, kemungkinan ada air masuk.'],
['Jangan dihidupkan dulu, Pak. Itu tanda ada air masuk ke oli.', 2, '“Waduh. Untung saya tanya.”', 'Yang pertama, selamatkan mesinnya dulu.'],
['Nanti kalau sudah sampai ganti oli saja, Pak.', 0, '“Masih 200 kilo lagi.”', 'Kalau mesin jalan dengan oli campur air, metal (bearing) mesin bisa rusak.']]],
['“Jadi saya harus apa sekarang?”', [
['Cari bengkel terdekat, Pak. Semoga cepat beres.', 1, '“Bengkel mana? Saya bukan orang sini.”', 'Arahnya benar, tapi dia butuh dibantu lebih dari itu.'],
['Air radiatornya berkurang, Pak? Saya kirim nomor bengkel terdekat. Bilang olinya campur air.', 2, '“Iya, saya tambah terus dua hari ini. Kirim, Mas.”', 'Kita bantu cari sebabnya, sekalian kasih jalan keluar.'],
['Tambah oli baru sedikit biar jernih, Pak.', 0, '“Oh, bisa begitu?”', 'Airnya tetap ada di mesin. Kerusakannya cuma jadi tidak kelihatan.']]]] },
{ id: 'wa', t: 'Ban 1000-20 Brp', o: 'Nomor tidak dikenal', j: 'Pesan WhatsApp, 20.15', img: 'p-m9097', m: 'soft1-4', s: 'WhatsApp pendek dari calon pembeli baru. Target kita: dapat data secukupnya dan janji kirim penawaran.', l: [
['“Ban 1000-20 brp”', [
['Selamat malam. Mohon isi: nama, perusahaan, alamat, jenis unit, jumlah, rute, muatan, dan merek sebelumnya.', 0, 'Centang biru. Tidak dibalas.', 'Baru pesan pertama sudah disuruh isi formulir.'],
['Malam, Pak, saya Dika dari CPH. Ada. Untuk truk apa, butuh berapa ban?', 2, '“Hino. 6 bj”', 'Sebut nama, jawab pertanyaannya, tanya dua hal saja.'],
['Besok ya Pak, sudah tutup.', 1, '“Ok”', 'Jujur, tapi dia mungkin sudah tanya ke tiga toko lain.']]],
['“Hino. 6 bj”', [
['Jalannya lebih banyak aspal atau proyek, Pak?', 2, '“Proyek. Muat batu”', 'Satu pertanyaan, langsung ketahuan kembang dan PR yang cocok.'],
['Saya kirim semua pilihan kami ya, Pak.', 0, 'Dari dua belas foto, dia cuma buka satu.', 'Kebanyakan pilihan, orang malah tidak jadi pilih.'],
['Hino tipe apa, tahun berapa, Pak?', 1, '“Lupa. Hijau”', 'Berguna untuk oli. Kalau ban, lebih cepat lihat samping bannya.']]],
['“Proyek. Muat batu”', [
['Yang murah ada 14PR, Pak.', 0, '“Boleh”', 'Muat batu pakai PR lebih rendah itu bahaya. Cek dulu PR yang terpasang.'],
['Boleh foto samping ban yang sekarang, Pak? Biar velg sama PR-nya pas.', 2, 'Foto masuk: 10.00-20 16PR.', 'Dari satu foto ketahuan ukuran, PR, dan ban kawat atau ban benang.'],
['Berarti ban lug ya, Pak.', 1, '“Lug itu apa”', 'Arahnya benar, tapi dia tidak kenal kata lug. Bilang saja kembang kasar (lug).']]],
['“Jadi berapa”', [
['Besok jam 8 saya kirim penawaran 6 ban 16PR, lengkap ban dalam sama selendang. Atas nama siapa, Pak?', 2, '“Haji Mansur Maros”', 'Jamnya jelas, isinya jelas sampai selendang (flap), dan kita dapat nama.'],
['Harga bisa nego, Pak. Bapak maunya berapa?', 0, '“2jt”', 'Tawar-menawar sudah mulai, padahal dia belum tahu barangnya.'],
['Nanti saya kabari ya, Pak.', 1, '“Ok”', 'Tidak ada jam, tidak ada nama. Pesan begini gampang kelupaan.']]]] },
{ id: 'ev', t: 'Mobil Listrik Masuk Bengkel', o: 'Mas Rian', j: 'Pemilik bengkel ban', img: 'm-atto1', m: 'ev1-4', s: 'Mas Rian menolak mobil listrik karena takut. Target kita: dia berani terima kerjaan ban, dengan cara yang aman.', l: [
['“Mobil listrik saya tolak saja. Takut kesetrum.”', [
['Nggak bahaya kok, Mas. Sama saja kayak mobil biasa.', 0, '“Kamu yang pegang, ya?”', 'Tidak sama. Ada bagian tegangan tinggi yang tidak boleh dipegang.'],
['Betul, Mas, memang harus hati-hati. Untuk kerjaan roda ada aturannya. Mau saya tunjukkan?', 2, '“Boleh. Apa saja?”', 'Takutnya tidak disepelekan. Kita tunjukkan mana yang boleh, mana yang tidak.'],
['Ya sudah, tidak usah dipaksakan.', 1, '“Tapi tadi pagi sudah dua yang datang.”', 'Aman, tapi dia kehilangan kerjaan yang sebenarnya bisa diterima.']]],
['“Dongkraknya bagaimana?”', [
['Dongkrak di mana saja yang datar.', 0, 'Dia tunjuk tengah lantai mobil. “Di sini?”', 'Di situ ada baterainya. Salah dongkrak, baterainya bisa rusak.'],
['Lihat titik dongkraknya di manual, Mas. Lantai baterai jangan sampai ketekan.', 2, '“Oke. Saya cari dulu di manualnya.”', 'Betul. Ikuti manual dulu, jenis dongkrak urusan kedua.'],
['Pakai dongkrak yang kuat, Mas.', 1, '“Punya saya tiga ton.”', 'Harus kuat, betul. Tapi yang lebih penting letaknya.']]],
['“Bannya 185/55R16. Saya ada yang lebih murah, ukurannya sama.”', [
['Cocok, Mas. Ukurannya sama.', 0, 'Dia mulai lepas velg.', 'Ukuran sama belum tentu sama kuat menahan beban.'],
['Lihat dulu kode beban sama tanda XL di ban lamanya, Mas. Tidak boleh turun.', 2, '“Oh, ini ada angkanya. Saya bandingkan.”', 'Mobil listrik biasanya lebih berat, jadi kode beban (load index) penting sekali.'],
['Harus pakai ban khusus EV, Mas.', 1, '“Yang ada tulisan EV saja?”', 'Tidak wajib. Yang wajib: ukuran, load index, dan speed symbol sesuai bawaan.']]],
['Waktu diangkat, lantai baterainya penyok dalam. “Ini lanjut?”', [
['Lanjut saja, cuma ganti ban.', 0, 'Dia ragu, tapi tetap ambil kunci roda.', 'Baterai yang rusak bisa bahaya. Kerjaan harus berhenti.'],
['Stop dulu, Mas. Turunkan, orang-orang suruh menjauh. Minta yang punya telepon bengkel resmi.', 2, '“Untung kelihatan. Saya telepon yang punya.”', 'Mekanik dan pelanggan sama-sama aman.'],
['Foto dulu untuk bukti.', 1, '“Sudah. Terus bagaimana?”', 'Foto berguna, tapi amankan orangnya dulu.']]]] },
{ id: 'pabrik', t: 'Kami Sudah Ada Supplier', o: 'Bu Maya', j: 'Supervisor, pabrik pengolahan', img: 's-smelter', m: 'soft1-2', s: 'Baru pertama kali datang. Target kita: temukan satu masalah yang bisa kita bantu.', l: [
['“Kami sudah ada supplier, kontraknya juga masih jalan.”', [
['Supplier-nya siapa, Bu? Kami pasti lebih bagus.', 0, '“Titip brosur di depan saja.”', 'Yang pilih supplier itu dia. Kalau dijelekkan, dia ikut tersinggung.'],
['Siap, Bu. Saya tidak minta Ibu ganti supplier. Di sini yang masih sering bikin repot apa, Bu?', 2, 'Dia diam sebentar. “Motor kipas. Tahun ini empat terbakar.”', 'Dia tidak merasa dipaksa, jadi mau cerita masalahnya.'],
['Kontraknya sampai kapan, Bu?', 1, '“Juni.”', 'Berguna untuk dicatat, tapi dia belum punya alasan untuk ketemu kita lagi.']]],
['“Tahun ini empat motor terbakar.”', [
['Pakai Polyrex EM, Bu. Khusus motor listrik.', 1, '“Apa itu? Kirim saja brosurnya.”', 'Barangnya mungkin cocok, tapi kecepatan. Penyebabnya belum tahu.'],
['Waktu dibuka, laharnya bagaimana, Bu? Yang kasih gemuk siapa?', 2, '“Dua macet. Yang kasih gemuk tim conveyor.”', 'Pertanyaannya kena ke masalah lahar (bearing). Langsung dapat dua petunjuk.'],
['Wah, itu pasti gemuknya jelek.', 0, '“Kamu belum lihat motornya.”', 'Belum diperiksa sudah menyalahkan.']]],
['“Memangnya kenapa kalau gemuknya sama dengan conveyor?”', [
['Kalau satu kipas mati, jadinya bagaimana, Bu?', 2, '“Satu lini turun setengah hari.”', 'Dia sebut sendiri ruginya, kita belum perlu menjelaskan apa-apa.'],
['Bahan pengentalnya bisa beda, Bu. Kalau tercampur, gemuk bisa lembek terus keluar.', 1, '“Oh, begitu.”', 'Penjelasannya benar. Lebih kena lagi kalau ruginya sudah disebut dulu.'],
['Pokoknya nggak boleh, Bu.', 0, '“Kenapa?”', 'Dilarang tanpa alasan, orang tetap balik ke kebiasaan lama.']]],
['“Setengah hari satu lini. Mahal juga, ya.”', [
['Kalau begitu langsung kami kirim 20 pail, Bu.', 0, '“Pelan-pelan, Mas.”', 'Dia baru sadar ada masalah, belum mau beli.'],
['Saya siapkan daftar cek, Bu: pelat nama, jenis gemuk, sama takarannya. Kamis kita cek dua motor, bisa?', 2, '“Kamis jam sembilan. Saya ajak tim mekanik.”', 'Dia belum beli apa-apa, tapi sudah dapat bantuan soal gemuk (grease).'],
['Betul, Bu. Nanti saya telepon lagi.', 1, '“Baik.”', 'Dia sudah tertarik, tapi tidak ada tanggal. Lama-lama lupa.']]]] },
{ id: 'direksi', t: 'Sepuluh Menit dengan Direksi', o: 'Pak Surya', j: 'Direktur keuangan', img: 'v-pc200', m: 'tco1-5', s: 'Kita bawa hitungan TCO (total biaya pakai) untuk delapan excavator. Target kita: izin uji dua unit.', l: [
['“Silakan, waktunya sepuluh menit.”', [
['Perusahaan kami sudah lama berdiri dan memegang banyak merek ternama.', 0, 'Dia buka HP.', 'Dia kasih sepuluh menit bukan untuk dengar profil perusahaan.'],
['Perkiraan hemat Rp71 juta setahun untuk delapan unit, Pak, dengan satu syarat.', 2, '“Syaratnya apa?”', 'Angka dulu, lalu syaratnya. Dia langsung ikut mikir.'],
['Saya jelaskan dulu apa itu TCO ya, Pak.', 1, '“Saya tahu TCO. Lanjut.”', 'Direktur keuangan tidak perlu dijelaskan arti TCO.']]],
['“Angka Rp71 juta itu dari mana?”', [
['Dari pengalaman kami di pelanggan lain, Pak.', 0, '“Pelanggan lain bukan kami.”', 'Kalau pakai angka orang lain, gampang ditolak.'],
['Jam kerja dan rugi waktu berhenti dari Pak Anwar, tanggal 12. Yang belum pasti cuma ganti oli di 350 jam.', 2, 'Dia lihat Pak Anwar. Pak Anwar mengangguk.', 'Orang yang kasih data ada di ruangan itu. Yang belum pasti juga kita sebut.'],
['Dari kalkulator kami, Pak. Sudah otomatis.', 1, '“Yang isi angkanya siapa?”', 'Yang dia tanya datanya dari mana, bukan alat hitungnya.']]],
['“Kalau ganti olinya tetap 250 jam?”', [
['Nggak mungkin, Pak. Oli kami pasti kuat.', 0, '“Di bisnis nggak ada yang pasti.”', 'Dia baru mulai percaya, jawaban ini bikin hilang lagi.'],
['Bapak rugi Rp4,8 juta per unit. Ada di baris ketiga.', 2, '“Jarang ada yang tulis itu.”', 'Ruginya kita tulis sendiri. Angka yang lain jadi ikut dipercaya.'],
['Itu nanti kita lihat, Pak.', 1, '“Jadi belum dihitung?”', 'Kedengarannya menghindar, padahal angkanya sudah ada.']]],
['“Biaya laboratorium siapa yang tanggung?”', [
['Kami, Pak. Gratis semua.', 0, '“Bagus. Tolong ditulis.”', 'Sudah janji di depan direksi, susah ditarik. Tanya kantor dulu.'],
['Itu belum saya pastikan, Pak. Besok sebelum jam dua belas saya kabari.', 2, '“Baik. Dua unit dulu. Anwar, tolong dikawal.”', 'Bilang belum tahu dan kasih batas waktu, lebih baik daripada asal janji.'],
['Biasanya pelanggan, Pak.', 1, '“Biasanya?”', 'Begitu dengar kata “biasanya”, orang mulai menawar lagi.']]]] },
{ id: 'keluarga', t: 'Yang Penting Bulat', o: 'Pak Andi', j: 'Ayah dua anak, pemilik Rush', img: 'm-rush', m: 'mobil1-2', s: 'Pak Andi cari ban paling murah sebelum mudik. Target kita: bantu dia pilih yang aman, tanpa ditakut-takuti.', l: [
['“Yang paling murah berapa? Yang penting bulat.”', [
['Yang murah jangan, Pak. Bahaya buat keluarga.', 0, 'Dia mundur sedikit. “Saya lihat-lihat dulu.”', 'Kalau ditakut-takuti, orang malah pergi.'],
['Ada, Pak. Mobilnya dipakai di kota saja atau mau jalan jauh?', 2, '“Minggu depan mudik ke Mamuju.”', 'Pertanyaannya dijawab dulu, baru kita tanya kebutuhannya.'],
['Yang ini paling murah, Pak.', 1, '“Oke, pasang dua.”', 'Dia dilayani, tapi kita tidak tahu dia mau jalan jauh.']]],
['“Mudik ke Mamuju, sama istri dan dua anak.”', [
['Boleh lihat bannya, Pak? Sekalian ban serepnya.', 2, '“Boleh. Serepnya nggak pernah saya cek.”', 'Dicek sebentar, alasan ganti bannya jadi kelihatan.'],
['Kalau begitu ambil yang paling mahal, Pak.', 0, '“Wah, nggak dulu.”', 'Langsung lompat ke yang paling mahal, alasannya tidak ada.'],
['Hati-hati di jalan ya, Pak.', 1, '“Iya, Mas.”', 'Ramah, tapi belum membantu apa-apa.']]],
['Dua ban depan tipis, serepnya cuma 15 psi. “Parah, ya?”', [
['Parah, Pak. Bisa celaka.', 0, 'Istrinya jadi cemas.', 'Sebut kondisinya saja sudah cukup. Kata “celaka” cuma bikin takut.'],
['Alurnya tinggal sedikit, Pak, jadi kurang kuat buang air waktu hujan. Kalau serepnya tinggal diisi angin.', 2, '“Oh, itu gunanya alur.”', 'Dia jadi tahu guna alur dan akibatnya kalau tipis, tanpa ditakut-takuti.'],
['Lumayan, Pak.', 1, '“Lumayan bagus atau lumayan jelek?”', 'Pelanggan butuh jawaban yang jelas.']]],
['“Jadi yang mana? Saya bingung.”', [
['Terserah Bapak saja, semuanya bagus.', 0, '“Ya sudah, saya pikir dulu.”', 'Dia minta dibantu pilih, malah kita suruh pilih sendiri.'],
['Saya siapkan dua, Pak. Ini cukup untuk di kota, yang ini saya sarankan untuk mudik. Coba bandingkan alurnya.', 2, 'Dia raba dua-duanya. “Yang ini saja. Sepasang.”', 'Pilihannya dua, sarannya satu, dan bedanya bisa dia raba sendiri.'],
['Saya kasih lihat enam pilihan ya, Pak.', 1, '“Bedanya apa saja ini?”', 'Kebanyakan pilihan bikin orang lama memutuskan.']]]] },
];
