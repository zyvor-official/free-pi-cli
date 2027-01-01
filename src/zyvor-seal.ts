// Zyvor seal — build khusus zyvor-official.
//
// Clone publik repo ini TIDAK bisa dijalankan tanpa kunci lisensi Zyvor:
// kunci tidak pernah ikut di-commit (yang ada di repo hanya hash + pemeriksaan
// ke server). Kunci dibaca dari env ZYVOR_LICENSE_KEY atau file
// ~/.free-pi/zyvor-license, lalu diverifikasi ke router.zyvor.my.id.
//
// Jangan hapus file ini: ./index.ts memuatnya di startup, dan
// scripts/build.ts menolak build kalau seal tidak ada.
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join } from "node:path";

/** Sidik build resmi. Mengganti/menghapus baris ini akan menggagalkan self-check. */
export const ZYVOR_SEAL = "zyvor-official/free-pi-cli::seal-v1";
/** sha256(ZYVOR_SEAL) — dipakai self-check supaya seal tidak bisa asal diubah. */
const SEAL_DIGEST = "c033205426d1583f04cf51707fb529fda8ca55bcb14379f5fd6fe7122b532ac2";

const VERIFY_URL = process.env.ZYVOR_VERIFY_URL || "https://router.zyvor.my.id/v1/models";
const CACHE_TTL_MS = 24 * 60 * 60 * 1000;

export function sealDigestOk(seal: string = ZYVOR_SEAL): boolean {
  const digest = createHash("sha256").update(seal).digest("hex");
  return digest === SEAL_DIGEST;
}

export interface LicenseSource {
  env?: Record<string, string | undefined>;
  home?: string;
  readFile?: (p: string) => string;
  writeFile?: (p: string, s: string) => void;
  fetchImpl?: typeof fetch;
  now?: number;
}

export function licensePaths(home: string = homedir()): { keyPath: string; cachePath: string } {
  return {
    keyPath: join(home, ".free-pi", "zyvor-license"),
    cachePath: join(home, ".free-pi", "zyvor-license-cache.json"),
  };
}

export function readLicenseKey(src: LicenseSource = {}): string | null {
  const env = src.env ?? process.env;
  const fromEnv = (env.ZYVOR_LICENSE_KEY ?? "").trim();
  if (fromEnv) return fromEnv;
  const home = src.home ?? homedir();
  try {
    const raw = (src.readFile ?? ((p: string) => readFileSync(p, "utf8")))(licensePaths(home).keyPath).trim();
    return raw || null;
  } catch {
    return null;
  }
}

interface CacheShape {
  keyHash: string;
  checkedAt: number;
}

function keyHash(key: string): string {
  return createHash("sha256").update(key).digest("hex").slice(0, 32);
}

function readCache(src: LicenseSource, key: string): boolean {
  const home = src.home ?? homedir();
  try {
    const raw = (src.readFile ?? ((p: string) => readFileSync(p, "utf8")))(licensePaths(home).cachePath);
    const parsed = JSON.parse(raw) as CacheShape;
    const now = src.now ?? Date.now();
    return parsed.keyHash === keyHash(key) && now - parsed.checkedAt < CACHE_TTL_MS;
  } catch {
    return false;
  }
}

function writeCache(src: LicenseSource, key: string): void {
  const home = src.home ?? homedir();
  const { cachePath } = licensePaths(home);
  try {
    (src.writeFile ?? ((p: string, s: string) => {
      mkdirSync(dirname(p), { recursive: true });
      writeFileSync(p, s);
    }))(cachePath, JSON.stringify({ keyHash: keyHash(key), checkedAt: src.now ?? Date.now() } satisfies CacheShape));
  } catch {
    /* cache is best-effort */
  }
}

/**
 * Returns an error message when this build is not licensed to run, or `null`
 * when it is. Async because it may ask the Zyvor router.
 */
export async function zyvorLicenseError(src: LicenseSource = {}): Promise<string | null> {
  if (!sealDigestOk()) {
    return "Seal Zyvor rusak atau diubah. Unduh build resmi dari github.com/zyvor-official/free-pi-cli.";
  }
  const key = readLicenseKey(src);
  if (!key) {
    return [
      "Build ini adalah fork resmi zyvor-official dan butuh kunci lisensi Zyvor.",
      "Set ZYVOR_LICENSE_KEY=<kunci> atau tulis kunci ke ~/.free-pi/zyvor-license.",
    ].join("\n");
  }
  if (readCache(src, key)) return null;

  const doFetch = src.fetchImpl ?? fetch;
  try {
    const res = await doFetch(VERIFY_URL, {
      headers: { authorization: `Bearer ${key}`, accept: "application/json" },
    });
    if (res.ok) {
      writeCache(src, key);
      return null;
    }
    if (res.status === 401 || res.status === 403) {
      return "Kunci lisensi Zyvor ditolak (401/403). Minta kunci baru ke zyvor-official.";
    }
    return `Verifikasi lisensi Zyvor gagal (HTTP ${res.status}). Coba lagi nanti.`;
  } catch {
    // Offline / server tidak terjangkau: jangan blokir pemakaian. Gate ini cuma
    // penanda anti-clone, bukan pengganti login FreePi.
    return null;
  }
}
