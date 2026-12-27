import test from "node:test";
import assert from "node:assert/strict";

const registry = new Map();
globalThis.HTMLElement = class HTMLElement {};
globalThis.customElements = { get: name => registry.get(name), define: (name, value) => registry.set(name, value) };
globalThis.window = { customCards: [] };
await import("../ha-split-flap-card.js");

const Card = registry.get("split-flap-card");
const card = config => Object.assign(Object.create(Card.prototype), { _config: { charset: "sv", ...config } });

test("mechanical drum lets the tens stop before the ones", () => {
  assert.deepEqual(card()._drumSequence("0", "2"), ["1", "2"]);
  assert.equal(card()._drumSequence("0", "7").length, 7);
  assert.deepEqual(card()._drumSequence("9", "0"), ["0"]);
});

test("drum ends on the exact target, also for lower case, arrows and icons", () => {
  assert.equal(card()._drumSequence(" ", "c").at(-1), "c");
  assert.equal(card()._drumSequence("A", "→").at(-1), "→");
  assert.equal(card()._drumSequence("mdi:train", "mdi:bus").at(-1), "mdi:bus");
  assert.deepEqual(card()._drumSequence("A", "漢"), ["漢"]);
});
