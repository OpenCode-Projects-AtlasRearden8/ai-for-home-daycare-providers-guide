import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "..");
const siteDir = path.join(root, "site");
const docsDir = path.join(root, "docs");
const templatesDir = path.join(root, "templates");

const expectedTemplates = [
  "activity-planner-template.md",
  "allergy-aware-communication-template.md",
  "daily-report-template.md",
  "handbook-update-notice.md",
  "inspection-prep-checklist.md",
  "licensing-renewal-checklist.md",
  "marketing-calendar-template.md",
  "monthly-activity-planner.md",
  "newsletter-template.md",
  "parent-handbook-template.md",
  "privacy-quick-reference.md",
];

function read(filePath) {
  return fs.readFileSync(filePath, "utf8");
}

function wordCount(text) {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function listMarkdown(directory) {
  return fs
    .readdirSync(directory)
    .filter((name) => name.endsWith(".md"))
    .sort();
}

function listFiles(directory, extension, accumulator = []) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const full = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      listFiles(full, extension, accumulator);
    } else if (entry.name.endsWith(extension)) {
      accumulator.push(full);
    }
  }
  return accumulator;
}

function localTarget(raw) {
  const target = raw.split("#")[0].trim();
  if (!target) return null;
  if (/^(?:https?:|mailto:|tel:)/i.test(target)) return null;
  return target;
}

test("quality gate decision is BUILD", () => {
  const idea = read(path.join(root, "idea.md"));
  assert.match(idea, /^VERDICT: BUILD$/m);
  for (const label of ["Problem:", "Who:", "Today:", "Alternatives:", "Why this wins:"]) {
    const line = idea.split("\n").find((item) => item.startsWith(label));
    assert.ok(line, `idea.md is missing ${label}`);
    assert.ok(line.length > label.length + 20, `${label} needs specifics`);
  }
});

