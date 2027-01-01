// Plan mode helpers — the write gate is path-based, like opencode's Plan agent:
// edits are refused everywhere except inside the plan directory.
import { homedir } from "node:os";
import { join, resolve, sep } from "node:path";

/** Root folder the model may write plan markdown files into. */
export function planDirectory(home: string = homedir()): string {
  return join(home, ".freepi", "plan");
}

/** True when `filePath` resolves to the plan directory or anything inside it. */
export function isInsidePlanDirectory(filePath: string, planDir: string = planDirectory(), home: string = homedir()): boolean {
  if (!filePath) return false;
  const expanded = filePath.startsWith("~/") ? join(home, filePath.slice(2)) : filePath === "~" ? home : filePath;
  const abs = resolve(expanded);
  const root = resolve(planDir);
  return abs === root || abs.startsWith(root + sep);
}
