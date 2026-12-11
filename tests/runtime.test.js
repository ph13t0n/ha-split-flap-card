import test from "node:test";
import assert from "node:assert/strict";

const registry = new Map();
globalThis.HTMLElement = class HTMLElement {};
globalThis.customElements = {
  get(name) { return registry.get(name); },
  define(name, constructor) { registry.set(name, constructor); }
};
globalThis.window = { customCards: [] };

await import("../ha-split-flap-card.js");

const Card = registry.get("split-flap-card");
assert.ok(Card, "custom element is registered");

function createCard(config = {}) {
  const card = Object.create(Card.prototype);
  card._config = {
    charset: "sv",
    language: "sv",
    cycle_mode: "ordered",
    cycle_count: 8,
    cycle_duration: "00:00:01:000",
    data_type: "text",
    segments_mode: "auto",
    ...config
  };
  return card;
}

test("char mode uses one complete Unicode grapheme", () => {
  const card = createCard({ data_type: "char" });
  assert.equal(card._segmentCount("e\u0301x"), 1);
  assert.equal(card._padText("e\u0301x", 1), "e\u0301");
  assert.equal(card._padText("👨‍👩‍👧‍👦x", 1), "👨‍👩‍👧‍👦");
});

test("icon mode always uses one flap slot", () => {
  const card = createCard({ data_type: "icon" });
  assert.equal(card._segmentCount("ignored"), 1);
});

test("ordered letter cycling stays inside the letter pool", () => {
  const card = createCard({ cycle_mode: "ordered" });
  assert.deepEqual(card._cycleSequence("A", "C"), ["B", "C"]);
  assert.deepEqual(card._cycleSequence("A", "Å"), ["B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","Å"]);
});

test("cross-content-type transitions flip directly to the target", () => {
  const card = createCard({ cycle_mode: "random", cycle_count: 8 });
  assert.deepEqual(card._cycleSequence("9", "A"), ["A"]);
  assert.deepEqual(card._cycleSequence("mdi:train", "A"), ["A"]);
  assert.deepEqual(card._cycleSequence("A", "mdi:train"), ["mdi:train"]);
});

test("digit cycling uses only digits and wraps from 9 to 0", () => {
  const card = createCard({ cycle_mode: "ordered" });
  assert.deepEqual(card._cycleSequence("8", "1"), ["9", "0", "1"]);
});

test("random cycling uses only members of the matching pool", () => {
  const card = createCard({ cycle_mode: "random", cycle_count: 4 });
  const sequence = card._cycleSequence("A", "U");
  const pool = card._cyclePool("U");
  assert.equal(sequence.length, 5);
  assert.equal(sequence.at(-1), "U");
  assert.ok(sequence.slice(0, -1).every(character => pool.includes(character)));
});

test("icon pool contains the 43 approved icons and ordered icon cycling works", () => {
  const card = createCard({ cycle_mode: "ordered" });
  assert.equal(card._cyclePool("mdi:train").length, 43);
  assert.deepEqual(card._cycleSequence("mdi:train", "mdi:tram"), ["mdi:tram"]);
});

test("random icon cycling stays inside the icon library", () => {
  const card = createCard({ cycle_mode: "random", cycle_count: 3 });
  const sequence = card._cycleSequence("mdi:train", "mdi:tram");
  const pool = card._cyclePool("mdi:tram");
  assert.equal(sequence.length, 4);
  assert.equal(sequence.at(-1), "mdi:tram");
  assert.ok(sequence.slice(0, -1).every(icon => pool.includes(icon)));
});

test("cycle duration parses HH:MM:SS:MS", () => {
  assert.equal(createCard({ cycle_duration: "00:00:01:000" })._cycleDurationMs(), 1000);
  assert.equal(createCard({ cycle_duration: "00:00:02:500" })._cycleDurationMs(), 2500);
});
