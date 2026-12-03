---
title: Conversation Briefs
description: Prepare for customer calls, recap finished ones, and find the calls that support a claim, using RingCentral ACE.
---

# Conversation Briefs

[:material-github: View on GitHub](https://github.com/ringcentral/ringcentral-ace-conversation-intelligence/tree/main/plugins/claude/skills/ace-conversation-briefs){ .md-button .md-button--primary }

**Skill ID:** `ace-conversation-briefs`
**Server:** [RingCentral ACE](../servers/ace.md)
**Tools used:** `resolve_entities`, `aggregate_interactions`, `search_interactions`

Turns many conversations into a brief, and finds the specific calls behind a claim. Briefs can be written for an executive, a manager, or a voice-of-customer review.

!!! note "Not in a store listing yet"
    This skill isn't available through a plugin marketplace or connector listing yet. To use it now, copy the whole skill folder from GitHub ([Claude](https://github.com/ringcentral/ringcentral-ace-conversation-intelligence/tree/main/plugins/claude/skills/ace-conversation-briefs) or [ChatGPT and Codex](https://github.com/ringcentral/ringcentral-ace-conversation-intelligence/tree/main/plugins/openai/skills/ace-conversation-briefs)) into your assistant's skills setup. Copy the folder, not just `SKILL.md`, because the skill relies on shared reference files. See [how to install a skill](index.md) in the Skill Library overview, and connect the [RingCentral ACE server](../servers/ace-setup.md) first.

---

## What it does

- Builds executive, manager, and voice-of-customer briefs with headline numbers, movement against the prior period, and example calls.
- Prepares you for an upcoming customer call from past calls with that customer, found by phone number.
- Recaps completed calls with key takeaways, open next steps, and customer sentiment.
- Finds the calls that support a claim, with links that open each call in ACE.

---

## Try asking

- "Find [agent name]'s recent recorded calls and extract the key questions asked and next steps."
- "Using RingCentral ACE, build a brief on my recent calls with [customer phone number]."
- "Give me an executive brief on [team name] for last month."
- "Which calls show customers asking about [topic]?"

---

## Good to know

- Every query in a brief uses the same date range, so the sections agree with each other.
- ACE returns summaries, bullet points, and tracker phrases, not word-for-word transcripts.
- A customer is identified by phone number. ACE has no account or deal records.
- ACE is read-only. It can analyze and summarize, but it can't create, change, assign, or send anything.

---

[← Back to Skill Library](index.md)
