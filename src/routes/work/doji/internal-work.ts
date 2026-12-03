export type Comparison = { title: string; before: string; after: string };
export type InternalWork = { description: string; comparisons: Comparison[] };

// The encrypted file starts with the salt and IV, followed by the AES-GCM ciphertext and tag.
export const saltLength = 16;
export const ivLength = 12;

export async function deriveKey(password: string, salt: Uint8Array<ArrayBuffer>, usage: 'encrypt' | 'decrypt') {
    const material = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveKey']);
    return crypto.subtle.deriveKey(
        { name: 'PBKDF2', salt, iterations: 600_000, hash: 'SHA-256' },
        material, { name: 'AES-GCM', length: 256 }, false, [usage]
    );
}

export async function decryptWork(file: ArrayBuffer, password: string): Promise<InternalWork> {
    const salt = new Uint8Array(file, 0, saltLength);
    const iv = new Uint8Array(file, saltLength, ivLength);
    const key = await deriveKey(password, salt, 'decrypt');
    const cleartext = await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, new Uint8Array(file, saltLength + ivLength));
    return JSON.parse(new TextDecoder().decode(cleartext));
}
