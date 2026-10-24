import assert from "node:assert/strict";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders Muhammad Khan's portfolio", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>Muhammad Khan — AI &amp; Software Engineer<\/title>/i);
  assert.match(html, /I build AI that/);
  assert.match(html, /AirOps AI/);
  assert.match(html, /SakinaAI/);
  assert.match(html, /Parked Vehicle Detection/);
  assert.match(html, /AgentHub/);
  assert.match(html, /href="https:\/\/muhmdk\.github\.io\/AgentHub\/"/);
  assert.match(html, /href="\/Muhammad-Khan-Resume\.pdf"/);
  assert.match(html, /href="https:\/\/github\.com\/Muhmdk"/);
  assert.doesNotMatch(html, /Your site is taking shape|Building your site/);
});
