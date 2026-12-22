import test from "node:test";
import assert from "node:assert/strict";
import { queueSize } from "../lib.mjs";

test("Show the page commitment of queued books", () => {
  const book = { status: "Queued", pages: 700 };
  assert.equal(queueSize([book, book, { ...book, status: "Reading" }]), "2 queued · 1,400 pages");
  assert.equal(queueSize([]), "Queue empty");
});
