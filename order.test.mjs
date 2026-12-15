import assert from "node:assert/strict";
import test from "node:test";
import { planTasks } from "./order.js";

test("groups parallel tasks and waits for all prerequisites", () => {
  const result = planTasks("Release: Test, Draft\nDraft: Brief\nBrief:\nTest: Brief, Brief\nAssets:");
  assert.deepEqual(result, { stages: [["Brief", "Assets"], ["Draft", "Test"], ["Release"]], blocked: [] });
});

test("reports cycles and tasks that depend on them without hiding independent work", () => {
  const result = planTasks("A: B\nB: A\nLater: B\nIndependent:");
  assert.deepEqual(result, { stages: [["Independent"]], blocked: ["A", "B", "Later"] });
  assert.deepEqual(planTasks("Self: Self"), { stages: [], blocked: ["Self"] });
});

test("rejects malformed, duplicate and undefined tasks", () => {
  for (const input of ["", "A", "A:\nA:", "A: missing", "A: B,\nB:"]) {
    assert.throws(() => planTasks(input));
  }
});
