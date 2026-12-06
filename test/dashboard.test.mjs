import test from "node:test";
import assert from "node:assert/strict";
import {
  booksToCsv,
  escapeCsvCell,
  formatTargetDate,
  getReadingSummary,
  percentRead,
  protectSpreadsheetValue,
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

test("CSV cells quote punctuation and neutralize spreadsheet formulas", () => {
  assert.equal(escapeCsvCell('A title, with "quotes"'), '"A title, with ""quotes"""');
  assert.equal(protectSpreadsheetValue("=HYPERLINK(\"bad\")"), "'=HYPERLINK(\"bad\")");
  assert.equal(protectSpreadsheetValue("  +SUM(1,2)"), "'  +SUM(1,2)");
  assert.equal(protectSpreadsheetValue("A normal title"), "A normal title");
});

test("booksToCsv exports the documented columns and every book", () => {
  const csv = booksToCsv([
    {
      title: "One, Two",
      author: "A. Reader",
      genre: "Essay",
      format: "Print",
      status: "Reading",
      pages: 200,
      pagesRead: 55,
      targetDate: "2026-12-18",
    },
  ]);
  const rows = csv.split("\r\n");
  assert.equal(rows.length, 2);
  assert.match(rows[0], /"Title","Author"/);
  assert.match(rows[1], /^"One, Two","A\. Reader"/);
  assert.match(rows[1], /"200","55","2026-12-18"$/);
});

test("formatTargetDate parses calendar dates without UTC rollover", () => {
  const label = formatTargetDate("2026-12-18", "en-SG");
  assert.match(label, /18/);
  assert.match(label, /Dec/);
  assert.equal(formatTargetDate("not-a-date"), "No target date");
});
