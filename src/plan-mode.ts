// Plan mode — modeled on opencode's Plan agent.
//
// A toggled read-only planning mode, not a separate agent:
//   /plan              toggle plan mode
//   Ctrl+Alt+P         toggle plan mode
//   --plan             start in plan mode
//
// While plan mode is on:
//   - edit/write/patch are blocked everywhere EXCEPT inside ~/.freepi/plan/,
//     so the model may write markdown plan files there and nothing else;
//   - bash is NOT restricted (same as opencode's Plan agent);
//   - the model is told the Plan-mode instructions, and when the mode is
//     switched off it gets the "no longer in Plan mode" note once;
//   - progress is tracked with the existing `todo` tool (opencode uses
//     todowrite) and questions with `ask_user` (opencode uses question).
import type { ExtensionAPI, ExtensionContext, InlineExtension } from "@earendil-works/pi-coding-agent";
import { Key } from "@earendil-works/pi-tui";
import { isInsidePlanDirectory, planDirectory } from "./plan-mode-utils";

export const PLAN_MODE_STATUS_KEY = "plan-mode";
export const PLAN_MODE_ENTRY = "plan-mode";

/** Write tools flat-blocked outside the plan directory. */
const WRITE_TOOLS = new Set<string>(["edit", "write", "patch", "multi_edit", "multiedit", "notebook_edit"]);

export function planInstructions(dir: string): { selected: string; unselected: string } {
  return {
    selected: `You are in Plan mode. Discuss the plan with the user directly in the conversation. Do not create or update plan files unless the user explicitly asks you to; when they do, write them only in:
${dir}

Do not modify any other files or ask a subagent to do so.

You remain in Plan mode until the user turns it off with /plan. If the user asks you to implement changes, do not do so. Tell them they need to turn plan mode off first.

Bash is not restricted, so use it to read and explore. Record the plan's steps with the todo tool so the user can follow progress, and ask the user with ask_user when the request is ambiguous.`,
    unselected: `You are no longer in Plan mode, so you are NO LONGER in Plan mode. The previous Plan restrictions no longer apply. Any Plan mode instructions from earlier in this conversation are no longer active.`,
  };
}

interface PlanModeState {
  enabled: boolean;
}

export function createPlanModeExtension(): InlineExtension {
  return {
    name: "free-pi-plan-mode",
    factory(pi: ExtensionAPI) {
      let planModeEnabled = false;
      /** Set when the mode is turned off so the next prompt carries the off notice once. */
      let pendingOffNotice = false;

      pi.registerFlag("plan", {
        description: "Start in plan mode (plan only, no file changes)",
        type: "boolean",
        default: false,
      });

      const dir = planDirectory();

      function updateStatus(ctx: ExtensionContext): void {
        ctx.ui.setStatus(PLAN_MODE_STATUS_KEY, planModeEnabled ? ctx.ui.theme.fg("warning", "⏸ plan") : undefined);
      }

      function persistState(): void {
        pi.appendEntry(PLAN_MODE_ENTRY, { enabled: planModeEnabled } satisfies PlanModeState);
      }

      function togglePlanMode(ctx: ExtensionContext): void {
        planModeEnabled = !planModeEnabled;
        pendingOffNotice = !planModeEnabled;

        if (planModeEnabled) {
          ctx.ui.notify("Plan mode enabled. Writes are blocked outside " + dir);
        } else {
          ctx.ui.notify("Plan mode disabled. Full access restored.");
        }
        updateStatus(ctx);
        persistState();
      }

      pi.registerCommand("plan", {
        description: "Toggle plan mode (plan first, no file changes)",
        handler: async (_args, ctx) => togglePlanMode(ctx),
      });

      pi.registerShortcut(Key.ctrlAlt("p"), {
        description: "Toggle plan mode",
        handler: async (ctx) => togglePlanMode(ctx),
      });

      // The write gate: block every write tool outside the plan directory.
      pi.on("tool_call", async (event) => {
        if (!planModeEnabled) return;
        if (!WRITE_TOOLS.has(event.toolName)) return;
        const target = (event.input as { path?: unknown })?.path;
        if (typeof target === "string" && isInsidePlanDirectory(target, dir)) return;
        return {
          block: true,
          reason: `Cannot use ${event.toolName} to modify files outside the Plan directory: ${dir}`,
        };
      });

      // Drop stale plan-mode context once the mode is off.
      pi.on("context", async (event) => {
        if (planModeEnabled) return;
        return {
          messages: event.messages.filter((m) => (m as { customType?: string }).customType !== "plan-mode-context"),
        };
      });

      // Inject the plan instruction before a user prompt.
      pi.on("before_agent_start", async (event) => {
        if (event.messageType !== "user") return;
        const text = planInstructions(dir);

        if (planModeEnabled) {
          return { message: { customType: "plan-mode-context", content: text.selected, display: false } };
        }
        if (pendingOffNotice) {
          pendingOffNotice = false;
          return { message: { customType: "plan-mode-context", content: text.unselected, display: false } };
        }
      });

      // Restore state on session start/resume.
      pi.on("session_start", async (_event, ctx) => {
        if (pi.getFlag("plan") === true) planModeEnabled = true;

        const entries = ctx.sessionManager.getEntries();
        const entry = entries
          .filter((e: { type: string; customType?: string }) => e.type === "custom" && e.customType === PLAN_MODE_ENTRY)
          .pop() as { data?: PlanModeState } | undefined;
        if (entry?.data && typeof entry.data.enabled === "boolean") {
          planModeEnabled = entry.data.enabled;
        }

        updateStatus(ctx);
      });
    },
  };
}
