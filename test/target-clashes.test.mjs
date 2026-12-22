import test from "node:test";
import assert from "node:assert/strict";
import { targetClashes } from "../lib.mjs";

test("Flag unfinished books sharing a target day", () => {
  const book = { status: "Reading", targetDate: "2026-12-01" };
  assert.equal(targetClashes([book, book, book]), "1 shared target day");
  assert.equal(targetClashes([book, { ...book, status: "Finished" }]), "No overlapping reading targets");
});
