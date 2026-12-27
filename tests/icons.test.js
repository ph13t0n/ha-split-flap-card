import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

test("tile icons are centred around the middle of the flap", () => {
  const source = readFileSync(new URL("../ha-split-flap-card.js", import.meta.url), "utf8");
  assert.match(source, /\.flap svg\{[^}]*left:calc\(var\(--sfc-icon-size\)\*-\.5\)/);
});
