#!/usr/bin/env node

// src/resume-line.ts
import { spawn } from "node:child_process";
var RESUME_LABEL = "To resume this session:";
var RESUME_COMMAND_RE = /(To resume this session:(?:\u001b\[[0-9;]*m|\s)*)pi(?=\s)( --session-dir (?:'(?:[^']|'\\'')*'|\S+))?/g;
function rewriteResumeLine(chunk) {
  if (!chunk.includes(RESUME_LABEL))
    return chunk;
  return chunk.replace(RESUME_COMMAND_RE, "$1npx -y free-pi-cli@latest");
}
function rewriteTerminalTitle(chunk) {
  return chunk.includes("\x1B]0;π - ") ? chunk.replaceAll("\x1B]0;π - ", "\x1B]0;Freepi - ") : chunk;
}
function rewriteResumeCommand(text) {
  return text.replace(/`pi( --session-dir (?:'(?:[^']|'\\'')*'|\S+))?(?= --session )/, "`npx -y free-pi-cli@latest");
}
function brandProcessTitle(proc = process) {
  proc.title = "free-pi";
}
function reportHerdrDisplayName(env = process.env, run = (bin, args) => {
  const child = spawn(bin, args, { stdio: "ignore", detached: true });
  child.on("error", () => {});
  child.unref();
}) {
  const { HERDR_ENV, HERDR_PANE_ID, HERDR_BIN_PATH } = env;
  if (HERDR_ENV !== "1" || !HERDR_PANE_ID || !HERDR_BIN_PATH)
    return;
  try {
    run(HERDR_BIN_PATH, ["pane", "report-metadata", HERDR_PANE_ID, "--source", "free-pi", "--display-agent", "Freepi"]);
  } catch {}
}
function patchResumeLine(stream) {
  const original = stream.write.bind(stream);
  stream.write = (chunk, ...rest) => {
    if (typeof chunk !== "string")
      return original(chunk, ...rest);
    return original(rewriteTerminalTitle(rewriteResumeLine(chunk)).replace(/^(Launching external editor: [^\n]*\n)Pi will resume/, "$1Freepi will resume").replace(/^pi exiting due to uncaughtException:/, "Freepi exiting due to uncaughtException:"), ...rest);
  };
  return () => {
    stream.write = original;
  };
}

export { rewriteResumeCommand, brandProcessTitle, reportHerdrDisplayName, patchResumeLine };
