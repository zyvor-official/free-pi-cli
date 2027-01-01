#!/usr/bin/env node

// src/zyvor-seal.ts
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join } from "node:path";
var ZYVOR_SEAL = "zyvor-official/free-pi-cli::seal-v1";
var SEAL_DIGEST = "c033205426d1583f04cf51707fb529fda8ca55bcb14379f5fd6fe7122b532ac2";
var VERIFY_URL = process.env.ZYVOR_VERIFY_URL || "https://router.zyvor.my.id/v1/models";
var CACHE_TTL_MS = 24 * 60 * 60 * 1000;
function sealDigestOk(seal = ZYVOR_SEAL) {
  const digest = createHash("sha256").update(seal).digest("hex");
  return digest === SEAL_DIGEST;
}
function licensePaths(home = homedir()) {
  return {
    keyPath: join(home, ".free-pi", "zyvor-license"),
    cachePath: join(home, ".free-pi", "zyvor-license-cache.json")
  };
}
function readLicenseKey(src = {}) {
  const env = src.env ?? process.env;
  const fromEnv = (env.ZYVOR_LICENSE_KEY ?? "").trim();
  if (fromEnv)
    return fromEnv;
  const home = src.home ?? homedir();
  try {
    const raw = (src.readFile ?? ((p) => readFileSync(p, "utf8")))(licensePaths(home).keyPath).trim();
    return raw || null;
  } catch {
    return null;
  }
}
function keyHash(key) {
  return createHash("sha256").update(key).digest("hex").slice(0, 32);
}
function readCache(src, key) {
  const home = src.home ?? homedir();
  try {
    const raw = (src.readFile ?? ((p) => readFileSync(p, "utf8")))(licensePaths(home).cachePath);
    const parsed = JSON.parse(raw);
    const now = src.now ?? Date.now();
    return parsed.keyHash === keyHash(key) && now - parsed.checkedAt < CACHE_TTL_MS;
  } catch {
    return false;
  }
}
function writeCache(src, key) {
  const home = src.home ?? homedir();
  const { cachePath } = licensePaths(home);
  try {
    (src.writeFile ?? ((p, s) => {
      mkdirSync(dirname(p), { recursive: true });
      writeFileSync(p, s);
    }))(cachePath, JSON.stringify({ keyHash: keyHash(key), checkedAt: src.now ?? Date.now() }));
  } catch {}
}
async function zyvorLicenseError(src = {}) {
  if (!sealDigestOk()) {
    return "Seal Zyvor rusak atau diubah. Unduh build resmi dari github.com/zyvor-official/free-pi-cli.";
  }
  const key = readLicenseKey(src);
  if (!key) {
    return [
      "Build ini adalah fork resmi zyvor-official dan butuh kunci lisensi Zyvor.",
      "Set ZYVOR_LICENSE_KEY=<kunci> atau tulis kunci ke ~/.free-pi/zyvor-license."
    ].join(`
`);
  }
  if (readCache(src, key))
    return null;
  const doFetch = src.fetchImpl ?? fetch;
  try {
    const res = await doFetch(VERIFY_URL, {
      headers: { authorization: `Bearer ${key}`, accept: "application/json" }
    });
    if (res.ok) {
      writeCache(src, key);
      return null;
    }
    if (res.status === 401 || res.status === 403) {
      return "Kunci lisensi Zyvor ditolak (401/403). Minta kunci baru ke zyvor-official.";
    }
    return `Verifikasi lisensi Zyvor gagal (HTTP ${res.status}). Coba lagi nanti.`;
  } catch (err) {
    return `Tidak bisa menghubungi server lisensi Zyvor: ${err.message}`;
  }
}
export {
  zyvorLicenseError
};
