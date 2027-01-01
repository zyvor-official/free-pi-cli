#!/usr/bin/env node
import {
  brandProcessTitle
} from "./chunk-cgwanmp0.js";

// src/index.ts
import * as zlib2 from "node:zlib";

// src/node-check.ts
import * as zlib from "node:zlib";
function zstdSupportError(zlibModule = zlib, nodeVersion = process.versions.node, platform = process.platform) {
  if (typeof zlibModule.createZstdDecompress === "function")
    return null;
  const upgradeCmd = platform === "win32" ? `  winget install OpenJS.NodeJS.LTS     # then re-run:  npx -y free-pi-cli@latest` : `  nvm install 22     # then re-run:  npx -y free-pi-cli@latest`;
  return [
    `free-pi-cli can't run on Node ${nodeVersion}.`,
    ``,
    `Freepi needs Node with zstd support (Node >= 22.15, or >= 23.8 on the`,
    `Current line) — older Node crashes mid-request inside the agent. Upgrade Node:`,
    ``,
    upgradeCmd,
    ``,
    `(or update your system Node to the latest LTS.)`
  ].join(`
`);
}

// src/index.ts
brandProcessTitle();
var err = zstdSupportError(zlib2, process.versions.node);
if (err) {
  console.error(err);
  process.exit(1);
}
var { zyvorLicenseError } = await import("./chunk-ms8sz81c.js");
var licenseErr = await zyvorLicenseError();
if (licenseErr) {
  console.error(licenseErr);
  process.exit(1);
}
var argv = process.argv.slice(2);
if (argv.length === 1 && ["--version", "-v", "--help", "-h", "help"].includes(argv[0])) {
  const { HELP_TEXT, versionLine } = await import("./chunk-q3ap755e.js");
  console.log(argv[0] === "--version" || argv[0] === "-v" ? versionLine() : HELP_TEXT);
  process.exit(0);
}
var { verifySdkInstall, formatBrokenInstallError, missingModuleDetail } = await import("./chunk-r67cb7tn.js");
var installErr = verifySdkInstall();
if (installErr) {
  console.error(installErr);
  process.exit(1);
}
try {
  await import("./chunk-w47maqg2.js");
} catch (loadErr) {
  const detail = missingModuleDetail(loadErr);
  if (detail) {
    console.error(formatBrokenInstallError(detail));
    process.exit(1);
  }
  throw loadErr;
}
