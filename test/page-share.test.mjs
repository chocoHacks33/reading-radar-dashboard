import test from "node:test";
import assert from "node:assert/strict";
import { pageShare } from "../lib.mjs";

test("Compare page-weighted progress with book completion", () => {
  assert.equal(pageShare([{ pages: 100, pagesRead: 120 }, { pages: 300, pagesRead: 0 }]), "25% of shelf pages");
  assert.equal(pageShare([{ pages: 0 }]), "No page totals");
});
