// Ganti kata sandi situs: SANDI='kata sandi baru' node alat/sandi.mjs
// Hanya garam dan hash yang disimpan. Jangan menulis kata sandinya di repositori ini.
import { webcrypto as c } from 'node:crypto';
import { writeFileSync } from 'node:fs';
import { hash } from '../app/kunci-hash.js';
const s = (process.env.SANDI || '').trim();
if (s.length < 8) { console.error('Isi SANDI, minimal 8 karakter.'); process.exit(1); }
const garam = Buffer.from(c.getRandomValues(new Uint8Array(16))).toString('hex');
writeFileSync(new URL('../app/kunci-data.js', import.meta.url), `// Dibuat oleh alat/sandi.mjs\nexport const GARAM = '${garam}';\nexport const HASH = '${await hash(s, garam)}';\n`);
console.log('app/kunci-data.js diperbarui. Semua perangkat harus masuk ulang.');
