---
title: RingEX Chat Setup
description: Connect the RingEX Chat MCP server to ChatGPT, Claude, Codex, or Grok.
---

# RingEX Chat Setup

**Server URL:** `https://mcp.labs.ringcentral.com/ringex/v1.1.0/team-chat`

---

## Install the plugin

The fastest way to connect RingEX Chat is an official plugin or connector — it handles server configuration for you, so there's nothing to side-load manually.

<div class="rc-install-grid">

<div class="rc-install-card">
<span class="rc-install-card__logo-wrap"><img src="../../assets/logo-claude.png" alt="Claude" class="rc-install-card__logo"></span>
<p class="rc-install-card__name">Claude</p>
<p class="rc-install-card__desc">Add the RingEX Chat connector to Claude.ai or Claude Desktop.</p>
<a href="#tab-Claude" class="rc-install-card__cta rc-install-card__cta--primary">Add connector →<div markdown="1" style="display: none;">
[RingEX Chat Claude](ringex-chat-setup/#tab-Claude)
</div></a>
</div>

<div class="rc-install-card">
<span class="rc-install-card__logo-wrap"><img src="../../img/chatgpt-logo-png-transparent.png" alt="ChatGPT" class="rc-install-card__logo"></span>
<p class="rc-install-card__name">ChatGPT</p>
<p class="rc-install-card__desc">Install the official RingCentral Chat plugin — no manual setup required.</p>
<a href="https://chatgpt.com/plugins/plugin_asdk_app_6a86209c4a088191bf0b16e16fd7db94" class="rc-install-card__cta rc-install-card__cta--primary" target="_blank" rel="noopener">Install plugin →<div markdown="1" style="display: none;">
[RingEX Chat ChatGPT Plugin](https://chatgpt.com/plugins/plugin_asdk_app_6a86209c4a088191bf0b16e16fd7db94)
</div></a>
</div>

<div class="rc-install-card">
<span class="rc-install-card__logo-wrap"><img src="../../img/xai-logo-trimmed.png" alt="Grok" class="rc-install-card__logo"></span>
<p class="rc-install-card__name">Grok</p>
<p class="rc-install-card__desc">Add the RingCentral Chat connector from Grok's connector gallery.</p>
<a href="#tab-Grok" class="rc-install-card__cta rc-install-card__cta--primary">Add connector →<div markdown="1" style="display: none;">
[RingEX Chat Grok](ringex-chat-setup/#tab-Grok)
</div></a>
</div>

</div>

---

## Installing the MCP server manually

No plugin for your client, or you'd rather add the server directly? Follow the steps below.

=== "ChatGPT"

    ChatGPT calls this an **App** (renamed from "Connector" in December 2025). Connecting a server that can call tools — not just read/fetch — requires Developer Mode.

    1. **Business/Enterprise/Edu workspaces:** a workspace admin enables Developer Mode via **Workspace Settings → Permissions & Roles → Connected Data**. **Individual Enterprise/Edu accounts, or Pro (read/fetch-only):** go to **Settings → Apps → Advanced Settings** and toggle **Developer mode** on.
    2. In **Settings → Apps**, click **Create**, enter the URL above as the MCP Server URL, name it (e.g. `RingEX Chat`), click **Scan Tools**, then **Save**.
    3. Complete the RingCentral OAuth flow when prompted.
    4. Open a new chat, click the **+** icon or tools menu, and select RingEX Chat — or mention it by name in your prompt.
    5. Verify: ask "List my team messaging chats."

    !!! note "Pro users"
        With read/fetch-only Developer Mode, you can read chats and posts but can't post messages or create conversations.

=== "Claude"

    Custom connectors live under **Customize > Connectors** (Claude.ai) or **Settings → Connectors** (Claude Desktop) — not through `claude_desktop_config.json`, which only supports local stdio servers.

    1. Sign in to [claude.ai](https://claude.ai), or open Claude Desktop.
    2. **Pro/Max:** go to **Customize > Connectors** → click **+** → **Add custom connector**. **Team/Enterprise:** an Owner first adds it under **Organization settings > Connectors** → **Add** → hover **Custom** → select **Web**; members then connect individually via **Customize > Connectors**.
    3. Enter a name (e.g. `RingEX Chat`) and the URL above, then click **Add**.
    4. Complete the RingCentral OAuth flow: sign in with your RingCentral account and authorize the integration.
    5. In a new conversation, click the **+** button (lower left of the chat box) → **Connectors**, and toggle RingEX Chat on.
    6. Verify: ask "List my team messaging chats."

=== "Codex"

    1. Open the Codex app → click the **Settings** gear (bottom left) → **MCP Servers** → **Add server**.
    2. Enter a name (e.g. `RingEX Chat`), set Type to **Streamable HTTP**, and enter the URL above.
    3. Click **Save**, then select **Restart** so Codex picks up the new server.
    4. Authenticate with your RingCentral account in the browser window that opens.
    5. Codex has no connector picker — mention "RingCentral" explicitly in your prompt, e.g. "Using RingCentral, list my team messaging chats."

=== "Grok"

    Grok doesn't take a server URL. Instead, RingCentral connectors are added from Grok's connector gallery, so there's nothing to copy or paste.

    1. Sign in at [grok.com](https://grok.com), go to [grok.com/connectors](https://grok.com/connectors), and search for **RingCentral**. Under **Productivity**, click **Add** next to **RingCentral Chat**.
    2. Review the connector card and its permissions (Grok notes that third-party connectors aren't built or maintained by xAI), then click **Connect**.
    3. Sign in to RingCentral if asked. On the Access Request page ("MCP_TeamChat is requesting access to RingCentral"), review the list and click **Authorize**.
    4. Return to [grok.com/connectors](https://grok.com/connectors) and search for RingCentral. **RingCentral Chat** should show **Added** under **Connected**.
    5. Open a new chat in Grok. Verify: ask "List my team messaging chats."

    !!! note "Preview"
        The RingCentral connectors in Grok are in preview, so available tools and behavior may change. If your organization manages your Grok account, it may limit which connectors you can add — ask your admin if you can't find RingCentral.

    If Grok doesn't use RingCentral for your question, name it in your prompt, e.g. "Using RingCentral Chat, list my team messaging chats."

---

## Troubleshooting

**Tools not appearing after connecting**

- Confirm the URL has no trailing slash.
- Disconnect and reconnect the server from your client's connector/app settings.
- Check that your network allows outbound HTTPS to `*.ringcentral.com` and `*.labs.ringcentral.com`.

**Authentication errors**

- Remove the connector/app and re-add it to restart the OAuth flow.
- Ensure your RingCentral account has the necessary API permissions.

---

[← Back to RingEX Chat](ringex-chat.md)
