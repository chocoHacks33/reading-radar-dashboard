import test from "node:test";
import assert from "node:assert/strict";
import { books, percentRead, getReadingSummary, formatTargetDate } from "../lib.mjs";

test("Check shelf status against actual reading progress", () => {
  const editions = new Set();
  assert.ok(books.length);
  for (const book of books) {
    const key = [book.title, book.author, book.format].join("|");
    assert.ok(!editions.has(key), key);
    editions.add(key);
    assert.ok(Number.isInteger(book.pages) && book.pages > 0, key);
    assert.ok(Number.isInteger(book.pagesRead), key);
    assert.ok(book.pagesRead >= 0 && book.pagesRead <= book.pages, key);
    const expected = book.pagesRead === 0 ? "Queued"
      : book.pagesRead === book.pages ? "Finished" : "Reading";
    assert.equal(book.status, expected, key);
  }
});
