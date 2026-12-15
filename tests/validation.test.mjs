import assert from "node:assert/strict";
import test from "node:test";
import { isCourse, isLabCode } from "../src/lib/validation.ts";

test("all 1,000 LAB codes are accepted without modifying their value", () => {
  for (let index = 0; index < 1000; index++) {
    assert.equal(isLabCode(`LAB-${String(index).padStart(3, "0")}`), true);
  }
});

test("rejects malformed, whitespace, newline, Unicode, and non-string codes", () => {
  for (const value of ["", "LAB-12", "LAB-1234", "LAB-ABC", "ABC-123", "lab-001", " LAB-001", "LAB-001 ", "LAB-001\n", "LAB-001\r\n", "LAB-\n001", "LAB-１２３", "LAB-١٢٣", null, undefined, 123, ["LAB-001"], { toString: () => "LAB-001" }]) {
    assert.equal(isLabCode(value), false, JSON.stringify(value));
  }
});

test("only the two exact course strings are accepted", () => {
  for (const value of ["ai-planning", "web-making"]) assert.equal(isCourse(value), true);
  for (const value of ["", "AI 기획반", "AI-PLANNING", "ai-planning ", "other", null, undefined, 0, ["ai-planning"]]) assert.equal(isCourse(value), false);
});
