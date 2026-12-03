---
title: Team Performance and Coaching
description: Compare and rank agents or teams and build evidence-based coaching reviews with RingCentral ACE.
---

# Team Performance and Coaching

[:material-github: View on GitHub](https://github.com/ringcentral/ringcentral-ace-conversation-intelligence/tree/main/plugins/claude/skills/ace-team-performance){ .md-button .md-button--primary }

**Skill ID:** `ace-team-performance`
**Server:** [RingCentral ACE](../servers/ace.md)
**Tools used:** `resolve_entities`, `aggregate_interactions`, `search_interactions`, `search_development_plans`

Compares two agents or teams, ranks a group, or builds a coaching review for one agent. Every point is backed by real calls.

!!! note "Not in a store listing yet"
    This skill isn't available through a plugin marketplace or connector listing yet. To use it now, copy the whole skill folder from GitHub ([Claude](https://github.com/ringcentral/ringcentral-ace-conversation-intelligence/tree/main/plugins/claude/skills/ace-team-performance) or [ChatGPT and Codex](https://github.com/ringcentral/ringcentral-ace-conversation-intelligence/tree/main/plugins/openai/skills/ace-team-performance)) into your assistant's skills setup. Copy the folder, not just `SKILL.md`, because the skill relies on shared reference files. See [how to install a skill](index.md) in the Skill Library overview, and connect the [RingCentral ACE server](../servers/ace-setup.md) first.

---

## What it does

- Compares agents or teams on QA scores and talk behavior, such as talk time, interruptions, patience, and talking speed.
- Ranks a group and shows the team baseline it compared against.
- Builds a coaching review with example high and low calls.
- Reads an agent's assigned development plan, when you ask for it.

---

## Try asking

- "Compare QA scores for the agents on [team name] over the last 30 days. Who needs coaching, and on what?"
- "Build a coaching review for [agent name] for last month."
- "Which agents on [team name] need coaching this week, and on what?"
- "Does [agent name] have a development plan?"

---

## Good to know

- QA scores come from internal scorecards. Customer survey scores are a separate source and ACE doesn't mix them.
- A comparison against the team only happens when ACE actually queries the team baseline.
- Development plans are assigned coaching records with their own permission. ACE asks before adding one to an analysis.
- ACE is read-only. It can analyze and summarize, but it can't create, change, assign, or send anything.

---

[← Back to Skill Library](index.md)
