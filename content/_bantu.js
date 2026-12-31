// Pembantu penulisan modul. Lihat README untuk cara menambah divisi.
export const K = 'key', S = 'say', R = 'rec';
export const tb = (h, r) => `<div class="tw"><table>${h ? `<thead><tr>${h.map((x) => `<th scope="col">${x}</th>`).join('')}</tr></thead>` : ''}<tbody>${r.map((x) => `<tr><th scope="row">${x[0]}</th>${x.slice(1).map((y) => `<td>${y}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
export const ul = (a) => `<ul>${a.map((x) => `<li>${x}</li>`).join('')}</ul>`;
export const qa = (a) => `<dl>${a.map((x) => `<dt>${x[0]}</dt><dd>${x[1]}</dd>`).join('')}</dl>`;
export const foto = (...a) => `<div class="ft n${a.length}">${a.map(([i, c]) => `<figure><img src="assets/img/${i}.webp" alt="${c.replace(/<[^>]+>/g, '')}" loading="lazy"><figcaption>${c}</figcaption></figure>`).join('')}</div>`;
export const d3 = (scene, img, cap) => `<div class="v3" data-scene="${scene}"><img src="assets/img/${img}.webp" alt="" loading="lazy"></div><p class="cap">${cap}</p>`;
export const lat = (...ids) => `<div class="lat">${ids.map((i) => `<a data-sk="${i}" href="#skenario/${i}"></a>`).join('')}</div>`;
export const prod = (...ids) => `<div class="pl">${ids.map((i) => `<a data-pr="${i}" href="#produk/${i}"></a>`).join('')}</div>`;
export const uji = (...q) => ['Uji Ingatan', 'QUIZ', 0, q];
export const alat = (n) => `<div class="al" data-alat="${n}"></div>`;
// Baris dengan isian keempat = 1 ditonjolkan, sisanya diredam.
export const btg = (a, m = Math.max(...a.map((x) => x[1]))) => `<div class="btg${a.some((x) => x[3]) ? ' pilih' : ''}">${a.map(([t, v, s, u]) => `<div${u ? ' class="u"' : ''}><span>${t}</span><b>${s || v + '%'}</b><i style="--w:${((v / m) * 100).toFixed(1)}%"></i></div>`).join('')}</div>`;
export const langkah = (a) => `<ol class="lk">${a.map(([t, s]) => `<li><b>${t}</b><span>${s}</span></li>`).join('')}</ol>`;
export const cek = (id) => `<p class="mtu"><a href="#tanya/${id}">Pilih dan cetak pertanyaan ini</a></p>`;
