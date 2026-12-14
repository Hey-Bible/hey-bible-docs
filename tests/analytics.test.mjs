// PostHog web analytics: only docs.heybible.app sends events, they are
// cookieless and anonymous, and Docusaurus loads the starter on every page.
//
// Run with `npm test`.
import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import {
  POSTHOG_CONFIG,
  POSTHOG_KEY,
  PRODUCTION_HOST,
  shouldCapture,
  startAnalytics,
} from "../src/analytics/config.mjs";

const root = fileURLToPath(new URL("..", import.meta.url));
const read = (path) => readFileSync(join(root, path), "utf8");

function fakePostHog() {
  const calls = { load: 0, init: [] };
  const load = async () => {
    calls.load++;
    return { default: { init: (...args) => calls.init.push(args) } };
  };
  return { calls, load };
}

test("only docs.heybible.app sends events", () => {
  assert.equal(PRODUCTION_HOST, "docs.heybible.app");
  assert.equal(shouldCapture("docs.heybible.app"), true);
  for (const host of [
    "localhost",
    "127.0.0.1",
    "hey-bible.github.io",
    "heybible.org",
    "www.docs.heybible.app",
    "docs.heybible.app.evil.example",
  ]) {
    assert.equal(shouldCapture(host), false, host);
  }
});

test("starts PostHog with the project key on docs.heybible.app", async () => {
  const { calls, load } = fakePostHog();
  assert.equal(await startAnalytics("docs.heybible.app", load), true);
  assert.equal(calls.init.length, 1);
  assert.deepEqual(calls.init[0], [POSTHOG_KEY, { ...POSTHOG_CONFIG }]);
});

test("does not even load posthog-js on another host", async () => {
  const { calls, load } = fakePostHog();
  assert.equal(await startAnalytics("localhost", load), false);
  assert.equal(calls.load, 0);
  assert.equal(calls.init.length, 0);
});

test("uses the Hey Bible project's public key and PostHog's US host", () => {
  assert.equal(POSTHOG_KEY, "phc_Aw3Xr2sR8jCB7BNQKX8eaazkbciVCXgvMFSkAnFX4Nj6");
  // GitHub Pages can't proxy, so no /ingest here
  assert.equal(POSTHOG_CONFIG.api_host, "https://us.i.posthog.com");
});

test("is cookieless and never makes person profiles", () => {
  assert.equal(POSTHOG_CONFIG.cookieless_mode, "always");
  assert.equal(POSTHOG_CONFIG.person_profiles, "never");
});

test("captures page views, including pages opened without a reload, page leaves and clicks", () => {
  assert.equal(POSTHOG_CONFIG.capture_pageview, "history_change");
  assert.equal(POSTHOG_CONFIG.capture_pageleave, true);
  assert.equal(POSTHOG_CONFIG.autocapture, true);
});

test("keeps session replay, surveys and heatmaps off", () => {
  assert.equal(POSTHOG_CONFIG.disable_session_recording, true);
  assert.equal(POSTHOG_CONFIG.disable_surveys, true);
  assert.equal(POSTHOG_CONFIG.capture_heatmaps, false);
  assert.equal(POSTHOG_CONFIG.capture_dead_clicks, false);
});

test("Docusaurus loads the starter on every page, and it starts PostHog only in the browser", () => {
  assert.match(read("docusaurus.config.ts"), /clientModules:\s*\["\.\/src\/analytics\/client\.js"\]/);
  const client = read("src/analytics/client.js");
  assert.match(client, /if \(ExecutionEnvironment\.canUseDOM\) \{[^}]*startAnalytics\(window\.location\.hostname\)\.catch\(\(\) => \{\}\);\s*\}/);
});

test("is never told who a visitor is", () => {
  const files = (dir) =>
    readdirSync(join(root, dir)).flatMap((name) => {
      const path = join(dir, name);
      return statSync(join(root, path)).isDirectory() ? files(path) : [path];
    });
  for (const file of files("src")) {
    assert.doesNotMatch(read(file), /\.(identify|alias)\(/, file);
  }
});
