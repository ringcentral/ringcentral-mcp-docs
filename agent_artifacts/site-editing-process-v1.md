# Site editing process

Purpose: instruction doc for how Claude and a designer edit this MkDocs-Material site together.
Date: 2026-11-25
Status: working draft, adapted from the ringcentral-cpaas-docs workflow.

## Setup (once per session)

1. Claude reads `AGENTS.md` and `mkdocs.yml` before doing anything, and confirms it can read the repository.
2. Layout: `docs/` is published content, `overrides/` is theme HTML, `hooks/` is Python build hooks, `skills/` is the canonical source for the 16 plugin skills, `docs/stylesheets/extra.css` holds custom styles, and `agent_artifacts/` holds everything else an agent produces.

## Rules

1. **Clarify before building.** Before any edit, Claude asks short multiple-choice questions to settle placement, style, and scope, and flags any conflict between standing rules and the task rather than silently picking one.
2. **Site files are edited in place.** Pages referenced by `mkdocs.yml` nav or the theme are edited directly; git history is the backup. The never-overwrite / `-v2` convention applies only to drafts in `agent_artifacts/`.
3. **Non-site output goes to `agent_artifacts/`.** Anything not served by `mkdocs build` goes here with a lowercase-hyphenated name, a version suffix, and a short header (purpose, date, status). Add a one-line entry to `agent_artifacts/INDEX.md` when adding a file. A draft graduates into `docs/` only when the human says so.
4. **Copy follows the content playbook.** Before writing any page copy, read the `ask-aeo-content-expert` skill. Core rules: lead with the answer, active voice, sentence case headlines, no em dashes, no exclamation marks or ellipses, no "Not X. Y." patterns, benefit-first. Ground every claim in an existing docs page; never invent facts or numbers.
5. **Design stays in the system.** Reuse the existing `rc-*` component classes (rc-hero, rc-promo, rc-section, rc-sol-card and related) and CSS variables rather than inventing one-off styles. New components get a named class block appended to the relevant section of `extra.css`, with light/dark support and a mobile breakpoint.
6. **Match the destination page's terminology.** When promoting or linking to a feature, use the name and facts as written on its own page.
7. **Keep link validation working.** Cards that use an HTML `<a href>` keep the hidden markdown link pattern described in `AGENTS.md`.
8. **Skills have two homes.** `skills/<name>/SKILL.md` is the source for the docs pages in `docs/skills/`. Changes there follow the sync steps in `AGENTS.md`.

## Verify

After touching `mkdocs.yml`, `docs/`, `overrides/`, or `hooks/`: run `mkdocs build`, confirm it completes without new warnings, and grep the built HTML in `site/` to confirm the new markup rendered. Preview locally with `mkdocs serve` for visual judgment calls.

## Ship

Claude commits with a one-line imperative message scoped to the change. The human pushes from their own terminal.
