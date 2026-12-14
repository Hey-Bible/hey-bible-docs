/**
 * PostHog web analytics for the developer docs: page views, referrers and
 * clicks, sent to the "Hey Bible" PostHog project (US cloud), alongside
 * heybible.org and the podcast site.
 *
 * Cookieless: posthog-js keeps nothing in cookies or browser storage, and
 * PostHog counts visitors with a daily hash it works out on its own servers.
 * Nothing identifies a visitor, so the site needs no consent banner.
 * heybible.org/privacy describes this; keep the two in step.
 *
 * GitHub Pages serves the docs and can't run a proxy, so events go straight
 * to PostHog's US host, where some ad blockers will drop them. heybible.org
 * and the podcast site send theirs through an /ingest proxy on their own
 * Cloudflare Workers.
 *
 * Plain JavaScript, so `npm test` (node --test) can import it.
 */

/** The project's public key. PostHog means it to be put in pages: it can only send events. */
export const POSTHOG_KEY = "phc_Aw3Xr2sR8jCB7BNQKX8eaazkbciVCXgvMFSkAnFX4Nj6";

/**
 * The only host that sends events. `npm start`, `npm run serve` and anything
 * else serve the same pages from other hosts, and send nothing.
 */
export const PRODUCTION_HOST = "docs.heybible.app";

export const POSTHOG_CONFIG = Object.freeze({
  api_host: "https://us.i.posthog.com",
  defaults: "2026-08-30",
  cookieless_mode: "always",
  // No person profiles, and identify() does nothing. Never identify a visitor here.
  person_profiles: "never",
  // Every page load, and every page Docusaurus opens without a reload
  capture_pageview: "history_change",
  capture_pageleave: true,
  autocapture: true,
  disable_session_recording: true,
  disable_surveys: true,
  capture_heatmaps: false,
  capture_dead_clicks: false,
});

/** @param {string} hostname */
export function shouldCapture(hostname) {
  return hostname === PRODUCTION_HOST;
}

/**
 * Starts PostHog on the live site and does nothing anywhere else. posthog-js is
 * loaded only once the host is known to be production, so other hosts never
 * download it. Resolves to whether it started.
 *
 * @param {string} hostname
 * @param {() => Promise<{ default: { init(key: string, config: object): unknown } }>} load
 */
export async function startAnalytics(hostname, load = () => import("posthog-js")) {
  if (!shouldCapture(hostname)) return false;
  const { default: posthog } = await load();
  posthog.init(POSTHOG_KEY, { ...POSTHOG_CONFIG });
  return true;
}
