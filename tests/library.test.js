import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const source = readFileSync(new URL("../ha-split-flap-card.js", import.meta.url), "utf8");
const start = source.indexOf("const SFC_LIBRARY_URL");
const end = source.indexOf("class HASplitFlapCard");
const { sfcParseLook, sfcLookOf, sfcApplyLook, sfcLookText } = new Function(
  `const SFC_THEMES = { mechanical_gold: {}, monochrome: {} };${source.slice(start, end)};return { sfcParseLook, sfcLookOf, sfcApplyLook, sfcLookText };`
)();

test("a look cannot load or change content", () => {
  const { look, ignored } = sfcParseLook('text: X\nentity: sensor.a\nfont_stylesheet: https://x.test/a.css\ncard_background: url(https://x.test/a.png)\n__proto__: 1\ntext_color: "#fff"');
  assert.deepEqual(look, { text_color: "#fff" });
  assert.equal(ignored, 5);
});

test("copied looks leave out content and can be applied again", () => {
  const look = sfcLookOf({ text: "PRIVATE", entity: "sensor.a", theme: "monochrome", flip_duration: 300 });
  assert.deepEqual(look, { theme: "monochrome", flip_duration: 300 });
  assert.deepEqual(sfcParseLook(sfcLookText(look)).look, look);
});

test("applying replaces old colours and keeps content", () => {
  assert.deepEqual(sfcApplyLook({ text: "HI", text_color: "#000", font_size: 40 }, { theme: "monochrome" }), { text: "HI", font_size: 40, theme: "monochrome" });
});
