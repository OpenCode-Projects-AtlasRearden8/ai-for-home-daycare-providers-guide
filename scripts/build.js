import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "..");
const siteDir = path.join(root, "site");

const docs = [
  {
    file: "01-ai-basics-privacy-and-your-first-week.md",
    title: "AI Basics, Privacy, and Your First Week",
    summary:
      "A gentle start: what AI can and cannot do, a de-identification habit, the three-anchor records system, and a seven-day setup plan.",
  },
  {
    file: "02-licensing-paperwork-and-renewal.md",
    title: "Licensing Paperwork and Renewal Without the Panic",
    summary:
      "Build a licensing binder, a 90-day renewal calendar, an inspection routine, a verification log, and a calm corrective action plan.",
  },
  {
    file: "03-parent-handbook-and-family-communication.md",
    title: "Parent Handbooks and Family Communication",
    summary:
      "Write a warm, clear handbook, handle allergy-aware notices without medical advice, and make daily reports and newsletters sustainable.",
  },
  {
    file: "04-activities-marketing-and-sustainable-systems.md",
    title: "Activities, Marketing, and Sustainable Systems",
    summary:
      "Plan mixed-age activities, market a home program with privacy, and build low-energy admin rhythms that survive a real week.",
  },
];

const templates = [
  {
    file: "parent-handbook-template.md",
    title: "Parent Handbook Template",
    summary:
      "A complete handbook outline with realistic example language, version history, and a publishing checklist.",
  },
  {
    file: "handbook-update-notice.md",
    title: "Handbook Update Notice",
    summary:
      "A plain-English policy change notice, family acknowledgment, delivery log, and version history.",
  },
  {
    file: "licensing-renewal-checklist.md",
    title: "Licensing Renewal Checklist",
    summary:
      "A 90-day renewal rhythm, document index, training tracker, verification log, and corrective action table.",
  },
  {
    file: "activity-planner-template.md",
    title: "Activity Planner Template",
    summary:
      "A weekly mixed-age plan with supply lists, allergy and safety checks, daily notes, and adult reflection.",
  },
  {
    file: "monthly-activity-planner.md",
    title: "Monthly Activity Planner",
    summary:
      "A month-at-a-glance plan with weekly rhythms, an idea bank, supplies, budget, and safety checks.",
  },
  {
    file: "allergy-aware-communication-template.md",
    title: "Allergy-Aware Communication Template",
    summary:
      "Enrollment requests, de-identified group notices, field trip reminders, and follow-up notes that avoid medical advice.",
  },
  {
    file: "daily-report-template.md",
    title: "Daily Report Template",
    summary:
      "A short, factual, warm report with meal, rest, highlight, family note, and privacy check sections.",
  },
  {
    file: "newsletter-template.md",
    title: "Newsletter Template",
    summary:
      "A one-page monthly newsletter with dates, reminders, a thank-you, and a photo-consent privacy checklist.",
  },
  {
    file: "inspection-prep-checklist.md",
    title: "Inspection Preparation Checklist",
    summary:
      "A room-by-room walkthrough, document list, emergency readiness check, and corrective action note.",
  },
  {
    file: "marketing-calendar-template.md",
    title: "Marketing Calendar Template",
    summary:
      "A realistic monthly plan, inquiry tracker, tour checklist, and privacy-safe content ideas.",
  },
  {
    file: "privacy-quick-reference.md",
    title: "Privacy Quick Reference",
    summary:
      "A printable one-page AI privacy rule, record storage table, mistake checklist, and helper sign-off.",
  },
];

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function rewriteHref(url) {
  if (/^(?:https?:|mailto:|tel:|#)/i.test(url)) return url;
  return url.replace(/\.md(?=($|#))/g, ".html");
}

function stripMarkdown(value) {
  return value
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[`*_~]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function slugify(value) {
  const slug = stripMarkdown(value)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return slug || "section";
}

function applyEmphasis(value) {
  return value
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/__([^_]+)__/g, "<strong>$1</strong>")
    .replace(/(^|[\s(])\*([^*\n]+)\*/g, "$1<em>$2</em>")
    .replace(/(^|[\s(])_([^_\n]+)_/g, "$1<em>$2</em>");
}

function inline(value) {
  let text = escapeHtml(value);
  const tokens = [];
  const stash = (html) => {
    const token = `@@TOKEN${tokens.length}@@`;
    tokens.push(html);
    return token;
  };

  text = text.replace(/`([^`]+)`/g, (_match, code) =>
    stash(`<code>${code}</code>`),
  );

  text = text.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_match, label, href) => {
    const target = rewriteHref(href);
    const external = /^https?:/i.test(target)
      ? ' target="_blank" rel="noopener noreferrer"'
      : "";
    return stash(
      `<a href="${target}"${external}>${applyEmphasis(label)}</a>`,
    );
  });

  text = text.replace(
    /&lt;(https?:\/\/[^\s&]+)&gt;/g,
    (_match, url) =>
      stash(
        `<a href="${url}" target="_blank" rel="noopener noreferrer">${url}</a>`,
      ),
  );

  text = applyEmphasis(text);

  let previous;
  do {
    previous = text;
    text = text.replace(
      /@@TOKEN(\d+)@@/g,
      (_match, index) => tokens[Number(index)],
    );
  } while (text !== previous);

  return text;
}

function splitRow(line) {
  let row = line.trim();
  if (row.startsWith("|")) row = row.slice(1);
  if (row.endsWith("|")) row = row.slice(0, -1);
  return row.split("|").map((cell) => cell.trim());
}

function isTableStart(lines, index) {
  if (index + 1 >= lines.length) return false;
  if (!lines[index].includes("|")) return false;
  const separator = lines[index + 1].trim();
  if (
    !/^\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?$/.test(separator)
  ) {
    return false;
  }
  return splitRow(lines[index]).length === splitRow(separator).length;
}

function isHorizontalRule(line) {
  return /^\s*(?:-{3,}|\*{3,}|_{3,})\s*$/.test(line);
}

function isBlockStart(lines, index) {
  const line = lines[index];
  if (line.trim() === "") return true;
  if (/^```/.test(line.trim())) return true;
  if (/^(#{1,6})\s+/.test(line)) return true;
  if (isHorizontalRule(line)) return true;
  if (/^\s*>/.test(line)) return true;
  if (/^\s*([-*+])\s+/.test(line) || /^\s*\d+\.\s+/.test(line)) return true;
  if (isTableStart(lines, index)) return true;
  return false;
}

function renderMarkdown(markdown) {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const output = [];
  let index = 0;

  while (index < lines.length) {
    const line = lines[index];

    if (line.trim() === "") {
      index += 1;
      continue;
    }

    if (/^```/.test(line.trim())) {
      const language = line.trim().slice(3).trim();
      const code = [];
      index += 1;
      while (index < lines.length && !/^```/.test(lines[index].trim())) {
        code.push(lines[index]);
        index += 1;
      }
      if (index < lines.length) index += 1;
      const languageClass = language
        ? ` class="language-${escapeHtml(language)}"`
        : "";
      output.push(
        `<pre><code${languageClass}>${escapeHtml(code.join("\n"))}</code></pre>`,
      );
      continue;
    }

    const heading = /^(#{1,6})\s+(.*)$/.exec(line);
    if (heading) {
      const level = heading[1].length;
      const label = heading[2].trim();
      output.push(
        `<h${level} id="${slugify(label)}">${inline(label)}</h${level}>`,
      );
      index += 1;
      continue;
    }

    if (isHorizontalRule(line)) {
      output.push("<hr>");
      index += 1;
      continue;
    }

    if (/^\s*>/.test(line)) {
      const quote = [];
      while (index < lines.length && /^\s*>/.test(lines[index])) {
        quote.push(lines[index].replace(/^\s*>\s?/, ""));
        index += 1;
      }
      output.push(`<blockquote>${renderMarkdown(quote.join("\n"))}</blockquote>`);
      continue;
    }

    if (isTableStart(lines, index)) {
      const header = splitRow(lines[index]);
      index += 2;
      const rows = [];
      while (
        index < lines.length &&
        lines[index].trim() !== "" &&
        lines[index].includes("|") &&
        !isHorizontalRule(lines[index])
      ) {
        rows.push(splitRow(lines[index]));
        index += 1;
      }
      const head = header
        .map((cell) => `<th>${inline(cell)}</th>`)
        .join("");
      const body = rows
        .map((row) => {
          const cells = header.map(
            (_unused, cellIndex) => `<td>${inline(row[cellIndex] || "")}</td>`,
          );
          return `<tr>${cells.join("")}</tr>`;
        })
        .join("");
      output.push(
        `<div class="table-wrap"><table><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>`,
      );
      continue;
    }

    const unordered = /^\s*[-*+]\s+/.test(line);
    const ordered = /^\s*\d+\.\s+/.test(line);
    if (unordered || ordered) {
      const marker = ordered ? /^\s*\d+\.\s+/ : /^\s*[-*+]\s+/;
      const items = [];
      while (
        index < lines.length &&
        (ordered
          ? /^\s*\d+\.\s+/.test(lines[index])
          : /^\s*[-*+]\s+/.test(lines[index]))
      ) {
        const item = lines[index].replace(marker, "");
        items.push(`<li>${inline(item)}</li>`);
        index += 1;
      }
      const tag = ordered ? "ol" : "ul";
      output.push(`<${tag}>${items.join("")}</${tag}>`);
      continue;
    }

    const paragraph = [];
    while (
      index < lines.length &&
      lines[index].trim() !== "" &&
      !isBlockStart(lines, index)
    ) {
      paragraph.push(lines[index].trim());
      index += 1;
    }
    output.push(`<p>${inline(paragraph.join(" "))}</p>`);
  }

  return output.join("\n");
}

function layout({ title, description, body, pageType, active, isIndex = false }) {
  const homeHref = pageType === "home" ? "index.html" : "../index.html";
  const docsHref =
    pageType === "home"
      ? "docs/index.html"
      : pageType === "docs"
        ? "index.html"
        : "../docs/index.html";
  const templatesHref =
    pageType === "home"
      ? "templates/index.html"
      : pageType === "templates"
        ? "index.html"
        : "../templates/index.html";
  const stylesHref = pageType === "home" ? "styles.css" : "../styles.css";

  const activeClass = (name) => (active === name ? ' class="active"' : "");

  const breadcrumbs =
    (pageType === "docs" || pageType === "templates") && !isIndex
      ? `<nav class="breadcrumbs" aria-label="Breadcrumb">
          <a href="${homeHref}">Home</a>
          <span aria-hidden="true">/</span>
          <a href="${pageType === "docs" ? docsHref : templatesHref}">${
            pageType === "docs" ? "Guides" : "Templates"
          }</a>
          <span aria-hidden="true">/</span>
          <span>${escapeHtml(title)}</span>
        </nav>`
      : "";

  const printButton =
    pageType === "templates" && !isIndex
      ? `<div class="print-actions"><button type="button" class="print-button" onclick="window.print()">Print this template</button></div>`
      : "";

  const pageTitle =
    title === "AI for Home Daycare Providers"
      ? title
      : `${title} | AI for Home Daycare Providers`;

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(pageTitle)}</title>
  <meta name="description" content="${escapeHtml(description)}">
  <link rel="stylesheet" href="${stylesHref}">
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header">
    <div class="header-inner">
      <a class="brand" href="${homeHref}">
        <span class="brand-mark" aria-hidden="true">AI</span>
        <span>Home Daycare Guide</span>
      </a>
      <nav class="site-nav" aria-label="Main navigation">
        <a href="${homeHref}"${activeClass("home")}>Home</a>
        <a href="${docsHref}"${activeClass("docs")}>Guides</a>
        <a href="${templatesHref}"${activeClass("templates")}>Templates</a>
      </nav>
    </div>
  </header>
  <main id="main">
    ${breadcrumbs}
    ${printButton}
    <article class="prose">
      ${body}
    </article>
  </main>
  <footer class="site-footer">
    <p><strong>Education only.</strong> This site is not legal or medical advice. Verify licensing, health, and safety rules with your state licensing agency and qualified professionals.</p>
    <p>Built by <strong>Asdale Dynamics, LLC</strong>. Copyright (c) 2026 Asdale Dynamics, LLC.</p>
  </footer>
</body>
</html>
`;
}

function cardList(items, hrefFor) {
  return items
    .map(
      (item, index) => `<article class="card">
        <p class="card-number">${String(index + 1).padStart(2, "0")}</p>
        <h3><a href="${hrefFor(item)}">${escapeHtml(item.title)}</a></h3>
        <p>${escapeHtml(item.summary)}</p>
      </article>`,
    )
    .join("\n");
}

function renderHome() {
  const guideCards = cardList(docs, (item) => `docs/${item.slug}.html`);
  const templateCards = cardList(
    templates,
    (item) => `templates/${item.slug}.html`,
  );

  const body = `<section class="hero">
    <p class="eyebrow">Plain English. Privacy first. Built for one-person home programs.</p>
    <h1>AI help for the paperwork side of home daycare</h1>
    <p class="lead">A practical beginner manual for family child care owners who handle licensing, parent handbooks, activities, and marketing without an office staff. Draft faster, keep child records private, and verify every rule with your state licensing agency.</p>
    <div class="hero-actions">
      <a class="button" href="docs/01-ai-basics-privacy-and-your-first-week.html">Start with the first guide</a>
      <a class="button button-secondary" href="templates/licensing-renewal-checklist.html">Open the renewal checklist</a>
    </div>
    <p class="small-note">Education only. Never medical advice. Not legal advice.</p>
  </section>

  <section class="section">
    <h2>Four guides, one calm system</h2>
    <p>Each guide stands alone, but they work best together. Start where your week is heaviest.</p>
    <div class="card-grid">
      ${guideCards}
    </div>
  </section>

  <section class="section">
    <h2>Printable templates</h2>
    <p>Open a template in the browser and use the print button. Replace bracketed fields, remove example language, and compare every policy with your current state rules.</p>
    <div class="card-grid">
      ${templateCards}
    </div>
  </section>

  <section class="section callout">
    <h2>A privacy rule you can remember</h2>
    <p>If you would not read it on a public bus, do not type it into a general AI chat. Use roles, ages, and fictional examples instead of child names, health details, photos, addresses, or family contact information.</p>
    <p><a href="docs/01-ai-basics-privacy-and-your-first-week.html">Read the privacy workflow</a></p>
  </section>

  <section class="section">
    <h2>What this project is not</h2>
    <p>This is not a licensing rulebook, a medical guide, or a replacement for your agency. It is a set of drafting, organizing, and communication workflows. Check deadlines and forms with your licensing agency. Follow each child's written care plan and your emergency procedures. Contact qualified professionals for legal, financial, and health questions.</p>
  </section>`;

  return layout({
    title: "AI for Home Daycare Providers",
    description:
      "A beginner manual for home daycare owners: AI drafting, licensing paperwork, parent handbooks, activities, marketing, and privacy.",
    body,
    pageType: "home",
    active: "home",
  });
}

function renderDocsIndex() {
  const cards = cardList(docs, (item) => `${item.slug}.html`);
  const body = `<header class="page-header">
    <p class="eyebrow">The manual</p>
    <h1>Guides for the work behind the care</h1>
    <p class="lead">Four long-form, plain-English guides. Read in order or jump to the pressure that is closest this week.</p>
  </header>
  <div class="card-grid">
    ${cards}
  </div>
  <section class="section callout">
    <h2>Before you use any AI tool</h2>
    <p>Read the privacy rules in the first guide. Do not paste child names, health details, photos, addresses, or family contact information into a general AI chat. Verify licensing rules with your agency, not with a model.</p>
  </section>`;
  return layout({
    title: "Guides",
    description: "Four practical guides for AI-assisted home daycare administration.",
    body,
    pageType: "docs",
    active: "docs",
    isIndex: true,
  });
}

function renderTemplatesIndex() {
  const cards = cardList(templates, (item) => `${item.slug}.html`);
  const body = `<header class="page-header">
    <p class="eyebrow">Print and adapt</p>
    <h1>Templates for the repeatable parts</h1>
    <p class="lead">These are starting points, not finished legal documents. Replace the bracketed fields, remove example details, and check each policy against your state rules.</p>
  </header>
  <div class="card-grid">
    ${cards}
  </div>
  <section class="section callout">
    <h2>Keep private records private</h2>
    <p>Completed handbooks, allergy plans, daily reports, and inspection notes contain private information. Store them in a locked file or an encrypted folder. Do not post them or paste identifying details into an AI tool.</p>
  </section>`;
  return layout({
    title: "Templates",
    description: "Printable parent handbook, renewal, activity, allergy, daily report, newsletter, inspection, and marketing templates.",
    body,
    pageType: "templates",
    active: "templates",
    isIndex: true,
  });
}

function ensureDir(directory) {
  fs.mkdirSync(directory, { recursive: true });
}

function writePage(filePath, html) {
  ensureDir(path.dirname(filePath));
  fs.writeFileSync(filePath, html, "utf8");
}

function build() {
  ensureDir(siteDir);
  fs.rmSync(path.join(siteDir, "docs"), { recursive: true, force: true });
  fs.rmSync(path.join(siteDir, "templates"), { recursive: true, force: true });
  fs.rmSync(path.join(siteDir, "index.html"), { force: true });
  ensureDir(path.join(siteDir, "docs"));
  ensureDir(path.join(siteDir, "templates"));

  for (const doc of docs) {
    doc.slug = doc.file.replace(/\.md$/, "");
    const source = fs.readFileSync(path.join(root, "docs", doc.file), "utf8");
    const body = renderMarkdown(source);
    writePage(
      path.join(siteDir, "docs", `${doc.slug}.html`),
      layout({
        title: doc.title,
        description: doc.summary,
        body,
        pageType: "docs",
        active: "docs",
      }),
    );
  }

  for (const template of templates) {
    template.slug = template.file.replace(/\.md$/, "");
    const source = fs.readFileSync(
      path.join(root, "templates", template.file),
      "utf8",
    );
    const body = renderMarkdown(source);
    writePage(
      path.join(siteDir, "templates", `${template.slug}.html`),
      layout({
        title: template.title,
        description: template.summary,
        body,
        pageType: "templates",
        active: "templates",
      }),
    );
  }

  writePage(path.join(siteDir, "index.html"), renderHome());
  writePage(path.join(siteDir, "docs", "index.html"), renderDocsIndex());
  writePage(
    path.join(siteDir, "templates", "index.html"),
    renderTemplatesIndex(),
  );

  const cssSource = path.join(here, "styles.css");
  if (fs.existsSync(cssSource)) {
    fs.copyFileSync(cssSource, path.join(siteDir, "styles.css"));
  }

  console.log(
    `Built ${docs.length} guides, ${templates.length} templates, and 3 index pages in site/.`,
  );
}

build();
