/**
 * ============================================================================
 * BLEU AMOURE PASSWORD HASHING
 * ============================================================================
 *
 * SECURITY CRITICAL FILE
 *
 * Algorithm:
 * PBKDF2
 * Hash:
 * SHA-256
 * Iterations:
 * 600000
 * Salt:
 * 16 bytes
 *
 * Runtime:
 * Cloudflare Workers / Hydrogen / Oxygen
 *
 * IMPORTANT:
 * Do not modify after launch.
 * ============================================================================
 */

interface StoredPassword {
    salt: string;
    hash: string;
  }
  
  const ITERATIONS = 600_000;
  
  const encoder = new TextEncoder();
  
  function toBase64(bytes: Uint8Array): string {
    let binary = '';
  
    for (const byte of bytes) {
      binary += String.fromCharCode(byte);
    }
  
    return btoa(binary);
  }
  
  function fromBase64(value: string): Uint8Array {
    const binary = atob(value);
  
    const bytes = new Uint8Array(binary.length);
  
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
  
    return bytes;
  }
  
  async function deriveHash(
    password: string,
    salt: Uint8Array,
  ): Promise<ArrayBuffer> {
    const passwordBytes =
      encoder.encode(password);
  
    const key =
      await crypto.subtle.importKey(
        'raw',
        passwordBytes.buffer as ArrayBuffer,
        'PBKDF2',
        false,
        ['deriveBits'],
      );
  
    return crypto.subtle.deriveBits(
      {
        name: 'PBKDF2',
        hash: 'SHA-256',
        salt: salt as BufferSource,
        iterations: ITERATIONS,
      },
      key,
      256,
    );
  }
  
  export async function hashPassword(
    password: string,
  ): Promise<string> {
    const salt =
      crypto.getRandomValues(
        new Uint8Array(16),
      );
  
    const hashBuffer =
      await deriveHash(
        password,
        salt,
      );
  
    const hash =
      new Uint8Array(
        hashBuffer,
      );
  
    const stored: StoredPassword =
      {
        salt:
          toBase64(salt),
  
        hash:
          toBase64(hash),
      };
  
    return JSON.stringify(
      stored,
    );
  }
  
  export async function verifyPassword(
    password: string,
    storedPassword: string,
  ): Promise<boolean> {
    const parsed =
      JSON.parse(
        storedPassword,
      ) as StoredPassword;
  
    const salt =
      fromBase64(
        parsed.salt,
      );
  
    const hashBuffer =
      await deriveHash(
        password,
        salt,
      );
  
    const hash =
      new Uint8Array(
        hashBuffer,
      );
  
    const calculatedHash =
      toBase64(hash);
  
    return (
      calculatedHash ===
      parsed.hash
    );
  }