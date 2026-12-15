# InteractUp Reimagined

A concept redesign of [interactup.in](https://www.interactup.in) for the **InteractUp Nexus National Hackathon 2026, Round 1: Website Reimagination Challenge**.

**Live site:** [PLACEHOLDER: GitHub Pages link]
**Walkthrough video:** [PLACEHOLDER: video link]

> This is an unofficial concept, not InteractUp's official website. Its content comes from InteractUp's public website. Details InteractUp has not published (official email, office address, team profiles, member stories, gallery, some event dates) appear as dashed **Placeholder** tags instead of being invented.

## What's inside

| Page | What it does |
|---|---|
| `index.html` | A hand-written 3D "ecosystem orbit" (drag it, hover or click the 13 initiative moons), an "I am a…" door picker, impact figures, a scroll story (Speak, Build, Lead, Launch), a filterable grid of the 13 ecosystems, a 30-second speaking warm-up, a "Find your circle" quiz, upcoming events, sections for colleges and companies, and an FAQ |
| `programmes.html` | All 13 initiatives, with category filters, search and deep-linkable detail dialogs (`programmes.html#mind-nutrients`) |
| `opportunities.html` | A finder for 18 opportunities, filtered by who you are, what you want and cost, each with a three-step route to apply and a saved shortlist |
| `events.html` | A timeline with a live "now" marker, the Round 1 countdown and `.ics` calendar files generated in the browser |
| `partners.html` | Three partnership paths, a benefits rail, the immersion pedagogy, a cohort cost estimator and an enquiry builder |
| `join.html` | A four-step flow that ends in a personal week-one plan you can copy or save as a .txt file |

All pages share:

* a command palette (Ctrl K or /)
* light and dark themes
* a mobile menu
* full keyboard support
* a reduced-motion mode

## Principles

* **No trackers, cookies or back end.** Forms only build text in your browser. Official InteractUp channels (WhatsApp community, partnerships line, Google Forms) open in a new tab, and no personal data is put in any URL.
* **Small and fast.** The home page is about 34 KB gzipped. The site uses no image files, no web fonts and no third-party requests.
* **Easy to edit.** All content lives in `assets/js/data.js`.

## Run locally

Any static server works, for example:

```
python -m http.server 8000
```

Then open `http://localhost:8000/`. All links are relative, so the site also works from a sub-path such as GitHub Pages `/interactup-reimagined/`.

## Deploy to GitHub Pages

Push this folder to a repository named `interactup-reimagined`, then go to Settings → Pages and choose "Deploy from branch", `main`, `/ (root)`. The `.nojekyll` file and `404.html` are included.

## Credits

Concept, direction and submission by **Rudraksh Mehta**. Built with **Claude Code** (an AI assistant) as the coding tool. Content belongs to InteractUp and comes from its public website.

Licensed under the MIT License (see `LICENSE`). The licence covers the code only; InteractUp's name and content remain theirs.
