import test from "node:test";
import assert from "node:assert/strict";
import { books, percentRead, getReadingSummary, formatTargetDate } from "../lib.mjs";

test("Keep invalid page counts out of shelf totals", () => {
  const items = [
    { pages: 100, pagesRead: 150 },
    { pages: 0, pagesRead: 20 },
    { pagesRead: "30" },
    { pagesRead: Infinity },
    { pagesRead: -3 },
    { pagesRead: 12 },
  ];
  assert.equal(getReadingSummary(items).pagesRead, 112);
});
