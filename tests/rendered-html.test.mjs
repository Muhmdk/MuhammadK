import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { inflateSync } from "node:zlib";

async function render(url = "http://localhost/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(url, {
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

test("points canonical and share tags at https://muhammadk.dev", async () => {
  const page = await html();
  assert.match(page, /<link rel="canonical" href="https:\/\/muhammadk\.dev\/?"/);
  assert.match(page, /<meta property="og:url" content="https:\/\/muhammadk\.dev\/?"/);
  assert.match(page, /<meta property="og:image" content="https:\/\/muhammadk\.dev\/og-v4\.png"/);
  assert.match(page, /<meta name="twitter:image" content="https:\/\/muhammadk\.dev\/og-v4\.png"/);
  assert.doesNotMatch(page, /workers\.dev|localhost/);
});

test("redirects www.muhammadk.dev to the bare domain, keeping path and query", async () => {
  for (const [from, to] of [
    ["https://www.muhammadk.dev/", "https://muhammadk.dev/"],
    ["https://www.muhammadk.dev/Muhammad-Khan-Resume.pdf?x=1&y=2", "https://muhammadk.dev/Muhammad-Khan-Resume.pdf?x=1&y=2"],
    ["http://WWW.muhammadk.dev/some/path", "https://muhammadk.dev/some/path"],
  ]) {
    const response = await render(from);
    assert.equal(response.status, 301, from);
    assert.equal(response.headers.get("location"), to, from);
  }
});

test("serves the site normally on muhammadk.dev and workers.dev hosts", async () => {
  for (const url of [
    "https://muhammadk.dev/",
    "https://muhammadk.muhammadlivee.workers.dev/",
    "https://redesign-muhammadk.muhammadlivee.workers.dev/",
  ]) {
    const response = await render(url);
    assert.equal(response.status, 200, url);
    assert.match(await response.text(), /<h1 class="hero-name" aria-label="Muhammad Khan">/, url);
  }
});

test("ships robots.txt and sitemap.xml for https://muhammadk.dev", async () => {
  const robots = await readFile(new URL("../public/robots.txt", import.meta.url), "utf8");
  assert.match(robots, /^User-agent: \*$/m);
  assert.match(robots, /^Sitemap: https:\/\/muhammadk\.dev\/sitemap\.xml$/m);
  const sitemap = await readFile(new URL("../public/sitemap.xml", import.meta.url), "utf8");
  assert.match(sitemap, /<loc>https:\/\/muhammadk\.dev\/<\/loc>/);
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
  assert.match(page, /<p class="entry-sub">Software Engineer Intern, AI and Backend<\/p>/);
  const points = page.match(/<ul class="entry-points">(.*?)<\/ul>/)?.[1] ?? "";
  assert.equal(points.match(/<li>/g)?.length, 4, "experience should have 4 bullets");
  assert.match(points, /Go backend for AI video Q&amp;A/);
  assert.match(points, /about 33%/);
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

test("features the résumé's four projects in order", async () => {
  const page = await html();
  const work = page.slice(page.indexOf('<section id="work"'), page.indexOf('<section id="contact"'));
  const track = work.slice(work.indexOf('<ul class="work-track"'), work.indexOf('<div class="work-controls"'));
  const cards = track.split('<li class="work-card">').slice(1);
  const names = cards.map((body) => body.match(/<h3>([^<]+)<\/h3>/)?.[1]);
  assert.deepEqual(names, ["AgentHub", "ElderTech", "Tadabbur", "SakinaAI"]);
  for (const body of cards) {
    assert.equal(body.match(/<ul class="work-points">(.*?)<\/ul>/)?.[1].match(/<li>/g)?.length, 3);
  }

  const card = (name) => cards.find((body) => body.includes(`<h3>${name}</h3>`)) ?? "";
  assert.ok(card("AgentHub").includes('href="https://muhmdk.github.io/AgentHub/"'));
  assert.ok(card("AgentHub").includes('href="https://github.com/Muhmdk/AgentHub"'));
  assert.ok(card("Tadabbur").includes('href="https://github.com/Muhmdk/Tadabbur"'));
  assert.ok(card("SakinaAI").includes('href="https://github.com/Verifiedz/AI-Wellness-Platform"'));
  assert.match(card("SakinaAI"), /team of four/);
  assert.match(card("SakinaAI"), /ASP\.NET Core API/);
  assert.match(card("ElderTech"), /Voice AI tech support for elders/);
  assert.match(card("ElderTech"), /Python · Pipecat · FastAPI · Twilio/);
  // ElderTech's repository is private, so the card must not link to it.
  assert.doesNotMatch(card("ElderTech"), /href="https:\/\/github\.com\/Muhmdk\/ElderTech/);
  assert.match(card("ElderTech"), /Private repository/);
  assert.match(card("ElderTech"), /<img src="\/eldertech-cover\.webp" alt="Illustration of an older man on a landline phone"/);
  assert.doesNotMatch(card("ElderTech"), /class="type-cover"/);
});

test("lists older projects quietly under the featured work", async () => {
  const page = await html();
  const more = page.match(/<div class="more-work"[^>]*>(.*?)<\/div>/)?.[1] ?? "";
  assert.match(more, /More on GitHub/);
  for (const href of [
    "https://github.com/Muhmdk/AirOps-AI",
    "https://github.com/Muhmdk/Air-Traffic-Control",
    "https://github.com/Muhmdk/Parking-Spot-Detector",
  ]) {
    assert.ok(more.includes(`href="${href}"`), `missing ${href}`);
  }
  for (const name of ["AirOps AI", "Air Traffic Control", "Parking Spot Detector"]) {
    assert.doesNotMatch(page, new RegExp(`<h3>${name}</h3>`), `${name} should not be a featured card`);
  }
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

test("keeps the desktop sidebar focusable and hides the closed mobile menu", async () => {
  const page = await html();
  const sidebar = page.match(/<header[^>]*id="site-sidebar"[^>]*>/)?.[0] ?? "";
  assert.ok(sidebar, "missing sidebar");
  // Server HTML has no viewport, so it must not make the sidebar inert (desktop shows it all the time).
  assert.doesNotMatch(sidebar, /\binert\b|aria-hidden/);
  assert.match(page, /<button type="button" class="menu-button" aria-expanded="false" aria-controls="site-sidebar" aria-label="Open menu">/);
  const css = await readFile(new URL("../app/globals.css", import.meta.url), "utf8");
  const mobile = css.slice(css.indexOf("@media (max-width: 991px)"));
  assert.match(mobile, /\.sidebar \{[^}]*visibility: hidden;/);
  assert.match(mobile, /\.sidebar\.is-open \{[^}]*visibility: visible;/);
});

test("links to résumé, GitHub, LinkedIn and email", async () => {
  const page = await html();
  assert.match(page, /href="\/Muhammad-Khan-Resume\.pdf"/);
  assert.match(page, /href="https:\/\/github\.com\/Muhmdk"/);
  assert.match(page, /href="https:\/\/www\.linkedin\.com\/in\/muhmdk"/);
  assert.match(page, /href="mailto:Muhammadlivee@icloud\.com"/);
  assert.match(page, /<form class="contact-form"/);
});
