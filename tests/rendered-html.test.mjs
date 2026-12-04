import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { inflateSync } from "node:zlib";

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
  assert.match(page, /<meta property="og:image" content="[^"]*\/og-v4\.png"/);
  assert.match(page, /<link rel="icon" href="\/favicon\.svg"/);
  assert.match(page, /<h1 class="hero-name" aria-label="Muhammad Khan">/);
  assert.match(page, /src="\/portrait-grad\.webp"/);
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
  assert.match(page, /<h3 class="entry-title">Bachelor of Engineering \(Honours\), Computer Engineering<\/h3><p class="entry-sub">Specialization in Software Engineering<\/p>/);
  assert.match(page, /B\.Eng\. \(Hons\) Computer Engineering, Software Engineering specialization/);
  assert.match(page, /Graduated June 2026/);
  assert.match(page, /I graduated from Toronto Metropolitan University in June 2026 with a Computer Engineering degree and a specialization in\s+Software Engineering\./);
  assert.match(page, /Toronto Metropolitan University/);
  assert.match(page, /Learning Mode AI/);
  assert.match(page, /Dec 2024 – Jun 2025/);
  // The degree is Computer Engineering; Software Engineering is only the specialization.
  assert.doesNotMatch(page, /(?:Engineering|B\.Eng\.?|degree) in Software Engineering|Engineering, Software Engineering(?! specialization)|April 2026/);
});

test("links the degree certificate as a PDF", async () => {
  const page = await html();
  assert.match(page, /<a class="button button-accent button-small" href="\/Muhammad-Khan-Degree\.pdf" target="_blank" rel="noreferrer">Degree \(PDF\)<\/a>/);
  const pdf = await readFile(new URL("../public/Muhammad-Khan-Degree.pdf", import.meta.url));
  assert.equal(pdf.subarray(0, 5).toString(), "%PDF-");
  assert.ok(pdf.length < 1.5 * 1024 * 1024, "degree PDF should stay under 1.5 MB");
});

test("opens the skills section with a split intro and red skill meters", async () => {
  const page = await html();
  const skills = page.slice(page.indexOf('<section id="skills"'), page.indexOf('<section id="work"'));
  assert.match(skills, /<div class="intro-split" data-reveal="true"><p class="kicker">Introduction<\/p><h2 class="intro-heading">/);
  assert.match(skills, /<h2 class="intro-heading">Backend and AI engineer\.<\/h2>/);
  const bars = [...skills.matchAll(/<li style="--level:(\d+)%;--i:\d+"><div class="skill-head"><span>([^<]+)<\/span><span>(\d+)%<\/span>/g)];
  assert.ok(bars.length >= 6 && bars.length <= 8, `expected 6–8 skill bars, got ${bars.length}`);
  for (const [, width, name, label] of bars) {
    assert.equal(width, label, `bar width and label differ for ${name}`);
    assert.ok(Number(width) > 0 && Number(width) <= 100);
  }
  assert.equal(skills.match(/class="skill-fill"/g)?.length, bars.length);
  assert.match(skills, /Python/);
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

test("serves a one-page résumé PDF", async () => {
  const pdf = await readFile(new URL("../public/Muhammad-Khan-Resume.pdf", import.meta.url));
  assert.equal(pdf.subarray(0, 5).toString(), "%PDF-");
  const raw = pdf.toString("latin1");
  let objects = raw;
  for (const match of raw.matchAll(/stream\r?\n/g)) {
    const start = match.index + match[0].length;
    const end = raw.indexOf("endstream", start);
    try {
      objects += inflateSync(pdf.subarray(start, end)).toString("latin1");
    } catch {
      // Not a deflate stream (or not one we need).
    }
  }
  const counts = [...objects.matchAll(/\/Type\s*\/Pages\b[^>]*?\/Count\s+(\d+)|\/Count\s+(\d+)[^>]*?\/Type\s*\/Pages\b/g)].map(
    (match) => Number(match[1] ?? match[2]),
  );
  assert.deepEqual(counts, [1], "résumé should be exactly one page");
});

test("links to résumé, GitHub, LinkedIn and email", async () => {
  const page = await html();
  assert.match(page, /href="\/Muhammad-Khan-Resume\.pdf"/);
  assert.match(page, /href="https:\/\/github\.com\/Muhmdk"/);
  assert.match(page, /href="https:\/\/www\.linkedin\.com\/in\/muhmdk"/);
  assert.match(page, /href="mailto:Muhammadlivee@icloud\.com"/);
  assert.match(page, /<form class="contact-form"/);
});
