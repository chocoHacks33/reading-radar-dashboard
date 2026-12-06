import test from "node:test";
import assert from "node:assert/strict";
import {
  filterBooksByGenre,
  formatTargetDate,
  getGenres,
  getReadingSummary,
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

test("getGenres returns a sorted list without duplicates", () => {
  const items = [{ genre: "Nature" }, { genre: "Design" }, { genre: "Nature" }];
  assert.deepEqual(getGenres(items), ["Design", "Nature"]);
});

test("filterBooksByGenre keeps exact matches and supports All", () => {
  const items = [{ title: "A", genre: "Nature" }, { title: "B", genre: "Design" }];
  assert.deepEqual(filterBooksByGenre(items, "Nature"), [items[0]]);
  assert.deepEqual(filterBooksByGenre(items, "All"), items);
  assert.notEqual(filterBooksByGenre(items, "All"), items);
});

test("formatTargetDate parses calendar dates without UTC rollover", () => {
  const label = formatTargetDate("2026-12-18", "en-SG");
  assert.match(label, /18/);
  assert.match(label, /Dec/);
  assert.equal(formatTargetDate("not-a-date"), "No target date");
});
