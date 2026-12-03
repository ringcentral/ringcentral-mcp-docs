---
title: Business Insights
description: Track call volume, handle time, queues, categories, tracked topics, and follow-up completion over time with RingCentral ACE.
---

# Business Insights

[:material-github: View on GitHub](https://github.com/ringcentral/ringcentral-ace-conversation-intelligence/tree/main/plugins/claude/skills/ace-business-insights){ .md-button .md-button--primary }

**Skill ID:** `ace-business-insights`
**Server:** [RingCentral ACE](../servers/ace.md)
**Tools used:** `resolve_entities`, `aggregate_interactions`, `search_interactions`

Operational analytics on call activity. It also handles any supported question that isn't specifically about coaching, satisfaction, competitors, or briefs.

!!! note "Not in a store listing yet"
    This skill isn't available through a plugin marketplace or connector listing yet. To use it now, copy the whole skill folder from GitHub ([Claude](https://github.com/ringcentral/ringcentral-ace-conversation-intelligence/tree/main/plugins/claude/skills/ace-business-insights) or [ChatGPT and Codex](https://github.com/ringcentral/ringcentral-ace-conversation-intelligence/tree/main/plugins/openai/skills/ace-business-insights)) into your assistant's skills setup. Copy the folder, not just `SKILL.md`, because the skill relies on shared reference files. See [how to install a skill](index.md) in the Skill Library overview, and connect the [RingCentral ACE server](../servers/ace-setup.md) first.

---

## What it does

- Counts and trends call volume and recorded duration by direction, queue, disposition, and call category.
- Shows how tracked topics rise and fall, with daily counts, percentage changes, and example calls.
- Reports follow-up completion from next steps on calls.
- Reports listening activity, such as who listened to which calls.
- Shows duration distributions and AI-to-human handover.

---

## Try asking

- "Show weekly call volume for the last four weeks."
- "Which tracked customer issues rose most this week vs. last week? Show daily counts, percentage changes, and example calls."
- "How are calls spread across queues and dispositions this month?"
- "What share of next steps from last month's calls were completed?"

---

## Good to know

- Queue and disposition names are your organization's own text. ACE finds the exact values from your data instead of guessing.
- For a trend, say the interval you want, such as daily or weekly.
- Listening activity depends on your permissions. A denial doesn't mean nobody listened.
- ACE is read-only. It can analyze and summarize, but it can't create, change, assign, or send anything.

---

[← Back to Skill Library](index.md)
