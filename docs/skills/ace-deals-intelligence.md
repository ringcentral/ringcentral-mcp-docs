---
title: Competitive and Retention Insights
description: Spot competitor mentions, churn and retention risk, and responses to offers from conversations with RingCentral ACE.
---

# Competitive and Retention Insights

[:material-github: View on GitHub](https://github.com/ringcentral/ringcentral-ace-conversation-intelligence/tree/main/plugins/claude/skills/ace-deals-intelligence){ .md-button .md-button--primary }

**Skill ID:** `ace-deals-intelligence`
**Server:** [RingCentral ACE](../servers/ace.md)
**Tools used:** `resolve_entities`, `search_interactions`, `aggregate_interactions`

Finds competitive and revenue-risk signals in conversations: who is being mentioned, who may be about to leave, how offers land, and where scheduling breaks down.

!!! note "Not in a store listing yet"
    This skill isn't available through a plugin marketplace or connector listing yet. To use it now, copy the whole skill folder from GitHub ([Claude](https://github.com/ringcentral/ringcentral-ace-conversation-intelligence/tree/main/plugins/claude/skills/ace-deals-intelligence) or [ChatGPT and Codex](https://github.com/ringcentral/ringcentral-ace-conversation-intelligence/tree/main/plugins/openai/skills/ace-deals-intelligence)) into your assistant's skills setup. Copy the folder, not just `SKILL.md`, because the skill relies on shared reference files. See [how to install a skill](index.md) in the Skill Library overview, and connect the [RingCentral ACE server](../servers/ace-setup.md) first.

---

## What it does

- Counts competitor mentions and shows the evidence behind them.
- Flags churn and retention risk signals, with example calls.
- Shows how customers responded to promotions and offers.
- Reports appointment and scheduling outcomes and objections.
- Finds customers whose activity has stalled.

---

## Try asking

- "Which competitors came up most in calls this month, and which customers sound at risk of leaving?"
- "Which customers showed churn risk this week, and which competitors came up?"
- "How did customers respond to our latest promotion?"
- "Which customers have gone quiet?"

---

## Good to know

- Topics come from the insight signals configured for your organization. ACE looks them up and names only what it finds.
- ACE has no CRM account or deal records. A customer is identified by phone number.
- A missing outcome is treated as unknown, not as a negative result.
- ACE is read-only. It can analyze and summarize, but it can't create, change, assign, or send anything.

---

[← Back to Skill Library](index.md)
