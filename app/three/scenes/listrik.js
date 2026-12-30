// Aki 12V yang bisa dibuka dan rangka mobil listrik. Bentuk umum untuk belajar, bukan gambar produk merek tertentu.
import { Machine, box, cylX, cylY, cylZ, at, tube, ext, ring } from '../kit.js';

export function aki() {
  const M = new Machine(), L = 5.2, W = 3, H = 3.3, n = 6, cw = (L - .3) / n;
  const c = M.piece('case', { ex: [0, 0, 0] });
  c.add('black', box(L, .16, W, .05), [0, .1, 0]); c.add('black', box(L, H, .1, .04), [0, H / 2 + .1, -W / 2 + .05]);
  for (const s of [-1, 1]) c.add('black', box(.1, H, W, .04), [s * (L / 2 - .05), H / 2 + .1, 0]);
  for (let i = 1; i < n; i++) c.add('dark', box(.05, H * .92, W - .14, .01), [-L / 2 + .15 + i * cw, H / 2 + .05, 0]);
  c.add('black', box(L, .7, .1, .04), [0, .45, W / 2 - .05]);
  const p = M.piece('pos', { ex: [0, 1.1, 1.3] }), g = M.piece('neg', { ex: [0, 1.1, 1.3] }), s = M.piece('sep', { ex: [0, 1.1, 1.3] }), k = M.piece('strap', { ex: [0, 2.0, 1.3], d: .3 });
  for (let i = 0; i < n; i++) {
    const x0 = -L / 2 + .15 + i * cw + .09, dx = (cw - .18) / 8;
    for (let j = 0; j < 9; j++) (j % 2 ? p : g).add(j % 2 ? 'oxide' : 'lead', box(.045, 2.35, 2.45, .01), [x0 + j * dx, 1.5, 0]);
    for (let j = 0; j < 8; j++) s.add('sep', box(.02, 2.45, 2.55, .005), [x0 + (j + .5) * dx, 1.52, 0]);
    for (const z of [-.8, .8]) k.add('lead', box(cw - .14, .12, .34, .03), [x0 + 4 * dx, 2.86, z]);
  }
  const l = M.piece('lid', { ex: [0, 2.7, 0], d: .2 });
  l.add('paint2', box(L + .08, .34, W + .08, .08), [0, H + .22, 0]); l.add('paint2', box(L * .8, .12, W * .42, .05), [0, H + .42, .5]);
  for (let i = 0; i < n; i++) l.add('red', cylY(.17, .1), [-L * .33 + i * L * .132, H + .5, .5]);
  const t = M.piece('term', { ex: [0, 2.7, 0], d: .2 });
  for (const [x, m] of [[-L / 2 + .55, 'red'], [L / 2 - .55, 'dark']]) { t.add('lead', cylY(.23, .44, .2), [x, H + .62, -.95]); t.add(m, cylY(.38, .1), [x, H + .42, -.95]); }
  M.anchor('case', c, [L / 2, .8, W / 2]); M.anchor('pos', p, [-1.9, 1.0, 1.35]); M.anchor('neg', g, [.1, 1.5, 1.35]); M.anchor('sep', s, [1.9, 2.1, 1.35]); M.anchor('strap', k, [0, 2.95, .8]); M.anchor('lid', l, [0, H + .4, W / 2]); M.anchor('term', t, [-L / 2 + .55, H + .9, -.95]);
  M.span = 8; M.view = { az: .5, el: .3, dist: 16, ty: 1.9 }; M.viewX = { az: .62, el: .24, dist: 22, ty: 3.2 }; return M.finish();
}

export function ev() {
  const M = new Machine(), R = .34, y = R, X = 1.38, Z = .78;
  const f = M.piece('body', { ex: [0, 1.15, 0] });
  const sil = [[-2.12, .42], [-2.15, .78], [-1.95, .95], [-1.2, 1.05], [-.55, 1.48], [.75, 1.5], [1.55, 1.05], [2.08, .95], [2.12, .42], [1.82, .42], [1.72, .7], [1.38, .8], [1.04, .7], [.94, .42], [-.94, .42], [-1.04, .7], [-1.38, .8], [-1.72, .7], [-1.82, .42]];
  f.add('pane', ext(sil, 1.62, .05));
  const b = M.piece('pack', { ex: [0, -.02, 1.5] });
  b.add('dark', box(2.0, .1, 1.36, .04), [0, .24, 0]); for (let i = 0; i < 6; i++) for (const z of [-.33, .33]) b.add('alu', box(.28, .13, .58, .03), [-.82 + i * .328, .35, z]);
  b.add('amber', tube([[-.95, .38, .1], [-1.12, .42, .1], [-1.22, .5, .1]], .025, 16, 8));
  const m = M.piece('motor', { ex: [-.9, .45, 0] }); m.add('alu', cylZ(.19, .46), [-1.38, .42, .14]); ring((a, u, v) => m.add('dark', box(.02, .02, .4, .004), [-1.38 + u, .42 + v, .14]), 18, .195);
  const g = M.piece('gear', { ex: [-.9, .0, -.75] }); g.add('iron', cylZ(.2, .16), [-1.38, .36, -.22]); g.add('iron', cylZ(.13, .2), [-1.3, .48, -.22]); g.add('steel', cylZ(.035, 1.25), [-1.38, .34, 0]);
  const c = M.piece('cool', { ex: [-1.1, .5, .3], d: .2 }); c.add('blue', box(.05, .3, 1.1, .02), [-2.0, .55, 0]); for (const z of [-.42, .42]) c.add('blue', tube([[-1.97, .5, z], [-1.6, .3, z], [-1.05, .3, z]], .022, 20, 8));
  const a = M.piece('aki', { ex: [-.5, 1.0, .3], d: .1 }); a.add('black', box(.24, .18, .18, .02), [-1.72, .72, .48]); a.add('red', cylY(.02, .04), [-1.79, .83, .48]); a.add('lead', cylY(.02, .04), [-1.65, .83, .48]);
  const h = M.piece('frame', {}); for (const z of [-.62, .62]) h.add('iron', box(3.6, .07, .06, .02), [0, .2, z]); h.add('iron', box(.08, .08, 1.24, .02), [1.38, .3, 0]);
  for (const x of [-X, X]) for (const s of [-1, 1]) M.wheel('tire', x, y, s * Z, { R, rim: .225, w: .22, type: 'car', style: 'car', side: s, ex: [0, 0, s * 1.0] });
  M.anchor('pack', b, [.2, .45, .5]); M.anchor('motor', m, [-1.38, .62, .2]); M.anchor('gear', g, [-1.38, .4, -.35]); M.anchor('cool', c, [-2.0, .72, 0]); M.anchor('aki', a, [-1.72, .85, .48]);
  const w = M.pieces.filter((p) => p.sys === 'tire')[3]; M.anchor('tire', w, [0, .1, .12]);
  M.span = 4; M.view = { az: -.55, el: .2, dist: 9.6, ty: .7 }; M.viewX = { az: -.62, el: .34, dist: 13, ty: .9 }; return M.finish();
}
