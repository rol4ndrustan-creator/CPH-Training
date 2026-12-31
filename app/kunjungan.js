// Checklist kunjungan: pilih pertanyaan, lalu cetak lembar A4 atau salin. Semua isian hanya tersimpan di perangkat ini.
import { CEKLIS, PAKET } from '../content/checklist.js';
import { ik } from './ikon.js';

const KUNCI = 'cphCeklis', kel = (id) => CEKLIS.find((k) => k.id === id);
const paket = (id) => PAKET.find((p) => p[0] === id)[2].flatMap((g) => kel(g).a.filter((x) => x[2]).map((x) => g + '|' + x[0]));
const semua = new Set(CEKLIS.flatMap((k) => k.a.map((x) => k.id + '|' + x[0])));

export default ({ M, $, esc, img, baca, simpan }) => {
  let D;
  const muat = () => { const d = baca(KUNCI, null) || {}; D = { p: (d.p || []).filter((x) => semua.has(x)), s: d.s || [], i: d.i || {} }; };
  const tulis = () => simpan(KUNCI, D);
  const terpilih = () => CEKLIS.map((k) => [k.t, k.a.filter((x) => D.p.includes(k.id + '|' + x[0]))]).filter((x) => x[1].length).concat(D.s.length ? [['Pertanyaan Tambahan', D.s.map((t) => [t, null])]] : []);
  const jumlah = () => D.p.length + D.s.length;
  const ISI = [['plg', 'Nama pelanggan'], ['tgl', 'Tanggal'], ['lok', 'Lokasi'], ['tmu', 'Bertemu dengan'], ['sls', 'Nama sales']];
  const lembar = () => { let n = 0; return `<div class="ckl"><header><img src="assets/img/logo.png" alt="PT Catur Putraharmonis"><h2>Checklist Kunjungan Pelanggan</h2></header><dl>${ISI.map(([k, t]) => `<div><dt>${t}</dt><dd>${esc(D.i[k] || '')}</dd></div>`).join('')}</dl>${terpilih().map(([t, a]) => `<section><h3>${t}</h3><ol start="${n + 1}">${a.map(([q, o]) => { n++; return `<li><p>${esc(q)}</p>${o ? `<div class="opsi">${o.map((x) => `<span>${x}</span>`).join('')}</div>` : '<i></i>'}</li>`; }).join('')}</ol></section>`).join('')}<section class="ctt"><h3>Catatan dan Tindak Lanjut</h3><i></i><i></i><i></i></section></div>`; };
  const teks = () => { let n = 0; return `*Checklist Kunjungan Pelanggan*\n${ISI.filter(([k]) => D.i[k]).map(([k, t]) => `${t}: ${D.i[k]}`).join('\n')}\n${terpilih().map(([t, a]) => `\n*${t}*\n${a.map(([q]) => `${++n}. ${q}`).join('\n')}`).join('\n')}`; };
  const segar = (pesan = '') => {
    const n = jumlah(); $('#ckn').textContent = n ? `${n} pertanyaan dipilih` : 'Belum ada pertanyaan yang dipilih';
    ['#ckc', '#cks', '#ckx'].forEach((s) => { $(s).disabled = !n; }); $('#ckm').textContent = pesan;
    CEKLIS.forEach((k) => { const j = k.a.filter((x) => D.p.includes(k.id + '|' + x[0])).length; $(`#n-${k.id}`).textContent = `${j} dari ${k.a.length}`; $(`#g-${k.id}`).classList.toggle('ada', j > 0); });
    $('#cku').innerHTML = n ? lembar() : '<p class="fine">Pilih paket atau centang pertanyaan. Lembar siap cetak akan tampil di sini.</p>';
    $('#ckt').innerHTML = D.s.map((t, i) => `<li><span>${esc(t)}</span><button type="button" data-ckd="${i}" aria-label="Hapus pertanyaan ${esc(t)}">Hapus</button></li>`).join('');
    M.querySelectorAll('[data-pkt]').forEach((b) => { const p = paket(b.dataset.pkt); b.setAttribute('aria-pressed', p.length === D.p.length && p.every((x) => D.p.includes(x))); });
  };
  const centang = () => M.querySelectorAll('[data-ck]').forEach((e) => { e.checked = D.p.includes(e.dataset.ck); });
  M.addEventListener('change', (e) => { const c = e.target.dataset.ck; if (!c) return; D.p = e.target.checked ? [...D.p, c] : D.p.filter((x) => x !== c); tulis(); segar(); });
  M.addEventListener('input', (e) => { const k = e.target.dataset.cki; if (!k) return; D.i[k] = e.target.value; tulis(); $('#cku').innerHTML = jumlah() ? lembar() : $('#cku').innerHTML; });
  M.addEventListener('submit', (e) => { if (e.target.id !== 'ckf') return; e.preventDefault(); const t = $('#ckq').value.trim(); if (!t) return; D.s.push(t); $('#ckq').value = ''; tulis(); segar('Pertanyaan ditambahkan.'); });
  M.addEventListener('click', async (e) => {
    const f = (s) => e.target.closest(s); let b;
    if ((b = f('[data-pkt]'))) { D.p = paket(b.dataset.pkt); tulis(); centang(); segar(); }
    else if ((b = f('[data-ckg]'))) { const k = kel(b.dataset.ckg), a = k.a.map((x) => k.id + '|' + x[0]), penuh = a.every((x) => D.p.includes(x)); D.p = penuh ? D.p.filter((x) => !a.includes(x)) : [...new Set([...D.p, ...a])]; tulis(); centang(); segar(); }
    else if ((b = f('[data-ckd]'))) { D.s.splice(+b.dataset.ckd, 1); tulis(); segar('Pertanyaan dihapus.'); }
    else if (f('#ckc')) print();
    else if (f('#cks')) { try { await navigator.clipboard.writeText(teks()); segar('Daftar sudah disalin. Tempelkan di WhatsApp atau catatan Anda.'); } catch { segar('Daftar tidak dapat disalin di perangkat ini. Gunakan tombol Cetak.'); } }
    else if (f('#ckx')) { D = { p: [], s: [], i: {} }; tulis(); M.querySelectorAll('[data-cki]').forEach((x) => { x.value = ''; }); centang(); segar('Checklist sudah dikosongkan.'); }
  });
  return (awal) => {
    muat();
    M.innerHTML = `<div class="w pg ck"><h1>Checklist Kunjungan</h1><p class="ld">Semua pertanyaan sebelum menawarkan produk, dalam satu tempat. Pilih yang diperlukan, lalu cetak untuk dibawa ke pelanggan.</p>
<div class="ckp" role="group" aria-label="Paket pertanyaan">${PAKET.map(([id, t, , i]) => `<button type="button" data-pkt="${id}" aria-pressed="false">${img(i)}<span><b>${t}</b><small>${paket(id).length} pertanyaan inti</small></span></button>`).join('')}</div>
<div class="ck2"><div class="ckk"><h2>Pilih Pertanyaan</h2>${CEKLIS.map((k, i) => `<details id="g-${k.id}"${k.id === awal || (!awal && !i) ? ' open' : ''}><summary><h3>${k.t}<small>${k.w}</small></h3><span id="n-${k.id}"></span>${ik('buka')}</summary><button type="button" class="sm" data-ckg="${k.id}">Pilih atau lepas semua</button>${k.a.map((x) => `<label><input type="checkbox" data-ck="${esc(k.id + '|' + x[0])}"><span>${x[0]}</span></label>`).join('')}</details>`).join('')}
<form id="ckf"><label for="ckq">Tambah pertanyaan sendiri</label><div><input class="f" id="ckq" autocomplete="off" maxlength="160"><button>Tambah</button></div><ul id="ckt"></ul></form></div>
<div class="cks"><div class="ckb"><p><b id="ckn" role="status"></b></p><button type="button" class="pr" id="ckc">Cetak atau Simpan PDF</button><button type="button" id="cks">Salin untuk WhatsApp</button><button type="button" id="ckx">Kosongkan</button><p id="ckm" role="status"></p></div>
<details class="cki"><summary>Isi data kunjungan (boleh dikosongkan)</summary><div>${ISI.map(([k, t]) => `<label>${t}<input class="f" data-cki="${k}" autocomplete="off" value="${esc(D.i[k] || '')}"></label>`).join('')}</div><p class="fine">Data ini hanya tersimpan di perangkat Anda dan tidak dikirim ke mana pun.</p></details>
<h2>Lembar Siap Cetak</h2><div id="cku"></div></div></div></div>`;
    centang(); segar(); if (awal && kel(awal)) $(`#g-${awal}`).scrollIntoView({ block: 'center' });
  };
};
export const kelompokProduk = (p) => ({ pcr: 'ban-mobil', ev: 'ban-mobil', lv: 'ban-mobil', otr: 'ban-alat', construction: 'ban-alat' })[p.group] || (p.cat === 'ban' ? 'ban-truk' : p.cat === 'aki' ? 'aki' : /coolant/.test(p.id) ? 'coolant' : /dte-named|vacuoline|dte-700|shc-800|jenbacher|pegasus|rarus|vactra/.test(p.id) ? 'industri' : /grease|gemuk/i.test(p.group + p.kelas) ? 'gemuk' : /hidrol|hydraul/i.test(p.group + p.kelas) ? 'hidrolik' : /transm|gardan|gear oil|driveline/i.test(p.group + p.kelas) ? 'transmisi' : /industri/i.test(p.group + p.kelas) ? 'industri' : 'oli-mesin');
