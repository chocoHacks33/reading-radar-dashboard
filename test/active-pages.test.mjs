import test from "node:test";
import assert from "node:assert/strict";
import { books, percentRead, getReadingSummary, formatTargetDate, activePagesLeft } from "../lib.mjs";

test("Show remaining pages across books in progress", () => {
  assert.equal(activePagesLeft([]), 0);
  assert.equal(activePagesLeft([
    { status: "Reading", pages: 200, pagesRead: 50 },
    { status: "Reading", pages: 50, pagesRead: 80 },
    { status: "Queued", pages: 400, pagesRead: 0 },
  ]), 150);
});
