# AI for Home Daycare Providers

A warm, practical beginner manual for solo family child care owners who handle licensing paperwork, parent handbooks, activity planning, and marketing without an office staff. Learn how to use AI for drafting and organization while keeping child records private and checking every rule with your own state licensing agency.

This is education only, not legal advice and never medical advice. Licensing rules, health requirements, and reporting duties vary by state and change over time. Verify decisions with your licensing agency, health department, or a qualified professional.

## Who this is for

- Licensed family child care home owners who work alone or with one helper.
- Providers preparing for an initial license or a renewal.
- Small home programs that need plain-English systems, not enterprise software.
- Anyone who wants help writing parent communications without dumping private child data into an AI tool.

## What is inside

- **Four core guides** in `docs/` with step-by-step workflows, example prompts, and privacy guardrails.
- **Printable templates** in `templates/` for a parent handbook, activity planner, licensing renewal checklist, allergy-aware notices, daily reports, newsletters, inspection prep, and a marketing calendar.
- **A static HTML site** generated into `site/` with every guide and template, plus print-friendly styling.
- **Offline tests** that check word counts, required files, copyright lines, banned filler text, and local links.

Start with [docs/01-ai-basics-privacy-and-your-first-week.md](docs/01-ai-basics-privacy-and-your-first-week.md) if AI is new to you. Start with [templates/licensing-renewal-checklist.md](templates/licensing-renewal-checklist.md) if a renewal is already on your calendar.

## Usage

No package installation is required. The project uses only Node.js built-in modules.

```bash
npm test
npm run build
python3 -m http.server 8000 --directory site
```

Then open <http://localhost:8000> in a browser. Press `Ctrl+C` in the terminal to stop the server.

To rebuild the site after editing a Markdown file:

```bash
npm run build
```

To run only the automated checks after a build:

```bash
node --test
```

## Project layout

```text
docs/       Four long-form beginner guides
templates/  Printable Markdown templates with realistic examples
site/       Generated static HTML site and print-friendly CSS
scripts/    Zero-dependency build script
test/       Offline Node.js tests
idea.md     Product rationale and quality-gate decision
STATUS.md   Build, verification, and gap notes
```

## How to use the templates safely

1. Save a clean master copy before editing.
2. Replace bracketed fields with your own program details.
3. Remove example names and details before printing.
4. Compare every policy with your current state licensing rules.
5. Keep completed forms in a locked file or an encrypted folder.

Never put a child's full name, health information, photo, address, or parent contact details into a public AI chat. Use fictional or de-identified examples when asking an AI tool for wording help.

## Verification

```bash
npm test
```

The test command builds the site, checks that each guide has at least 3,000 words, confirms the printable templates exist, verifies the MIT copyright line, scans for filler text, and checks that every local link resolves.

## License

MIT License. See [LICENSE](LICENSE).

Copyright (c) 2026 Asdale Dynamics, LLC.

Built and maintained by Asdale Dynamics, LLC.
