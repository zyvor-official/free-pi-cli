import { describe, expect, test } from "bun:test";
import { createPlanModeExtension, planInstructions } from "../src/plan-mode";
import { planDirectory } from "../src/plan-mode-utils";

function fakePi() {
  const handlers: Record<string, Array<(e: any, c?: any) => any>> = {};
  const cmds: Record<string, { handler: (a: string, c: any) => Promise<void> }> = {};
  const shortcuts: string[] = [];
  const flags: Record<string, unknown> = {};
  const pi = {
    registerFlag: (n: string, o: unknown) => { flags[n] = o; },
    registerCommand: (n: string, o: any) => { cmds[n] = o; },
    registerShortcut: (k: string) => { shortcuts.push(k); },
    on: (ev: string, h: any) => { (handlers[ev] ||= []).push(h); },
    getActiveTools: () => ["read", "bash", "edit", "write"],
    setActiveTools: () => {},
    getFlag: () => false,
    appendEntry: () => {},
    sendMessage: () => {},
    sendUserMessage: () => {},
  };
  const ext = createPlanModeExtension() as { name: string; factory: (p: any) => void };
  ext.factory(pi);
  return { handlers, cmds, shortcuts, flags };
}

const ctx = {
  ui: { notify: () => {}, setStatus: () => {}, setWidget: () => {}, theme: { fg: (_: unknown, s: string) => s, strikethrough: (s: string) => s } },
  hasUI: true,
};

const dir = planDirectory();

describe("plan mode extension", () => {
  test("registers /plan (tanpa /plan-todos), Ctrl+Alt+P, dan --plan", () => {
    const f = fakePi();
    expect(Object.keys(f.cmds)).toEqual(["plan"]);
    expect(f.shortcuts).toContain("ctrl+alt+p");
    expect(Object.keys(f.flags)).toContain("plan");
  });

  test("writes diblokir di luar ~/.freepi/plan, diizinkan di dalamnya", async () => {
    const f = fakePi();
    await f.cmds["plan"]!.handler("", ctx);
    const guard = f.handlers["tool_call"]![0]!;

    const blocked = await guard({ toolName: "edit", input: { path: "C:/proj/src/a.ts" } });
    expect(blocked).toMatchObject({ block: true });
    expect(blocked.reason).toContain(dir);

    expect(await guard({ toolName: "edit", input: { path: dir + "/plan.md" } })).toBeUndefined();
    expect(await guard({ toolName: "write", input: { path: dir + "/notes.md" } })).toBeUndefined();
    // bash tidak dibatasi sama sekali
    expect(await guard({ toolName: "bash", input: { command: "rm -rf build" } })).toBeUndefined();
    expect(await guard({ toolName: "bash", input: { command: "echo x > a.txt" } })).toBeUndefined();
  });

  test("setelah /plan dimatikan, tool_call lolos", async () => {
    const f = fakePi();
    await f.cmds["plan"]!.handler("", ctx);
    await f.cmds["plan"]!.handler("", ctx);
    const guard = f.handlers["tool_call"]![0]!;
    expect(await guard({ toolName: "edit", input: { path: "/anywhere.ts" } })).toBeUndefined();
  });

  test("instruksi sama seperti opencode Plan: sebut plan dir + no longer active saat off", async () => {
    const f = fakePi();
    await f.cmds["plan"]!.handler("", ctx);
    const on = await f.handlers["before_agent_start"]![0]!({ messageType: "user" });
    expect(on.message.content).toContain("You are in Plan mode");
    expect(on.message.content).toContain(dir);
    expect(on.message.content).toContain("Do not modify any other files");
    expect(on.message.content).toContain("todo");
    expect(on.message.content).toContain("ask_user");

    await f.cmds["plan"]!.handler("", ctx);
    const off = await f.handlers["before_agent_start"]![0]!({ messageType: "user" });
    expect(off.message.content).toContain("no longer in Plan mode");
  });

  test("planInstructions memakai path plan dir", () => {
    const t = planInstructions("/x/.freepi/plan");
    expect(t.selected).toContain("/x/.freepi/plan");
    expect(t.unselected).toContain("NO LONGER in Plan mode");
  });
});
