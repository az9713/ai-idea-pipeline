import assert from "node:assert/strict";
import { access } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);
  return worker.fetch(
    new Request("http://localhost/", { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("server-renders the complete FORM/447 showcase", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
  const html = await response.text();
  assert.match(html, /<title>FORM\/447 — Useful forms, imagined forward<\/title>/i);
  assert.match(html, /Fictional · Not for sale/i);
  assert.match(html, /Nothing here/);
  for (const code of ["DUAL/01", "PINCH/02", "FOLD/03", "TIDE/04", "HALO/05", "STEP/06", "PRISM/07"]) assert.ok(html.includes(code));
  assert.equal((html.match(/<video\b/g) ?? []).length, 14);
  assert.doesNotMatch(html, /codex-preview|react-loading-skeleton|Your site is taking shape/i);
});

test("ships every referenced media asset", async () => {
  const publicRoot = new URL("../public/", import.meta.url);
  const assets = ["og.png"];
  for (const slug of ["dual", "pinch", "fold", "tide", "halo", "step", "prism"]) {
    assets.push(`assets/stills/${slug}_hero.webp`);
    assets.push(`assets/videos/${slug}_a.mp4`, `assets/videos/${slug}_b.mp4`);
  }
  await Promise.all(assets.map((asset) => access(new URL(asset, publicRoot))));
});