import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const registry = new Map();
globalThis.HTMLElement = class HTMLElement {};
globalThis.customElements = { get: name => registry.get(name), define: (name, element) => registry.set(name, element) };
globalThis.window = { customCards: [] };
const PRIVATE = "https://per.private-home.example:8123";
globalThis.document = {
  querySelectorAll: () => [{ src: `${PRIVATE}/hacsfiles/ha-split-flap-card/ha-split-flap-card.js?hacstag=1` }],
  documentElement: { classList: { contains: () => false } }
};

await import("../ha-split-flap-card.js");
const Card = registry.get("split-flap-card");
const Editor = registry.get("split-flap-card-editor");
const template = await readFile(new URL("../.github/ISSUE_TEMPLATE/1-bug-report.yml", import.meta.url), "utf8");

function createEditor(fields = {}, config = { source: "text", text: "HELLO" }) {
  const editor = Object.create(Editor.prototype);
  editor._config = config;
  editor._hass = { config: { version: "2026.12.1" } };
  editor._issueFields = { description: "", expected: "", actual: "", console_errors: "", ...fields };
  return editor;
}
const query = editor => new URL(editor._issueUrl()).searchParams;

test("report link opens the bug form and only uses fields that exist in it", () => {
  const params = query(createEditor({ description: "Broken\nmore", expected: "a", actual: "b", console_errors: "c" }));
  assert.equal(params.get("template"), "1-bug-report.yml");
  assert.equal(params.get("title"), "[Bug]: Broken");
  assert.equal(params.get("ha-version"), "2026.12.1");
  assert.match(params.get("yaml"), /type: custom:split-flap-card/);
  const ids = [...template.matchAll(/^ {4}id: (.+)$/gm)].map(match => match[1]);
  for (const key of params.keys()) assert.ok(["template", "title"].includes(key) || ids.includes(key), key);
});

test("the address of the user's Home Assistant is never in the report", () => {
  const editor = createEditor({ console_errors: `TypeError at ${PRIVATE}/hacsfiles/x.js:1` }, { source: "text", text: `${PRIVATE}/a` });
  assert.equal(query(editor).get("resource-url"), "/hacsfiles/ha-split-flap-card/ha-split-flap-card.js?hacstag=1");
  for (const text of [editor._issueText(), decodeURIComponent(editor._issueUrl())]) assert.ok(!text.includes("private-home"));
  assert.match(editor._issueText(), /TypeError at https:\/\/\[hidden\]\/hacsfiles/);
});

test("very long reports still fit in an address", () => {
  const editor = createEditor({ description: "å".repeat(9000), console_errors: "🙂".repeat(9000) });
  assert.ok(editor._issueUrl().length <= 7000);
});

test("a failing render is caught and reported, and a later success clears it", t => {
  const logged = t.mock.method(console, "error", () => {});
  const card = Object.create(Card.prototype);
  const shown = [];
  card._showError = error => shown.push(error.message);
  card._renderCard = () => { throw new Error("boom"); };
  card._render();
  assert.deepEqual(shown, ["boom"]);
  card._renderCard = () => {};
  card._lastError = "boom";
  card._render();
  assert.equal(card._lastError, null);
  assert.equal(logged.mock.callCount(), 0);
});

test("the editor links to the feature form with fields that exist in it", async () => {
  const source = await readFile(new URL("../ha-split-flap-card.js", import.meta.url), "utf8");
  const link = source.match(/SFC_FEATURE_URL = `\$\{SFC_ISSUE_URL\}\?([^`]+)`/)[1].replaceAll("&amp;", "&");
  const [[, file], ...fields] = [...new URLSearchParams(link)];
  const form = await readFile(new URL(`../.github/ISSUE_TEMPLATE/${file}`, import.meta.url), "utf8");
  assert.ok(fields.length);
  for (const [key] of fields) assert.ok(form.includes(`    id: ${key}\n`), key);
  assert.match(source, /data-url="\$\{SFC_FEATURE_URL\}">Suggest a feature</);
});
