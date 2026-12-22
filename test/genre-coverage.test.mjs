import test from "node:test";
import assert from "node:assert/strict";
import { genreCoverage } from "../lib.mjs";

test("Show how many shelf genres have a finished book", () => {
  const book = { genre: "History", status: "Finished" };
  assert.equal(genreCoverage([book, { ...book, genre: " history " }, { genre: "Art" }]), "Finished titles in 1 of 2 genres");
  assert.equal(genreCoverage([{}]), "No genres listed");
});
