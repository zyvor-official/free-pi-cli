#!/usr/bin/env node
import {
  detectInstallMethod,
  brokenInstallMessage
} from "./chunk-1pjr48ah.js";
import"./chunk-dg2fw67h.js";

// src/install-check.ts
import { existsSync, readFileSync, realpathSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
function findPackageDir(startDirs, pkgName, exists) {
  const parts = pkgName.split("/");
  const visited = new Set;
  for (const start of startDirs) {
    let dir = resolve(start);
    for (;; ) {
      if (!visited.has(dir)) {
        visited.add(dir);
        const candidate = join(dir, "node_modules", ...parts);
        if (exists(join(candidate, "package.json")))
          return candidate;
      }
      const parent = dirname(dir);
      if (parent === dir)
        break;
      dir = parent;
    }
  }
  return;
}
var RELATIVE_IMPORT_RE = /(?:from|import)\s+["'](\.[^"']+)["']/g;
function extractRelativeImports(source) {
  const out = [];
  RELATIVE_IMPORT_RE.lastIndex = 0;
  let m;
  while ((m = RELATIVE_IMPORT_RE.exec(source)) !== null) {
    if (m[1])
      out.push(m[1]);
  }
  return out;
}
function resolveRealDirs(dir, realpath) {
  const dirs = [dir];
  try {
    const real = realpath(dir);
    if (real && real !== dir)
      dirs.push(real);
  } catch {}
  return dirs;
}
function cliRealpathOf(argv1, realpath) {
  if (!argv1)
    return "";
  try {
    return realpath(argv1);
  } catch {
    return "";
  }
}
function findBrokenSdkEntry(deps = {}) {
  const exists = deps.exists ?? existsSync;
  const readFile = deps.readFile ?? ((p) => readFileSync(p, "utf8"));
  const realpath = deps.realpath ?? ((p) => realpathSync(p));
  const startDir = deps.entryDir ?? dirname(fileURLToPath(import.meta.url));
  const startDirs = resolveRealDirs(startDir, realpath);
  const requiredPackages = [
    { name: "@earendil-works/pi-coding-agent", files: ["package.json", "dist/index.js"] },
    { name: "@earendil-works/pi-tui", files: ["package.json", "dist/index.js"] },
    {
      name: "@earendil-works/pi-ai",
      files: ["package.json", "dist/index.js", "dist/api/openai-completions.js", "dist/api/openai-responses.js"]
    }
  ];
  let piAiDir;
  for (const pkg of requiredPackages) {
    const dir = findPackageDir(startDirs, pkg.name, exists);
    if (!dir)
      return `missing package ${pkg.name}`;
    for (const rel of pkg.files) {
      if (!exists(join(dir, ...rel.split("/"))))
        return `missing ${pkg.name}/${rel}`;
    }
    if (pkg.name === "@earendil-works/pi-ai")
      piAiDir = dir;
  }
  if (!piAiDir)
    return "missing package @earendil-works/pi-ai";
  const openaiDir = findPackageDir(resolveRealDirs(piAiDir, realpath), "openai", exists);
  if (!openaiDir)
    return "missing package openai";
  if (!exists(join(openaiDir, "index.mjs")))
    return "missing openai/index.mjs";
  if (!exists(join(openaiDir, "client.mjs")))
    return "missing openai/client.mjs";
  try {
    const indexSrc = readFile(join(openaiDir, "index.mjs"));
    for (const rel of extractRelativeImports(indexSrc)) {
      const clean = rel.replace(/^\.\//, "");
      if (!exists(join(openaiDir, ...clean.split("/")))) {
        return `missing openai/${clean}`;
      }
    }
  } catch {
    return "unreadable openai/index.mjs";
  }
  try {
    const clientSrc = readFile(join(openaiDir, "client.mjs"));
    for (const rel of extractRelativeImports(clientSrc)) {
      const clean = rel.replace(/^\.\//, "");
      if (!clean.startsWith("internal/auth/") && !clean.startsWith("auth/"))
        continue;
      if (!exists(join(openaiDir, ...clean.split("/")))) {
        return `missing openai/${clean}`;
      }
    }
  } catch {
    return "unreadable openai/client.mjs";
  }
  return null;
}
function formatBrokenInstallError(detail, deps = {}) {
  const env = deps.env ?? process.env;
  const realpath = deps.realpath ?? ((p) => realpathSync(p));
  const method = detectInstallMethod(env, cliRealpathOf(deps.argv1 ?? process.argv[1] ?? "", realpath));
  return brokenInstallMessage(detail, method, deps.platform ?? process.platform);
}
function verifySdkInstall(deps = {}) {
  const problem = findBrokenSdkEntry(deps);
  if (!problem)
    return null;
  return formatBrokenInstallError(problem, deps);
}
function missingModuleDetail(err) {
  if (!err || typeof err !== "object")
    return null;
  const code = err.code;
  const msg = err.message;
  if (typeof msg !== "string")
    return null;
  const isModuleMissing = code === "ERR_MODULE_NOT_FOUND" || code === "MODULE_NOT_FOUND" || /Cannot find (?:module|package) ['"]/.test(msg);
  if (!isModuleMissing)
    return null;
  const match = /Cannot find (?:module|package) ['"]([^'"]+)['"]/.exec(msg);
  if (!match?.[1])
    return "missing dependency";
  const raw = match[1].replace(/\\/g, "/");
  const nm = raw.lastIndexOf("/node_modules/");
  const short = nm >= 0 ? raw.slice(nm + "/node_modules/".length) : raw;
  return `missing ${short}`;
}
export {
  formatBrokenInstallError,
  missingModuleDetail,
  verifySdkInstall
};
