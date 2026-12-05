const enc = new TextEncoder();
const toB64 = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf)));
const fromB64 = (str) => Uint8Array.from(atob(str), (c) => c.charCodeAt(0));
async function deriveKey(masterPassword, salt) {
  const material = await crypto.subtle.importKey(
    "raw",
    enc.encode(masterPassword),
    "PBKDF2",
    false,
    ["deriveKey"],
  );
  return crypto.subtle.deriveKey(
    { name: "PBKDF2", salt, iterations: 600000, hash: "SHA-256" },
    material,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"],
  );
}
export async function encryptRecord(record, masterPassword) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const key = await deriveKey(masterPassword, salt);
  const cipher = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv },
    key,
    enc.encode(JSON.stringify(record)),
  );
  return {
    ciphertext: toB64(cipher),
    iv: toB64(iv),
    salt: toB64(salt),
    version: 1,
  };
}
export async function decryptRecord(item, masterPassword) {
  const key = await deriveKey(masterPassword, fromB64(item.salt));
  const plain = await crypto.subtle.decrypt(
    { name: "AES-GCM", iv: fromB64(item.iv) },
    key,
    fromB64(item.ciphertext),
  );
  return JSON.parse(new TextDecoder().decode(plain));
}
export function generatePassword(length = 20) {
  const chars =
    "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%^&*_-+=";
  const random = crypto.getRandomValues(new Uint8Array(length));
  return Array.from(random, (n) => chars[n % chars.length]).join("");
}
