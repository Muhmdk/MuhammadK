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

let htmlPromise;
function html() {
  htmlPromise ??= render().then(async (response) => {
    assert.equal(response.status, 200);
    assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
    return response.text();
  });
  return htmlPromise;
}

test("server-renders the page with metadata", async () => {
  const page = await html();
  assert.match(page, /<title>Muhammad Khan — Software Engineer<\/title>/i);
  assert.match(page, /<meta property="og:image" content="[^"]*\/og-v3\.png"/);
  assert.match(page, /<link rel="icon" href="\/favicon\.svg"/);
  assert.match(page, /<h1 class="hero-name" aria-label="Muhammad Khan">/);
  assert.match(page, /src="\/muhammad-khan-circle\.jpg"/);
  assert.doesNotMatch(page, /Your site is taking shape|Building your site/);
});

test("renders every section the sidebar links to", async () => {
  const page = await html();
  for (const id of ["home", "about", "skills", "work", "contact"]) {
    assert.match(page, new RegExp(`<section id="${id}"`), `missing section #${id}`);
    assert.match(page, new RegExp(`href="#${id}"`), `missing nav link to #${id}`);
  }
});

test("lists education and experience", async () => {
  const page = await html();
  assert.match(page, /Bachelor of Engineering, Software Engineering/);
  assert.match(page, /Toronto Metropolitan University/);
  assert.match(page, /Learning Mode AI/);
  assert.match(page, /Dec 2024 – Jun 2025/);
});

test("shows each project with a link to its code", async () => {
  const page = await html();
  const projects = {
    AgentHub: "https://github.com/Muhmdk/AgentHub",
    Tadabbur: "https://github.com/Muhmdk/Tadabbur",
    "AirOps AI": "https://github.com/Muhmdk/AirOps-AI",
    SakinaAI: "https://github.com/Verifiedz/AI-Wellness-Platform",
    "Air Traffic Control": "https://github.com/Muhmdk/Air-Traffic-Control",
    "Parking Spot Detector": "https://github.com/Muhmdk/Parking-Spot-Detector",
  };
  for (const [name, href] of Object.entries(projects)) {
    assert.match(page, new RegExp(`<h3>${name}</h3>`), `missing project ${name}`);
    assert.ok(page.includes(`href="${href}"`), `missing code link for ${name}`);
  }
  assert.ok(page.includes('href="https://muhmdk.github.io/AgentHub/"'));
});

test("links to résumé, GitHub, LinkedIn and email", async () => {
  const page = await html();
  assert.match(page, /href="\/Muhammad-Khan-Resume\.pdf"/);
  assert.match(page, /href="https:\/\/github\.com\/Muhmdk"/);
  assert.match(page, /href="https:\/\/www\.linkedin\.com\/in\/muhmdk"/);
  assert.match(page, /href="mailto:Muhammadlivee@icloud\.com"/);
  assert.match(page, /<form class="contact-form"/);
});