test("README includes usage commands and required credit", () => {
  const readme = read(path.join(root, "README.md"));
  assert.match(readme, /^## Usage$/m);
  assert.match(readme, /npm test/);
  assert.match(readme, /npm run build/);
  assert.match(readme, /python3 -m http\.server 8000 --directory site/);
  assert.match(readme, /Asdale Dynamics, LLC/);
  assert.match(readme, /\[LICENSE\]\(LICENSE\)/);
  assert.match(readme, /^## Start here by situation$/m);
  assert.match(readme, /^## Testing and verification$/m);
  assert.match(readme, /education only/i);
  assert.match(readme, /never medical advice/i);
});

test("README links every guide and every printable template", () => {
  const readme = read(path.join(root, "README.md"));
  for (const doc of listMarkdown(docsDir)) {
    assert.ok(readme.includes(`docs/${doc}`), `README is missing docs/${doc}`);
  }
  for (const template of expectedTemplates) {
    assert.ok(
      readme.includes(`templates/${template}`),
      `README is missing templates/${template}`,
    );
  }
});

test("the project stays dependency-free for offline builds", () => {
  const pkg = JSON.parse(read(path.join(root, "package.json")));
  assert.deepEqual(pkg.dependencies ?? {}, {});
  assert.deepEqual(pkg.devDependencies ?? {}, {});
  assert.match(pkg.scripts.test, /node --test/);
  assert.match(pkg.scripts.build, /node scripts\/build\.js/);
});

test("the guides cover the promised beginner topics", () => {
  const corpus = listMarkdown(docsDir)
    .map((name) => read(path.join(docsDir, name)))
    .join("\n")
    .toLowerCase();
  for (const topic of [
    "privacy",
    "licensing agency",
    "medical advice",
    "allergy",
    "daily report",
    "newsletter",
    "marketing",
    "activity",
    "parent handbook",
  ]) {
    assert.ok(corpus.includes(topic), `guides do not cover: ${topic}`);
  }
});

test("LICENSE is MIT with the exact copyright line", () => {
  const license = read(path.join(root, "LICENSE"));
  assert.match(license, /^MIT License$/m);
  assert.ok(license.split("\n").includes("Copyright (c) 2026 Asdale Dynamics, LLC"));
  assert.match(license, /Permission is hereby granted/);
});

test("there are at least three substantial guides of 3000+ words each", () => {
  const docs = listMarkdown(docsDir);
  assert.ok(docs.length >= 3, "expected at least three guides");
  for (const doc of docs) {
    const text = read(path.join(docsDir, doc));
    const words = wordCount(text);
    assert.ok(words >= 3000, `${doc} has ${words} words; expected 3000+`);
    assert.match(text, /^# /m, `${doc} needs a top-level heading`);
  }
});

test("all expected printable templates exist and are substantive", () => {
  for (const template of expectedTemplates) {
    const filePath = path.join(templatesDir, template);
    assert.ok(fs.existsSync(filePath), `missing template: ${template}`);
    const text = read(filePath);
    assert.ok(wordCount(text) > 250, `${template} is too thin`);
    assert.match(text, /^# /m, `${template} needs a heading`);
  }
});

test("no filler, stub, or task markers in published content", () => {
  const banned = [
    "TO" + "DO",
    "FIX" + "ME",
    "lorem" + " ipsum",
    "place" + "holder",
    "Coming" + " soon",
  ];
  const files = [
    path.join(root, "README.md"),
    path.join(root, "idea.md"),
    ...listMarkdown(docsDir).map((name) => path.join(docsDir, name)),
    ...listMarkdown(templatesDir).map((name) => path.join(templatesDir, name)),
    path.join(root, "scripts", "build.js"),
    path.join(root, "scripts", "styles.css"),
    ...listFiles(siteDir, ".html"),
    ...listFiles(siteDir, ".css"),
  ];
  for (const file of files) {
    const lower = read(file).toLowerCase();
    for (const marker of banned) {
      assert.ok(
        !lower.includes(marker.toLowerCase()),
        `${path.relative(root, file)} contains banned marker: ${marker}`,
      );
    }
  }
});

test("every local Markdown link resolves", () => {
  const files = [
    path.join(root, "README.md"),
    path.join(root, "idea.md"),
    ...listMarkdown(docsDir).map((name) => path.join(docsDir, name)),
    ...listMarkdown(templatesDir).map((name) => path.join(templatesDir, name)),
  ];
  const linkPattern = /\[[^\]]+\]\(([^)]+)\)/g;
  for (const file of files) {
    const text = read(file);
    let match;
    while ((match = linkPattern.exec(text))) {
      const target = localTarget(match[1]);
      if (!target) continue;
      const resolved = path.resolve(path.dirname(file), target);
      assert.ok(
        fs.existsSync(resolved),
        `${path.relative(root, file)} links to missing ${target}`,
      );
    }
  }
});

test("the static site includes every expected page and the stylesheet", () => {
  const docs = listMarkdown(docsDir).map((name) =>
    name.replace(/\.md$/, ".html"),
  );
  const templates = expectedTemplates.map((name) =>
    name.replace(/\.md$/, ".html"),
  );
  const expected = [
    "index.html",
    "styles.css",
    "docs/index.html",
    "templates/index.html",
    ...docs.map((name) => `docs/${name}`),
    ...templates.map((name) => `templates/${name}`),
  ];
  for (const relative of expected) {
    const filePath = path.join(siteDir, relative);
    assert.ok(fs.existsSync(filePath), `missing built page: site/${relative}`);
    assert.ok(fs.statSync(filePath).size > 200, `site/${relative} is empty`);
  }
});

test("the home page links to every guide and template", () => {
  const home = read(path.join(siteDir, "index.html"));
  for (const doc of listMarkdown(docsDir)) {
    const slug = doc.replace(/\.md$/, ".html");
    assert.ok(home.includes(`docs/${slug}`), `home page is missing ${slug}`);
  }
  for (const template of expectedTemplates) {
    const slug = template.replace(/\.md$/, ".html");
    assert.ok(
      home.includes(`templates/${slug}`),
      `home page is missing ${slug}`,
    );
  }
});

test("every internal generated HTML link resolves", () => {
  const htmlFiles = listFiles(siteDir, ".html");
  assert.ok(htmlFiles.length >= 18, "expected a full static site");
  const hrefPattern = /href="([^"]+)"/g;
  for (const file of htmlFiles) {
    const html = read(file);
    let match;
    while ((match = hrefPattern.exec(html))) {
      const target = localTarget(match[1]);
      if (!target) continue;
      assert.ok(
        !target.endsWith(".md"),
        `${path.relative(siteDir, file)} still links to Markdown: ${target}`,
      );
      const resolved = path.resolve(path.dirname(file), target);
      assert.ok(
        fs.existsSync(resolved),
        `${path.relative(siteDir, file)} links to missing ${target}`,
      );
    }
  }
});

test("generated pages carry navigation, safety copy, and credit", () => {
  for (const file of listFiles(siteDir, ".html")) {
    const html = read(file);
    assert.match(html, /Home Daycare Guide/);
    assert.match(html, /Education only\./);
    assert.match(html, /Asdale Dynamics, LLC/);
    assert.match(html, /Copyright \(c\) 2026 Asdale Dynamics, LLC/);
  }
});

test("templates are print-friendly and include a print control", () => {
  const css = read(path.join(siteDir, "styles.css"));
  assert.match(css, /@media print/);
  assert.match(css, /\.print-actions/);
  const allergy = read(
    path.join(siteDir, "templates", "allergy-aware-communication-template.html"),
  );
  assert.match(allergy, /Print this template/);
  assert.match(allergy, /not medical advice/i);
});

test("no GitHub Actions workflows were added", () => {
  assert.ok(!fs.existsSync(path.join(root, ".github", "workflows")));
});
