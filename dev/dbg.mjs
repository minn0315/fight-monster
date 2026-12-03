// デバッグ版 本体の 暗号化・復号（管理者用）
//   暗号化: FM_DBG_PASS=パスワード node dev/dbg.mjs enc   … dev/debug.src.js → js/debug.dat
//   復号  : FM_DBG_PASS=パスワード node dev/dbg.mjs dec   … js/debug.dat → dev/debug.src.js（編集用・公開しない）
// 方式: PBKDF2-SHA256（60万回）で 鍵を つくり AES-256-GCM で 暗号化（ブラウザの WebCrypto で 復号できる形）
import { webcrypto as C } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(root, 'dev/debug.src.js'), DAT = path.join(root, 'js/debug.dat');
const pass = process.env.FM_DBG_PASS;
if (!pass) { console.error('FM_DBG_PASS を 指定してください'); process.exit(1); }
const b64 = u => Buffer.from(u).toString('base64'), u8 = s => new Uint8Array(Buffer.from(s, 'base64'));
async function key(salt, iter) {
  const base = await C.subtle.importKey('raw', new TextEncoder().encode(pass), 'PBKDF2', false, ['deriveKey']);
  return C.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: iter, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
}
const mode = process.argv[2];
if (mode === 'enc') {
  const salt = C.getRandomValues(new Uint8Array(16)), iv = C.getRandomValues(new Uint8Array(12)), iter = 600000;
  const ct = await C.subtle.encrypt({ name: 'AES-GCM', iv }, await key(salt, iter), new TextEncoder().encode(fs.readFileSync(SRC, 'utf8')));
  fs.writeFileSync(DAT, JSON.stringify({ v: 1, iter, salt: b64(salt), iv: b64(iv), ct: b64(ct) }));
  console.log('OK →', DAT);
} else if (mode === 'dec') {
  const b = JSON.parse(fs.readFileSync(DAT, 'utf8'));
  try {
    const pt = await C.subtle.decrypt({ name: 'AES-GCM', iv: u8(b.iv) }, await key(u8(b.salt), b.iter), u8(b.ct));
    fs.writeFileSync(SRC, Buffer.from(pt)); console.log('OK →', SRC);
  } catch (e) { console.error('パスワードが ちがいます'); process.exit(1); }
} else console.log('使い方: node dev/dbg.mjs enc|dec');
