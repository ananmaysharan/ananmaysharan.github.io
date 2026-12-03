// Pass a private manifest path as the argument and the password on stdin.
// Each comparison in the manifest names its before and after WebP files relative to the manifest.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { deriveKey, ivLength, saltLength } from '../src/routes/work/doji/internal-work.ts';

const manifest = process.argv[2];
const password = readFileSync(0, 'utf8').replace(/\r?\n$/, '');
if (!manifest || !password) throw new Error('Provide a manifest path and a password on stdin.');

const work = JSON.parse(readFileSync(manifest, 'utf8'));
for (const comparison of work.comparisons) {
    for (const side of ['before', 'after']) {
        comparison[side] = readFileSync(resolve(dirname(manifest), comparison[side])).toString('base64');
    }
}

const salt = crypto.getRandomValues(new Uint8Array(saltLength));
const iv = crypto.getRandomValues(new Uint8Array(ivLength));
const key = await deriveKey(password, salt, 'encrypt');
const encrypted = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(JSON.stringify(work)));
const output = new URL('../src/lib/assets/work/doji/internal-work.bin', import.meta.url);
writeFileSync(output, Buffer.concat([salt, iv, new Uint8Array(encrypted)]));
