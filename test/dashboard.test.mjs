import test from "node:test";
import assert from "node:assert/strict";
import { formatTargetDate, getReadingSummary, percentRead, sortBooks } from "../lib.mjs";

test("sortBooks supports target, progress, and title order without mutating input", () => {
  const shelf = [
    { title: "Zulu", pages: 100, pagesRead: 80, targetDate: "2026-12-12" },
    { title: "Alpha", pages: 100, pagesRead: 20, targetDate: "2027-01-10" },
    { title: "Bravo", pages: 100, pagesRead: 50, targetDate: "2026-12-01" },
  ];

  assert.deepEqual(sortBooks(shelf, "target-soonest").map((book) => book.title), ["Bravo", "Zulu", "Alpha"]);
  assert.deepEqual(sortBooks(shelf, "progress-highest").map((book) => book.title), ["Zulu", "Bravo", "Alpha"]);
  assert.deepEqual(sortBooks(shelf, "title-az").map((book) => book.title), ["Alpha", "Bravo", "Zulu"]);
  assert.deepEqual(shelf.map((book) => book.title), ["Zulu", "Alpha", "Bravo"]);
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
