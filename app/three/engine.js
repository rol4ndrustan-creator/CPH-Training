// Bahan dan cahaya studio untuk model 3D. Diambil dari profil perusahaan CPH, tanpa efek pascaproses agar ringan di HP.
import * as THREE from 'three';
export const BG = new THREE.Color('#e2f0fd'); // diganti viewer mengikuti warna kotak di CSS
export const RED = new THREE.Color('#d90f2f');

// Uniforms shared by every patched material.
export const G = {
  scan: { value: 1000 },          // world x of the scan plane; parts left of it are visible
  scanW: { value: 1.6 },          // width of the hologram band ahead of the plane
  scanOn: { value: 0 },
  time: { value: 0 },
};

// Adds to a standard material: scan reveal, ghosting, red highlight and fine surface wear.
const CLEAN = { value: 0 };
export function patch(mat, { wear = 0.12, scale = 9, dirt = CLEAN, grime = 1 } = {}) {
  const u = (mat.userData.u = { ghost: { value: 0 }, hot: { value: 0 } });
  mat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, { uScan: G.scan, uScanW: G.scanW, uScanOn: G.scanOn, uTime: G.time, uGhost: u.ghost, uHot: u.hot, uBg: { value: BG }, uRed: { value: RED }, uWear: { value: wear }, uWearS: { value: scale }, uDirt: dirt, uGrime: { value: grime } });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float aLow; varying float vLow; varying vec3 vWP; varying vec3 vOP;')
      .replace('#include <project_vertex>', `#include <project_vertex>
        vec4 wpp = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          wpp = instanceMatrix * wpp;
        #endif
        vWP = (modelMatrix * wpp).xyz; vOP = position; vLow = aLow;`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      varying vec3 vWP; varying vec3 vOP; varying float vLow; float dustK = 0.;
      uniform float uScan, uScanW, uScanOn, uTime, uGhost, uHot, uWear, uWearS, uDirt, uGrime; uniform vec3 uBg, uRed;
      float h31(vec3 p){ p = fract(p*.1031); p += dot(p, p.zyx+31.32); return fract((p.x+p.y)*p.z); }
      float vn(vec3 p){ vec3 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
        return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),
                   mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z); }`)
      .replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
      float sd = vWP.x - uScan; float holo = 0.;
      if (uScanOn > .5 && sd > 0.) {
        if (sd > uScanW) discard;
        vec3 g = abs(fract(vWP*5.)-.5); vec3 fw = fwidth(vWP*5.);
        vec3 l = smoothstep(fw*1.4, vec3(0.), .5-g);
        holo = max(l.x, max(l.y, l.z)) * (1. - sd/uScanW);
        if (holo < .12) discard;
      }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
      if (uDirt > 0.) { // site dust: heavy near the ground, thin film and run-off streaks above
        float n1 = vn(vOP*2.1)*.55 + vn(vOP*7.3)*.3 + vn(vOP*31.)*.15, st = vn(vec3(vOP.x*9., vOP.y*.7, vOP.z*9.));
        dustK = clamp(smoothstep(.12, .95, vLow*(.5 + n1*.95))*.8 + smoothstep(.52, .85, n1)*.16 + smoothstep(.6, .95, st)*.1, 0., .86) * uDirt * uGrime;
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.335, .235, .15)*(.72 + n1*.55), dustK);
      }`)
      .replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\n metalnessFactor *= 1. - dustK;')
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
      { roughnessFactor = mix(roughnessFactor, .95, dustK); float n = vn(vOP*uWearS)*.6 + vn(vOP*uWearS*4.3)*.4; roughnessFactor = clamp(roughnessFactor + (n-.5)*uWear*2., .03, 1.); }`)
      .replace('#include <opaque_fragment>', `#include <opaque_fragment>
      { vec3 V = normalize(vViewPosition); float fr = pow(1.-abs(dot(V, normalize(vNormal))), 2.);
        gl_FragColor.rgb = mix(gl_FragColor.rgb, uBg*mix(.97,.62,fr), uGhost*.93);
        float lm = dot(gl_FragColor.rgb, vec3(.3,.59,.11)); gl_FragColor.rgb = mix(gl_FragColor.rgb, uRed*(.45 + lm*1.6 + fr*.9 + .08*sin(uTime*3.)), uHot*.82);
        if (uScanOn > .5) {
          if (holo > 0.) { gl_FragColor.rgb = mix(uBg, uRed*1.1, holo); }
          else gl_FragColor.rgb += uRed*3.*smoothstep(-.14, 0., sd);
        } }`);
  };
  mat.customProgramCacheKey = () => 'cph2';
  return mat;
}

export function studio(renderer) {
  const s = new THREE.Scene();
  const add = (w, h, x, y, z, i, c = 0xffffff) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(i), side: THREE.DoubleSide }));
    m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m);
  };
  s.add(new THREE.Mesh(new THREE.SphereGeometry(50, 32, 16), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.4, 0.41, 0.43), side: THREE.BackSide })));
  add(26, 14, 0, 24, 0, 3.6);            // overhead softbox
  add(5, 22, -24, 8, 14, 5);             // left strip
  add(4, 20, 25, 9, 8, 4.2);             // right strip
  add(30, 5, 0, 7, -27, 3.2);            // rear bank
  add(10, 14, -12, 0, 28, 0.03, 0x000000); // black flags give the metal its dark edges
  add(12, 14, 18, 1, 25, 0.03, 0x000000);
  add(60, 60, 0, -16, 0, 0.62);          // floor bounce
  const p = new THREE.PMREMGenerator(renderer);
  const rt = p.fromScene(s, 0.02); p.dispose();
  return rt.texture;
}

