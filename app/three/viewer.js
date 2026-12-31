// Satu kanvas 3D yang berpindah ke kotak yang sedang dilihat, supaya HP tidak memuat banyak konteks WebGL.
import * as THREE from 'three';
import { BG, G, studio } from './engine.js';
import * as machines from './machines/index.js';
import tire from './scenes/tire.js';
import * as lube from './scenes/lube.js';
import * as grease from './scenes/grease.js';
import { aki, ev } from './scenes/listrik.js';
import gir from './scenes/gir.js';

const MESIN = { engine: 'Mesin', hydraulic: 'Hidrolik', drive: 'Penggerak', grease: 'Titik gemuk', tire: 'Ban' };
const RAD = { 'radial:tread': 'Kembang', 'radial:belt': 'Sabuk baja', 'radial:casing': 'Kawat badan ban', 'radial:liner': 'Lapisan kedap angin', 'radial:bead': 'Bibir ban' };
const NYL = { 'nylon:tread': 'Kembang', 'nylon:belt': 'Breaker', 'nylon:casing': 'Benang nilon', 'nylon:bead': 'Bibir ban' };
const BUKA = { on: 'Buka lapisan', off: 'Tutup lapisan' };
const S = {
  'tire:radial': { f: tire, k: 'tire', set: (M) => M.show('radial'), parts: RAD, x: BUKA },
  'tire:nylon': { f: tire, k: 'tire', set: (M) => M.show('nylon'), parts: NYL, x: BUKA },
  'tire:both': { f: tire, k: 'tire', set: (M) => M.show('both'), parts: { 'radial:casing': 'Ban kawat: kawat baja', 'radial:belt': 'Ban kawat: sabuk baja', 'nylon:casing': 'Ban benang: nilon', 'nylon:belt': 'Ban benang: breaker' }, x: BUKA, v: { dist: 15 }, vX: { az: .55, el: .24, dist: 19, ty: 1.8 }, amt: .42 },
  'lube:drop': { f: lube.drop, parts: { base: 'Base oil', vm: 'Penjaga kekentalan', add: 'Aditif' }, g: { on: 'Pisahkan isi', off: 'Satukan lagi' }, late: 1, nosel: 1 },
  'lube:base': { f: lube.base, parts: { mineral: 'Mineral', synthetic: 'Sintetik' } },
  'lube:additives': { f: lube.additives, parts: { detergent: 'Deterjen', dispersant: 'Dispersan', antiwear: 'Antiaus', antioxidant: 'Antioksidan', viscosity: 'Penjaga kekentalan', antifoam: 'Antibusa' } },
  'lube:engine': { f: lube.engine, z: 1.1, parts: { oil: 'Jalur oli', crank: 'Poros engkol', piston: 'Piston', valve: 'Katup' } },
  'grease:structure': { f: grease.structure, parts: { thickener: 'Pengental', oil: 'Oli', additive: 'Aditif' }, g: { on: 'Beri beban', off: 'Lepas beban' } },
  'grease:compare': { f: grease.compare, parts: { lithium: 'Lithium', calcium: 'Kalsium' } },
  'grease:bearing': { f: grease.bearing, parts: { ring: 'Ring', roller: 'Roller', cage: 'Sangkar', grease: 'Grease' }, x: { on: 'Buka bearing', off: 'Pasang lagi' } },
  'gir:kotak': { f: gir, z: 1.05, parts: { gear: 'Roda gigi', bearing: 'Lahar', seal: 'Seal', oil: 'Bak oli' }, x: { on: 'Buka gearbox', off: 'Pasang lagi' } },
  'aki:sel': { f: aki, z: 1.14, parts: { term: 'Kepala aki', lid: 'Tutup', strap: 'Penghubung sel', pos: 'Plat positif', neg: 'Plat negatif', sep: 'Separator', case: 'Kotak, 6 sel' }, x: { on: 'Buka aki', off: 'Tutup lagi' }, only: 1 },
  'ev:rangka': { f: ev, parts: { tire: 'Ban', pack: 'Baterai traksi', motor: 'Motor listrik', gear: 'Gigi reduksi', cool: 'Pendingin', aki: 'Aki 12V' }, x: { on: 'Buka komponen', off: 'Pasang lagi' } },
};
for (const k in machines) S['m:' + k] = { f: machines[k], parts: MESIN, x: { on: 'Buka komponen', off: 'Pasang lagi' }, machine: 1 };

