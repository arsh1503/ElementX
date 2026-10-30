// Password hashing with the browser's built-in Web Crypto API (PBKDF2 + SHA-256).
// We never store the real password — only a random salt and the resulting hash.
// DEMO NOTE: with no server, the hash still lives in the browser; a real app does this on a backend.
const ITERATIONS = 100000;
const toHex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");

export const makeSalt = () => toHex(crypto.getRandomValues(new Uint8Array(16)));

export async function hashPassword(password, salt) {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", salt: enc.encode(salt), iterations: ITERATIONS, hash: "SHA-256" },
    key,
    256
  );
  return toHex(bits);
}
