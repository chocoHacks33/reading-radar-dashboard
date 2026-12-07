import test from "node:test";
import assert from "node:assert/strict";
import { formatTargetDate, getReadingPace, getReadingSummary, percentRead } from "../lib.mjs";

test("getReadingPace calculates an inclusive daily target using calendar dates", () => {
  const today = new Date(2026, 11, 7, 23, 45);

  assert.deepEqual(getReadingPace({ pages: 408, pagesRead: 260, targetDate: "2026-12-18" }, today), {
    state: "active",
    remainingPages: 148,
    daysAvailable: 12,
    pagesPerDay: 13,
  });
  assert.equal(getReadingPace({ pages: 100, pagesRead: 20, targetDate: "2026-12-01" }, today).state, "overdue");
  assert.equal(getReadingPace({ pages: 100, pagesRead: 100, targetDate: "2026-12-18" }, today).state, "complete");
  assert.equal(getReadingPace({ pages: 100, pagesRead: 20, targetDate: "not-a-date" }, today).state, "no-target");
});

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

test("formatTargetDate parses calendar dates without UTC rollover", () => {
  const label = formatTargetDate("2026-12-18", "en-SG");
  assert.match(label, /18/);
  assert.match(label, /Dec/);
  assert.equal(formatTargetDate("not-a-date"), "No target date");
});
