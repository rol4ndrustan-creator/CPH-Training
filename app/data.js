// Menggabungkan semua konten menjadi satu data untuk tampilan dan pencarian.
import DIVISI from '../content/divisi/index.js';
import { INFO, TAMBAHAN, GRUP } from '../content/pelumas-info.js';
import { INFOBAN, GRUPBAN, POLA } from '../content/ban-info.js';
import { UNIT } from '../content/unit.js';
import { SKENARIO, KASUS, CARA } from '../content/skenario.js';
const [katalog, kredit] = await Promise.all(['katalog', 'kredit-foto'].map((f) => fetch(new URL(`../content/${f}.json`, import.meta.url)).then((r) => { if (!r.ok) throw Error(f); return r.json(); })));
export { DIVISI, GRUP, GRUPBAN, UNIT, SKENARIO, KASUS, CARA, kredit };
const MEREK = { mobil: 'Mobil', champoil: 'Champoil', westlake: 'Westlake', maxam: 'Maxam', hankook: 'Hankook', dunlop: 'Dunlop', mrf: 'MRF', apollo: 'Apollo' };
export const PRODUK = [...katalog, ...TAMBAHAN.map((x) => ({ cat: 'pel', brand: 'mobil', sizes: [], apps: [], feat: [], img: null, ...x }))].map((p) => {
  const ban = p.cat === 'ban', g = ban ? INFOBAN[p.group] : INFO[p.id], brand = MEREK[p.brand] || p.brand;
  return { ...p, brand, g, pola: POLA[p.id], nama: p.n.toLowerCase().startsWith(brand.toLowerCase()) || /^(mobil|jenbacher)/i.test(p.n) ? p.n : `${brand} ${p.n}`, kelas: ban ? GRUPBAN[p.group] : GRUP[p.group] };
});
export const produk = (id) => PRODUK.find((p) => p.id === id);
export const skenario = (id) => SKENARIO.find((s) => s.id === id) || KASUS.find((s) => s.id === id);
export const MODUL = DIVISI.flatMap((d) => d.modul.map((m) => ({ ...m, d })));

