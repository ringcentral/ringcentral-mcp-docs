---
title: Support
description: Get help with RingCentral's MCP servers — quick answers, community support, and direct assistance.
hide:
  - navigation
---

# Support

Get unstuck fast. Check the common questions below, ask the community, or reach RingCentral support directly.

## Get started

<div class="rc-support-mini-grid">

  <a href="../solutions/claude/" class="rc-support-mini-card">
    <div class="rc-support-mini-card__top">
      <img src="../assets/logo-claude.png#only-light" alt="Claude logo"><img src="../assets/logo-claude-dark.png#only-dark" alt="Claude logo">
      <span>Get started →</span>
    </div>
    <p>Access Claude connectors, plugins, and setup guides.</p>
    <div markdown="1" style="display: none;">
[Claude Solutions](../solutions/claude/)
    </div>
  </a>

  <a href="../solutions/chatgpt/" class="rc-support-mini-card">
    <div class="rc-support-mini-card__top">
      <img src="../img/chatgpt-logo-png-transparent.png#only-light" alt="ChatGPT logo"><img src="../img/chatgpt-logo-png-transparent-dark.png#only-dark" alt="ChatGPT logo">
      <span>Get started →</span>
    </div>
    <p>Access ChatGPT plugins and setup guides.</p>
    <div markdown="1" style="display: none;">
[ChatGPT Solutions](../solutions/chatgpt/)
    </div>
  </a>

  <a href="../solutions/grok/" class="rc-support-mini-card">
    <div class="rc-support-mini-card__top">
      <img src="../img/xai-logo-trimmed.png#only-light" alt="Grok logo" class="rc-support-mini-card__logo--grok"><img src="../img/xai-logo-dark-trimmed.png#only-dark" alt="Grok logo" class="rc-support-mini-card__logo--grok">
      <span>Get started →</span>
    </div>
    <p>Add the RingCentral connectors to Grok.</p>
    <div markdown="1" style="display: none;">
[Grok Solutions](../solutions/grok/)
    </div>
  </a>

</div>

<style>
.rc-support-mini-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  margin: 1rem 0 1.75rem;
  width: 100%;
}
.rc-support-mini-card {
  display: block;
  padding: 12px 14px;
  border: 1px solid var(--md-default-fg-color--lightest, rgba(43,41,38,0.12));
  border-radius: 8px;
  text-decoration: none;
  transition: border-color 0.2s, box-shadow 0.2s;
}
.rc-support-mini-card:hover {
  border-color: var(--md-primary-fg-color, #FF8800);
  box-shadow: 0 2px 8px rgba(0,0,0,0.06);
}
/* Material's ".md-typeset a:hover" underline is drawn by the anchor and
   propagates to every child, so it has to be removed on the anchor itself
   with higher specificity — resetting the children has no effect. */
.md-typeset .rc-support-mini-card,
.md-typeset .rc-support-mini-card:hover,
.md-typeset .rc-support-mini-card:focus {
  text-decoration: none;
}
.rc-support-mini-card__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 6px;
}
.rc-support-mini-card__top img {
  height: 19.8px;
  width: auto;
  object-fit: contain;
}
/* ChatGPT and Grok wordmarks read smaller than Claude's at the same height */
.rc-support-mini-card__top img[alt^="Claude"] {
  height: 22.9px;
}
.rc-support-mini-card__top img[alt^="Grok"] {
  height: 25.2px;
}
.rc-support-mini-card__top img[alt^="ChatGPT"] {
  height: 26.4px;
}
.rc-support-mini-card__top span {
  font-size: 12px;
  font-weight: 700;
  color: var(--md-primary-fg-color, #FF8800);
  white-space: nowrap;
}
.rc-support-mini-card p {
  margin: 0;
  font-size: 12.5px;
  line-height: 1.4;
  color: var(--md-default-fg-color--light, #666);
}
@media (max-width: 640px) {
  .rc-support-mini-grid { grid-template-columns: 1fr; }
}
</style>

## Where to find help

<div class="rc-solutions-grid rc-solutions-grid--iconbadge">

  <a href="https://community.ringcentral.com/claude-chatgpt-mcp-and-ai-assistants-43" class="rc-sol-card" target="_blank" rel="noopener">
    <span class="rc-sol__icon"><i class="fa-solid fa-comments"></i></span>
    <div class="rc-sol__title">RingCentral Community</div>
    <p class="rc-sol__desc">Get help from community experts, and share your own skills and success stories with other builders using Claude, ChatGPT, and RingCentral's MCP servers.</p>
    <span class="rc-sol__link">Visit the community →</span>
    <div markdown="1" style="display: none;">
[RingCentral Community](https://community.ringcentral.com/claude-chatgpt-mcp-and-ai-assistants-43)
    </div>
  </a>

  <a href="https://support.ringcentral.com" class="rc-sol-card" target="_blank" rel="noopener">
    <span class="rc-sol__icon"><i class="fa-solid fa-headset"></i></span>
    <div class="rc-sol__title">RingCentral Support</div>
    <p class="rc-sol__desc">Need help with your account, or something private you'd rather not post publicly? Get one-on-one support from the RingCentral team.</p>
    <span class="rc-sol__link">Go to support.ringcentral.com →</span>
    <div markdown="1" style="display: none;">
[RingCentral Support](https://support.ringcentral.com)
    </div>
  </a>

</div>
