# Care Organizer for the Sandwich Generation

A free, beginner-friendly manual for adults caring for kids and aging parents at the same time. Covers scheduling, medical paperwork, family updates, and benefits research with free AI — plus a printable care-organizer worksheet.

Education only. Not medical, legal, or financial advice. Privacy rule: never enter family member data into any AI tool.

**By Asdale Dynamics, LLC** — beginner-friendly AI education, books, and practical tools. Dylan Asdale is a registered nurse turned AI author and founder of Asdale Dynamics, LLC (Indiana, formed October 2026).

## What is inside

- `docs/01-scheduling.md` — one weekly calendar for school, appointments, work, and rest
- `docs/02-medical-paperwork.md` — one folder per family member, medication list, appointment log
- `docs/03-family-updates-benefits.md` — family updates and benefits research (Medicare, Medicaid, SNAP, SSI, VA)
- `docs/04-printable-care-worksheet.md` — printable one-page care-organizer worksheet
- `site/` — static HTML version of the manual; open `site/index.html` in any browser

## Usage

### Read the manual online (locally)

Open the static site in your browser:

```bash
# Option A: open directly
open site/index.html

# Option B: with xdg-open (Linux)
xdg-open site/index.html
```

Or just double-click `site/index.html` in your file manager. No server, no install, no internet required after you have the files.

### Read the long-form guides

Open any Markdown file in a text editor, or view them on GitHub:

```bash
# Example: open the scheduling guide
code docs/01-scheduling.md
```

### Print the worksheet

1. Open `site/printable-care-worksheet.html`
2. Press Ctrl+P (Cmd+P on Mac)
3. The header and navigation hide automatically when printing

### Run the verification tests

This project includes an offline test suite that checks the README, docs, links, and license:

```bash
npm install   # only if you need to install dependencies (this project has none)
npm test
```

Tests run with Node.js built-in test runner (`node --test`) and require no network.

## Privacy rule

Never enter real names, birth dates, addresses, phone numbers, insurance IDs, Social Security numbers, or medical details into any AI tool. Use placeholders like `[parent]` and `[child]` instead. Keep detailed personal information on paper, in a folder, not in a chat.

## Credit

Written in plain English for beginners by **Asdale Dynamics, LLC**. Dylan Asdale is a registered nurse turned AI author and founder of Asdale Dynamics, LLC (Indiana, formed October 2026). His book *The Massive AI Manual* and hub site dylanasdale.github.io explain AI "like a friend would": plain English, step by step, never condescending.

## License

MIT License. Copyright (c) 2026 Asdale Dynamics, LLC. See `LICENSE`.
