import { test } from "node:test";
import assert from "node:assert/strict";
import { compute } from "../src/core.ts";
import { DEMO_INPUT } from "../src/demo.ts";
test("demo banking power scores moderate/high with missing safeguards listed", () => {
  const r = compute(DEMO_INPUT);
  assert.deepEqual(r.powers, ["banking", "legal"]); assert.equal(r.powerScore, 40);
  assert.ok(r.safeguardsMissing.includes("revocationClause"));
  assert.ok(r.riskScore > 0 && r.riskScore <= 100); assert.ok(r.typeExplainer.length > 10);
});
test("general + all powers + no safeguards is very high risk", () => {
  const r = compute({type: "general", durationDays: 0, banking: true, property: true, health: true, legal: true, business: true});
  assert.equal(r.riskLevel, "very high"); assert.ok(r.recommendations.length >= 6);
});
test("specific, short, fully safeguarded is low risk", () => {
  const r = compute({type: "specific", durationDays: 30, banking: true, notarized: true, witnesses: true, revocationClause: true, reportingDuty: true, spendingLimit: true, expiryDateSet: true});
  assert.equal(r.riskLevel, "low"); assert.deepEqual(r.safeguardsMissing, []);
});
test("validation rejects unknown type and negative duration", () => {
  assert.throws(() => compute({type: "royal", durationDays: 10}));
  assert.throws(() => compute({type: "specific", durationDays: -5}));
});
