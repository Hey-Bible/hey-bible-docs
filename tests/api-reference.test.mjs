// The API reference at /api must not offer Scalar's "Test Request" button.
// The API doesn't answer browser (CORS) requests: API.Bible's terms limit
// licensed Bible text to Hey Bible's own apps, so the button could only fail,
// and it would invite people to paste an API key into a web page.
//
// Run with `npm test`.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

const config = readFileSync(new URL("../docusaurus.config.ts", import.meta.url), "utf8");

test("the Scalar API reference hides the Test Request button", () => {
  const scalar = config.slice(config.indexOf('"@scalar/docusaurus"'));
  assert.ok(config.includes('"@scalar/docusaurus"'), "Scalar plugin not found");
  const block = scalar.slice(0, scalar.indexOf("\n    ],"));
  assert.match(block, /hideTestRequestButton:\s*true/);
});
