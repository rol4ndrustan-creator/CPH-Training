// Pemeriksaan isi kabar dan rujukan silang. Pakai: node tests/kabar.mjs
import { readFileSync, existsSync } from 'fs';
const J = (f) => JSON.parse(readFileSync(new URL('../content/' + f, import.meta.url))), I = (f) => import('../content/' + f);
const { diperiksa, agenda, kabar } = J('kabar.json'), [{ TAMBAHAN }, { BANMOBIL }, { AKI, TIPEAKI }, { MOBIL }, { TOP }, { SKENARIO }] = await Promise.all(['pelumas-info.js', 'ban-mobil.js', 'aki-info.js', 'mobil.js', 'pasar.js', 'skenario.js'].map(I));
const ids = new Set([...J('katalog.json'), ...TAMBAHAN, ...BANMOBIL, ...AKI].map((p) => p.id)), D = /^\d{4}-\d{2}-\d{2}$/; let bad = 0;
const cek = (ok, ...m) => { if (!ok) { bad++; console.log('GAGAL', ...m); } }, tglOk = (s) => D.test(s) && !isNaN(Date.parse(s)) && new Date(s).toISOString().startsWith(s);
cek(tglOk(diperiksa), 'tanggal diperiksa'); cek(new Set(kabar.map((k) => k.id)).size === kabar.length, 'id kembar');
for (const k of kabar) {
  cek(/^[a-z0-9-]+$/.test(k.id), k.id, 'id'); for (const f of ['t', 'i', 'r', 'a', 'k', 'wil', 'img', 'cap']) cek(typeof k[f] === 'string' && k[f].length > 3, k.id, 'kosong', f);
  cek(tglOk(k.tgl) && k.tgl <= diperiksa, k.id, 'tgl'); cek(tglOk(k.sampai) && k.sampai > k.tgl, k.id, 'sampai');
  cek(k.seg?.length && k.seg.every((x) => ['b2b', 'b2c'].includes(x)), k.id, 'seg'); cek(k.top?.length && k.top.every((x) => ['ban', 'pelumas', 'aki', 'ev', 'pasar', 'aturan'].includes(x)), k.id, 'top');
  cek(['resmi', 'berita', 'satu sumber'].includes(k.bukti), k.id, 'bukti'); cek(k.t.length <= 75, k.id, 'judul terlalu panjang'); cek(k.r.length <= 420, k.id, 'ringkasan terlalu panjang', k.r.length);
  cek(k.i?.length <= 110, k.id, 'inti terlalu panjang'); cek(k.n === null || (k.n?.length === 2 && k.n[0].length <= 14), k.id, 'angka utama'); cek(existsSync(new URL(`../assets/img/${k.img}.webp`, import.meta.url)), k.id, 'gambar tidak ada', k.img);
  cek(k.l?.length && k.l.every(([t, u]) => t && /^https:\/\/\S+$/.test(u)), k.id, 'sumber'); cek(Array.isArray(k.p), k.id, 'p'); cek(!/[<>]/.test(JSON.stringify(k)), k.id, 'jangan memakai HTML');
  k.p?.forEach((x) => cek(ids.has(x), k.id, 'produk tidak ada', x));
}
const ut = kabar.filter((k) => k.utama).map((k) => k.utama).sort(); cek(ut.length <= 4 && new Set(ut).size === ut.length && ut.every((x) => [1, 2, 3, 4].includes(x)), 'utama harus 1 sampai 4 tanpa kembar');
for (const [d, t, h] of agenda) cek(tglOk(d) && t && kabar.some((k) => k.id === h), 'agenda', d, t);
const n = kabar.filter((k) => k.sampai >= diperiksa).length; cek(n >= 5 && n <= 25, 'kabar aktif harus 5 sampai 25, sekarang', n);
for (const c of MOBIL) for (const x of [c.oli, c.tr, c.aki]) x?.p.forEach((i) => cek(ids.has(i), 'mobil', c.id, i));
for (const t of TIPEAKI) t.p.forEach((i) => cek(ids.has(i), 'aki', t.k, i)); for (const s of SKENARIO) s.p.forEach((i) => cek(ids.has(i), 'skenario', s.id, i));
for (const t of TOP) cek(MOBIL.some((c) => c.id === t[1]), 'pasar', t[0]);
console.log(bad ? bad + ' masalah' : `Lulus: ${n} kabar aktif`); process.exit(bad ? 1 : 0);
