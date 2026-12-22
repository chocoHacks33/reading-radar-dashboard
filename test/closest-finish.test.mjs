import test from "node:test";
import assert from "node:assert/strict";
import { closestFinish } from "../lib.mjs";

test("Highlight the active book closest to finishing by pages", () => {
  const book = { title: "Long", status: "Reading", pages: 500, pagesRead: 450 };
  const short = { ...book, title: "Short", pages: 50, pagesRead: 10 };
  assert.equal(closestFinish([book, short]), "Closest finish · Short");
  assert.equal(closestFinish([{ ...short, status: "Queued" }]), "No unfinished active books");
});
