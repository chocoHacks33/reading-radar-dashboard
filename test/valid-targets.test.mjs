import test from "node:test";
import assert from "node:assert/strict";
import { books, percentRead, getReadingSummary, formatTargetDate } from "../lib.mjs";

test("Reject impossible reading target dates", () => {
  for (const value of [null, undefined, "2025-02-29", "2026-04-31", "2026-00-01", "2026-2-03"]) {
    assert.equal(formatTargetDate(value), "No target date");
  }
  assert.match(formatTargetDate("2024-02-29"), /29/);
});
