import test from "node:test";
import assert from "node:assert/strict";
import {
  formatTargetDate,
  getPageGoalProgress,
  getReadingSummary,
  normalizePageGoal,
  percentRead,
} from "../lib.mjs";

test("percentRead clamps invalid and out-of-range values", () => {
  assert.equal(percentRead({ pages: 200, pagesRead: 70 }), 35);
  assert.equal(percentRead({ pages: 0, pagesRead: 10 }), 0);
  assert.equal(percentRead({ pages: 100, pagesRead: 150 }), 100);
  assert.equal(percentRead({ pages: 100, pagesRead: -12 }), 0);
});

test("getReadingSummary totals the active shelf", () => {
  const summary = getReadingSummary([
    { status: "Reading", pagesRead: 40 },
    { status: "Finished", pagesRead: 120 },
    { status: "Queued", pagesRead: 0 },
  ]);

  assert.deepEqual(summary, {
    totalBooks: 3,
    pagesRead: 160,
    currentlyReading: 1,
    completionRate: 33,
  });
});

test("getReadingSummary handles an empty shelf", () => {
  assert.deepEqual(getReadingSummary([]), {
    totalBooks: 0,
    pagesRead: 0,
    currentlyReading: 0,
    completionRate: 0,
  });
});

test("normalizePageGoal accepts useful values and falls back safely", () => {
  assert.equal(normalizePageGoal("3500"), 3500);
  assert.equal(normalizePageGoal(24.7), 25);
  assert.equal(normalizePageGoal(0), 2000);
  assert.equal(normalizePageGoal("not a number"), 2000);
  assert.equal(normalizePageGoal(2_000_000), 1_000_000);
});

test("getPageGoalProgress reports remaining and completed states", () => {
  assert.deepEqual(getPageGoalProgress(750, 3000), {
    current: 750,
    goal: 3000,
    percentage: 25,
    remaining: 2250,
    isComplete: false,
  });
  assert.equal(getPageGoalProgress(3250, 3000).percentage, 100);
  assert.equal(getPageGoalProgress(3250, 3000).remaining, 0);
  assert.equal(getPageGoalProgress(3250, 3000).isComplete, true);
});

test("formatTargetDate parses calendar dates without UTC rollover", () => {
  const label = formatTargetDate("2026-12-18", "en-SG");
  assert.match(label, /18/);
  assert.match(label, /Dec/);
  assert.equal(formatTargetDate("not-a-date"), "No target date");
});
