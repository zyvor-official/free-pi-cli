import { describe, expect, test } from "bun:test";
import { isInsidePlanDirectory, planDirectory } from "../src/plan-mode-utils";

describe("plan directory", () => {
  test("default adalah ~/.freepi/plan", () => {
    expect(planDirectory("/home/u")).toBe("/home/u/.freepi/plan");
  });

  test("hanya path di dalam plan dir yang diizinkan", () => {
    const dir = "/home/u/.freepi/plan";
    expect(isInsidePlanDirectory("/home/u/.freepi/plan/notes.md", dir, "/home/u")).toBe(true);
    expect(isInsidePlanDirectory("/home/u/.freepi/plan/sub/a.md", dir, "/home/u")).toBe(true);
    expect(isInsidePlanDirectory("~/.freepi/plan/x.md", dir, "/home/u")).toBe(true);

    expect(isInsidePlanDirectory("/home/u/project/src/a.ts", dir, "/home/u")).toBe(false);
    expect(isInsidePlanDirectory("/home/u/.freepi/plans/x.md", dir, "/home/u")).toBe(false);
    expect(isInsidePlanDirectory("src/a.ts", dir, "/home/u")).toBe(false);
    expect(isInsidePlanDirectory("", dir, "/home/u")).toBe(false);
  });
});
