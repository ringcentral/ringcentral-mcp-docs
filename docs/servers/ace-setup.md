---
title: RingCentral ACE Setup
description: Connect the RingCentral ACE MCP server to ChatGPT, Claude, Codex, or Grok.
---

# RingCentral ACE Setup

**Server URL:** `https://mcp.ace.ringcentral.com/mcp`

--8<-- "experimental.md"

!!! note "No official plugin or connector yet"
    There is no packaged plugin or connector listing for RingCentral ACE yet. Add it manually using the steps below.

Want the ACE skills too? See the [Skill Library](../skills/index.md). They're added by hand from GitHub for now.

**Before you start:** You need a RingCentral account with AI Conversation Expert (ACE) and access to the interactions you want to analyze. If your organization manages integrations, your company admin can help you get access.

---

=== "ChatGPT"

    ChatGPT calls this an **App** (renamed from "Connector" in December 2025). Connecting a server that can call tools requires Developer Mode.

    1. **Business/Enterprise/Edu workspaces:** a workspace admin enables Developer Mode via **Workspace Settings → Permissions & Roles → Connected Data**. **Individual Enterprise/Edu accounts, or Pro:** go to **Settings → Apps → Advanced Settings** and turn on **Developer mode**.
    2. In **Settings → Apps**, click **Create**, enter the URL above as the MCP Server URL, name it (for example `RingCentral ACE`), click **Scan Tools**, then **Save**.
    3. Complete the RingCentral sign-in when prompted, then click **Authorize**.
    4. Open a new chat, click **+** or the tools menu, and select RingCentral ACE, or mention it by name in your prompt.
    5. Verify: ask "What conversation insights are available to me?"

=== "Claude"

    Custom connectors live under **Customize → Connectors** (Claude.ai) or **Settings → Connectors** (Claude Desktop), not through `claude_desktop_config.json`, which only supports local stdio servers.

    1. Sign in to [claude.ai](https://claude.ai), or open Claude Desktop.
    2. **Pro/Max:** go to **Customize → Connectors**, click **+**, then **Add custom connector**. **Team/Enterprise:** an Owner first adds it under **Organization settings → Connectors**: click **Add**, hover **Custom**, and select **Web**. Members then connect it from **Customize → Connectors**.
    3. Enter a name (for example `RingCentral ACE`) and the URL above, then click **Add**.
    4. Complete the RingCentral sign-in and click **Authorize**.
    5. In a new conversation, click **+** at the lower left of the chat box, choose **Connectors**, and turn RingCentral ACE on.
    6. Verify: ask "What conversation insights are available to me?"

=== "Codex"

    1. Open the Codex app and click **Settings**. Under **Integrations**, click **Plugins**, then the **MCP** tab.
    2. Click **Add → Add MCP server**. Enter a name (for example `RingCentral ACE`), set Type to **Streamable HTTP**, and enter the URL above.
    3. Click **Save**. If Codex shows **Restart**, click it so Codex loads the server.
    4. Sign in with your RingCentral account in the browser window that opens, then click **Authorize**.
    5. Codex has no connector picker, so mention RingCentral in your prompt, for example "Using RingCentral ACE, what conversation insights are available to me?"

=== "Grok"

    ACE isn't in Grok's connector gallery yet. Add it manually as a custom connector instead.

    1. Open [Grok](https://grok.com).
    2. Click **Plugins** above your username.
    3. Click **New connector**.
    4. Select **Custom Connector**.
    5. Enter the Server URL above as the MCP server URL, and a name (for example `RingCentral ACE`).
    6. Sign in to RingCentral and click **Authorize** when prompted.

---

## What you're allowing

ACE can search and analyze the calls and meetings you can access in ACE, including summaries, QA scores, sentiment, CSAT, trackers, and insights. When you ask, it can also look up your organization's ACE settings and development plans. ACE tools only read data. They never change anything.

---

## Verifying the connection

A good first prompt exercises discovery without pulling any call content:

```
What conversation insights are available to me?
```

Your assistant should call `resolve_entities` and list the trackers, scorecards, call categories, and teams your organization has. If it returns nothing, check the troubleshooting section below.

---

## Troubleshooting

**Tools not appearing after connecting**

- Confirm the URL is exactly `https://mcp.ace.ringcentral.com/mcp`, with no trailing slash.
- Disconnect and reconnect the connector from your client's settings.
- Check that your network allows outbound HTTPS to `*.ringcentral.com`.

**Authentication errors or an expired sign-in**

- Remove the connector and add it again to restart the RingCentral sign-in.
- Check that your RingCentral account has the permissions it needs.

**ACE returns no data or a permission error**

- ACE needs AI Conversation Expert on your RingCentral account and access to the interactions you're asking about. Ask your company admin to confirm your access.

**ACE answers cover a shorter period than expected**

- When you don't give dates, ACE uses the last seven days and tells you so. Name the period you want, such as "this month" or "since October 1."

---

[← Back to RingCentral ACE](ace.md)
