import test from "node:test";
import assert from "node:assert/strict";
import { formatShelfSnapshot, formatTargetDate, getReadingSummary, percentRead } from "../lib.mjs";

test("formatShelfSnapshot creates a portable progress summary", () => {
  const snapshot = formatShelfSnapshot(
    [
      {
        title: "Small Things Like These",
        author: "Claire Keegan",
        status: "Reading",
        pages: 128,
        pagesRead: 64,
        targetDate: "2026-12-20",
      },
    ],
    "en-SG",
  );

  assert.match(snapshot, /^Reading Radar snapshot/m);
  assert.match(snapshot, /1 book · 64 of 128 pages read/);
  assert.match(snapshot, /Small Things Like These — 64\/128 pages \(50%\)/);
  assert.match(snapshot, /target 20 Dec 2026/);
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