// ---- Kode ukuran ban
const LI = { 82: 475, 84: 500, 85: 515, 86: 530, 87: 545, 88: 560, 89: 580, 90: 600, 91: 615, 92: 630, 93: 650, 94: 670, 95: 690, 96: 710, 97: 730, 98: 750, 99: 775, 100: 800, 102: 850, 103: 875, 104: 900, 106: 950, 108: 1000, 109: 1030, 110: 1060, 112: 1120, 113: 1150, 115: 1215, 116: 1250, 118: 1320, 119: 1360, 120: 1400, 121: 1450, 122: 1500, 123: 1550, 124: 1600, 125: 1650, 126: 1700, 128: 1800, 143: 2725, 144: 2800, 145: 2900, 146: 3000, 147: 3075, 148: 3150, 149: 3250, 150: 3350, 152: 3550, 154: 3750 };
const SP = { F: 80, G: 90, J: 100, K: 110, L: 120, M: 130, N: 140, P: 150, Q: 160, R: 170, S: 180, T: 190, H: 210, V: 240, W: 270, Y: 300 };
const PR = { 4: 'B', 6: 'C', 8: 'D', 10: 'E', 12: 'F', 14: 'G', 16: 'H', 18: 'J', 20: 'L' };
const kg = (n) => n.toLocaleString('id-ID') + ' kg';
export function ukuran(v) {
  const m = v.trim().toUpperCase().replace(/\s+/g, ' ').match(/^(\d{1,3}(?:[.,]\d{1,2})?)(?:\s?([/X])\s?(\d{2}(?:[.,]\d{1,2})?))?\s?(-|Z?R)\s?(\d{2}(?:[.,]5)?)\s?(LT|C)?(.*)$/);
  if (!m) return null;
  const num = (x) => +x.replace(',', '.'), [, a, sep, b, kons, rim, lt, rest] = m, w = num(a), r = num(rim), out = [];
  if (r < 10 || r > 63 || (sep === '/' && (w < 100 || w > 500)) || (!sep && w > 60 && w < 125)) return null;
  const bias = kons === '-', metrik = w >= 125 || sep === '/';
  if (sep === 'X') out.push([a, 'Tinggi ban', `${a} inci dari bawah ke atas`], [b, 'Lebar ban', `${b} inci`]);
  else { out.push([a, 'Lebar ban', metrik ? `${a} mm` : `${a} inci`]); if (b) out.push([b, 'Rasio tinggi', `Dinding ${b}% dari lebar`]); }
  out.push([kons, bias ? 'Bias' : 'Radial', bias ? 'Benang menyilang' : 'Benang 90 derajat'], [rim, 'Diameter velg', `${rim} inci`]);
  if (lt) out.push([lt, 'Niaga ringan', lt === 'LT' ? 'Light truck' : 'Commercial']);
  let x; if ((x = rest.match(/(\d{1,2})\s?PR/))) out.push([x[1] + 'PR', 'Ply rating', PR[x[1]] ? `Setara load range ${PR[x[1]]}` : 'Tingkat kekuatan']);
  if ((x = rest.match(/(?:^|\s)(\d{2,3})(?:\/(\d{2,3}))?\s?([A-Z])(?:\s|$)/))) { out.push([x[1] + (x[2] ? '/' + x[2] : ''), 'Load index', LI[x[1]] ? (x[2] && LI[x[2]] ? `Tunggal ${kg(LI[x[1]])}, ganda ${kg(LI[x[2]])}` : `Maks. ${kg(LI[x[1]])} per ban`) : 'Lihat tabel load index']); out.push([x[3], 'Speed symbol', SP[x[3]] ? `Sampai ${SP[x[3]]} km/jam` : 'Lihat tabel']); }
  if (sep === '/') out.push([String(Math.round((2 * w * num(b)) / 100 + r * 25.4)), 'Tinggi ban', 'Perkiraan, mm']);
  if (/TT|TL/.test(rest)) out.push([rest.match(/TT|TL/)[0], /TL/.test(rest) ? 'Tubeless' : 'Tube type', /TL/.test(rest) ? 'Tanpa ban dalam' : 'Dengan ban dalam']);
  return { bagian: out, kunci: kunci(v), bias, setengah: /[.,]5$/.test(rim), balik: sep || metrik ? null : `${a}${bias ? 'R' : '-'}${rim}`, pr: +(rest.match(/(\d{1,2})\s?PR/) || [])[1] || 0 };
}
export const kunci = (s) => (s.toUpperCase().replace(/\s+/g, '').replace(/,/g, '.').replace('ZR', 'R').match(/^\d{1,3}(\.\d+)?([/X]\d{2}(\.\d+)?)?(-|R)\d{2}(\.5)?/) || [''])[0];
export const cocokUkuran = (k) => PRODUK.filter((p) => p.cat === 'ban' && p.sizes.some((s) => kunci(s) === k));

