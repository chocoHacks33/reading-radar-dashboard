import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { formatTargetDate, getReadingSummary, percentRead } from "../lib.mjs";

test("print report controls and print-only layout stay wired together", async () => {
  const [html, css, app] = await Promise.all([
    readFile(new URL("../index.html", import.meta.url), "utf8"),
    readFile(new URL("../styles.css", import.meta.url), "utf8"),
    readFile(new URL("../app.mjs", import.meta.url), "utf8"),
  ]);

  assert.match(html, /data-print-report/);
  assert.match(app, /window\.print\(\)/);
  assert.match(css, /@media print/);
  assert.match(css, /break-inside: avoid/);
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
