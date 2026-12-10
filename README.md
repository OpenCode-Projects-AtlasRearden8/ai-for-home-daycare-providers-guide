# AI for Home Daycare Providers

A warm, practical beginner manual for solo family child care owners who handle licensing paperwork, parent handbooks, activity planning, and marketing without an office staff. Learn how to use AI for drafting and organization while keeping child records private and checking every rule with your own state licensing agency.

This is education only. It is not legal advice and never medical advice. Licensing, health, and safety requirements vary by state and change over time. Verify decisions with your licensing agency, health department, or a qualified professional.

## Start here by situation

| If this is your week | Open this |
| --- | --- |
| AI is new and you want a safe starting point | [AI Basics, Privacy, and Your First Week](docs/01-ai-basics-privacy-and-your-first-week.md) |
| A renewal, inspection, or missing document is looming | [Licensing Paperwork and Renewal Without the Panic](docs/02-licensing-paperwork-and-renewal.md) |
| Your handbook is outdated or parent communication is strained | [Parent Handbooks and Family Communication](docs/03-parent-handbook-and-family-communication.md) |
| You need activities, marketing, or a lower-energy admin routine | [Activities, Marketing, and Sustainable Systems](docs/04-activities-marketing-and-sustainable-systems.md) |
| You want one printable privacy rule today | [Privacy Quick Reference](templates/privacy-quick-reference.md) |
| Renewal is close and you need a checklist now | [Licensing Renewal Checklist](templates/licensing-renewal-checklist.md) |

## What is inside

### Four substantive guides

- **[AI Basics, Privacy, and Your First Week](docs/01-ai-basics-privacy-and-your-first-week.md)** — what AI can and cannot do, a de-identification habit, the three-anchor records system, a prompt formula, and a seven-day setup plan.
- **[Licensing Paperwork and Renewal Without the Panic](docs/02-licensing-paperwork-and-renewal.md)** — a licensing binder, a 90-day renewal rhythm, inspection preparation, a verification log, corrective actions, and digital backup habits.
- **[Parent Handbooks and Family Communication](docs/03-parent-handbook-and-family-communication.md)** — handbook structure, plain-English policy writing, allergy-aware notices without medical advice, daily reports, newsletters, and difficult conversations.
- **[Activities, Marketing, and Sustainable Systems](docs/04-activities-marketing-and-sustainable-systems.md)** — mixed-age activity planning, low-budget marketing, privacy-safe photos, and admin rhythms that survive a real week.

### Eleven printable templates

| Template | Use it for |
| --- | --- |
| [Parent Handbook Template](templates/parent-handbook-template.md) | A complete handbook outline with example language and acknowledgment. |
| [Handbook Update Notice](templates/handbook-update-notice.md) | A clear policy-change notice, family acknowledgment, and delivery log. |
| [Licensing Renewal Checklist](templates/licensing-renewal-checklist.md) | A 90-day renewal plan, document index, training tracker, and verification log. |
| [Inspection Preparation Checklist](templates/inspection-prep-checklist.md) | A room-by-room walkthrough and corrective action note. |
| [Activity Planner Template](templates/activity-planner-template.md) | A weekly mixed-age plan with supplies, safety, and reflection. |
| [Monthly Activity Planner](templates/monthly-activity-planner.md) | A month-at-a-glance plan with themes, budget, and supply gathering. |
| [Allergy-Aware Communication Template](templates/allergy-aware-communication-template.md) | Enrollment requests, group reminders, field trip notices, and follow-up records. |
| [Daily Report Template](templates/daily-report-template.md) | A short, factual, warm report for families. |
| [Newsletter Template](templates/newsletter-template.md) | A one-page monthly update with a privacy checklist. |
| [Marketing Calendar Template](templates/marketing-calendar-template.md) | A realistic monthly plan, inquiry tracker, and tour checklist. |
| [Privacy Quick Reference](templates/privacy-quick-reference.md) | A printable AI privacy rule, record storage table, and helper sign-off. |

### A static HTML site

The `site/` folder contains a generated static site with every guide and template, plus print-friendly styling. Open `site/index.html` directly or serve it locally with the commands below.

## The privacy rule to remember

If you would not read it aloud on a public bus, do not type it into a general AI chat. Use roles, ages, and fictional examples instead of child names, health details, photos, addresses, or family contact information.

AI can help you write, sort, and rehearse. It cannot decide whether you are compliant, diagnose a child, give treatment instructions, or replace a call to your licensing agency. The guides show the exact workflow: draft with AI, verify with the official source, and keep the final record in your own secure system.

## How to use this project

1. **Read the guide that matches your pressure.** Start with the first guide if AI is new to you.
2. **Open a template and adapt it.** Replace bracketed fields, remove example names, and match each policy to your program.
3. **Verify every rule.** Check deadlines, forms, and health requirements with your state licensing agency.
4. **Print or store the final version.** Keep completed records in a locked file or an encrypted folder.
5. **Run the tests after edits.** The site rebuilds from the Markdown files.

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

You can also open `site/index.html` directly in a browser without a server. The local links use relative paths.

## Testing and verification

```bash
npm test
```

The test command builds the site and checks that:

- Each of the four guides has at least 3,000 words.
- All eleven printable templates exist and are substantive.
- The README has a Usage section and the required company credit.
- The MIT LICENSE contains the exact copyright line.
- No filler, task, or unfinished-section markers appear in published content.
- Every local Markdown link resolves.
- Every internal link in the generated HTML resolves.
- The static site includes all expected pages and print styles.
- No GitHub Actions workflows were added.

See [STATUS.md](STATUS.md) for the latest build and verification notes.

## Project layout

```text
docs/       Four long-form beginner guides
templates/  Eleven printable Markdown templates with realistic examples
site/       Generated static HTML site and print-friendly CSS
scripts/    Zero-dependency build script and stylesheet
test/       Offline Node.js tests
idea.md     Product rationale and quality-gate decision
STATUS.md   Build, verification, and gap notes
```

## Safety and privacy boundaries

- **Education only.** The guides do not provide medical, legal, or financial advice.
- **No state rulebook.** Rules vary by state and change. Confirm every requirement with your licensing agency.
- **No child data in AI tools.** Use de-identified examples. Keep completed records in a locked file or encrypted folder.
- **No medical decisions by AI.** Follow each child's written care plan, your emergency procedures, and guidance from the child's health care provider.
- **No secrets in the project.** There are no API keys, credentials, or real family records in this repository.

## License

MIT License. See [LICENSE](LICENSE).

Copyright (c) 2026 Asdale Dynamics, LLC.

Built and maintained by [Asdale Dynamics, LLC](https://dylanasdale.github.io). The LLC focuses on beginner-friendly AI education, practical guides, and small tools that are clear, warm, tested, and local-first.