// ---- Pencarian: sinonim dan toleransi salah ketik
const SIN = { oli: 'pelumas', oil: 'oli', lube: 'pelumas', tyre: 'ban', tire: 'ban', gemuk: 'grease', stempet: 'grease', gris: 'grease', gardan: 'gear', hidrolik: 'hydraulic', hidraulik: 'hidrolik', pressure: 'tekanan', angin: 'tekanan', velg: 'pelek', persneling: 'transmisi', beko: 'excavator', becho: 'excavator', dozer: 'bulldozer', doser: 'bulldozer', mahal: 'harga', komplain: 'keluhan', gundul: 'aus', botak: 'aus', radiator: 'coolant', laher: 'bearing', kembangan: 'pola', kembang: 'pola', overheat: 'coolant', garansi: 'klaim', kekentalan: 'viskositas', viskositas: 'kekentalan' };
const STOP = new Set(['dan', 'di', 'untuk', 'apa', 'yang', 'ke', 'dari', 'saya', 'pak', 'itu', 'ini']);
export const n = (s) => s.toLowerCase().replace(/[^a-z0-9 ]/g, '');
const dekat = (a, b) => { if (a.length < 4 || Math.abs(a.length - b.length) > 1 || /\d/.test(a)) return false; let i = 0; while (i < a.length && a[i] === b[i]) i++; const x = a.slice(i), y = b.slice(i); return x.slice(1) === y.slice(1) || x.slice(1) === y || x === y.slice(1) || (x[0] === y[1] && x[1] === y[0] && x.slice(2) === y.slice(2)); };
const teks = (h) => h.replace(/<svg.*?<\/svg>/gs, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
const IDX = [];
const add = (o, judul, isi) => IDX.push({ ...o, x: ' ' + n(judul), w: ' ' + n(isi) });
for (const p of PRODUK) add({ h: 'produk/' + p.id, t: p.nama, k: p.cat === 'ban' ? 'Ban' : 'Pelumas', s: p.label, i: p.img, b: 3 }, p.nama + ' ' + p.label, [p.kelas, p.pola, ...p.sizes, ...p.sizes.map(kunci), ...p.apps, ...p.feat, ...Object.values(p.spec || {}), p.g?.i, p.g?.c, ...(p.g?.m || []).flat()].join(' '));
for (const u of UNIT) { add({ h: 'unit/' + u.id, t: u.n, k: 'Unit', s: u.m.join(', '), i: u.img, b: 4 }, u.n + ' ' + u.m.join(' '), u.g + ' ' + u.ctx + ' alat berat'); u.p.forEach((q, i) => add({ h: `unit/${u.id}/${i}`, t: `${q[1]}, ${u.n}`, k: 'Unit', s: q[2], i: u.img }, q[1] + ' ' + u.n, q[2] + ' ' + q[3])); }
for (const s of SKENARIO) add({ h: 'skenario/' + s.id, t: s.t, k: 'Skenario', s: s.s, i: s.img, b: 1 }, s.t, s.s + ' ' + s.g + ' ' + s.d.flat().join(' ') + ' ' + s.a);
for (const s of KASUS) add({ h: 'skenario/' + s.id, t: s.t, k: 'Kasus lapangan', s: s.w, i: s.f[0], b: 1 }, s.t, [s.w, ...s.x, s.h, s.s, s.j].join(' '));
for (const m of MODUL) m.hari.forEach((d, i) => { const k = `${m.t}, hari ${i + 1}`, h = `${m.id}-${i + 1}`; if (d.b) d.b.forEach((b, j) => b[1] === 'QUIZ' || add({ h, j, t: b[0], k, s: d.t }, b[0] + ' ' + d.t, teks(b[1]))); else add({ h, t: d.t, k, s: d.s }, d.t, d.s + ' sop'); });
let KOSA;
export function cari(q, max = 12) {
  KOSA ||= new Set([...Object.keys(SIN), ...IDX.flatMap((r) => (r.x + r.w).split(' '))]);
  const ws = n(q).split(' ').filter((x) => x && !STOP.has(x)).map((w) => (w.length < 4 || [...KOSA].some((k) => k.startsWith(w)) ? w : [...KOSA].find((k) => dekat(w, k)) || w)); if (!ws.length) return [];
  const hit = []; let full = false;
  for (const r of IDX) {
    let sc = 0, miss = 0;
    for (const w of ws) { let b = 0; for (const v of [w, SIN[w]]) { if (!v) continue; const f = v === w ? 1 : .8; if (r.x.includes(' ' + v)) b = Math.max(b, 12 * f); else if (r.w.includes(' ' + v)) b = Math.max(b, 5 * f); else if (v.length > 3 && (r.x.includes(v) || r.w.includes(v))) b = Math.max(b, 3 * f); } if (!b) miss++; sc += b; }
    if (sc && miss < ws.length) { if (!miss) full = true; hit.push([sc + (sc >= 9 ? r.b || 0 : 0) - miss * 6, r, miss]); }
  }
  return hit.filter((x) => !full || !x[2]).sort((a, b) => b[0] - a[0]).slice(0, max).map((x) => x[1]);
}
