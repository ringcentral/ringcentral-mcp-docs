---
title: Skill Library
description: Pre-built AI skills for RingCentral MCP servers.
hide:
  - toc
---

# Skill Library

Ready-to-use skills that give AI assistants structured workflows for common RingCentral tasks. Each skill defines trigger phrases, a tool-call workflow, and an output format — drop it into your AI platform's skill or plugin system to enable the workflow out of the box. The six RingCentral ACE skills are the exception. They rely on shared reference files, so you copy their folders from GitHub instead of downloading one file.

??? info "Learn how to install a skill"
    Every skill below is a single portable `SKILL.md` file. Use the **Download SKILL.md** button on a skill's page to save it, then load it into your AI platform of choice:

    === "Claude"

        1. Turn on **Code execution and file creation** — for Free/Pro/Max, in [Settings → Capabilities](https://claude.ai/settings/capabilities); for Team/Enterprise, an Owner enables it (plus **Skills**) in [Organization settings → Skills](https://claude.ai/admin-settings/skills).
        2. Go to [Customize → Skills](https://claude.ai/customize/skills) and click **+** → **Create skill**.
        3. Select **Upload a skill**.
        4. Zip the skill's folder — the folder itself, not the loose `SKILL.md` file — and upload the ZIP.
        5. Toggle the skill on, then test it with a prompt matching its trigger phrases.

        Custom skills are private to your account unless a Team/Enterprise Owner provisions or you share them. See the [full Claude skills guide](https://support.claude.com/en/articles/12512180-use-skills-in-claude) for details.

    === "ChatGPT"

        1. In the sidebar select **Plugins**, then open the **Skills** tab (or go straight to [chatgpt.com/skills](https://chatgpt.com/skills)).
        2. Click **Create**, then **Upload from your computer**.
        3. Choose the skill's folder (or a ZIP of it) — ChatGPT scans it before enabling it.
        4. Once the scan clears, the skill is installed and ChatGPT uses it automatically when a prompt matches.

        Personal Skills require a Business, Enterprise, Healthcare, or Edu ChatGPT plan; Enterprise/Edu admins may need to turn Skills on for your role first. See the [full ChatGPT skills guide](https://help.openai.com/en/articles/20001066-skills-in-chatgpt) for details.

<div class="rc-solutions-grid rc-solutions-grid--accent">

  <a href="communications-brief/" class="rc-sol-card rc-sol-card--phone">
    <span class="rc-sol__icon">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3zm7 11a7 7 0 0 1-14 0H3a9 9 0 0 0 8 8.94V23h2v-2.06A9 9 0 0 0 21 12h-2z"/></svg>
    </span>
    <div class="rc-sol__num">01</div>
    <div class="rc-sol__title">Communications Brief</div>
    <span class="rc-sol__meta">Server: RingEX Phone</span>
    <p class="rc-sol__desc">Turn calls, SMS, and voicemail on RingEX Phone into a prioritized follow-up report, over a lookback window you choose.</p>
    <span class="rc-sol__link">View skill →</span>
    <div markdown="1" style="display: none;">
[Communications Brief](communications-brief/)
    </div>
  </a>

  <a href="call-followup-email/" class="rc-sol-card rc-sol-card--phone">
    <span class="rc-sol__icon">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z"/></svg>
    </span>
    <div class="rc-sol__num">02</div>
    <div class="rc-sol__title">Call Follow-Up Email</div>
    <span class="rc-sol__meta">Server: RingEX Phone</span>
    <p class="rc-sol__desc">Turn a recent call into a drafted, call-specific follow-up email — sent through whatever email tool is connected, or handed back as a ready-to-paste draft.</p>
    <span class="rc-sol__link">View skill →</span>
    <div markdown="1" style="display: none;">
[Call Follow-Up Email](call-followup-email/)
    </div>
  </a>

  <a href="send-sms/" class="rc-sol-card rc-sol-card--phone">
    <span class="rc-sol__icon">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M20 2H4a2 2 0 0 0-2 2v18l4-4h14a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2zM6 9h12v2H6zm0-3h12v2H6z"/></svg>
    </span>
    <div class="rc-sol__num">03</div>
    <div class="rc-sol__title">Send SMS</div>
    <span class="rc-sol__meta">Server: RingEX Phone</span>
    <p class="rc-sol__desc">Text one person from a RingEX Phone number you own, with sender disambiguation and a mandatory send confirmation.</p>
    <span class="rc-sol__link">View skill →</span>
    <div markdown="1" style="display: none;">
[Send SMS](send-sms/)
    </div>
  </a>

  <a href="sms-inbox/" class="rc-sol-card rc-sol-card--phone">
    <span class="rc-sol__icon">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M4 4h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H8l-4.6 3.45A1 1 0 0 1 2 20.65V5a1 1 0 0 1 1-1zm3 5h10v2H7V9zm0 4h7v2H7v-2z"/></svg>
    </span>
    <div class="rc-sol__num">04</div>
    <div class="rc-sol__title">SMS Inbox</div>
    <span class="rc-sol__meta">Server: RingEX Phone</span>
    <p class="rc-sol__desc">Browse recent SMS/MMS conversations, pick one, and read it back as a formatted text-message stream.</p>
    <span class="rc-sol__link">View skill →</span>
    <div markdown="1" style="display: none;">
[SMS Inbox](sms-inbox/)
    </div>
  </a>

  <a href="voicemail-inbox/" class="rc-sol-card rc-sol-card--phone">
    <span class="rc-sol__icon">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3zm7 11a7 7 0 0 1-14 0H3a9 9 0 0 0 8 8.94V23h2v-2.06A9 9 0 0 0 21 12h-2z"/></svg>
    </span>
    <div class="rc-sol__num">05</div>
    <div class="rc-sol__title">Voicemail Inbox</div>
    <span class="rc-sol__meta">Server: RingEX Phone</span>
    <p class="rc-sol__desc">Browse recent voicemail, pick one, and read back the caller, time, and verified transcription.</p>
    <span class="rc-sol__link">View skill →</span>
    <div markdown="1" style="display: none;">
[Voicemail Inbox](voicemail-inbox/)
    </div>
  </a>

  <a href="fax-inbox/" class="rc-sol-card rc-sol-card--phone">
    <span class="rc-sol__icon">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M6 2h9l5 5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm8 1.5V7h3.5L14 3.5zM8 12h8v1.5H8V12zm0 3h8v1.5H8V15zm0 3h5v1.5H8V18z"/></svg>
    </span>
    <div class="rc-sol__num">06</div>
    <div class="rc-sol__title">Fax Inbox</div>
    <span class="rc-sol__meta">Server: RingEX Phone</span>
    <p class="rc-sol__desc">Browse recent faxes and read back the sender, time, and cover-page text when available.</p>
    <span class="rc-sol__link">View skill →</span>
    <div markdown="1" style="display: none;">
[Fax Inbox](fax-inbox/)
    </div>
  </a>

  <a href="call-recap/" class="rc-sol-card rc-sol-card--phone">
    <span class="rc-sol__icon">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M6.6 10.8c1.6 3.2 4.4 6 7.6 7.6l2.5-2.5c.3-.3.8-.4 1.2-.3 1.3.4 2.7.7 4.1.7.7 0 1.2.5 1.2 1.2V21c0 .7-.5 1.2-1.2 1.2C10.5 22.4 1.6 13.5 1.6 2.9c0-.7.5-1.2 1.2-1.2h3.6c.7 0 1.2.5 1.2 1.2 0 1.4.2 2.8.7 4.1.1.4 0 .9-.3 1.2L6.6 10.8z"/></svg>
    </span>
    <div class="rc-sol__num">07</div>
    <div class="rc-sol__title">Call Recap</div>
    <span class="rc-sol__meta">Server: RingEX Phone</span>
    <p class="rc-sol__desc">Find a specific call and recap it with AI notes, transcript content, and recording status.</p>
    <span class="rc-sol__link">View skill →</span>
    <div markdown="1" style="display: none;">
[Call Recap](call-recap/)
    </div>
  </a>

  <a href="colleague-lookup/" class="rc-sol-card rc-sol-card--phone">
    <span class="rc-sol__icon">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10zm0 2c-4.4 0-9 2.2-9 5v2h18v-2c0-2.8-4.6-5-9-5z"/></svg>
    </span>
    <div class="rc-sol__num">08</div>
    <div class="rc-sol__title">Colleague Lookup</div>
    <span class="rc-sol__meta">Server: RingEX Phone</span>
    <p class="rc-sol__desc">Find a colleague by name, department, title, or number, disambiguating when there's more than one match.</p>
    <span class="rc-sol__link">View skill →</span>
    <div markdown="1" style="display: none;">
[Colleague Lookup](colleague-lookup/)
    </div>
  </a>

  <a href="post-to-chat/" class="rc-sol-card rc-sol-card--chat">
    <span class="rc-sol__icon">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M2 3l20 9-20 9 4-9-4-9zm5.6 9l-2.2 5 12.5-5H7.6zm0-2h10.3L5.4 5l2.2 5z"/></svg>
    </span>
    <div class="rc-sol__num">09</div>
    <div class="rc-sol__title">Post to Chat</div>
    <span class="rc-sol__meta">Server: RingEX Chat</span>
    <p class="rc-sol__desc">Send a Team Chat post to a resolved person or channel, with destination resolution and a mandatory confirm step.</p>
    <span class="rc-sol__link">View skill →</span>
    <div markdown="1" style="display: none;">
[Post to Chat](post-to-chat/)
    </div>
  </a>

  <a href="read-team-chat/" class="rc-sol-card rc-sol-card--chat">
    <span class="rc-sol__icon">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M4 4h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H9l-4.5 3.4A1 1 0 0 1 3 19.6V5a1 1 0 0 1 1-1zm3 5v2h10V9H7zm0 4v2h7v-2H7z"/></svg>
    </span>
    <div class="rc-sol__num">10</div>
    <div class="rc-sol__title">Read Team Chat</div>
    <span class="rc-sol__meta">Server: RingEX Chat</span>
    <p class="rc-sol__desc">Browse recent chats or jump to a named channel, and read a formatted post stream or catch-up digest.</p>
    <span class="rc-sol__link">View skill →</span>
    <div markdown="1" style="display: none;">
[Read Team Chat](read-team-chat/)
    </div>
  </a>

  <a href="manage-tasks/" class="rc-sol-card rc-sol-card--chat">
    <span class="rc-sol__icon">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M3 5h2v2H3V5zm4 0h14v2H7V5zM3 11h2v2H3v-2zm4 0h14v2H7v-2zM3 17h2v2H3v-2zm4 0h14v2H7v-2z"/></svg>
    </span>
    <div class="rc-sol__num">11</div>
    <div class="rc-sol__title">Manage Tasks</div>
    <span class="rc-sol__meta">Server: RingEX Chat</span>
    <p class="rc-sol__desc">Find, create, update, complete/reopen, or delete a Team Chat task, with chat/assignee resolution and completion verification.</p>
    <span class="rc-sol__link">View skill →</span>
    <div markdown="1" style="display: none;">
[Manage Tasks](manage-tasks/)
    </div>
  </a>

  <a href="manage-notes/" class="rc-sol-card rc-sol-card--chat">
    <span class="rc-sol__icon">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M6 2h9l5 5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm8 1.5V7h3.5L14 3.5zM8 12h8v1.5H8V12zm0 3h8v1.5H8V15zm0 3h5v1.5H8V18z"/></svg>
    </span>
    <div class="rc-sol__num">12</div>
    <div class="rc-sol__title">Manage Notes</div>
    <span class="rc-sol__meta">Server: RingEX Chat</span>
    <p class="rc-sol__desc">Find, create, update, publish, lock/unlock, or delete a Team Chat note, with chat resolution and confirmation before anything destructive.</p>
    <span class="rc-sol__link">View skill →</span>
    <div markdown="1" style="display: none;">
[Manage Notes](manage-notes/)
    </div>
  </a>

  <a href="manage-events/" class="rc-sol-card rc-sol-card--chat">
    <span class="rc-sol__icon">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M7 2h2v2h6V2h2v2h3a1 1 0 0 1 1 1v15a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h3V2zm-2 8v10h14V10H5zm2 3h4v4H7v-4z"/></svg>
    </span>
    <div class="rc-sol__num">13</div>
    <div class="rc-sol__title">Manage Events</div>
    <span class="rc-sol__meta">Server: RingEX Chat</span>
    <p class="rc-sol__desc">Find, create, update, or delete a Team Chat event, with chat resolution and confirmation before deleting.</p>
    <span class="rc-sol__link">View skill →</span>
    <div markdown="1" style="display: none;">
[Manage Events](manage-events/)
    </div>
  </a>

  <a href="manage-teams/" class="rc-sol-card rc-sol-card--chat">
    <span class="rc-sol__icon">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M16 11c1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3 1.34 3 3 3zm-8 0c1.66 0 3-1.34 3-3S9.66 5 8 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/></svg>
    </span>
    <div class="rc-sol__num">14</div>
    <div class="rc-sol__title">Manage Teams</div>
    <span class="rc-sol__meta">Server: RingEX Chat</span>
    <p class="rc-sol__desc">Create, update, archive/unarchive, or delete a Team Chat team, manage membership and favorites, and update the Everyone chat — with confirmation before anything destructive.</p>
    <span class="rc-sol__link">View skill →</span>
    <div markdown="1" style="display: none;">
[Manage Teams](manage-teams/)
    </div>
  </a>

  <a href="manage-webhooks/" class="rc-sol-card rc-sol-card--chat">
    <span class="rc-sol__icon">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12 2a5 5 0 0 0-5 5c0 1.9 1.08 3.54 2.66 4.35l-1.2 2.08a1 1 0 0 0 .37 1.37 1 1 0 0 0 1.36-.37l1.2-2.08a5 5 0 0 0 1.62 0l1.2 2.08a1 1 0 0 0 1.36.37 1 1 0 0 0 .37-1.37l-1.2-2.08A5 5 0 0 0 17 7a5 5 0 0 0-5-5zm0 2a3 3 0 1 1 0 6 3 3 0 0 1 0-6zm-6.5 12a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zm13 0a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z"/></svg>
    </span>
    <div class="rc-sol__num">15</div>
    <div class="rc-sol__title">Manage Webhooks</div>
    <span class="rc-sol__meta">Server: RingEX Chat</span>
    <p class="rc-sol__desc">Create, activate, suspend, or delete a Team Chat incoming webhook for a group, with confirmation before suspending or deleting one.</p>
    <span class="rc-sol__link">View skill →</span>
    <div markdown="1" style="display: none;">
[Manage Webhooks](manage-webhooks/)
    </div>
  </a>

  <a href="manage-adaptive-cards/" class="rc-sol-card rc-sol-card--chat">
    <span class="rc-sol__icon">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zM4 8V6h16v2H4zm0 2h16v8H4v-8zm2 2v2h5v-2H6z"/></svg>
    </span>
    <div class="rc-sol__num">16</div>
    <div class="rc-sol__title">Manage Adaptive Cards</div>
    <span class="rc-sol__meta">Server: RingEX Chat</span>
    <p class="rc-sol__desc">Compose, post, update, or delete a Team Chat Adaptive Card within the supported contract (v1.3, OpenUrl/Submit only), refusing anything outside it.</p>
    <span class="rc-sol__link">View skill →</span>
    <div markdown="1" style="display: none;">
[Manage Adaptive Cards](manage-adaptive-cards/)
    </div>
  </a>

  <a href="meeting-recap/" class="rc-sol-card rc-sol-card--meetings">
    <span class="rc-sol__icon">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z"/></svg>
    </span>
    <div class="rc-sol__num">17</div>
    <div class="rc-sol__title">Meeting Recap</div>
    <span class="rc-sol__meta">Server: RingEX Meetings</span>
    <p class="rc-sol__desc">Recap a past meeting from its summary, transcript, or chat, and fetch its recording when you ask.</p>
    <span class="rc-sol__link">View skill →</span>
    <div markdown="1" style="display: none;">
[Meeting Recap](meeting-recap/)
    </div>
  </a>

  <a href="meeting-history/" class="rc-sol-card rc-sol-card--meetings">
    <span class="rc-sol__icon">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M9 11H7v2h2v-2zm4 0h-2v2h2v-2zm4 0h-2v2h2v-2zm2-7h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V9h14v11z"/></svg>
    </span>
    <div class="rc-sol__num">18</div>
    <div class="rc-sol__title">Meeting History</div>
    <span class="rc-sol__meta">Server: RingEX Meetings</span>
    <p class="rc-sol__desc">Search past meetings by date, topic, or whether they have a recording or notes, and see which artifacts each has.</p>
    <span class="rc-sol__link">View skill →</span>
    <div markdown="1" style="display: none;">
[Meeting History](meeting-history/)
    </div>
  </a>

  <a href="manage-meeting-spaces/" class="rc-sol-card rc-sol-card--meetings">
    <span class="rc-sol__icon">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M19 19V4h-4V3H5v16H3v2h12V6h2v15h4v-2h-2zm-6 0H7V5h6v14zm-2-8h2v2h-2z"/></svg>
    </span>
    <div class="rc-sol__num">19</div>
    <div class="rc-sol__title">Manage Meeting Spaces</div>
    <span class="rc-sol__meta">Server: RingEX Meetings</span>
    <p class="rc-sol__desc">Create a reusable meeting space and get its join link, or delete one you own after a preview and confirm step.</p>
    <span class="rc-sol__link">View skill →</span>
    <div markdown="1" style="display: none;">
[Manage Meeting Spaces](manage-meeting-spaces/)
    </div>
  </a>

  <a href="ace-getting-started/" class="rc-sol-card rc-sol-card--ace">
    <span class="rc-sol__icon">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12 10.9c-.61 0-1.1.49-1.1 1.1s.49 1.1 1.1 1.1c.61 0 1.1-.49 1.1-1.1s-.49-1.1-1.1-1.1zM12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm2.19 12.19L6 18l3.81-8.19L18 6l-3.81 8.19z"/></svg>
    </span>
    <div class="rc-sol__num">20</div>
    <div class="rc-sol__title">Getting Started</div>
    <span class="rc-sol__meta">Server: RingCentral ACE</span>
    <p class="rc-sol__desc">Discover the trackers, scorecards, call categories, teams, and signal topics your organization has in ACE, and get questions to try first.</p>
    <span class="rc-sol__link">View skill →</span>
    <div markdown="1" style="display: none;">
[Getting Started](ace-getting-started/)
    </div>
  </a>

  <a href="ace-conversation-briefs/" class="rc-sol-card rc-sol-card--ace">
    <span class="rc-sol__icon">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/></svg>
    </span>
    <div class="rc-sol__num">21</div>
    <div class="rc-sol__title">Conversation Briefs</div>
    <span class="rc-sol__meta">Server: RingCentral ACE</span>
    <p class="rc-sol__desc">Prepare for a customer call, recap finished calls with next steps and sentiment, and find the calls behind a claim.</p>
    <span class="rc-sol__link">View skill →</span>
    <div markdown="1" style="display: none;">
[Conversation Briefs](ace-conversation-briefs/)
    </div>
  </a>

  <a href="ace-business-insights/" class="rc-sol-card rc-sol-card--ace">
    <span class="rc-sol__icon">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M5 9.2h3V19H5zM10.6 5h2.8v14h-2.8zm5.6 8H19v6h-2.8z"/></svg>
    </span>
    <div class="rc-sol__num">22</div>
    <div class="rc-sol__title">Business Insights</div>
    <span class="rc-sol__meta">Server: RingCentral ACE</span>
    <p class="rc-sol__desc">Track call volume, duration, queues, dispositions, categories, tracked topics, and follow-up completion over time.</p>
    <span class="rc-sol__link">View skill →</span>
    <div markdown="1" style="display: none;">
[Business Insights](ace-business-insights/)
    </div>
  </a>

  <a href="ace-team-performance/" class="rc-sol-card rc-sol-card--ace">
    <span class="rc-sol__icon">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M16 6l2.29 2.29-4.88 4.88-4-4L2 16.59 3.41 18l6-6 4 4 6.3-6.29L22 12V6z"/></svg>
    </span>
    <div class="rc-sol__num">23</div>
    <div class="rc-sol__title">Team Performance and Coaching</div>
    <span class="rc-sol__meta">Server: RingCentral ACE</span>
    <p class="rc-sol__desc">Compare and rank agents or teams, and build coaching reviews from QA scores, talk behavior, example calls, and development plans.</p>
    <span class="rc-sol__link">View skill →</span>
    <div markdown="1" style="display: none;">
[Team Performance and Coaching](ace-team-performance/)
    </div>
  </a>

  <a href="ace-voice-of-customer/" class="rc-sol-card rc-sol-card--ace">
    <span class="rc-sol__icon">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm3.5-10c.83 0 1.5-.67 1.5-1.5S16.33 7 15.5 7 14 7.67 14 8.5s.67 1.5 1.5 1.5zm-7 0C9.33 10 10 9.33 10 8.5S9.33 7 8.5 7 7 7.67 7 8.5 7.67 10 8.5 10zm3.5 7.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z"/></svg>
    </span>
    <div class="rc-sol__num">24</div>
    <div class="rc-sol__title">Voice of Customer</div>
    <span class="rc-sol__meta">Server: RingCentral ACE</span>
    <p class="rc-sol__desc">Analyze CSAT, sentiment, satisfaction drivers, first-contact resolution, and recurring customer complaints.</p>
    <span class="rc-sol__link">View skill →</span>
    <div markdown="1" style="display: none;">
[Voice of Customer](ace-voice-of-customer/)
    </div>
  </a>

  <a href="ace-deals-intelligence/" class="rc-sol-card rc-sol-card--ace">
    <span class="rc-sol__icon">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M14.4 6L14 4H5v17h2v-7h5.6l.4 2h7V6z"/></svg>
    </span>
    <div class="rc-sol__num">25</div>
    <div class="rc-sol__title">Competitive and Retention Insights</div>
    <span class="rc-sol__meta">Server: RingCentral ACE</span>
    <p class="rc-sol__desc">Spot competitor mentions, churn and retention risk, responses to offers, appointment outcomes, and customers who have gone quiet.</p>
    <span class="rc-sol__link">View skill →</span>
    <div markdown="1" style="display: none;">
[Competitive and Retention Insights](ace-deals-intelligence/)
    </div>
  </a>

</div>

---

!!! tip "Using a skill"
    Each skill page includes the full `SKILL.md` source, pulled directly from the skill's source file. Copy it as-is into your AI platform's skill system, or adapt the tool names to match the MCP server you've connected. The RingCentral ACE skills link to their GitHub folders instead, because they aren't in a store listing yet.
