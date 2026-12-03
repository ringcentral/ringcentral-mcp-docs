---
title: Getting Started
description: Find out what your organization has set up in RingCentral ACE and get first questions worth asking.
---

# Getting Started

[:material-github: View on GitHub](https://github.com/ringcentral/ringcentral-ace-conversation-intelligence/tree/main/plugins/claude/skills/ace-capabilities){ .md-button .md-button--primary }

**Skill ID:** `ace-capabilities`
**Server:** [RingCentral ACE](../servers/ace.md)
**Tools used:** `resolve_entities`, `search_admin_settings`

Shows what ACE can answer, lists what your organization actually has set up, and points you to the skill that fits. It orients you and doesn't run an analysis itself.

!!! note "Not in a store listing yet"
    This skill isn't available through a plugin marketplace or connector listing yet. To use it now, copy the whole skill folder from GitHub ([Claude](https://github.com/ringcentral/ringcentral-ace-conversation-intelligence/tree/main/plugins/claude/skills/ace-capabilities) or [ChatGPT and Codex](https://github.com/ringcentral/ringcentral-ace-conversation-intelligence/tree/main/plugins/openai/skills/ace-capabilities)) into your assistant's skills setup. Copy the folder, not just `SKILL.md`, because the skill relies on shared reference files. See [how to install a skill](index.md) in the Skill Library overview, and connect the [RingCentral ACE server](../servers/ace-setup.md) first.

---

## What it does

- Lists the trackers, scorecards, call categories, teams, and insight topics your organization has, using only what ACE returns for your account.
- Explains the five kinds of analysis ACE supports and which skill handles each.
- Inspects organization configuration, such as roles, integrations, and which scorecards are published, when you ask.
- States ACE's limits up front, such as no CRM deals and no word-for-word transcripts.
- Suggests two or three first questions built from your own data.

---

## Try asking

- "What conversation insights are available to me?"
- "What can I ask ACE? Show me what data my organization has."
- "Which trackers and scorecards does my organization have set up?"
- "Which QA scorecards are published in our ACE account?"

---

## Good to know

- If you don't give dates, ACE looks at the last seven days and tells you.
- Configuration lookups depend on your ACE permissions. A permission denial doesn't mean the data is empty.
- ACE is read-only. It can analyze and summarize, but it can't create, change, assign, or send anything.

---

[← Back to Skill Library](index.md)
