import test from "node:test";
import assert from "node:assert/strict";
import {
  daysUntilTarget,
  formatTargetDate,
  getReadingSummary,
  getUpcomingTargets,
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

test("daysUntilTarget compares local calendar days without time-of-day drift", () => {
  const lateEvening = new Date(2026, 11, 6, 23, 55);
  assert.equal(daysUntilTarget("2026-12-18", lateEvening), 12);
  assert.equal(daysUntilTarget("not-a-date", lateEvening), null);
});

test("getUpcomingTargets excludes finished, past, and distant books", () => {
  const today = new Date(2026, 11, 6, 12);
  const items = [
    { title: "Soon", status: "Reading", targetDate: "2026-12-10" },
    { title: "Finished", status: "Finished", targetDate: "2026-12-09" },
    { title: "Past", status: "Reading", targetDate: "2026-12-01" },
    { title: "Later", status: "Queued", targetDate: "2027-02-01" },
  ];
  const targets = getUpcomingTargets(items, today, 30);
  assert.deepEqual(targets.map(({ book, daysRemaining }) => [book.title, daysRemaining]), [["Soon", 4]]);
});

test("formatTargetDate parses calendar dates without UTC rollover", () => {
  const label = formatTargetDate("2026-12-18", "en-SG");
  assert.match(label, /18/);
  assert.match(label, /Dec/);
  assert.equal(formatTargetDate("not-a-date"), "No target date");
});
