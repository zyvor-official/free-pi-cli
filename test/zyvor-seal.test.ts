import { describe, expect, test } from "bun:test";
import { ZYVOR_SEAL, sealDigestOk, readLicenseKey, zyvorLicenseError } from "../src/zyvor-seal";

const okFetch = (async () => new Response(JSON.stringify({ data: [] }), { status: 200 })) as unknown as typeof fetch;

describe("zyvor seal", () => {
  test("seal digest matches the embedded constant", () => {
    expect(sealDigestOk(ZYVOR_SEAL)).toBe(true);
    expect(sealDigestOk("zyvor-official/free-pi-cli::seal-v2")).toBe(false);
  });

  test("no license key → refuses to run", async () => {
    const err = await zyvorLicenseError({ env: {}, home: "/nonexistent-zyvor", readFile: () => { throw new Error("ENOENT"); }, fetchImpl: okFetch });
    expect(err).not.toBeNull();
    expect(err).toContain("lisensi Zyvor");
  });

  test("valid key → allowed (200 from router)", async () => {
    const written: Record<string, string> = {};
    const err = await zyvorLicenseError({
      env: { ZYVOR_LICENSE_KEY: "zyv-live-test" },
      home: "/tmp/zyvor-test-home",
      readFile: () => { throw new Error("ENOENT"); },
      writeFile: (p, s) => { written[p] = s; },
      fetchImpl: okFetch,
    });
    expect(err).toBeNull();
    expect(Object.keys(written).length).toBe(1);
  });

  test("rejected key → 401 message", async () => {
    const err = await zyvorLicenseError({
      env: { ZYVOR_LICENSE_KEY: "zyv-live-bad" },
      home: "/tmp/zyvor-test-home",
      readFile: () => { throw new Error("ENOENT"); },
      writeFile: () => {},
      fetchImpl: (async () => new Response("nope", { status: 401 })) as unknown as typeof fetch,
    });
    expect(err).toContain("ditolak");
  });

  test("offline (server unreachable) tidak memblokir pemakaian", async () => {
    const err = await zyvorLicenseError({
      env: { ZYVOR_LICENSE_KEY: "zyv-live-test" },
      home: "/tmp/zyvor-test-home",
      readFile: () => { throw new Error("ENOENT"); },
      writeFile: () => {},
      fetchImpl: (async () => { throw new Error("getaddrinfo ENOTFOUND"); }) as unknown as typeof fetch,
    });
    expect(err).toBeNull();
  });

  test("readLicenseKey prefers env over file", () => {
    expect(readLicenseKey({ env: { ZYVOR_LICENSE_KEY: "env-key" }, home: "/x", readFile: () => "file-key" })).toBe("env-key");
    expect(readLicenseKey({ env: {}, home: "/x", readFile: () => "file-key\n" })).toBe("file-key");
  });
});