let R, scene, cam, key, lantai, cur, last = 0, cv;
const cache = {}, still = matchMedia('(prefers-reduced-motion: reduce)');
const el = (t, c, x) => { const e = document.createElement(t); e.className = c; if (x) e.textContent = x; return e; };
function init() {
  cv = el('canvas', 'cv'); cv.setAttribute('role', 'img'); cv.tabIndex = 0;
  R = new THREE.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: 'high-performance' });
  R.setPixelRatio(Math.min(devicePixelRatio || 1, 1.75)); R.toneMapping = THREE.NeutralToneMapping;
  R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFShadowMap;
  scene = new THREE.Scene(); scene.background = BG.clone(); scene.environment = studio(R); scene.environmentIntensity = .95;
  cam = new THREE.PerspectiveCamera(26, 1.6, .1, 400);
  key = new THREE.DirectionalLight(0xfffaf2, 1.75); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); key.shadow.bias = -.0004; key.shadow.normalBias = .03; key.shadow.radius = 6; scene.add(key, key.target);
  const rim = new THREE.DirectionalLight(0xffffff, .7); rim.position.set(9, 6, -12); scene.add(rim);
  const f = (m, y) => { const o = new THREE.Mesh(new THREE.CircleGeometry(60, 48).rotateX(-Math.PI / 2), m); o.position.y = y; scene.add(o); return o; };
  lantai = f(new THREE.MeshBasicMaterial({ color: BG, toneMapped: false }), 0); f(new THREE.ShadowMaterial({ opacity: .2, color: 0x101214 }), .004).receiveShadow = true;
  let d = null;
  cv.addEventListener('pointerdown', (e) => { d = [e.clientX, e.clientY]; if (cur) sentuh(cur); cv.setPointerCapture(e.pointerId); });
  cv.addEventListener('pointermove', (e) => { if (!d || !cur) return; cur.az -= (e.clientX - d[0]) * .009; if (e.pointerType === 'mouse') cur.el = Math.max(-.1, Math.min(.9, cur.el + (e.clientY - d[1]) * .005)); d = [e.clientX, e.clientY]; cur.idle = 0; });
  for (const n of ['pointerup', 'pointercancel']) cv.addEventListener(n, () => { d = null; });
  cv.addEventListener('keydown', (e) => { const s = { ArrowLeft: .2, ArrowRight: -.2 }[e.key]; if (s && cur) { cur.az += s; cur.idle = 0; e.preventDefault(); } });
  new ResizeObserver(size).observe(cv);
  requestAnimationFrame(loop);
}
function size() { const w = cv.clientWidth, h = cv.clientHeight; if (!w || !h) return; R.setSize(w, h, false); cam.aspect = w / h; cam.setViewOffset(w, h, 0, h * .055, w, h); }
const v3 = new THREE.Vector3();
function loop(t) {
  requestAnimationFrame(loop);
  const dt = Math.min(.05, (t - last) / 1000); if (!cur || !cv.isConnected || document.hidden || t - last < 15) return; last = t;
  const c = cur, M = c.M, m = still.matches ? 0 : 1; G.time.value += dt * m; c.idle += dt;
  if (c.idle > 1.5 && m && !c.sel) c.az += dt * .2;
  c.masuk *= Math.exp(-2.6 * dt); if (c.intip) { c.t += dt; c.eg = c.t > 1.5 && c.t < 4.6 ? 1 : 0; if (c.t > 4.6) c.intip = 0; }
  c.e += (c.eg * (c.d.amt || 1) - c.e) * (1 - Math.exp(-(m ? 3.4 : 60) * dt)); M.explode(c.e); if (c.d.g) M.goal = c.goal;
  M.tick(G.time.value, m ? dt : .016, m);
  const a = { ...M.view, ...c.d.v }, b = { ...M.viewX, ...c.d.vX }, k = c.d.g && c.d.late ? (M.split ?? c.goal) : c.e / (c.d.amt || 1), mix = (n) => (a[n] || 0) + ((b[n] || 0) - (a[n] || 0)) * k;
  const fit = Math.max(1, 1.5 / cam.aspect) * (.82 + .11 * k) * (c.d.z || 1), D = mix('dist') * fit * (1 + c.masuk * .3), az = mix('az') + c.az - c.masuk * 1.3, el2 = Math.max(.03, mix('el') + c.el), y = mix('ty'), x = mix('tx'), ce = Math.cos(el2);
  cam.position.set(x + D * ce * Math.sin(az), Math.max(.15, y + D * Math.sin(el2)), D * ce * Math.cos(az)); cam.lookAt(x, y, 0);
  R.render(scene, cam);
  const w = cv.clientWidth, h = cv.clientHeight;
  const taken = [];
  for (const [s, l] of c.labels) { const o = M.anchors[s]; const show = o && (c.sel ? c.sel === s : c.d.machine ? c.sel === s : c.d.only ? c.sel === s || k > .75 : (!c.d.late || k > .75)); l.hidden = !show; if (!show) continue; o.getWorldPosition(v3).project(cam); const lw = l.offsetWidth, X = Math.min(w - lw - 4, Math.max(4, (v3.x + 1) / 2 * w - lw / 2)); let Y = Math.min(h - 78, Math.max(4, (1 - v3.y) / 2 * h - 12));
    for (let i = 0; i < 6; i++) { const t = taken.find((q) => Math.abs(q[1] - Y) < 27 && X < q[0] + q[2] + 4 && q[0] < X + lw + 4); if (!t) break; Y = t[1] + 28; }
    if (Y > h - 72) { l.hidden = true; continue; }
    taken.push([X, Y, lw]); l.style.transform = `translate(${X.toFixed(1)}px,${Y.toFixed(1)}px)`; }
}
// Model membuka diri sekali saat muncul, lalu berhenti begitu disentuh.
const sudah = new Set(), sentuh = (c) => { if (c.intip) { c.intip = 0; c.eg = 0; } };
export function leave() { if (!cur) return; cur.host.classList.remove('on'); cur.host.querySelectorAll('.cv,.lb,.ctl').forEach((e) => e.remove()); scene.remove(cur.M.group); cur = null; }
export function show(host, sel) {
  const id = host.dataset.scene, d = S[id]; if (!d) return false; if (cur && cur.host === host && cur.id === id) { pick(sel); return true; }
  if (!R) init(); leave();
  const M = (cache[d.k || id] ||= d.f()); M.group.traverse((o) => { if (o.isMesh) o.frustumCulled = false; }); d.set?.(M); M.select(null);
  if (d.k === 'tire') for (const k in M.cx) M.cx[k] = M.tx[k];
  scene.add(M.group); const sp = M.span || 6, sc = key.shadow.camera; sc.left = sc.bottom = -sp; sc.right = sc.top = sp; sc.near = .5; sc.far = 60 + sp * 2; sc.updateProjectionMatrix(); key.position.set(-7, 15, 10).multiplyScalar(Math.max(1, sp / 10));
  const gerak = !still.matches, w = getComputedStyle(host).backgroundColor; if (/^rgb\(/.test(w)) { BG.set(w); scene.background.copy(BG); lantai.material.color.copy(BG); }
  cur = { host, id, M, d, masuk: gerak ? 1 : 0, t: 0, intip: gerak && d.x && !sel && !sudah.has(id) ? 1 : 0, az: 0, el: 0, e: 0, eg: 0, goal: 0, idle: 0, sel: null, labels: [], chips: {} };
  sudah.add(id); host.append(cv); cv.setAttribute('aria-label', 'Model 3D. Geser atau tekan panah kiri dan kanan untuk memutar.');
  const lb = el('div', 'lb'), ctl = el('div', 'ctl'); host.append(lb, ctl);
  for (const [s, n] of Object.entries(d.parts)) {
    if (!M.anchors[s]) continue;
    const l = el('span', '', n); l.hidden = true; lb.append(l); cur.labels.push([s, l]);
    if (!d.nosel) { const b = el('button', '', n); b.type = 'button'; b.setAttribute('aria-pressed', 'false'); b.onclick = () => pick(cur.sel === s ? null : s); ctl.append(b); cur.chips[s] = b; }
  }
  const o = d.x || d.g; if (o) { const b = el('button', 'go', o.on); b.type = 'button'; b.setAttribute('aria-pressed', 'false'); const c = cur; b.onclick = () => { sentuh(c); const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); b.textContent = on ? o.off : o.on; if (d.x) c.eg = +on; else c.goal = +on; c.idle = 0; }; ctl.prepend(b); }
  host.classList.add('on'); size(); if (sel) pick(sel); return true;
}
export function pick(s) { if (!cur) return; sentuh(cur); if (s && !cur.M.anchors[s]) s = null; cur.sel = s; cur.M.select(s); for (const k in cur.chips) cur.chips[k].setAttribute('aria-pressed', k === s); }
