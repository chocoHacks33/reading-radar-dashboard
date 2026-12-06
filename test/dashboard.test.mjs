import test from "node:test";
import assert from "node:assert/strict";
import { formatTargetDate, getFormatInsights, getReadingSummary, percentRead } from "../lib.mjs";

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

test("getFormatInsights groups books and ranks recorded page share", () => {
  const insights = getFormatInsights([
    { format: "Print", pagesRead: 300 },
    { format: "Ebook", pagesRead: 100 },
    { format: "Print", pagesRead: 100 },
  ]);
  assert.deepEqual(insights, [
    { format: "Print", books: 2, pagesRead: 400, pageShare: 80 },
    { format: "Ebook", books: 1, pagesRead: 100, pageShare: 20 },
  ]);
});

test("getFormatInsights handles missing formats and shelves without pages", () => {
  assert.deepEqual(getFormatInsights([]), []);
  assert.deepEqual(getFormatInsights([{ pagesRead: 0 }]), [
    { format: "Unspecified", books: 1, pagesRead: 0, pageShare: 0 },
  ]);
});

test("formatTargetDate parses calendar dates without UTC rollover", () => {
  const label = formatTargetDate("2026-12-18", "en-SG");
  assert.match(label, /18/);
  assert.match(label, /Dec/);
  assert.equal(formatTargetDate("not-a-date"), "No target date");
});
