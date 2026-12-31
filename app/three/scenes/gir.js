// Gearbox pabrik: dua roda gigi, lahar, seal, dan bak oli di dalam rumah yang dipotong.
import * as THREE from 'three';
import { Machine, box, cylZ, at, torus, sphere, ring, latheZ, gear, circ, ext } from '../kit.js';
const P = Math.PI;
export default function gir() {
  const M = new Machine(), A = [-.95, 2.15], B = [1.17, 2.15], RA = 1.42, RB = .8, NA = 32, NB = 18, W = .8;
  const h = M.piece('case', { ex: [0, 0, -1.9] }), out = [[-2.75, .35, .25], [2.35, .35, .25], [2.45, 2.9, .5], [1.3, 3.35, .4], [.2, 3.9, .6], [-2.1, 3.95, .7], [-2.85, 2.9, .5]];
  h.add('paint2', ext(out, .14, .03), [0, 0, -.98]);
  const rim = out.map(([x, y]) => [-.2 + (x + .2) * .93, 2.1 + (y - 2.1) * .92, .3]); h.add('paint2', ext(out, .9, .02, .03, [rim]), [0, 0, -.5]);
  h.add('paint2', box(5.7, .22, 2.3, .05), [-.2, .18, 0]); for (const x of [-2.6, 2.2]) for (const z of [-.85, .85]) h.add('steel', at(cylZ(.1, .14, .1, 6), 0, 0, 0, P / 2), [x, .34, z]);
  const poros = (n, [x, y], R, N, dir, w) => {
    const g = M.piece('gear', { at: [x, y, 0], ex: [0, 0, .9] }); g.add('steel', gear(R, N, W, R * .1 + .03, .3)); g.add('steel', at(latheZ([[R * .52, -W / 2 - .03], [R * .72, -W / 2 - .03], [R * .72, W / 2 + .03], [R * .52, W / 2 + .03], [R * .52, -W / 2 - .03]], 60), 0, 0, 0));
    g.add('iron', cylZ(.28, 3.0)); g.add('dark', box(.09, .12, .5, .02), [0, .27, 1.25]); M.anims.push((t, dt, m) => { g.o.rotation.z += dir * w * dt * m; });
    const b = M.piece('bearing', { at: [x, y, .78], ex: [0, 0, 1.9] }); b.add('chrome', torus(.6, .075, 60, 12)); b.add('chrome', torus(.36, .06, 50, 12)); ring((a, X, Y) => b.add('steel', at(sphere(.11, 16), X, Y, 0)), 11, .48);
    M.anims.push((t, dt, m) => { b.o.rotation.z += dir * w * .4 * dt * m; });
    const s = M.piece('seal', { at: [x, y, 1.06], ex: [0, 0, 2.7] }); s.add('black', torus(.42, .07, 50, 10)); s.add('red', torus(.33, .025, 50, 8)); return [g, b, s];
  };
  const a = poros('a', A, RA, NA, 1, .62), b = poros('b', B, RB, NB, -1, .62 * NA / NB); b[0].o.rotation.z = P / NB;
  const o = M.piece('oil', { ex: [0, -.1, 0] }); o.add('shell', box(4.75, .75, 1.55, .08), [-.2, .72, -.1]); o.add('oil', box(4.6, .1, 1.45, .04), [-.2, 1.08, -.1]);
  // Tetesan oli terbawa roda gigi dari bak ke titik temu gigi.
  const n = 26, im = new THREE.InstancedMesh(sphere(.055, 10), M.mat('oil', 'oil'), n), m4 = new THREE.Matrix4(); im.frustumCulled = false; M.group.add(im);
  M.anims.push((t) => { for (let i = 0; i < n; i++) { const u = (t * .16 + i / n) % 1, an = -P * .62 + u * P * 1.25, r = RA + .05 + .05 * Math.sin(i * 7); m4.makeTranslation(A[0] + Math.cos(an) * r, A[1] + Math.sin(an) * r, -.3 + (i % 5) * .15); im.setMatrixAt(i, m4); } im.instanceMatrix.needsUpdate = true; });
  M.anchor('gear', a[0], [-.3, .9, .4]); M.anchor('bearing', b[1], [.5, .4, .1]); M.anchor('seal', a[2], [-.4, -.35, .1]); const oa = M.piece('oil', {}); M.anchor('oil', oa, [1.7, 1.05, .6]);
  M.span = 5.5; M.view = { az: .38, el: .16, dist: 13.5, ty: 2 }; M.viewX = { az: .85, el: .2, dist: 19, ty: 2 }; return M.finish();
}
