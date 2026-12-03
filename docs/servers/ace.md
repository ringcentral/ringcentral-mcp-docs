# RingCentral ACE

<div class="rc-spec-sheet">
<div class="rc-spec-row"><span class="rc-spec-row__label">Endpoint</span><span class="rc-spec-row__value"><code>https://mcp.ace.ringcentral.com/mcp</code><button class="rc-copy" data-copy="https://mcp.ace.ringcentral.com/mcp" aria-label="Copy endpoint URL" title="Copy endpoint URL"><svg class="rc-copy__icon--copy" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg><svg class="rc-copy__icon--check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg></button></span></div>
<div class="rc-spec-row"><span class="rc-spec-row__label">Status</span><span class="rc-spec-row__value"><span class="rc-status rc-status--experimental">Experimental</span></span></div>
<div class="rc-spec-row"><span class="rc-spec-row__label">Transport</span><span class="rc-spec-row__value">Streamable HTTP</span></div>
<div class="rc-spec-row"><span class="rc-spec-row__label">Auth</span><span class="rc-spec-row__value">OAuth2 (RingCentral sign-in)</span></div>
</div>

--8<-- "experimental.md"

---

## About

RingCentral ACE (AI Conversation Expert) gives your AI assistant read-only access to your analyzed RingCentral calls and meetings. Ask about call summaries, QA scores, customer satisfaction (CSAT), sentiment, trackers, call categories, and model-derived insights such as competitor mentions and churn risk. Answers cite example calls, with links that open each call in ACE.

It's a separate server from the RingEX family. [RingEX Phone](ringex-phone.md) covers your own call history and messages. ACE covers analysis across the conversations you're allowed to see in AI Conversation Expert, so it suits managers and executives as much as individual agents.

Every tool is read-only and scoped to your RingCentral permissions. ACE can't create, change, assign, or send anything.

See the [Changelog](../changelog.md) for what's changed across versions.

---

## Connecting

See the [RingCentral ACE Setup guide](ace-setup.md) for step-by-step instructions for ChatGPT, Claude, Codex, and Grok. Add the server as a custom connector in your AI client.

For other MCP clients, add this server the same way you'd add any remote MCP server, using the endpoint above.

You'll need a RingCentral account with AI Conversation Expert and access to the interactions you want to analyze.

---

## Available tools

5 tools are available on this server. All five are read-only.

| Tool | Access | Description |
|------|:---:|-------------|
| [`resolve_entities`](../tools/ace.md#resolve_entities) | Read | Look up trackers, scorecards, call categories, users, teams, and insight topics by name or ID |
| [`search_interactions`](../tools/ace.md#search_interactions) | Read | Return matching call and meeting records from one of the interaction views |
| [`aggregate_interactions`](../tools/ace.md#aggregate_interactions) | Read | Count, average, total, group, and trend interactions over a date range |
| [`search_admin_settings`](../tools/ace.md#search_admin_settings) | Read | Inspect ACE organization configuration, such as teams, roles, scorecards, and trackers |
| [`search_development_plans`](../tools/ace.md#search_development_plans) | Read | Read assigned development (coaching) plans for agents and teams |

---

## How the tools fit together

The tools are built to be used in order, and the split is deliberate.

1. **`resolve_entities`** turns a name you mention, such as a team, tracker, scorecard, or insight topic, into the exact ID or value the other tools need.
2. **`aggregate_interactions`** answers "how many" and "how did it change" questions. Use it for counts, averages, rankings, and trends.
3. **`search_interactions`** returns the individual records behind a number, so the answer can cite example calls.

`search_admin_settings` and `search_development_plans` sit apart from analytics. Use them only when you ask to inspect organization configuration or an assigned coaching plan. They aren't used to find IDs for the analytics tools.

Every interaction query needs a date range. When you don't give one, ACE looks at the last seven days and tells you so. For a trend, name the interval you want, such as daily or weekly.

---

## What ACE can and can't answer

- **Summaries, not transcripts.** ACE returns call summaries, bullet points, tracker phrases, sentiment reasons, and scores. It doesn't return word-for-word transcript sentences.
- **No CRM deals.** ACE has no account, deal, or opportunity records. A customer is identified by phone number.
- **Teams, not org charts.** Teams are named groups. Direct reporting lines are available, but full org charts and departments aren't.
- **Your permissions apply.** ACE works only with the interactions, settings, and plans you're allowed to see. A permission denial doesn't mean the data is empty.

---

## Skills

Six ACE skills are available in the [Skill Library](../skills/index.md). A skill is a saved workflow that tells your assistant how to handle a common task. They aren't in a plugin marketplace or connector listing yet, so you add them by hand from GitHub.

| Skill | What it does |
|-------|--------------|
| [Getting Started](../skills/ace-getting-started.md) | Find the trackers, scorecards, call categories, and teams your organization has, and get questions worth asking |
| [Conversation Briefs](../skills/ace-conversation-briefs.md) | Prepare for a customer call, recap finished calls, and find the calls behind a claim |
| [Business Insights](../skills/ace-business-insights.md) | Track call volume, duration, queues, dispositions, categories, tracked topics, and follow-up completion over time |
| [Team Performance and Coaching](../skills/ace-team-performance.md) | Compare agents and teams, and build coaching reviews from QA scores, talk behavior, and development plans |
| [Voice of Customer](../skills/ace-voice-of-customer.md) | Understand CSAT, sentiment, satisfaction drivers, first-contact resolution, and recurring complaints |
| [Competitive and Retention Insights](../skills/ace-deals-intelligence.md) | Spot competitor mentions, churn and retention risk, responses to offers, and customers who have gone quiet |

The server works without the skills. A custom connector gives your assistant the five tools directly.

---

## Getting started

1. **Connect:** Add the server URL above to your AI client as a custom connector.
2. **Verify:** Ask your assistant "What conversation insights are available to me?" to confirm the connection and see what your organization has set up.
3. **Use:** Ask about call volume, customer satisfaction, coaching opportunities, or competitor mentions.

---

## Tool discovery

```bash
curl https://mcp.ace.ringcentral.com/mcp \
  -H "Content-Type: application/json" \
  -H "Accept: application/json, text/event-stream" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list","params":{}}'
```

!!! note "Sign-in required"
    This endpoint uses OAuth, so an unauthenticated request may be rejected. Most MCP clients handle the RingCentral sign-in for you.
