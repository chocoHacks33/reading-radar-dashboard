import test from "node:test";
import assert from "node:assert/strict";
import { books, percentRead, getReadingSummary, formatTargetDate } from "../lib.mjs";

test("Reserve progress endpoints for untouched and completed books", () => {
  const values = [0, 1, 315, 999, 1000].map((pagesRead) =>
    percentRead({ pages: 1000, pagesRead }),
  );
  assert.deepEqual(values, [0, 1, 32, 99, 100]);
});
