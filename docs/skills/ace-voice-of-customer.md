---
title: Voice of Customer
description: Understand CSAT, sentiment, satisfaction drivers, and recurring complaints with RingCentral ACE.
---

# Voice of Customer

[:material-github: View on GitHub](https://github.com/ringcentral/ringcentral-ace-conversation-intelligence/tree/main/plugins/claude/skills/ace-voice-of-customer){ .md-button .md-button--primary }

**Skill ID:** `ace-voice-of-customer`
**Server:** [RingCentral ACE](../servers/ace.md)
**Tools used:** `resolve_entities`, `aggregate_interactions`, `search_interactions`

Shows what customers report and experience: satisfaction scores, sentiment, whether their issue got resolved, and what they keep raising.

!!! note "Not in a store listing yet"
    This skill isn't available through a plugin marketplace or connector listing yet. To use it now, copy the whole skill folder from GitHub ([Claude](https://github.com/ringcentral/ringcentral-ace-conversation-intelligence/tree/main/plugins/claude/skills/ace-voice-of-customer) or [ChatGPT and Codex](https://github.com/ringcentral/ringcentral-ace-conversation-intelligence/tree/main/plugins/openai/skills/ace-voice-of-customer)) into your assistant's skills setup. Copy the folder, not just `SKILL.md`, because the skill relies on shared reference files. See [how to install a skill](index.md) in the Skill Library overview, and connect the [RingCentral ACE server](../servers/ace-setup.md) first.

---

## What it does

- Reports your CSAT level and how it moved against a baseline.
- Explains the drivers behind it, such as sentiment, survey questions, and resolution status.
- Surfaces first-contact resolution, unresolved issues, and recurring complaint categories.
- Cites low-scoring calls as examples, with links that open each call in ACE.

---

## Try asking

- "Analyze customer satisfaction drivers and summarize the main topics from recent calls."
- "How did CSAT change this month vs. last month for [team name]?"
- "What are customers most frustrated about this week?"
- "What's driving customer satisfaction on [team name] this month?"

---

## Good to know

- CSAT is the customer-answered survey. Internal QA scores answer a different question and ACE keeps them apart.
- Score ranges come from the survey data itself, and ACE says so when they aren't available.
- ACE is read-only. It can analyze and summarize, but it can't create, change, assign, or send anything.

---

[← Back to Skill Library](index.md)
