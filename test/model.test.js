import test from "node:test";
import assert from "node:assert/strict";
import {
  generate,
  iconPath,
  palettes,
  contrast,
  iconIdeas,
} from "../src/model.js";
test("each palette produces stable and varied vector marks", () => {
  for (const style in palettes) {
    const brief = { name: "Onda", slogan: "Audio", keywords: "wave", style };
    const first = generate(brief, 0);
    assert.equal(first.icon, 1);
    assert.deepEqual(first, generate(brief, 0));
    const items = Array.from({ length: 48 }, (_, i) => generate(brief, i));
    assert.ok(items.every((d) => contrast(d.colors[0], d.colors[1]) > 3));
    assert.ok(new Set(items.map(iconPath)).size > 12);
  }
});
test("icon prompts generate new paths and different batches", () => {
  const batch = iconIdeas("nature", "Organic", 0);
  assert.equal(batch[0].icon, 3);
  assert.notEqual(
    iconPath(batch[1]),
    iconPath(iconIdeas("nature", "Organic", 1)[1]),
  );
  assert.equal(contrast("#ffffff", "#000000"), 21);
});
